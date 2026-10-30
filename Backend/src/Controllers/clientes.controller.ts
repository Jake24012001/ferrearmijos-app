import { Request, Response } from 'express';
import { Cliente } from '../Models';
import { responderError, ErrorNegocio } from './ventas.controller';

export async function obtenerClientes(req: Request, res: Response) {
  try {
    const clientes = await Cliente.findAll({
      where: { activo: true },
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
      nombre,
      cedula_ruc,
      telefono,
      email,
      direccion,
    });

    return res.status(201).json({
      mensaje: 'Cliente creado exitosamente',
      cliente: nuevoCliente,
    });
  } catch (e) {
    return responderError(res, e);
  }
}