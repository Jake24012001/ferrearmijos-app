import { Request, Response } from 'express';
import { Proveedor } from '../Models';
import { responderError, ErrorNegocio } from './ventas.controller';

/**
 * Lista todos los proveedores activos
 */
export async function obtenerProveedores(req: Request, res: Response) {
  try {
    const incluirInactivos = req.query.incluir_inactivos === '1';
    const proveedores = await Proveedor.findAll({
      ...(incluirInactivos ? {} : { where: { activo: true } }),
      order: [['nombre', 'ASC']],
    });
    return res.json(proveedores);
  } catch (e) {
    return responderError(res, e);
  }
}

export async function actualizarProveedor(req: Request, res: Response) {
  try {
    const proveedor = await Proveedor.findByPk(Number(req.params.id));
    if (!proveedor) throw new ErrorNegocio('Proveedor no encontrado', 404);
    const { nombre, ruc, telefono, email, direccion, activo } = req.body;
    if (!nombre || !String(nombre).trim()) throw new ErrorNegocio('El nombre del proveedor es obligatorio');
    await proveedor.update({
      nombre: String(nombre).trim(), ruc, telefono, email, direccion,
      activo: typeof activo === 'boolean' ? activo : proveedor.activo,
    });
    return res.json(proveedor);
  } catch (e) { return responderError(res, e); }
}

export async function desactivarProveedor(req: Request, res: Response) {
  try {
    const proveedor = await Proveedor.findByPk(Number(req.params.id));
    if (!proveedor) throw new ErrorNegocio('Proveedor no encontrado', 404);
    await proveedor.update({ activo: false });
    return res.json({ mensaje: 'Proveedor desactivado' });
  } catch (e) { return responderError(res, e); }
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
      activo: typeof req.body.activo === 'boolean' ? req.body.activo : true,
    });

    return res.status(201).json({
      mensaje: 'Proveedor creado exitosamente',
      proveedor: nuevoProveedor,
    });
  } catch (e) {
    return responderError(res, e);
  }
}
