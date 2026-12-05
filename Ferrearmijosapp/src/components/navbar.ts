import { obtenerUsuarioActual } from '../services/api';
import { obtenerPermisos } from '../services/roles';
import type { Vista } from '../services/roles';

export function crearNavbar(vistaActiva: Vista): string {
  const usuario = obtenerUsuarioActual();
  const permisos = obtenerPermisos();
  const nombreUsuario = usuario ? usuario.nombre : 'Usuario';

  // ── Helper: un botón de nav (top bar desktop)
  const btnNav = (vista: Vista, icono: string, texto: string, habilitado: boolean) =>
    habilitado
      ? `<button 
          onclick="window.cambiarVista('${vista}')" 
          class="px-4 py-1.5 rounded-lg transition flex items-center gap-2 ${
            vistaActiva === vista
              ? 'bg-orange-500 text-emerald-950 font-bold shadow'
              : 'text-emerald-100 hover:bg-emerald-800/50'
          }"
        >
          ${icono} ${texto}
        </button>`
      : '';

  // ── Helper: un botón de nav (bottom bar móvil)
  const btnMobile = (vista: Vista, icono: string, texto: string, habilitado: boolean) =>
    habilitado
      ? `<button 
          onclick="window.cambiarVista('${vista}')" 
          class="flex flex-col items-center flex-1 py-1 transition ${
            vistaActiva === vista ? 'text-emerald-700 font-bold' : 'text-gray-500 hover:text-gray-800'
          }"
        >
          <span class="text-xl">${icono}</span>
          <span class="text-[11px] mt-0.5">${texto}</span>
        </button>`
      : '';

  return `
    <!-- Barra Superior -->
    <header class="bg-gradient-to-r from-emerald-900 via-green-900 to-emerald-800 text-white shadow-lg sticky top-0 z-30">
      <div class="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <div class="flex items-center space-x-2.5">
          <div class="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center shadow text-emerald-950 font-black text-xl">
            🔨
          </div>
          <div>
            <span class="font-extrabold text-lg sm:text-xl tracking-wide block leading-tight">FerreArmijos</span>
            <span class="text-[11px] text-emerald-200 block font-medium">App Móvil de Gestión</span>
          </div>
        </div>

        <div class="flex items-center space-x-3">
          <!-- Chip de rol -->
          <div class="hidden sm:flex flex-col text-right">
            <span class="text-xs font-semibold text-white leading-tight">${nombreUsuario}</span>
            <span class="text-[10px] mt-0.5">
              <span class="inline-flex items-center gap-1 ${permisos.colorRol} text-[10px] font-bold px-2 py-0.5 rounded-full">
                ${permisos.iconoRol} ${permisos.etiquetaRol}
              </span>
            </span>
          </div>

          <button 
            onclick="window.cerrarSesion()" 
            class="bg-red-500/20 hover:bg-red-500/30 text-red-200 border border-red-400/40 px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition active:scale-95"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
            </svg>
            <span class="hidden sm:inline">Salir</span>
          </button>
        </div>
      </div>

      <!-- Nav Desktop -->
      <nav class="hidden md:flex border-t border-emerald-800/60 bg-emerald-950/40 px-4 py-1.5 justify-center gap-4 text-sm font-medium">
        ${btnNav('ventas',    '🛒', 'Nueva Venta',      permisos.verNavVentas)}
        ${btnNav('productos', '📦', 'Inventario',        permisos.verNavProductos)}
        ${btnNav('historial', '📋', 'Historial de Ventas',permisos.verNavHistorial)}
        ${btnNav('usuarios',  '👥', 'Gestión de Usuarios',permisos.verNavUsuarios)}
      </nav>
    </header>

    <!-- Bottom Nav Móvil (solo pestañas habilitadas para el rol) -->
    <nav class="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-40 py-1.5 px-3 flex justify-around items-center">
      ${btnMobile('ventas',    '🛒', 'Venta',    permisos.verNavVentas)}
      ${btnMobile('productos', '📦', 'Inventario',permisos.verNavProductos)}
      ${btnMobile('historial', '📋', 'Historial', permisos.verNavHistorial)}
      ${btnMobile('usuarios',  '👥', 'Usuarios',  permisos.verNavUsuarios)}
    </nav>
  `;
}