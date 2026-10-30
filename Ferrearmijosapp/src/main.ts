import { renderLogin } from './pages/login';
import { renderVentas } from './pages/ventas';
import { renderHistorial } from './pages/historial';
import { renderProductos } from './pages/productos';
import { renderUsuarios } from './pages/usuarios';
import { cerrarSesion } from './services/api';
import { obtenerPermisos } from './services/roles';
import type { Vista } from './services/roles';

export function navegar(vista: Vista) {
  const app = document.getElementById('app');
  if (!app) return;

  const token = localStorage.getItem('token');
  if (!token && vista !== 'login') {
    renderLogin(app);
    return;
  }

  const permisos = obtenerPermisos();

  if (token && vista === 'login') {
    navegar(permisos.vistaDefault);
    return;
  }

  // Validación de seguridad de roles en el frontend
  if (token && vista !== 'login') {
    if (vista === 'ventas' && !permisos.verNavVentas) {
      navegar(permisos.vistaDefault);
      return;
    }
    if (vista === 'historial' && !permisos.verNavHistorial) {
      navegar(permisos.vistaDefault);
      return;
    }
    if (vista === 'productos' && !permisos.verNavProductos) {
      navegar(permisos.vistaDefault);
      return;
    }
    if (vista === 'usuarios' && !permisos.verNavUsuarios) {
      navegar(permisos.vistaDefault);
      return;
    }
  }

  // Scroll arriba en cada cambio de vista
  window.scrollTo({ top: 0, behavior: 'smooth' });

  switch (vista) {
    case 'login':
      renderLogin(app);
      break;
    case 'ventas':
      renderVentas(app);
      break;
    case 'historial':
      renderHistorial(app);
      break;
    case 'productos':
      renderProductos(app);
      break;
    case 'usuarios':
      renderUsuarios(app);
      break;
  }
}

// Exponer funciones globales para interacción HTML / callbacks
(window as any).cambiarVista = navegar;
(window as any).cerrarSesion = () => {
  cerrarSesion();
  navegar('login');
};

document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('token');
  if (token) {
    const permisos = obtenerPermisos();
    navegar(permisos.vistaDefault);
  } else {
    navegar('login');
  }
});
