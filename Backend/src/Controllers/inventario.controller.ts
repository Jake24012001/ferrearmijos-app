import { Request, Response } from 'express';
import sequelize from '../Config/database';
import { InventarioService } from '../Services/inventario.service';
import { ErrorNegocio, responderError } from './ventas.controller';
import { Producto, Inventario, MovimientoInventario } from '../Models';

export const obtenerInventarioPorSucursal = async (
  req: Request,
  res: Response
) => {
  try {
    const solicitada = Number(req.query.sucursal_id);
    const sucursal_id = req.usuario?.rol_id === 1 ? solicitada : Number(req.usuario?.sucursal_id);
    if (!Number.isInteger(sucursal_id) || sucursal_id < 1) {
      res.status(400).json({ error: 'Sucursal inválida o usuario sin sucursal asignada' });
      return;
    }

    const inventario = await Inventario.findAll({
      where: { sucursal_id },
      include: [
        {
          model: Producto,
          as: 'producto',
          attributes: [
            'codigo',
            'nombre',
            'precio_venta'
          ]
        }
      ]
    });

    const respuesta = inventario.map((item: any) => {
      const data = item.toJSON();
      return {
        ...data,
        nombre: data.producto?.nombre || `Producto #${data.producto_id}`,
        precio_venta: Number(data.producto?.precio_venta || 0),
        codigo: data.producto?.codigo || '',
      };
    });

    res.json(respuesta);

  } catch (error) {
    console.error('ERROR INVENTARIO:', error);

    res.status(500).json({
      error: 'Error al obtener el inventario'
    });
  }
};

export async function ajustarInventario(req: Request, res: Response): Promise<void> {
  const productoId = Number(req.body.producto_id);
  const sucursalId = req.usuario?.rol_id === 1 && req.body.sucursal_id
    ? Number(req.body.sucursal_id)
    : Number(req.usuario?.sucursal_id);
  const cantidad = Number(req.body.cantidad);
  const tipo = String(req.body.tipo);
  const motivo = String(req.body.motivo ?? '').trim();

  if (!Number.isInteger(productoId) || productoId < 1 || !Number.isInteger(sucursalId) || sucursalId < 1 ||
      !Number.isInteger(cantidad) || cantidad < 1 || !['entrada', 'salida'].includes(tipo) || !motivo) {
    res.status(400).json({ error: 'Producto, cantidad entera positiva, movimiento y motivo son obligatorios' });
    return;
  }

  const transaction = await sequelize.transaction();
  try {
    const inventario = await Inventario.findOne({
      where: { producto_id: productoId, sucursal_id: sucursalId },
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    const producto = await Producto.findByPk(productoId, { transaction });
    if (!inventario || !producto?.activo) throw new ErrorNegocio('Producto o inventario no encontrado', 404);

    const stockAnterior = inventario.stock;
    const stockNuevo = tipo === 'entrada' ? stockAnterior + cantidad : stockAnterior - cantidad;
    if (stockNuevo < 0) throw new ErrorNegocio('La salida supera las existencias disponibles');

    inventario.stock = stockNuevo;
    await inventario.save({ transaction });
    const movimiento = await MovimientoInventario.create({
      producto_id: productoId,
      sucursal_id: sucursalId,
      usuario_id: req.usuario!.id,
      tipo,
      cantidad: tipo === 'entrada' ? cantidad : -cantidad,
      stock_anterior: stockAnterior,
      stock_nuevo: stockNuevo,
      motivo,
    }, { transaction });

    await transaction.commit();
    res.status(201).json({ movimiento, stock: stockNuevo });
  } catch (error) {
    await transaction.rollback();
    responderError(res, error);
  }
}

export async function obtenerStockBajo(
  req: Request,
  res: Response
) {
  try {
    const sucursalId = req.usuario?.rol_id === 1
      ? (req.query.sucursal_id ? Number(req.query.sucursal_id) : undefined)
      : Number(req.usuario?.sucursal_id);
    if (req.usuario?.rol_id !== 1 && !sucursalId) {
      res.status(400).json({ error: 'El usuario no tiene una sucursal asignada' });
      return;
    }
    const stockBajo =
      await InventarioService.obtenerStockBajo(sucursalId);

    res.json(stockBajo);

  } catch (e) {
    responderError(res, e);
  }
}
