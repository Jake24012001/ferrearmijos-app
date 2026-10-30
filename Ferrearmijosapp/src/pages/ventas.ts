import { peticionApi, obtenerUsuarioActual } from '../services/api';
import { crearNavbar } from '../components/navbar';
import { crearHtmlModalNuevoProducto, iniciarModalNuevoProducto } from '../components/modalNuevoProducto';
import { obtenerPermisos } from '../services/roles';
import type { Sucursal, Cliente, InventarioItem, ItemCarrito, MetodoPago } from '../types/types';

let carrito: ItemCarrito[] = [];
let productosInventario: InventarioItem[] = [];
let filtroBusqueda: string = '';
let sucursalIdActual: number = 0;

export async function renderVentas(container: HTMLElement) {
  const permisos = obtenerPermisos();

  container.innerHTML = `
    <div class="min-h-screen bg-slate-100 flex flex-col pb-20 md:pb-6">
      ${crearNavbar('ventas')}

      <main class="max-w-6xl mx-auto w-full px-3 sm:px-6 py-4 flex-1">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-slate-800 flex items-center gap-2">
              <span>🛒</span> Punto de Venta / Facturación
            </h1>
            <p class="text-xs text-slate-500">Registra ventas y actualiza el inventario en tiempo real.</p>
          </div>
        </div>

        <!-- Panel de configuración de la venta -->
        <div class="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div>
            <label class="block text-xs font-bold text-slate-600 uppercase mb-1">🏢 Sucursal:</label>
            <select id="select-sucursal" class="w-full bg-slate-50 border border-slate-300 p-2.5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-600 focus:outline-none">
              <option value="">Cargando...</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-600 uppercase mb-1">👤 Cliente:</label>
            <select id="select-cliente" class="w-full bg-slate-50 border border-slate-300 p-2.5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-600 focus:outline-none">
              <option value="">Cargando...</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-600 uppercase mb-1">💳 Forma de Pago:</label>
            <select id="select-pago" class="w-full bg-slate-50 border border-slate-300 p-2.5 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-600 focus:outline-none">
              <option value="efectivo">💵 Efectivo</option>
              <option value="transferencia">📱 Transferencia</option>
              <option value="tarjeta">💳 Tarjeta</option>
              <option value="credito">📝 Crédito</option>
            </select>
          </div>
        </div>

        <!-- Catálogo + Carrito -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">

          <!-- Catálogo -->
          <div class="lg:col-span-7 bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col h-[520px]">
            <div class="flex items-center justify-between mb-3 gap-2">
              <div class="flex items-center gap-2">
                <h2 class="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <span>📦</span> Productos Disponibles
                </h2>
                <span id="badge-total-prods" class="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-semibold">0 items</span>
              </div>

              ${permisos.puedeCrearProductos ? `
                <button 
                  id="btn-abrir-modal-nuevo-prod"
                  type="button"
                  class="bg-blue-700 hover:bg-blue-800 active:scale-95 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-sm transition flex items-center gap-1.5"
                  title="Registrar nuevo producto en la base de datos"
                >
                  <span>➕</span><span>Nuevo Producto</span>
                </button>
              ` : ''}
            </div>

            <!-- Buscador -->
            <div class="relative mb-3">
              <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-sm">🔍</span>
              <input 
                type="text" 
                id="input-buscar-producto" 
                placeholder="Buscar por nombre o código..." 
                class="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <!-- Lista de productos -->
            <div id="lista-productos" class="flex-1 overflow-y-auto space-y-2 pr-1">
              <p class="text-slate-400 text-center py-12 text-sm">Selecciona una sucursal para ver los productos.</p>
            </div>
          </div>

          <!-- Carrito -->
          <div class="lg:col-span-5 bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col h-[520px] justify-between">
            <div>
              <div class="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
                <h2 class="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                  <span>🛒</span> Carrito de Compra
                </h2>
                <button id="btn-vaciar-carrito" class="text-xs text-red-500 hover:text-red-700 font-semibold hidden">Vaciar</button>
              </div>

              <div id="lista-carrito" class="overflow-y-auto max-h-[260px] space-y-2 pr-1">
                <div class="text-center py-12 text-slate-400">
                  <span class="text-3xl block mb-1">🛒</span>
                  <p class="text-xs">El carrito está vacío</p>
                </div>
              </div>
            </div>

            <div class="border-t border-slate-200 pt-3 mt-2 bg-slate-50 -mx-4 -mb-4 p-4 rounded-b-2xl">
              <div class="space-y-1 text-xs text-slate-600 mb-2">
                <div class="flex justify-between"><span>Subtotal:</span><span id="resumen-subtotal" class="font-semibold text-slate-800">$0.00</span></div>
                <div class="flex justify-between"><span>IVA (15%):</span><span id="resumen-iva" class="font-semibold text-slate-800">$0.00</span></div>
                <div class="flex justify-between text-base font-extrabold text-slate-900 pt-1 border-t border-slate-200">
                  <span>Total a Pagar:</span>
                  <span id="resumen-total" class="text-emerald-600">$0.00</span>
                </div>
              </div>

              <button 
                id="btn-pagar" 
                class="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white py-3 rounded-xl font-black text-sm shadow-md transition active:scale-[0.99] flex justify-center items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                disabled
              >
                <span>Facturar y Registrar Venta</span>
                <span>✓</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      ${permisos.puedeCrearProductos ? crearHtmlModalNuevoProducto() : ''}
    </div>
  `;

  const selectSuc = document.getElementById('select-sucursal') as HTMLSelectElement;

  // Modal de nuevo producto (solo admin y bodeguero)
  if (permisos.puedeCrearProductos) {
    const modalManager = iniciarModalNuevoProducto(async () => {
      await cargarInventario(sucursalIdActual);
    });
    document.getElementById('btn-abrir-modal-nuevo-prod')?.addEventListener('click', () => {
      modalManager.abrirModal(sucursalIdActual);
    });
  }

  // Cargar datos iniciales
  try {
    const [sucursales, clientes]: [Sucursal[], Cliente[]] = await Promise.all([
      peticionApi('/sucursales'),
      peticionApi('/clientes'),
    ]);

    selectSuc.innerHTML = sucursales
      .map((s) => `<option value="${s.id}">${s.nombre}</option>`)
      .join('');

    const selectCli = document.getElementById('select-cliente') as HTMLSelectElement;
    selectCli.innerHTML = clientes
      .map((c) => `<option value="${c.id}">${c.nombre}${c.cedula_ruc ? ` (${c.cedula_ruc})` : ''}</option>`)
      .join('');

    selectSuc.addEventListener('change', () => {
      carrito = [];
      renderizarCarrito();
      sucursalIdActual = Number(selectSuc.value);
      cargarInventario(sucursalIdActual);
    });

    if (sucursales.length > 0) {
      sucursalIdActual = sucursales[0].id;
      await cargarInventario(sucursalIdActual);
    }
  } catch (err: any) {
    alert(err.message || 'Error al conectar con el servidor backend.');
  }

  const inputBuscar = document.getElementById('input-buscar-producto') as HTMLInputElement;
  inputBuscar.addEventListener('input', (e) => {
    filtroBusqueda = (e.target as HTMLInputElement).value.toLowerCase();
    renderizarProductos();
  });

  document.getElementById('btn-vaciar-carrito')?.addEventListener('click', () => {
    if (confirm('¿Deseas vaciar el carrito?')) { carrito = []; renderizarCarrito(); }
  });

  document.getElementById('btn-pagar')!.addEventListener('click', procesarVenta);
}

async function cargarInventario(sucursalId: number) {
  const contenedor = document.getElementById('lista-productos')!;
  contenedor.innerHTML = `<p class="text-slate-400 text-center py-12 text-sm">Cargando inventario...</p>`;
  try {
    const datos = await peticionApi(`/inventario?sucursal_id=${sucursalId}`);
    productosInventario = datos.map((item: any) => ({
      id: item.id,
      producto_id: item.producto_id,
      sucursal_id: item.sucursal_id,
      stock: Number(item.stock),
      stock_minimo: Number(item.stock_minimo),
      nombre: item.nombre || item.producto?.nombre || `Producto #${item.producto_id}`,
      precio_venta: Number(item.precio_venta || item.producto?.precio_venta || 0),
      codigo: item.codigo || item.producto?.codigo || '',
    }));
    renderizarProductos();
  } catch (err: any) {
    contenedor.innerHTML = `<p class="text-red-500 text-center py-12 text-sm">${err.message}</p>`;
  }
}

function renderizarProductos() {
  const contenedor = document.getElementById('lista-productos')!;
  const badgeTotal = document.getElementById('badge-total-prods');

  const filtrados = productosInventario.filter((p) =>
    p.nombre.toLowerCase().includes(filtroBusqueda) ||
    p.codigo?.toLowerCase().includes(filtroBusqueda)
  );

  if (badgeTotal) badgeTotal.textContent = `${filtrados.length} items`;

  if (filtrados.length === 0) {
    contenedor.innerHTML = `<p class="text-slate-400 text-center py-12 text-xs">No se encontraron productos disponibles.</p>`;
    return;
  }

  contenedor.innerHTML = filtrados.map((p) => {
    const enCarrito = carrito.find((i) => i.productoId === p.producto_id);
    const cantEnCarrito = enCarrito ? enCarrito.cantidad : 0;
    const stockRestante = p.stock - cantEnCarrito;
    const sinStock = stockRestante <= 0;

    return `
      <div class="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-sm transition ${sinStock ? 'opacity-60 bg-slate-50' : ''}">
        <div class="pr-2 flex-1">
          <div class="flex items-center gap-1.5">
            ${p.codigo ? `<span class="text-[10px] bg-slate-100 text-slate-600 font-mono px-1.5 py-0.5 rounded font-bold">${p.codigo}</span>` : ''}
            <p class="font-bold text-slate-800 text-xs sm:text-sm leading-tight">${p.nombre}</p>
          </div>
          <div class="flex items-center gap-3 mt-1 text-xs">
            <span class="font-bold text-emerald-600 text-sm">$${p.precio_venta.toFixed(2)}</span>
            <span class="text-[11px] ${stockRestante <= p.stock_minimo ? 'text-amber-600 font-semibold' : 'text-slate-500'}">
              Stock: <strong>${stockRestante}</strong> disp.
            </span>
          </div>
        </div>
        <button 
          onclick="window.agregarCarrito(${p.producto_id})" 
          class="px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-sm active:scale-95 ${sinStock ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'}"
          ${sinStock ? 'disabled' : ''}
        >
          <span>+</span><span class="hidden sm:inline">Agregar</span>
        </button>
      </div>
    `;
  }).join('');
}

(window as any).agregarCarrito = (productoId: number) => {
  const prod = productosInventario.find((p) => p.producto_id === productoId);
  if (!prod) return;
  const existente = carrito.find((i) => i.productoId === productoId);
  if (existente) {
    if (existente.cantidad < prod.stock) existente.cantidad++;
    else { alert(`Stock máximo alcanzado (${prod.stock} unidades disponibles).`); return; }
  } else {
    if (prod.stock <= 0) { alert('Producto agotado en esta sucursal.'); return; }
    carrito.push({ productoId: prod.producto_id, codigo: prod.codigo, nombre: prod.nombre, precio: prod.precio_venta, cantidad: 1, stockDisponible: prod.stock });
  }
  renderizarCarrito();
  renderizarProductos();
};

(window as any).modificarCantidadCarrito = (productoId: number, delta: number) => {
  const item = carrito.find((i) => i.productoId === productoId);
  if (!item) return;
  const nuevaCant = item.cantidad + delta;
  if (nuevaCant <= 0) carrito = carrito.filter((i) => i.productoId !== productoId);
  else if (nuevaCant > item.stockDisponible) { alert(`Solo hay ${item.stockDisponible} unidades disponibles.`); return; }
  else item.cantidad = nuevaCant;
  renderizarCarrito();
  renderizarProductos();
};

(window as any).eliminarItemCarrito = (productoId: number) => {
  carrito = carrito.filter((i) => i.productoId !== productoId);
  renderizarCarrito();
  renderizarProductos();
};

function renderizarCarrito() {
  const contenedor = document.getElementById('lista-carrito')!;
  const subtotalSpan = document.getElementById('resumen-subtotal')!;
  const ivaSpan = document.getElementById('resumen-iva')!;
  const totalSpan = document.getElementById('resumen-total')!;
  const btnPagar = document.getElementById('btn-pagar') as HTMLButtonElement;
  const btnVaciar = document.getElementById('btn-vaciar-carrito');

  if (carrito.length === 0) {
    contenedor.innerHTML = `<div class="text-center py-12 text-slate-400"><span class="text-3xl block mb-1">🛒</span><p class="text-xs">El carrito está vacío</p></div>`;
    subtotalSpan.textContent = '$0.00'; ivaSpan.textContent = '$0.00'; totalSpan.textContent = '$0.00';
    btnPagar.disabled = true; btnVaciar?.classList.add('hidden'); return;
  }

  btnVaciar?.classList.remove('hidden');
  let subtotalGeneral = 0;
  contenedor.innerHTML = carrito.map((item) => {
    const subtotalItem = item.precio * item.cantidad;
    subtotalGeneral += subtotalItem;
    return `
      <div class="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs">
        <div class="flex-1 pr-2">
          <p class="font-bold text-slate-800 leading-tight">${item.nombre}</p>
          <p class="text-[11px] text-slate-500">$${item.precio.toFixed(2)} c/u</p>
        </div>
        <div class="flex items-center space-x-2">
          <div class="flex items-center bg-white border border-slate-300 rounded-lg overflow-hidden">
            <button onclick="window.modificarCantidadCarrito(${item.productoId}, -1)" class="px-2 py-0.5 text-slate-600 hover:bg-slate-100 font-bold">-</button>
            <span class="px-2 text-xs font-black text-slate-800">${item.cantidad}</span>
            <button onclick="window.modificarCantidadCarrito(${item.productoId}, 1)" class="px-2 py-0.5 text-slate-600 hover:bg-slate-100 font-bold">+</button>
          </div>
          <span class="font-extrabold text-slate-800 w-14 text-right">$${subtotalItem.toFixed(2)}</span>
          <button onclick="window.eliminarItemCarrito(${item.productoId})" class="text-red-400 hover:text-red-600 text-sm font-bold p-1" title="Quitar">✕</button>
        </div>
      </div>
    `;
  }).join('');

  const iva = Math.round(subtotalGeneral * 0.15 * 100) / 100;
  const total = Math.round((subtotalGeneral + iva) * 100) / 100;
  subtotalSpan.textContent = `$${subtotalGeneral.toFixed(2)}`;
  ivaSpan.textContent = `$${iva.toFixed(2)}`;
  totalSpan.textContent = `$${total.toFixed(2)}`;
  btnPagar.disabled = false;
}

async function procesarVenta() {
  const sucursalId = Number((document.getElementById('select-sucursal') as HTMLSelectElement).value);
  const clienteId  = Number((document.getElementById('select-cliente')  as HTMLSelectElement).value);
  const metodoPago = (document.getElementById('select-pago') as HTMLSelectElement).value as MetodoPago;
  const usuario    = obtenerUsuarioActual();
  const usuarioId  = usuario?.id || 1;

  if (!sucursalId) { alert('Selecciona una sucursal.'); return; }
  if (!clienteId)  { alert('Selecciona un cliente.'); return; }
  if (carrito.length === 0) { alert('El carrito está vacío.'); return; }

  const btnPagar = document.getElementById('btn-pagar') as HTMLButtonElement;
  btnPagar.disabled = true;
  btnPagar.innerHTML = `<span>Procesando venta...</span>`;

  try {
    const res = await peticionApi('/ventas', {
      method: 'POST',
      body: JSON.stringify({ usuarioId, sucursalId, clienteId, metodoPago, items: carrito.map((i) => ({ productoId: i.productoId, cantidad: i.cantidad })) }),
    });
    alert(`🎉 ¡Venta registrada exitosamente!\nPedido Nro: #${res.pedidoId}`);
    carrito = [];
    renderizarCarrito();
    await cargarInventario(sucursalId);
  } catch (err: any) {
    alert(err.message || 'Error al procesar la venta');
  } finally {
    btnPagar.disabled = false;
    btnPagar.innerHTML = `<span>Facturar y Registrar Venta</span> <span>✓</span>`;
  }
}
