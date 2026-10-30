import { peticionApi } from '../services/api';
import { crearNavbar } from '../components/navbar';
import { obtenerPermisos } from '../services/roles';

interface UsuarioLista {
  id: number;
  nombre: string;
  email: string;
  rol_id: number;
  sucursal_id?: number;
  activo: boolean;
}

interface SucursalOpt {
  id: number;
  nombre: string;
}

const ROL_LABELS: Record<number, { texto: string; color: string; icono: string }> = {
  1: { texto: 'Administrador', color: 'bg-amber-100 text-amber-900 border-amber-300',  icono: '👑' },
  2: { texto: 'Vendedor',      color: 'bg-blue-100 text-blue-900 border-blue-300',     icono: '💼' },
  3: { texto: 'Bodeguero',     color: 'bg-emerald-100 text-emerald-900 border-emerald-300', icono: '📦' },
};

let usuarios: UsuarioLista[] = [];
let sucursales: SucursalOpt[] = [];
let mostrarFormulario = false;

export async function renderUsuarios(container: HTMLElement) {
  const permisos = obtenerPermisos();

  // Acceso denegado si el usuario no tiene permiso
  if (!permisos.puedeGestionarUsuarios) {
    container.innerHTML = `
      <div class="min-h-screen bg-slate-100 flex flex-col pb-20 md:pb-6">
        ${crearNavbar('usuarios')}
        <main class="flex-1 flex items-center justify-center">
          <div class="text-center p-8">
            <span class="text-5xl block mb-3">🔒</span>
            <h2 class="text-xl font-black text-slate-700">Acceso Restringido</h2>
            <p class="text-slate-500 text-sm mt-2">No tienes permiso para gestionar usuarios.</p>
          </div>
        </main>
      </div>
    `;
    return;
  }

  renderPagina(container);
  await cargarDatos();
}

function renderPagina(container: HTMLElement) {
  container.innerHTML = `
    <div class="min-h-screen bg-slate-100 flex flex-col pb-20 md:pb-6">
      ${crearNavbar('usuarios')}

      <main class="max-w-5xl mx-auto w-full px-3 sm:px-6 py-4 flex-1">

        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-black text-slate-800 flex items-center gap-2">
              <span>👥</span> Gestión de Empleados
            </h1>
            <p class="text-xs text-slate-500">Administra las cuentas de acceso del sistema.</p>
          </div>

          <button
            id="btn-toggle-form"
            class="bg-blue-700 hover:bg-blue-800 active:scale-95 text-white text-sm font-bold px-4 py-2 rounded-xl shadow-sm transition flex items-center gap-2"
          >
            <span id="icon-toggle-form">➕</span>
            <span id="texto-toggle-form">Nuevo Empleado</span>
          </button>
        </div>

        <!-- Formulario de Nuevo Usuario (inicialmente oculto) -->
        <div id="panel-form-usuario" class="hidden mb-4">
          <div class="bg-white rounded-2xl shadow-sm border border-blue-200 p-5">
            <h2 class="font-black text-slate-800 text-base mb-3 flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-blue-700 text-white flex items-center justify-center text-sm">➕</span>
              Registrar Nuevo Empleado
            </h2>

            <div id="form-usuario-error" class="bg-red-50 border border-red-200 text-red-700 p-2.5 rounded-xl text-xs mb-3 hidden"></div>

            <form id="form-nuevo-usuario" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">

              <div>
                <label class="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Nombre Completo *</label>
                <input
                  type="text"
                  id="usr-nombre"
                  class="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  placeholder="Ej. Juan Pérez"
                  required
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Correo Electrónico *</label>
                <input
                  type="email"
                  id="usr-email"
                  class="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  placeholder="correo@empresa.com"
                  required
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Contraseña *</label>
                <input
                  type="password"
                  id="usr-password"
                  class="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  placeholder="Mínimo 6 caracteres"
                  minlength="6"
                  required
                />
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Rol *</label>
                <select
                  id="usr-rol"
                  class="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                >
                  <option value="2">💼 Vendedor</option>
                  <option value="3">📦 Bodeguero</option>
                  <option value="1">👑 Administrador</option>
                </select>
              </div>

              <div class="sm:col-span-2">
                <label class="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Sucursal Asignada</label>
                <select
                  id="usr-sucursal"
                  class="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                >
                  <option value="">Sin sucursal específica</option>
                </select>
              </div>

              <div class="sm:col-span-2 flex gap-3 pt-1">
                <button
                  type="button"
                  id="btn-cancelar-form"
                  class="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl font-bold text-sm transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  id="btn-guardar-usuario"
                  class="flex-1 bg-blue-700 hover:bg-blue-800 text-white py-2.5 rounded-xl font-bold text-sm shadow-md transition active:scale-[0.99] flex justify-center items-center gap-2"
                >
                  <span>Guardar Empleado</span>
                  <span>💾</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- Tabla / Lista de usuarios -->
        <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div class="flex items-center justify-between px-4 py-3 border-b border-slate-100">
            <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Empleados registrados</span>
            <span id="badge-total-usuarios" class="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-semibold">0 usuarios</span>
          </div>
          <div id="lista-usuarios" class="p-4">
            <p class="text-slate-400 text-center py-10 text-sm">Cargando empleados...</p>
          </div>
        </div>

      </main>
    </div>
  `;

  // Eventos del panel de formulario
  const btnToggle = document.getElementById('btn-toggle-form')!;
  const panelForm = document.getElementById('panel-form-usuario')!;
  const btnCancelar = document.getElementById('btn-cancelar-form')!;

  btnToggle.addEventListener('click', () => {
    mostrarFormulario = !mostrarFormulario;
    panelForm.classList.toggle('hidden', !mostrarFormulario);
    document.getElementById('icon-toggle-form')!.textContent = mostrarFormulario ? '✕' : '➕';
    document.getElementById('texto-toggle-form')!.textContent = mostrarFormulario ? 'Cancelar' : 'Nuevo Empleado';
  });

  btnCancelar.addEventListener('click', () => {
    mostrarFormulario = false;
    panelForm.classList.add('hidden');
    document.getElementById('icon-toggle-form')!.textContent = '➕';
    document.getElementById('texto-toggle-form')!.textContent = 'Nuevo Empleado';
  });

  const form = document.getElementById('form-nuevo-usuario') as HTMLFormElement;
  form.addEventListener('submit', manejarCrearUsuario);
}

async function cargarDatos() {
  try {
    const [usuariosResp, sucursalesResp] = await Promise.all([
      peticionApi('/usuarios'),
      peticionApi('/sucursales'),
    ]);

    usuarios = usuariosResp;
    sucursales = sucursalesResp;

    // Rellenar select de sucursales en el formulario
    const selectSuc = document.getElementById('usr-sucursal') as HTMLSelectElement;
    if (selectSuc && sucursales.length > 0) {
      selectSuc.innerHTML = `
        <option value="">Sin sucursal específica</option>
        ${sucursales.map((s) => `<option value="${s.id}">${s.nombre}</option>`).join('')}
      `;
    }

    renderizarTablaUsuarios();
  } catch (err: any) {
    const lista = document.getElementById('lista-usuarios');
    if (lista) {
      lista.innerHTML = `<p class="text-red-500 text-center py-8 text-sm">${err.message || 'Error al cargar empleados'}</p>`;
    }
  }
}

function renderizarTablaUsuarios() {
  const lista = document.getElementById('lista-usuarios')!;
  const badge = document.getElementById('badge-total-usuarios');
  if (badge) badge.textContent = `${usuarios.length} usuarios`;

  if (usuarios.length === 0) {
    lista.innerHTML = `
      <div class="text-center py-12 text-slate-400">
        <span class="text-4xl block mb-2">👤</span>
        <p class="text-sm font-semibold">No hay empleados registrados.</p>
        <p class="text-xs mt-1">Usa el botón "Nuevo Empleado" para agregar uno.</p>
      </div>
    `;
    return;
  }

  lista.innerHTML = `
    <div class="space-y-2">
      ${usuarios.map((u) => {
        const rol = ROL_LABELS[u.rol_id] ?? { texto: 'Desconocido', color: 'bg-slate-100 text-slate-700 border-slate-300', icono: '❓' };
        const sucursal = sucursales.find((s) => s.id === u.sucursal_id);
        return `
          <div class="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-slate-50 transition">
            <!-- Avatar -->
            <div class="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-lg flex-shrink-0">
              ${u.nombre.charAt(0).toUpperCase()}
            </div>

            <!-- Info -->
            <div class="flex-1 min-w-0">
              <p class="font-bold text-slate-800 text-sm truncate">${u.nombre}</p>
              <p class="text-xs text-slate-500 truncate">${u.email}</p>
              ${sucursal ? `<p class="text-[11px] text-slate-400 mt-0.5">🏢 ${sucursal.nombre}</p>` : ''}
            </div>

            <!-- Badge de rol -->
            <div class="flex flex-col items-end gap-1.5 flex-shrink-0">
              <span class="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full border ${rol.color}">
                ${rol.icono} ${rol.texto}
              </span>
              <span class="text-[10px] font-semibold ${u.activo ? 'text-emerald-600' : 'text-slate-400'}">
                ${u.activo ? '● Activo' : '○ Inactivo'}
              </span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

async function manejarCrearUsuario(e: Event) {
  e.preventDefault();

  const errorDiv = document.getElementById('form-usuario-error')!;
  const btnGuardar = document.getElementById('btn-guardar-usuario') as HTMLButtonElement;

  const nombre     = (document.getElementById('usr-nombre')   as HTMLInputElement).value.trim();
  const email      = (document.getElementById('usr-email')    as HTMLInputElement).value.trim();
  const password   = (document.getElementById('usr-password') as HTMLInputElement).value;
  const rol_id     = Number((document.getElementById('usr-rol')      as HTMLSelectElement).value);
  const sucursal_id = (document.getElementById('usr-sucursal') as HTMLSelectElement).value
    ? Number((document.getElementById('usr-sucursal') as HTMLSelectElement).value)
    : undefined;

  errorDiv.classList.add('hidden');

  if (!nombre || !email || !password) {
    errorDiv.textContent = 'Todos los campos obligatorios deben completarse.';
    errorDiv.classList.remove('hidden');
    return;
  }

  btnGuardar.disabled = true;
  btnGuardar.innerHTML = '<span>Guardando...</span>';

  try {
    await peticionApi('/usuarios', {
      method: 'POST',
      body: JSON.stringify({ nombre, email, password, rol_id, sucursal_id }),
    });

    alert(`✅ Empleado "${nombre}" registrado correctamente.`);
    (document.getElementById('form-nuevo-usuario') as HTMLFormElement).reset();

    // Ocultar formulario
    mostrarFormulario = false;
    document.getElementById('panel-form-usuario')!.classList.add('hidden');
    document.getElementById('icon-toggle-form')!.textContent = '➕';
    document.getElementById('texto-toggle-form')!.textContent = 'Nuevo Empleado';

    // Recargar lista
    await cargarDatos();
  } catch (err: any) {
    errorDiv.textContent = err.message || 'Error al guardar el empleado.';
    errorDiv.classList.remove('hidden');
  } finally {
    btnGuardar.disabled = false;
    btnGuardar.innerHTML = '<span>Guardar Empleado</span> <span>💾</span>';
  }
}
