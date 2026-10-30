export interface Sucursal {
  id: number;
  nombre: string;
  direccion?: string;
  ciudad?: string;
  telefono?: string;
  activa?: boolean;
}

export interface Cliente {
  id: number;
  nombre: string;
  cedula_ruc?: string;
  telefono?: string;
  email?: string;
  direccion?: string;
}

export interface Producto {
  id: number;
  codigo: string;
  nombre: string;
  descripcion?: string;
  categoria_id: number;
  precio_compra?: number;
  precio_venta: number;
  stock?: number;
  unidad_medida?: string;
  activo?: boolean;
}

export interface InventarioItem {
  id: number;
  producto_id: number;
  sucursal_id: number;
  stock: number;
  stock_minimo: number;
  nombre: string;
  precio_venta: number;
  codigo?: string;
  producto?: {
    codigo: string;
    nombre: string;
    precio_venta: number;
  };
}

export interface StockBajoItem {
  id: number;
  producto_id: number;
  codigo: string;
  nombre: string;
  producto_nombre?: string;
  sucursal_id: number;
  sucursal_nombre: string;
  stock: number;
  stock_minimo: number;
  faltante: number;
}

export type MetodoPago = 'efectivo' | 'tarjeta' | 'transferencia' | 'credito';

export interface ItemCarrito {
  productoId: number;
  codigo?: string;
  nombre: string;
  precio: number;
  cantidad: number;
  stockDisponible: number;
}

export interface PedidoPayload {
  usuarioId: number;
  sucursalId: number;
  clienteId: number;
  metodoPago: MetodoPago;
  observaciones?: string;
  items: {
    productoId: number;
    cantidad: number;
    descuento?: number;
  }[];
}

export interface PedidoDetalle {
  id: number;
  pedido_id: number;
  producto_id: number;
  cantidad: number;
  precio_unitario: number;
  descuento: number;
  subtotal: number;
  producto?: Producto;
}

export interface Pedido {
  id: number;
  cliente_id: number;
  usuario_id: number;
  sucursal_id: number;
  estado: 'pendiente' | 'pagado' | 'anulado';
  metodo_pago: MetodoPago;
  subtotal: number;
  iva: number;
  total: number;
  observaciones?: string;
  created_at: string;
  cliente?: Cliente;
  sucursal?: Sucursal;
  detalles?: PedidoDetalle[];
}

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol_id: number;
  rol?: string;
  sucursal_id?: number;
}
