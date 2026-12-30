import type { Routes } from '@angular/router';
import { authGuard, guestGuard } from './Guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./Paginas/Autenticacion/login/login.component').then((m) => m.LoginComponent),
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
    canActivate: [authGuard],
    loadComponent: () => import('./Modulos/usuarios/usuarios.page').then((m) => m.UsuariosPage),
  },
  {
    path: 'productos',
    canActivate: [authGuard],
    loadComponent: () => import('./Modulos/productos/productos.page').then((m) => m.ProductosPage),
  },
  {
    path: 'inventario',
    canActivate: [authGuard],
    loadComponent: () => import('./Modulos/inventario/inventario.page').then((m) => m.InventarioPage),
  },
  {
    path: 'ventas',
    canActivate: [authGuard],
    loadComponent: () => import('./Modulos/ventas/ventas.page').then((m) => m.VentasPage),
  },
  {
    path: 'clientes',
    canActivate: [authGuard],
    loadComponent: () => import('./Modulos/clientes/clientes.page').then((m) => m.ClientesPage),
  },
  {
    path: 'sucursales',
    canActivate: [authGuard],
    loadComponent: () => import('./Modulos/sucursales/sucursales.page').then((m) => m.SucursalesPage),
  },
  {
    path: 'proveedores',
    canActivate: [authGuard],
    loadComponent: () => import('./Modulos/proveedores/proveedores.page').then((m) => m.ProveedoresPage),
  },
  {
    path: 'reportes',
    canActivate: [authGuard],
    loadComponent: () => import('./Modulos/reportes/reportes.page').then((m) => m.ReportesPage),
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
