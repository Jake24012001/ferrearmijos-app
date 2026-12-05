import { peticionApi } from '../services/api';
import { crearNavbar } from '../components/navbar';
import { crearHtmlModalNuevoProducto, iniciarModalNuevoProducto } from '../components/modalNuevoProducto';
import { obtenerPermisos } from '../services/roles';
import type { Sucursal, InventarioItem, StockBajoItem } from '../types/types';

let sucursalesLista: Sucursal[] = [];
let sucursalSeleccionada: number = 1;
let pestanaActiva: 'inventario' | 'alertas' = 'inventario';
let productosInventario: InventarioItem[] = [];
let alertasStockBajo: StockBajoItem[] = [];
let filtroBusqueda: string = '';

export async function renderProductos(container: HTMLElement) {
  const permisos = obtenerPermisos();

  container.innerHTML = `
    <div class="min-h-screen bg-slate-100 flex flex-col pb-20 md:pb-6">
      ${crearNavbar('productos')}

      <main class="max-w-6xl mx-auto w-full px-3 sm:px-6 py-4 flex-1">
        
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-slate-800 flex items-center gap-2">
              <span>📦</span> Control de Inventario y Stock
            </h1>
            <p class="text-xs text-slate-500">Supervisión de existencias en sucursales y alertas de reabastecimiento.</p>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-600 hidden sm:inline">Sucursal:</span>
            <select id="inv-select-sucursal" class="bg-white border border-slate-300 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-none shadow-sm">
              <option value="">Cargando...</option>
            </select>

            ${permisos.puedeCrearProductos ? `
              <button 
                id="btn-inv-nuevo-prod" 
                class="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-sm transition active:scale-95 flex items-center gap-1.5"
                title="Registrar nuevo producto"
              >
                <span>➕</span>
                <span>Nuevo</span>
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Pestañas de Navegación -->
        <div class="flex items-center space-x-2 border-b border-slate-200 mb-4 bg-white p-1 rounded-xl shadow-sm">
          <button 
            id="tab-inv-general" 
            class="flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition text-center flex justify-center items-center gap-2 ${
              pestanaActiva === 'inventario' ? 'bg-emerald-800 text-white shadow' : 'text-slate-600 hover:bg-slate-100'
            }"
          >
            <span>📋 Existencias en Sucursal</span>
            <span id="badge-total-stock" class="text-[10px] bg-emerald-950/60 text-white px-2 py-0.5 rounded-full font-bold">0</span>
          </button>

          ${permisos.puedeVerStockBajo ? `
            <button 
              id="tab-inv-alertas" 
              class="flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition text-center flex justify-center items-center gap-2 ${
                pestanaActiva === 'alertas' ? 'bg-red-700 text-white shadow' : 'text-slate-600 hover:bg-slate-100'
              }"
            >
              <span>⚠️ Alertas de Stock Bajo</span>
              <span id="badge-total-alertas" class="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-black">0</span>
            </button>
          ` : ''}
        </div>

        <!-- Buscador -->
        <div class="relative mb-4">
          <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-sm">🔍</span>
          <input 
            type="text" 
            id="inv-buscar-input" 
            placeholder="Buscar por nombre o código de producto..." 
            class="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 shadow-sm"
          />
        </div>

        <!-- Contenedor dinámico de datos -->
        <div id="contenedor-vista-inventario" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <p class="text-slate-400 text-center py-12 col-span-full text-sm">Cargando información...</p>
        </div>

      </main>

      ${permisos.puedeCrearProductos ? crearHtmlModalNuevoProducto() : ''}
    </div>
  `;

  // Gestor del modal de nuevo producto (solo si el rol lo permite)
  if (permisos.puedeCrearProductos) {
    const modalManager = iniciarModalNuevoProducto(async () => {
      await recargarDatos();
    });
    document.getElementById('btn-inv-nuevo-prod')?.addEventListener('click', () => {
      modalManager.abrirModal(sucursalSeleccionada);
    });
  }

  // Eventos de Pestañas
  const tabGeneral = document.getElementById('tab-inv-general')!;
  tabGeneral.addEventListener('click', () => {
    pestanaActiva = 'inventario';
    tabGeneral.className = 'flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition text-center flex justify-center items-center gap-2 bg-emerald-800 text-white shadow';
    const tabAlertas = document.getElementById('tab-inv-alertas');
    if (tabAlertas) tabAlertas.className = 'flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition text-center flex justify-center items-center gap-2 text-slate-600 hover:bg-slate-100';
    renderizarContenido();
  });

  const tabAlertas = document.getElementById('tab-inv-alertas');
  if (tabAlertas) {
    tabAlertas.addEventListener('click', () => {
      pestanaActiva = 'alertas';
      tabAlertas.className = 'flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition text-center flex justify-center items-center gap-2 bg-red-700 text-white shadow';
      tabGeneral.className = 'flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition text-center flex justify-center items-center gap-2 text-slate-600 hover:bg-slate-100';
      renderizarContenido();
    });
  }

  // Buscador
  const inputBuscar = document.getElementById('inv-buscar-input') as HTMLInputElement;
  inputBuscar.addEventListener('input', (e) => {
    filtroBusqueda = (e.target as HTMLInputElement).value.toLowerCase();
    renderizarContenido();
  });

  // Cargar lista de sucursales
  try {
    sucursalesLista = await peticionApi('/sucursales');
    const select = document.getElementById('inv-select-sucursal') as HTMLSelectElement;
    select.innerHTML = sucursalesLista
      .map((s) => `<option value="${s.id}" ${s.id === sucursalSeleccionada ? 'selected' : ''}>${s.nombre}</option>`)
      .join('');

    select.addEventListener('change', async () => {
      sucursalSeleccionada = Number(select.value);
      await recargarDatos();
    });

    if (sucursalesLista.length > 0 && !sucursalSeleccionada) {
      sucursalSeleccionada = sucursalesLista[0].id;
    }
  } catch (err: any) {
    console.error('Error cargando sucursales:', err);
  }

  await recargarDatos();
}

async function recargarDatos() {
  const contenedor = document.getElementById('contenedor-vista-inventario');
  const permisos = obtenerPermisos();
  if (contenedor) {
    contenedor.innerHTML = `<p class="text-slate-400 text-center py-12 col-span-full text-sm">Actualizando datos...</p>`;
  }

  try {
    const promesas: Promise<any>[] = [peticionApi(`/inventario?sucursal_id=${sucursalSeleccionada}`)];

    if (permisos.puedeVerStockBajo) {
      promesas.push(peticionApi('/inventario/stock-bajo'));
    }

    const [inv, alertas = []] = await Promise.all(promesas);

    productosInventario = inv.map((item: any) => ({
      id: item.id,
      producto_id: item.producto_id,
      sucursal_id: item.sucursal_id,
      stock: Number(item.stock),
      stock_minimo: Number(item.stock_minimo),
      nombre: item.nombre || item.producto?.nombre || `Producto #${item.producto_id}`,
      precio_venta: Number(item.precio_venta || item.producto?.precio_venta || 0),
      codigo: item.codigo || item.producto?.codigo || '',
    }));

    alertasStockBajo = alertas.map((item: any) => ({
      id: item.id,
      producto_id: item.producto_id,
      codigo: item.codigo || '',
      nombre: item.producto_nombre || item.nombre || `Producto #${item.producto_id}`,
      sucursal_id: item.sucursal_id,
      sucursal_nombre: item.sucursal_nombre || `Sucursal #${item.sucursal_id}`,
      stock: Number(item.stock),
      stock_minimo: Number(item.stock_minimo),
      faltante: Number(item.faltante || Math.max(0, item.stock_minimo - item.stock)),
    }));

    const badgeStock = document.getElementById('badge-total-stock');
    if (badgeStock) badgeStock.textContent = `${productosInventario.length}`;

    const badgeAlertas = document.getElementById('badge-total-alertas');
    if (badgeAlertas) badgeAlertas.textContent = `${alertasStockBajo.length}`;

    renderizarContenido();
  } catch (err: any) {
    if (contenedor) {
      contenedor.innerHTML = `<p class="text-red-500 text-center py-12 col-span-full text-sm">${err.message || 'Error cargando datos de inventario'}</p>`;
    }
  }
}

function renderizarContenido() {
  const contenedor = document.getElementById('contenedor-vista-inventario');
  const permisos = obtenerPermisos();
  if (!contenedor) return;

  if (pestanaActiva === 'inventario' || !permisos.puedeVerStockBajo) {
    const filtrados = productosInventario.filter((p) =>
      p.nombre.toLowerCase().includes(filtroBusqueda) || p.codigo?.toLowerCase().includes(filtroBusqueda)
    );

    if (filtrados.length === 0) {
      contenedor.innerHTML = `<div class="bg-white p-8 rounded-2xl border border-slate-200 text-center col-span-full text-slate-400 text-sm">No se encontraron productos en esta sucursal.</div>`;
      return;
    }

    contenedor.innerHTML = filtrados
      .map((p) => {
        let estadoBadge = `<span class="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">Óptimo</span>`;
        let borde = 'border-slate-200';

        if (p.stock <= p.stock_minimo) {
          estadoBadge = `<span class="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded-full">Crítico</span>`;
          borde = 'border-red-300 bg-red-50/20';
        } else if (p.stock <= p.stock_minimo * 1.5) {
          estadoBadge = `<span class="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">Ajustado</span>`;
          borde = 'border-amber-300';
        }

        return `
          <div class="bg-white p-4 rounded-2xl shadow-sm border ${borde} flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-1 mb-1.5">
                <span class="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">${p.codigo || 'S/C'}</span>
                ${estadoBadge}
              </div>
              <h3 class="font-bold text-slate-800 text-sm leading-snug">${p.nombre}</h3>
              <p class="text-xs text-slate-500 mt-1">
                Precio Venta: <strong class="text-slate-800 font-extrabold">$${p.precio_venta.toFixed(2)}</strong>
              </p>
            </div>
            <div class="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <div>
                <span class="text-slate-500">Stock Actual:</span>
                <span class="font-black text-sm ml-1 ${p.stock <= p.stock_minimo ? 'text-red-600' : 'text-slate-800'}">${p.stock}</span>
              </div>
              <div class="text-right">
                <span class="text-slate-400 text-[11px]">Mínimo:</span>
                <span class="font-semibold text-slate-600 ml-0.5">${p.stock_minimo}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

  } else {
    // Pestaña de alertas (solo admin y bodeguero)
    const filtrados = alertasStockBajo.filter((a) =>
      a.nombre.toLowerCase().includes(filtroBusqueda) || a.codigo?.toLowerCase().includes(filtroBusqueda)
    );

    if (filtrados.length === 0) {
      contenedor.innerHTML = `
        <div class="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center col-span-full">
          <span class="text-3xl block mb-2">🎉</span>
          <p class="font-bold text-emerald-900 text-sm">¡Todo el inventario está en orden!</p>
          <p class="text-xs text-emerald-700 mt-1">Todas las sucursales tienen stock por encima del nivel mínimo.</p>
        </div>
      `;
      return;
    }

    contenedor.innerHTML = filtrados
      .map((item) => `
        <div class="bg-red-50 border border-red-200 p-4 rounded-2xl shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-1 mb-1">
              <span class="text-[10px] font-mono font-bold bg-red-100 text-red-800 px-1.5 py-0.5 rounded">${item.codigo || 'S/C'}</span>
              <span class="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase">Stock Bajo</span>
            </div>
            <h3 class="font-bold text-red-950 text-sm leading-snug">${item.nombre}</h3>
            <p class="text-xs text-slate-600 mt-1 flex items-center gap-1">🏢 <strong>${item.sucursal_nombre}</strong></p>
          </div>
          <div class="mt-3 pt-2.5 border-t border-red-200 flex items-center justify-between text-xs">
            <div>
              <span class="text-slate-500">Stock:</span>
              <span class="font-black text-red-700 text-sm ml-1">${item.stock}</span>
              <span class="text-[11px] text-slate-400">(Mín: ${item.stock_minimo})</span>
            </div>
            <div class="bg-red-200 text-red-900 text-[11px] font-bold px-2 py-0.5 rounded">
              Faltan: ${item.faltante}
            </div>
          </div>
        </div>
      `)
      .join('');
  }
}