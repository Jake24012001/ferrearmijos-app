import { Request, Response } from 'express';
import { Op } from 'sequelize';
import { Producto, Inventario, Sucursal } from '../Models';
import {
  ErrorNegocio,
  responderError,
} from '../Services/inventario.service';

function datosProducto(body: any) {
  const precio = body.precio_venta !== undefined ? body.precio_venta : body.precio;
  return {
    codigo: body.codigo?.trim() || `PROD-${Math.floor(1000 + Math.random() * 9000)}`,
    nombre: body.nombre?.trim(),
    descripcion: body.descripcion?.trim() || null,
    categoria_id: Number(body.categoria_id) || 1,
    proveedor_id: body.proveedor_id ? Number(body.proveedor_id) : null,
    unidad_medida: body.unidad_medida?.trim() || 'unidad',
    precio_compra: Number(body.precio_compra) || 0,
    precio_venta: Number(precio || 0),
    activo: body.activo !== undefined ? body.activo : true,
  };
}

async function buscarActivo(id: string) {
  const producto = await Producto.findByPk(Number(id));

  if (!producto || !producto.activo) {
    throw new ErrorNegocio(
      'Producto no encontrado',
      404
    );
  }

  return producto;
}

export async function listar(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const where: any = {};

    if (req.query.incluir_inactivos !== '1') {
      where.activo = true;
    }

    if (req.query.buscar) {
      where.nombre = {
        [Op.iLike]: `%${req.query.buscar}%`,
      };
    }

    if (req.query.categoria_id) {
      where.categoria_id = Number(
        req.query.categoria_id
      );
    }

    const productos = await Producto.findAll({
      where,
      order: [['nombre', 'ASC']],
    });

    res.json(productos);

  } catch (error) {
    responderError(res, error);
  }
}

export async function obtener(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const producto = await buscarActivo(
      req.params.id
    );

    res.json(producto);

  } catch (error) {
    responderError(res, error);
  }
}

export async function crear(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const producto = await Producto.create(
      datosProducto(req.body)
    );

    const stock = Number(req.body.stock ?? req.body.stock_inicial ?? 10);
    const stockMinimo = Number(req.body.stockMinimo ?? req.body.stock_minimo ?? 5);
    const sucursalId = req.body.sucursal_id ? Number(req.body.sucursal_id) : null;

    if (sucursalId) {
      await Inventario.create({
        producto_id: producto.id,
        sucursal_id: sucursalId,
        stock,
        stock_minimo: stockMinimo,
        updated_at: new Date(),
      });
    } else {
      const sucursales = await Sucursal.findAll();
      for (const suc of sucursales) {
        await Inventario.create({
          producto_id: producto.id,
          sucursal_id: suc.id,
          stock,
          stock_minimo: stockMinimo,
          updated_at: new Date(),
        });
      }
    }

    res.status(201).json(producto);

  } catch (error) {
    responderError(res, error);
  }
}

export async function actualizar(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const producto = await buscarActivo(
      req.params.id
    );

    await producto.update(
      datosProducto(req.body)
    );

    res.json(producto);

  } catch (error) {
    responderError(res, error);
  }
}

export async function eliminar(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const producto = await buscarActivo(
      req.params.id
    );

    await producto.update({
      activo: false,
    });

    res.json({
      mensaje: 'Producto eliminado correctamente',
    });

  } catch (error) {
    responderError(res, error);
  }
}
