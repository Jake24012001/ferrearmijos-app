import { Request, Response } from 'express';
import { Cliente } from '../Models';
import { responderError, ErrorNegocio } from './ventas.controller';

export async function obtenerClientes(req: Request, res: Response) {
  try {
    const incluirInactivos = req.query.incluir_inactivos === '1';
    const clientes = await Cliente.findAll({
      ...(incluirInactivos ? {} : { where: { activo: true } }),
      order: [['nombre', 'ASC']],
    });
    return res.json(clientes);
  } catch (e) {
    return responderError(res, e);
  }
}

export async function crearCliente(req: Request, res: Response) {
  try {
    const { nombre, cedula_ruc, telefono, email, direccion } = req.body;

    if (!nombre) {
      throw new ErrorNegocio('El nombre del cliente es obligatorio', 400);
    }

    const nuevoCliente = await Cliente.create({
      nombre: String(nombre).trim(),
      cedula_ruc,
      telefono,
      email,
      direccion,
      activo: typeof req.body.activo === 'boolean' ? req.body.activo : true,
    });

    return res.status(201).json({
      mensaje: 'Cliente creado exitosamente',
      cliente: nuevoCliente,
    });
  } catch (e) {
    return responderError(res, e);
  }
}

export async function actualizarCliente(req: Request, res: Response) {
  try {
    const cliente = await Cliente.findByPk(Number(req.params.id));
    if (!cliente) throw new ErrorNegocio('Cliente no encontrado', 404);
    const { nombre, cedula_ruc, telefono, email, direccion, activo } = req.body;
    if (!nombre || !String(nombre).trim()) throw new ErrorNegocio('El nombre del cliente es obligatorio');
    await cliente.update({
      nombre: String(nombre).trim(), cedula_ruc, telefono, email, direccion,
      activo: typeof activo === 'boolean' ? activo : cliente.activo,
    });
    return res.json(cliente);
  } catch (e) { return responderError(res, e); }
}

export async function desactivarCliente(req: Request, res: Response) {
  try {
    const cliente = await Cliente.findByPk(Number(req.params.id));
    if (!cliente) throw new ErrorNegocio('Cliente no encontrado', 404);
    await cliente.update({ activo: false });
    return res.json({ mensaje: 'Cliente desactivado' });
  } catch (e) { return responderError(res, e); }
}
