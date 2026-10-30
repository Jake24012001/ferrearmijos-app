import { Request, Response } from 'express';
import { Sucursal } from '../Models';
import { responderError } from './ventas.controller';

export async function obtenerSucursales(req: Request, res: Response) {
  try {
    const sucursales = await Sucursal.findAll({
      where: { activa: true },
      order: [['nombre', 'ASC']],
    });
    return res.json(sucursales);
  } catch (e) {
    return responderError(res, e);
  }
}