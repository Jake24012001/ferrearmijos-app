
export type RolNombre = 'admin' | 'vendedor' | 'bodeguero';

export interface Rol {
  id: number;
  nombre: RolNombre;
  descripcion?: string;
}

export interface Sucursal {
  id: number;
  nombre: string;
  direccion?: string;
  ciudad?: string;
  telefono?: string;
  activa: boolean;
  created_at: Date;
}

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  password_hash: string;
  rol_id: number;
  sucursal_id?: number;
  activo: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Categoria {
  id: number;
  nombre: string;
  descripcion?: string;
  activa: boolean;
}

export interface Proveedor {
  id: number;
  nombre: string;
  ruc?: string;
  telefono?: string;
  email?: string;
  direccion?: string;
  activo: boolean;
  created_at: Date;
}

export interface Producto {
  id: number;
  codigo: string;
  nombre: string;
  descripcion?: string;
  categoria_id: number;
  proveedor_id?: number;
  unidad_medida: string;
  precio_compra: number;
  precio_venta: number;
  activo: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Inventario {
  id: number;
  producto_id: number;
  sucursal_id: number;
  stock: number;
  stock_minimo: number;
  updated_at: Date;
}

export interface Cliente {
  id: number;
  nombre: string;
  cedula_ruc?: string;
  telefono?: string;
  email?: string;
  direccion?: string;
  activo: boolean;
  created_at: Date;
}

export type EstadoPedido = 'pendiente' | 'pagado' | 'anulado';
export type MetodoPago = 'efectivo' | 'tarjeta' | 'transferencia' | 'credito';

export interface PedidoDetalle {
  id?: number;
  pedido_id?: number;
  producto_id: number;
  cantidad: number;
  precio_unitario: number;
  descuento: number;
  subtotal: number;
}

export interface Pedido {
  id: number;
  cliente_id: number;
  usuario_id: number;
  sucursal_id: number;
  estado: EstadoPedido;
  metodo_pago: MetodoPago;
  subtotal: number;
  iva: number;
  total: number;
  observaciones?: string;
  created_at: Date;
}

export type TipoMovimiento = 'entrada' | 'salida' | 'venta' | 'anulacion' | 'ajuste' | 'traslado';

export interface MovimientoInventario {
  id: number;
  producto_id: number;
  sucursal_id: number;
  usuario_id?: number;
  pedido_id?: number;
  tipo: TipoMovimiento;
  cantidad: number;
  stock_anterior: number;
  stock_nuevo: number;
  motivo?: string;
  created_at: Date;
}

export interface JwtPayload {
  id: number;
  email: string;
  rol_id: number;
  sucursal_id?: number | null;
}

export interface Resultado {
  valido: boolean;
  errores: string[];
}
