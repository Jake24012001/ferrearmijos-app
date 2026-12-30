import { Request, Response } from 'express';
import { QueryTypes } from 'sequelize';
import sequelize from '../Config/database';
import { Producto, Pedido, DetalleVenta, Inventario, MovimientoInventario } from '../Models';

export class ErrorNegocio extends Error {
  constructor(message: string, public status = 400) {
    super(message);
  }
}

// Respuesta de error común para los controladores
export function responderError(res: Response, e: unknown): void {
  if (e instanceof ErrorNegocio) {
    res.status(e.status).json({ error: e.message });
    return;
  }
  console.error(e);
  res.status(500).json({ error: 'Error interno del servidor' });
}

export interface ItemVenta {
  productoId: number;
  cantidad: number;
  descuento?: number;
}

/**
 * Registra un pedido/venta, descuenta el stock de la sucursal correspondiente 
 * y genera el movimiento de inventario en una sola transacción.
 */
export async function registrarVenta(
  usuarioId: number,
  sucursalId: number,
  items: ItemVenta[],
  clienteId: number = 1, // Por defecto 1 = Consumidor final
  metodoPago: 'efectivo' | 'tarjeta' | 'transferencia' | 'credito' = 'efectivo',
  observaciones?: string
): Promise<number> {
  // Si el mismo producto viene repetido, se suman las cantidades y descuentos
  const agrupado = new Map<number, { cantidad: number; descuento: number }>();
  for (const it of items) {
    const actual = agrupado.get(it.productoId) ?? { cantidad: 0, descuento: 0 };
    agrupado.set(it.productoId, {
      cantidad: actual.cantidad + it.cantidad,
      descuento: actual.descuento + (it.descuento ?? 0),
    });
  }

  const t = await sequelize.transaction();
  try {
    let subtotalGeneral = 0;
    const detallesData: any[] = [];
    const movimientosData: any[] = [];

    for (const [productoId, info] of agrupado) {
      // 1. Verificar que el producto exista y esté activo en el catálogo
      const producto = await Producto.findByPk(productoId, { transaction: t });
      if (!producto || !producto.activo) {
        throw new ErrorNegocio(`El producto con ID ${productoId} no existe o está inactivo`, 404);
      }

      // 2. Obtener y bloquear el stock específico de la sucursal actual (Tabla inventario)
      const inventario = await Inventario.findOne({
        where: { producto_id: productoId, sucursal_id: sucursalId },
        transaction: t,
        lock: t.LOCK.UPDATE,
      });

      if (!inventario) {
        throw new ErrorNegocio(
          `No se encontró stock registrado para el producto "${producto.nombre}" en esta sucursal`,
          404
        );
      }

      if (inventario.stock < info.cantidad) {
        throw new ErrorNegocio(
          `Stock insuficiente de "${producto.nombre}". Disponible en sucursal: ${inventario.stock}, Solicitado: ${info.cantidad}`
        );
      }

      const stockAnterior = inventario.stock;
      const stockNuevo = stockAnterior - info.cantidad;

      // 3. Actualizar el stock en la tabla inventario
      inventario.stock = stockNuevo;
      await inventario.save({ transaction: t });

      // 4. Calcular valores económicos
      const precioUnitario = Number(producto.precio_venta ?? (producto as any).precio ?? 0);
      const bruto = precioUnitario * info.cantidad;
      const descuentoItem = info.descuento || 0;
      const subtotalItem = Math.max(0, bruto - descuentoItem);

      subtotalGeneral += subtotalItem;

      detallesData.push({
        producto_id: productoId,
        cantidad: info.cantidad,
        precio_unitario: precioUnitario,
        descuento: descuentoItem,
        subtotal: Math.round(subtotalItem * 100) / 100,
      });

      // 5. Preparar registro para el historial de movimientos de inventario
      movimientosData.push({
        producto_id: productoId,
        sucursal_id: sucursalId,
        usuario_id: usuarioId,
        tipo: 'venta',
        cantidad: -info.cantidad, // Negativo porque la venta resta stock
        stock_anterior: stockAnterior,
        stock_nuevo: stockNuevo,
        motivo: 'Venta en caja',
      });
    }

    // Calcular IVA y Total
    const iva = Math.round(subtotalGeneral * 0.15 * 100) / 100;
    const total = Math.round((subtotalGeneral + iva) * 100) / 100;

    // 6. Crear la cabecera del pedido
    const pedido = await Pedido.create(
      {
        cliente_id: clienteId,
        usuario_id: usuarioId,
        sucursal_id: sucursalId,
        estado: 'pagado',
        metodo_pago: metodoPago,
        subtotal: Math.round(subtotalGeneral * 100) / 100,
        iva,
        total,
        observaciones,
      },
      { transaction: t }
    );

    // 7. Asociar el ID del pedido a los detalles y guardarlos masivamente
    const detallesFinales = detallesData.map((d) => ({
      ...d,
      pedido_id: pedido.id,
    }));
    await DetalleVenta.bulkCreate(detallesFinales, { transaction: t });

    // 8. Registrar todos los movimientos de inventario asociados al pedido
    const movimientosFinales = movimientosData.map((m) => ({
      ...m,
      pedido_id: pedido.id,
    }));
    await MovimientoInventario.bulkCreate(movimientosFinales, { transaction: t });

    await t.commit();
    return pedido.id;
  } catch (e) {
    await t.rollback();
    throw e;
  }
}

/**
 * Consulta productos con stock bajo apoyándose en la vista optimizada de la BD o consulta directa
 */
export async function productosConStockBajo() {
  try {
    const resultados = await sequelize.query(`SELECT * FROM v_stock_bajo`, {
      type: QueryTypes.SELECT,
    });
    return resultados;
  } catch {
    // Si la vista v_stock_bajo no existe en la base de datos, usamos la consulta directa de inventario
    const query = `
      SELECT
        i.id,
        i.producto_id,
        p.codigo,
        p.nombre,
        p.nombre AS producto_nombre,
        COALESCE(s.nombre, 'Sucursal ' || i.sucursal_id) AS sucursal_nombre,
        i.sucursal_id,
        i.stock,
        i.stock_minimo,
        (i.stock_minimo - i.stock) AS faltante
      FROM inventario i
      INNER JOIN productos p ON p.id = i.producto_id
      LEFT JOIN sucursales s ON s.id = i.sucursal_id
      WHERE i.stock <= i.stock_minimo
      ORDER BY i.stock ASC;
    `;
    return await sequelize.query(query, { type: QueryTypes.SELECT });
  }
}

/**
 * Obtiene el historial completo de pedidos con sus relaciones de cliente y sucursal
 */
export async function obtenerPedidos(req: Request, res: Response) {
  try {
    const pedidos = await Pedido.findAll({
      where: req.usuario?.rol_id === 1 ? undefined : { sucursal_id: req.usuario?.sucursal_id },
      include: [
        'cliente',
        'sucursal',
        'usuario',
        {
          model: DetalleVenta,
          as: 'detalles',
          include: [{ model: Producto, as: 'producto', attributes: ['id', 'codigo', 'nombre'] }],
        },
      ],
      order: [['created_at', 'DESC']],
    });
    return res.json(pedidos);
  } catch (e) {
    return responderError(res, e);
  }
}
