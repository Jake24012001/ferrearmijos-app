import { Request, Response } from 'express';
import { InventarioService } from '../Services/inventario.service';
import { responderError } from './ventas.controller';
import { Producto } from '../Models/Producto';
import { Inventario } from '../Models/Inventario';

export const obtenerInventarioPorSucursal = async (
  req: Request,
  res: Response
) => {
  try {
    const sucursal_id = Number(req.query.sucursal_id);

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

export async function obtenerStockBajo(
  req: Request,
  res: Response
) {
  try {
    const stockBajo =
      await InventarioService.obtenerStockBajo();

    res.json(stockBajo);

  } catch (e) {
    responderError(res, e);
  }
}