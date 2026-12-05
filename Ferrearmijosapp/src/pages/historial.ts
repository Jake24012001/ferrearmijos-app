import { peticionApi } from '../services/api';
import { crearNavbar } from '../components/navbar';
import type { Pedido } from '../types/types';

export async function renderHistorial(container: HTMLElement) {
  container.innerHTML = `
    <div class="min-h-screen bg-slate-100 flex flex-col pb-20 md:pb-6">
      ${crearNavbar('historial')}

      <main class="max-w-6xl mx-auto w-full px-3 sm:px-6 py-4 flex-1">
        
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-slate-800 flex items-center gap-2">
              <span>📋</span> Historial de Ventas / Pedidos
            </h1>
            <p class="text-xs text-slate-500">Registro histórico de transacciones facturadas en todas las sucursales.</p>
          </div>

          <button 
            id="btn-refrescar-historial"
            class="self-start sm:self-auto bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm transition flex items-center gap-1.5 active:scale-95"
          >
            <span>🔄</span> Refrescar
          </button>
        </div>

        <!-- Tarjetas de resumen -->
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
          <div class="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
            <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Total Pedidos</span>
            <span id="stat-total-pedidos" class="text-xl font-black text-slate-800">0</span>
          </div>

          <div class="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
            <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Monto Total Facturado</span>
            <span id="stat-total-monto" class="text-xl font-black text-emerald-600">$0.00</span>
          </div>

          <div class="col-span-2 sm:col-span-1 bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
            <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Estado de Facturación</span>
            <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full inline-block">100% Pagados</span>
          </div>
        </div>

        <!-- Lista de Pedidos en formato móvil (Cards) -->
        <div id="lista-pedidos-historial" class="space-y-3">
          <p class="text-slate-400 text-center py-12 text-sm">Cargando pedidos...</p>
        </div>

      </main>
    </div>
  `;

  document.getElementById('btn-refrescar-historial')?.addEventListener('click', cargarPedidos);
  await cargarPedidos();
}

async function cargarPedidos() {
  const contenedor = document.getElementById('lista-pedidos-historial')!;
  const statTotal = document.getElementById('stat-total-pedidos');
  const statMonto = document.getElementById('stat-total-monto');

  contenedor.innerHTML = `<p class="text-slate-400 text-center py-12 text-sm">Cargando pedidos...</p>`;

  try {
    const pedidos: Pedido[] = await peticionApi('/ventas');

    if (statTotal) statTotal.textContent = `${pedidos.length}`;

    if (pedidos.length === 0) {
      contenedor.innerHTML = `
        <div class="bg-white p-10 rounded-2xl border border-slate-200 text-center text-slate-400">
          <span class="text-4xl block mb-2">🧾</span>
          <p class="font-bold text-slate-700 text-sm">Aún no hay pedidos registrados.</p>
          <p class="text-xs text-slate-400 mt-1">Realiza tu primera venta desde la pestaña "Venta".</p>
        </div>
      `;
      if (statMonto) statMonto.textContent = '$0.00';
      return;
    }

    let sumaMonto = 0;

    contenedor.innerHTML = pedidos
      .map((p) => {
        const total = Number(p.total) || 0;
        sumaMonto += total;

        const subtotal = Number(p.subtotal) || 0;
        const iva = Number(p.iva) || 0;
        const fecha = new Date(p.created_at);
        const fechaFormateada = isNaN(fecha.getTime())
          ? 'Fecha no disponible'
          : fecha.toLocaleDateString('es-EC', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

        const metodoPagoIconos: Record<string, string> = {
          efectivo: '💵 Efectivo',
          transferencia: '📱 Transferencia',
          tarjeta: '💳 Tarjeta',
          credito: '📝 Crédito',
        };

        const iconoMetodo = metodoPagoIconos[p.metodo_pago] || p.metodo_pago;

        return `
          <div class="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="font-black text-emerald-900 text-sm sm:text-base font-mono">Pedido #${p.id}</span>
                <span class="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full capitalize">
                  ${p.estado || 'Pagado'}
                </span>
                <span class="text-xs text-slate-400 font-medium">| ${fechaFormateada}</span>
              </div>

              <div class="text-xs text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5">
                <span>👤 Cliente: <strong class="text-slate-800">${p.cliente?.nombre || 'Consumidor Final'}</strong></span>
                <span>🏢 Sucursal: <strong class="text-slate-800">${p.sucursal?.nombre || 'Matriz'}</strong></span>
                <span class="bg-slate-100 px-2 py-0.5 rounded text-[11px] font-semibold text-slate-700">${iconoMetodo}</span>
              </div>
            </div>

            <div class="flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
              <span class="text-[11px] text-slate-400">Total Factura:</span>
              <span class="text-lg sm:text-xl font-black text-emerald-600">$${total.toFixed(2)}</span>
              <span class="text-[10px] text-slate-400 hidden sm:block">Sub: $${subtotal.toFixed(2)} + IVA: $${iva.toFixed(2)}</span>
            </div>
          </div>
        `;
      })
      .join('');

    if (statMonto) statMonto.textContent = `$${sumaMonto.toFixed(2)}`;
  } catch (err: any) {
    contenedor.innerHTML = `<p class="text-red-500 text-center py-12 text-sm">${err.message || 'Error al cargar el historial'}</p>`;
  }
}