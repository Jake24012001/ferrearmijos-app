import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'usuarios',
    loadComponent: () => import('./Modulos/usuarios/usuarios.page').then((m) => m.UsuariosPage),
  },
  {
    path: 'productos',
    loadComponent: () => import('./Modulos/productos/productos.page').then((m) => m.ProductosPage),
  },
  {
    path: 'inventario',
    loadComponent: () => import('./Modulos/inventario/inventario.page').then((m) => m.InventarioPage),
  },
  {
    path: 'ventas',
    loadComponent: () => import('./Modulos/ventas/ventas.page').then((m) => m.VentasPage),
  },
  {
    path: 'clientes',
    loadComponent: () => import('./Modulos/clientes/clientes.page').then((m) => m.ClientesPage),
  },
  {
    path: 'sucursales',
    loadComponent: () => import('./Modulos/sucursales/sucursales.page').then((m) => m.SucursalesPage),
  },
  {
    path: 'proveedores',
    loadComponent: () => import('./Modulos/proveedores/proveedores.page').then((m) => m.ProveedoresPage),
  },
  {
    path: 'reportes',
    loadComponent: () => import('./Modulos/reportes/reportes.page').then((m) => m.ReportesPage),
  },
];
