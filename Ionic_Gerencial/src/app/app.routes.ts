import type { Routes } from '@angular/router';
import { authGuard, guestGuard, roleGuard } from './Guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./Paginas/Autenticacion/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'acceso-denegado',
    loadComponent: () => import('./Paginas/Autenticacion/acceso-denegado/acceso-denegado.component').then((m) => m.AccesoDenegadoComponent),
  },
  {
    path: 'home',
    canActivate: [authGuard],
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'usuarios',
    canActivate: [roleGuard(1)],
    loadComponent: () => import('./Modulos/usuarios/usuarios.page').then((m) => m.UsuariosPage),
  },
  {
    path: 'productos',
    canActivate: [roleGuard(1, 3)],
    loadComponent: () => import('./Modulos/productos/productos.page').then((m) => m.ProductosPage),
  },
  {
    path: 'inventario',
    canActivate: [roleGuard(1, 3)],
    loadComponent: () => import('./Modulos/inventario/inventario.page').then((m) => m.InventarioPage),
  },
  {
    path: 'ventas',
    canActivate: [roleGuard(1, 2)],
    loadComponent: () => import('./Modulos/ventas/ventas.page').then((m) => m.VentasPage),
  },
  {
    path: 'clientes',
    canActivate: [roleGuard(1, 2)],
    loadComponent: () => import('./Modulos/clientes/clientes.page').then((m) => m.ClientesPage),
  },
  {
    path: 'sucursales',
    canActivate: [roleGuard(1)],
    loadComponent: () => import('./Modulos/sucursales/sucursales.page').then((m) => m.SucursalesPage),
  },
  {
    path: 'proveedores',
    canActivate: [roleGuard(1, 3)],
    loadComponent: () => import('./Modulos/proveedores/proveedores.page').then((m) => m.ProveedoresPage),
  },
  {
    path: 'reportes',
    canActivate: [roleGuard(1)],
    loadComponent: () => import('./Modulos/reportes/reportes.page').then((m) => m.ReportesPage),
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
