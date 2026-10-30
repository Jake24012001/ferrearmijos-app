import { Request, Response } from 'express';
import { Categoria } from '../Models';
import { responderError, ErrorNegocio } from './ventas.controller';

/**
 * Lista todas las categorías activas
 */
export async function obtenerCategorias(req: Request, res: Response) {
  try {
    const categorias = await Categoria.findAll({
      where: { activa: true },
      order: [['nombre', 'ASC']],
    });
    return res.json(categorias);
  } catch (e) {
    return responderError(res, e);
  }
}

/**
 * Registra una nueva categoría
 */
export async function crearCategoria(req: Request, res: Response) {
  try {
    const { nombre, descripcion } = req.body;

    if (!nombre) {
      throw new ErrorNegocio('El nombre de la categoría es obligatorio', 400);
    }

    const nuevaCategoria = await Categoria.create({
      nombre,
      descripcion,
    });

    return res.status(201).json({
      mensaje: 'Categoría creada exitosamente',
      categoria: nuevaCategoria,
    });
  } catch (e) {
    return responderError(res, e);
  }
}