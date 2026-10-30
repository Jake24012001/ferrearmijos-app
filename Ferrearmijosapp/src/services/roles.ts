import { obtenerUsuarioActual } from './api';

// ─── Roles ───────────────────────────────────────────────────────────────────
export const ROL_ADMIN     = 1; // Administrador → acceso total
export const ROL_VENDEDOR  = 2; // Vendedor      → solo ventas e historial propio
export const ROL_BODEGUERO = 3; // Bodeguero     → solo inventario y alertas

export type Vista = 'ventas' | 'historial' | 'productos' | 'usuarios' | 'login';

export interface PermisoRol {
  vistaDefault: Vista;           // Pantalla de inicio tras login
  verNavVentas: boolean;         // Pestaña "Nueva Venta"
  verNavHistorial: boolean;      // Pestaña "Historial de Ventas"
  verNavProductos: boolean;      // Pestaña "Inventario y Alertas"
  verNavUsuarios: boolean;       // Pestaña "Gestión de Usuarios" (solo Admin)
  puedeCrearProductos: boolean;  // Botón ➕ Nuevo Producto
  puedeVerPrecioCompra: boolean; // Precio de compra visible
  puedeVerStockBajo: boolean;    // Panel de alertas críticas
  puedeGestionarUsuarios: boolean; // CRUD de empleados
  puedeAjustarInventario: boolean; // Ajuste manual de stock
  etiquetaRol: string;
  colorRol: string;
  iconoRol: string;
}

const PERMISOS: Record<number, PermisoRol> = {
  [ROL_ADMIN]: {
    vistaDefault:            'ventas',
    verNavVentas:            true,
    verNavHistorial:         true,
    verNavProductos:         true,
    verNavUsuarios:          true,
    puedeCrearProductos:     true,
    puedeVerPrecioCompra:    true,
    puedeVerStockBajo:       true,
    puedeGestionarUsuarios:  true,
    puedeAjustarInventario:  true,
    etiquetaRol:  'Administrador',
    colorRol:     'bg-amber-500 text-amber-950',
    iconoRol:     '👑',
  },
  [ROL_VENDEDOR]: {
    vistaDefault:            'ventas',
    verNavVentas:            true,
    verNavHistorial:         true,
    verNavProductos:         false,
    verNavUsuarios:          false,
    puedeCrearProductos:     false,
    puedeVerPrecioCompra:    false,
    puedeVerStockBajo:       false,
    puedeGestionarUsuarios:  false,
    puedeAjustarInventario:  false,
    etiquetaRol:  'Vendedor',
    colorRol:     'bg-blue-500 text-white',
    iconoRol:     '💼',
  },
  [ROL_BODEGUERO]: {
    vistaDefault:            'productos',
    verNavVentas:            false,
    verNavHistorial:         false,
    verNavProductos:         true,
    verNavUsuarios:          false,
    puedeCrearProductos:     true,
    puedeVerPrecioCompra:    false,
    puedeVerStockBajo:       true,
    puedeGestionarUsuarios:  false,
    puedeAjustarInventario:  true,
    etiquetaRol:  'Bodeguero',
    colorRol:     'bg-emerald-600 text-white',
    iconoRol:     '📦',
  },
};

/** Devuelve los permisos del usuario autenticado actualmente */
export function obtenerPermisos(): PermisoRol {
  const usuario = obtenerUsuarioActual();
  const rolId = usuario?.rol_id ?? ROL_VENDEDOR;
  return PERMISOS[rolId] ?? PERMISOS[ROL_VENDEDOR];
}

/** Retorna `true` si el usuario tiene el permiso indicado */
export function tienePermiso(clave: keyof PermisoRol): boolean {
  const permisos = obtenerPermisos();
  return !!permisos[clave];
}
