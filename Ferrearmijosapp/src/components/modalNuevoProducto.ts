import { peticionApi } from '../services/api';
import type { Sucursal } from '../types/types';

export function crearHtmlModalNuevoProducto(): string {
  return `
    <!-- Modal para Insertar Nuevo Producto -->
    <div id="modal-nuevo-producto" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm hidden animate-fadeIn">
      <div class="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden max-h-[92vh] flex flex-col">
        
        <!-- Header del Modal -->
        <div class="bg-gradient-to-r from-emerald-900 via-green-900 to-emerald-800 text-white p-4 sm:p-5 flex justify-between items-center">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-xl bg-orange-500 text-emerald-950 flex items-center justify-center font-black text-lg">➕</span>
            <div>
              <h2 class="text-base sm:text-lg font-black leading-tight">Registrar Nuevo Producto</h2>
              <p class="text-[11px] text-emerald-200">Se agregará al catálogo y al inventario de PostgreSQL</p>
            </div>
          </div>
          <button id="btn-cerrar-modal" class="text-emerald-200 hover:text-white p-1 text-xl font-bold leading-none">&times;</button>
        </div>

        <!-- Formulario -->
        <form id="form-nuevo-producto" class="p-4 sm:p-6 overflow-y-auto space-y-3.5 flex-1 text-xs sm:text-sm">
          
          <div id="modal-producto-error" class="bg-red-50 border border-red-200 text-red-700 p-2.5 rounded-xl text-xs hidden"></div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-700 uppercase tracking-wider text-[11px] mb-1">
                Código del Producto *
              </label>
              <input 
                type="text" 
                id="nuevo-prod-codigo" 
                class="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-xs sm:text-sm font-mono font-bold focus:ring-2 focus:ring-emerald-600 focus:outline-none" 
                placeholder="PROD-001" 
                required 
              />
            </div>

            <div>
              <label class="block font-bold text-slate-700 uppercase tracking-wider text-[11px] mb-1">
                Categoría *
              </label>
              <select 
                id="nuevo-prod-categoria" 
                class="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              >
                <option value="1">Herramientas</option>
                <option value="2">Construcción</option>
                <option value="3">Fijación</option>
                <option value="4">Pinturas</option>
                <option value="5">Plomería</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block font-bold text-slate-700 uppercase tracking-wider text-[11px] mb-1">
              Nombre del Producto *
            </label>
            <input 
              type="text" 
              id="nuevo-prod-nombre" 
              class="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-none" 
              placeholder="Ej. Taladro Percutor 1/2 pulgada" 
              required 
            />
          </div>

          <div>
            <label class="block font-bold text-slate-700 uppercase tracking-wider text-[11px] mb-1">
              Descripción (Opcional)
            </label>
            <input 
              type="text" 
              id="nuevo-prod-descripcion" 
              class="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-none" 
              placeholder="Ej. Potencia 650W, velocidad variable" 
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-700 uppercase tracking-wider text-[11px] mb-1">
                Precio Compra ($)
              </label>
              <input 
                type="number" 
                step="0.01" 
                min="0" 
                id="nuevo-prod-precio-compra" 
                class="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-none" 
                placeholder="0.00" 
              />
            </div>

            <div>
              <label class="block font-bold text-slate-700 uppercase tracking-wider text-[11px] mb-1">
                Precio Venta ($) *
              </label>
              <input 
                type="number" 
                step="0.01" 
                min="0.01" 
                id="nuevo-prod-precio-venta" 
                class="w-full bg-slate-50 border border-emerald-300 font-bold text-emerald-700 px-3 py-2 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-none" 
                placeholder="0.00" 
                required 
              />
            </div>
          </div>

          <!-- Sucursal y Stock Inicial -->
          <div class="bg-emerald-50/50 p-3 rounded-2xl border border-emerald-100 space-y-2.5">
            <span class="text-[11px] font-black uppercase text-emerald-900 block">
              📦 Inventario Inicial
            </span>

            <div>
              <label class="block font-semibold text-slate-700 text-[11px] mb-1">
                Asignar Stock a Sucursal:
              </label>
              <select 
                id="nuevo-prod-sucursal" 
                class="w-full bg-white border border-slate-300 px-3 py-1.5 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              >
                <option value="">Todas las sucursales</option>
              </select>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold text-slate-700 text-[11px] mb-1">
                  Stock Inicial (Unidades) *
                </label>
                <input 
                  type="number" 
                  min="0" 
                  id="nuevo-prod-stock" 
                  value="15" 
                  class="w-full bg-white border border-slate-300 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold focus:ring-2 focus:ring-emerald-600 focus:outline-none" 
                  required 
                />
              </div>

              <div>
                <label class="block font-semibold text-slate-700 text-[11px] mb-1">
                  Stock Mínimo (Alerta) *
                </label>
                <input 
                  type="number" 
                  min="1" 
                  id="nuevo-prod-stock-minimo" 
                  value="5" 
                  class="w-full bg-white border border-slate-300 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold focus:ring-2 focus:ring-emerald-600 focus:outline-none" 
                  required 
                />
              </div>
            </div>
          </div>

          <!-- Botones de Acción -->
          <div class="flex items-center gap-3 pt-2">
            <button 
              type="button" 
              id="btn-cancelar-modal" 
              class="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl font-bold text-xs transition"
            >
              Cancelar
            </button>

            <button 
              type="submit" 
              id="btn-guardar-producto" 
              class="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white py-2.5 rounded-xl font-bold text-xs shadow-md transition active:scale-[0.99] flex justify-center items-center gap-1.5"
            >
              <span>Guardar Producto</span>
              <span>💾</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  `;
}

export function iniciarModalNuevoProducto(onProductoCreado: () => Promise<void>) {
  const modal = document.getElementById('modal-nuevo-producto')!;
  const btnCerrar = document.getElementById('btn-cerrar-modal')!;
  const btnCancelar = document.getElementById('btn-cancelar-modal')!;
  const form = document.getElementById('form-nuevo-producto') as HTMLFormElement;
  const selectCategoria = document.getElementById('nuevo-prod-categoria') as HTMLSelectElement;
  const selectSucursal = document.getElementById('nuevo-prod-sucursal') as HTMLSelectElement;
  const errorDiv = document.getElementById('modal-producto-error')!;
  const btnGuardar = document.getElementById('btn-guardar-producto') as HTMLButtonElement;

  // Cargar categorías y sucursales en los selects
  async function cargarSelects() {
    try {
      const [categorias, sucursales] = await Promise.all([
        peticionApi('/categorias').catch(() => []),
        peticionApi('/sucursales').catch(() => []),
      ]);

      if (categorias.length > 0) {
        selectCategoria.innerHTML = categorias
          .map((c: any) => `<option value="${c.id}">${c.nombre}</option>`)
          .join('');
      }

      if (sucursales.length > 0) {
        selectSucursal.innerHTML = `
          <option value="">Todas las sucursales</option>
          ${sucursales.map((s: Sucursal) => `<option value="${s.id}">${s.nombre}</option>`).join('')}
        `;
      }
    } catch (e) {
      console.warn('No se pudieron precargar selects del modal:', e);
    }
  }

  cargarSelects();

  function abrirModal(sucursalDefectoId?: number) {
    form.reset();
    errorDiv.classList.add('hidden');
    // Generar código único aleatorio
    const randomCode = `PROD-${Math.floor(100 + Math.random() * 900)}`;
    (document.getElementById('nuevo-prod-codigo') as HTMLInputElement).value = randomCode;
    (document.getElementById('nuevo-prod-stock') as HTMLInputElement).value = '20';
    (document.getElementById('nuevo-prod-stock-minimo') as HTMLInputElement).value = '5';

    if (sucursalDefectoId) {
      selectSucursal.value = String(sucursalDefectoId);
    }

    modal.classList.remove('hidden');
  }

  function cerrarModal() {
    modal.classList.add('hidden');
  }

  btnCerrar.addEventListener('click', cerrarModal);
  btnCancelar.addEventListener('click', cerrarModal);

  // Cerrar al dar click fuera del modal
  modal.addEventListener('click', (e) => {
    if (e.target === modal) cerrarModal();
  });

  // Guardar producto
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorDiv.classList.add('hidden');

    const codigo = (document.getElementById('nuevo-prod-codigo') as HTMLInputElement).value.trim();
    const nombre = (document.getElementById('nuevo-prod-nombre') as HTMLInputElement).value.trim();
    const descripcion = (document.getElementById('nuevo-prod-descripcion') as HTMLInputElement).value.trim();
    const categoria_id = Number(selectCategoria.value);
    const precio_compra = Number((document.getElementById('nuevo-prod-precio-compra') as HTMLInputElement).value) || 0;
    const precio_venta = Number((document.getElementById('nuevo-prod-precio-venta') as HTMLInputElement).value);
    const stock = Number((document.getElementById('nuevo-prod-stock') as HTMLInputElement).value);
    const stock_minimo = Number((document.getElementById('nuevo-prod-stock-minimo') as HTMLInputElement).value);
    const sucursal_id = selectSucursal.value ? Number(selectSucursal.value) : undefined;

    if (!nombre) {
      errorDiv.textContent = 'El nombre del producto es obligatorio.';
      errorDiv.classList.remove('hidden');
      return;
    }
    if (!precio_venta || precio_venta <= 0) {
      errorDiv.textContent = 'El precio de venta debe ser un número mayor a 0.';
      errorDiv.classList.remove('hidden');
      return;
    }

    btnGuardar.disabled = true;
    btnGuardar.innerHTML = `<span>Guardando en BD...</span>`;

    try {
      await peticionApi('/productos', {
        method: 'POST',
        body: JSON.stringify({
          codigo,
          nombre,
          descripcion,
          categoria_id,
          precio_compra,
          precio_venta,
          stock,
          stock_minimo,
          sucursal_id,
        }),
      });

      alert(`🎉 ¡Producto "${nombre}" registrado exitosamente en la base de datos!`);
      cerrarModal();
      await onProductoCreado();
    } catch (err: any) {
      errorDiv.textContent = err.message || 'Error al guardar el producto en el servidor.';
      errorDiv.classList.remove('hidden');
    } finally {
      btnGuardar.disabled = false;
      btnGuardar.innerHTML = `<span>Guardar Producto</span> <span>💾</span>`;
    }
  });

  return { abrirModal, cerrarModal };
}