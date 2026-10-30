import sequelize from '../Config/database';
import { Producto } from './Producto';
import { Pedido } from './Venta';
import { DetalleVenta } from './DetalleVenta';
import { Usuario } from './Usuario';
import { Sucursal } from './Sucursal';
import { Inventario } from './Inventario';
import { Cliente } from './Cliente';
import { MovimientoInventario } from './MovimientoInventario';
import { Proveedor } from './Proveedor';
import { Categoria } from './Categoria';

// Relaciones de Producto y Categoria/Proveedor
Producto.belongsTo(Categoria, { foreignKey: 'categoria_id', as: 'categoria' });
Categoria.hasMany(Producto, { foreignKey: 'categoria_id', as: 'productos' });

Producto.belongsTo(Proveedor, { foreignKey: 'proveedor_id', as: 'proveedor' });
Proveedor.hasMany(Producto, { foreignKey: 'proveedor_id', as: 'productos' });

// Relaciones de Inventario
Inventario.belongsTo(Producto, { foreignKey: 'producto_id', as: 'producto' });
Producto.hasMany(Inventario, { foreignKey: 'producto_id', as: 'inventarios' });

Inventario.belongsTo(Sucursal, { foreignKey: 'sucursal_id', as: 'sucursal' });
Sucursal.hasMany(Inventario, { foreignKey: 'sucursal_id', as: 'inventarios' });

// Relaciones de Pedido / Ventas
Pedido.belongsTo(Cliente, { foreignKey: 'cliente_id', as: 'cliente' });
Cliente.hasMany(Pedido, { foreignKey: 'cliente_id', as: 'pedidos' });

Pedido.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario' });
Usuario.hasMany(Pedido, { foreignKey: 'usuario_id', as: 'pedidos' });

Pedido.belongsTo(Sucursal, { foreignKey: 'sucursal_id', as: 'sucursal' });
Sucursal.hasMany(Pedido, { foreignKey: 'sucursal_id', as: 'pedidos' });

// Relaciones de Detalle de Venta
DetalleVenta.belongsTo(Pedido, { foreignKey: 'pedido_id', as: 'pedido' });
Pedido.hasMany(DetalleVenta, { foreignKey: 'pedido_id', as: 'detalles' });

DetalleVenta.belongsTo(Producto, { foreignKey: 'producto_id', as: 'producto' });
Producto.hasMany(DetalleVenta, { foreignKey: 'producto_id', as: 'detalles_venta' });

// Relaciones de Movimiento de Inventario
MovimientoInventario.belongsTo(Producto, { foreignKey: 'producto_id', as: 'producto' });
MovimientoInventario.belongsTo(Sucursal, { foreignKey: 'sucursal_id', as: 'sucursal' });
MovimientoInventario.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario' });
MovimientoInventario.belongsTo(Pedido, { foreignKey: 'pedido_id', as: 'pedido' });

export {
  sequelize,
  Producto,
  Pedido,
  DetalleVenta,
  Usuario,
  Sucursal,
  Inventario,
  Cliente,
  MovimientoInventario,
  Proveedor,
  Categoria,
};
