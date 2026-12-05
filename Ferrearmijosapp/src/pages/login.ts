import { peticionApi, guardarSesion, API_URL } from "../services/api";
import { obtenerPermisos } from "../services/roles";
import { navegar } from "../main";

export function renderLogin(container: HTMLElement) {
  container.innerHTML = `
    <div class="min-h-screen bg-slate-100 flex flex-col justify-center items-center px-4 py-8">
      <div class="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        
       <!-- Header del Formulario -->
<div class="bg-gradient-to-r from-emerald-900 via-green-900 to-emerald-800 p-6 text-center text-white relative">
  
  <div class="w-16 h-16 bg-white rounded-2xl mx-auto flex items-center justify-center shadow-lg mb-3 overflow-hidden p-1.5">
    <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnJS2bIFBFN9nTvI6Q3RfqgZAlujinIzYEG5rmin9Z_d4rpRSu0hJscaA6&s=10"
      alt="Logo FerreArmijos"
      class="w-full h-full object-cover rounded-xl"
    />
  </div>

  <h1 class="text-2xl font-black tracking-wide">FerreArmijos</h1>

  <p class="text-xs text-emerald-200 mt-1 font-medium">
    Sistema Móvil de Facturación e Inventario
  </p>

  <div class="mt-2 text-[10px] bg-emerald-950/60 py-1 px-2.5 rounded-full inline-block text-emerald-300 border border-emerald-800/50">
    Conectado a: <span class="font-mono">${API_URL}</span>
  </div>

</div>

        <!-- Cuerpo del Formulario -->
        <form id="login-form" class="p-6 sm:p-8 space-y-4">
          <div id="login-error" class="hidden bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-xl flex items-start gap-2">
            <span class="text-base">⚠️</span>
            <span id="login-error-text"></span>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Correo Electrónico
            </label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">📧</span>
              <input 
                type="email" 
                id="login-email" 
                class="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition"
                placeholder="correo@ferrearmijos.com" 
                required 
              />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Contraseña
            </label>
            <div class="relative">
              <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">🔒</span>
              <input 
                type="password" 
                id="login-password" 
                class="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:bg-white transition"
                placeholder="••••••••" 
                required 
              />
            </div>
          </div>

          <button 
            type="submit" 
            id="btn-login-submit"
            class="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-xl shadow-md transition active:scale-[0.99] flex justify-center items-center gap-2 cursor-pointer"
          >
            <span>Ingresar al Sistema</span>
            <span>➔</span>
          </button>

          <!-- Acceso rápido para pruebas de roles -->
          <div class="pt-3 border-t border-slate-100">
            <p class="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 text-center">Acceso rápido de prueba por Rol:</p>
            <div class="grid grid-cols-3 gap-2">
              <button 
                type="button" 
                id="btn-fill-admin" 
                class="py-2 px-2 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 rounded-xl text-[11px] font-bold transition flex flex-col items-center justify-center gap-0.5"
                title="Administrador (Acceso total)"
              >
                <span>👑</span>
                <span>Admin</span>
              </button>
              <button 
                type="button" 
                id="btn-fill-vendedor" 
                class="py-2 px-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 rounded-xl text-[11px] font-bold transition flex flex-col items-center justify-center gap-0.5"
                title="Vendedor (Ventas y su propio historial)"
              >
                <span>💼</span>
                <span>Vendedor</span>
              </button>
              <button 
                type="button" 
                id="btn-fill-bodeguero" 
                class="py-2 px-2 bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-900 rounded-xl text-[11px] font-bold transition flex flex-col items-center justify-center gap-0.5"
                title="Bodeguero (Inventario y alertas críticas)"
              >
                <span>📦</span>
                <span>Bodeguero</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      <p class="text-xs text-slate-400 text-center mt-6">
        Carrera de Tecnologías de la Información • UTMACH
      </p>
    </div>
  `;

  const form = document.getElementById("login-form") as HTMLFormElement;
  const emailInput = document.getElementById("login-email") as HTMLInputElement;
  const passwordInput = document.getElementById(
    "login-password",
  ) as HTMLInputElement;
  const errorDiv = document.getElementById("login-error")!;
  const errorText = document.getElementById("login-error-text")!;
  const btnSubmit = document.getElementById(
    "btn-login-submit",
  ) as HTMLButtonElement;

  document.getElementById("btn-fill-admin")?.addEventListener("click", () => {
    emailInput.value = "admin@ferrearmijos.com";
    passwordInput.value = "admin123";
    errorDiv.classList.add("hidden");
  });

  document
    .getElementById("btn-fill-vendedor")
    ?.addEventListener("click", () => {
      emailInput.value = "vendedor@ferrearmijos.com";
      passwordInput.value = "vendedor123";
      errorDiv.classList.add("hidden");
    });

  document
    .getElementById("btn-fill-bodeguero")
    ?.addEventListener("click", () => {
      emailInput.value = "bodeguero@ferrearmijos.com";
      passwordInput.value = "bodeguero123";
      errorDiv.classList.add("hidden");
    });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorDiv.classList.add("hidden");
    btnSubmit.disabled = true;
    btnSubmit.innerHTML = `<span>Iniciando sesión...</span>`;

    try {
      const email = emailInput.value.trim();
      const password = passwordInput.value;

      const res = await peticionApi("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      guardarSesion(res.token, res.usuario);
      const permisos = obtenerPermisos();
      navegar(permisos.vistaDefault);
    } catch (err: any) {
      errorText.textContent = err.message || "Error al iniciar sesión";
      errorDiv.classList.remove("hidden");
    } finally {
      btnSubmit.disabled = false;
      btnSubmit.innerHTML = `<span>Ingresar al Sistema</span> <span>➔</span>`;
    }
  });
}