import { Request, Response } from 'express';
import { Sucursal } from '../Models';
import { ErrorNegocio, responderError } from './ventas.controller';

export async function obtenerSucursales(req: Request, res: Response) {
  try {
    const incluirInactivas = req.query.incluir_inactivas === '1';
    const sucursales = await Sucursal.findAll({
      ...(incluirInactivas ? {} : { where: { activa: true } }),
      order: [['nombre', 'ASC']],
    });
    return res.json(sucursales);
  } catch (e) {
    return responderError(res, e);
  }
}

export async function crearSucursal(req: Request, res: Response) {
  try {
    const { nombre, direccion, ciudad, telefono } = req.body;
    if (!nombre || !String(nombre).trim()) throw new ErrorNegocio('El nombre de la sucursal es obligatorio');
    const sucursal = await Sucursal.create({
      nombre: String(nombre).trim(), direccion, ciudad, telefono,
      activa: typeof req.body.activa === 'boolean' ? req.body.activa : true,
    });
    return res.status(201).json(sucursal);
  } catch (e) { return responderError(res, e); }
}

export async function actualizarSucursal(req: Request, res: Response) {
  try {
    const sucursal = await Sucursal.findByPk(Number(req.params.id));
    if (!sucursal) throw new ErrorNegocio('Sucursal no encontrada', 404);
    const { nombre, direccion, ciudad, telefono, activa } = req.body;
    if (!nombre || !String(nombre).trim()) throw new ErrorNegocio('El nombre de la sucursal es obligatorio');
    await sucursal.update({
      nombre: String(nombre).trim(), direccion, ciudad, telefono,
      activa: typeof activa === 'boolean' ? activa : sucursal.activa,
    });
    return res.json(sucursal);
  } catch (e) { return responderError(res, e); }
}

export async function desactivarSucursal(req: Request, res: Response) {
  try {
    const sucursal = await Sucursal.findByPk(Number(req.params.id));
    if (!sucursal) throw new ErrorNegocio('Sucursal no encontrada', 404);
    await sucursal.update({ activa: false });
    return res.json({ mensaje: 'Sucursal desactivada' });
  } catch (e) { return responderError(res, e); }
}
