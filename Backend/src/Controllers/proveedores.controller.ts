import { Request, Response } from 'express';
import { Proveedor } from '../Models';
import { responderError, ErrorNegocio } from './ventas.controller';

/**
 * Lista todos los proveedores activos
 */
export async function obtenerProveedores(req: Request, res: Response) {
  try {
    const proveedores = await Proveedor.findAll({
      where: { activo: true },
      order: [['nombre', 'ASC']],
    });
    return res.json(proveedores);
  } catch (e) {
    return responderError(res, e);
  }
}

/**
 * Registra un nuevo proveedor
 */
export async function crearProveedor(req: Request, res: Response) {
  try {
    const { nombre, ruc, telefono, email, direccion } = req.body;

    if (!nombre) {
      throw new ErrorNegocio('El nombre del proveedor es obligatorio', 400);
    }

    const nuevoProveedor = await Proveedor.create({
      nombre,
      ruc,
      telefono,
      email,
      direccion,
    });

    return res.status(201).json({
      mensaje: 'Proveedor creado exitosamente',
      proveedor: nuevoProveedor,
    });
  } catch (e) {
    return responderError(res, e);
  }
}