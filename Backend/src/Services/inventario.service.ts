import { QueryTypes } from 'sequelize';
import sequelize from '../Config/database';
import { Response } from 'express';

export class InventarioService {

  /**
   * Stock de una sucursal
   */
  static async obtenerInventarioPorSucursal(sucursalId: number) {
    const query = `
      SELECT
        i.id,
        i.producto_id,
        p.codigo,
        p.nombre,
        i.sucursal_id,
        i.stock,
        i.stock_minimo,
        i.updated_at
      FROM inventario i
      INNER JOIN productos p
        ON p.id = i.producto_id
      WHERE i.sucursal_id = :sucursalId
      ORDER BY p.nombre;
    `;

    return await sequelize.query(query, {
      replacements: { sucursalId },
      type: QueryTypes.SELECT,
    });
  }

  /**
   * Productos con stock bajo
   */
  static async obtenerStockBajo(sucursalId?: number) {
    const filtroSucursal = sucursalId === undefined ? '' : 'AND i.sucursal_id = :sucursalId';
    const query = `
      SELECT
        i.id,
        i.producto_id,
        p.codigo,
        p.nombre,
        p.nombre AS producto_nombre,
        COALESCE(s.nombre, 'Sucursal ' || i.sucursal_id) AS sucursal_nombre,
        i.sucursal_id,
        i.stock,
        i.stock_minimo,
        (i.stock_minimo - i.stock) AS faltante
      FROM inventario i
      INNER JOIN productos p
        ON p.id = i.producto_id
      LEFT JOIN sucursales s
        ON s.id = i.sucursal_id
      WHERE i.stock <= i.stock_minimo
        ${filtroSucursal}
      ORDER BY i.stock ASC;
    `;

    return await sequelize.query(query, {
      replacements: sucursalId === undefined ? {} : { sucursalId },
      type: QueryTypes.SELECT,
    });
  }

  
}
export class ErrorNegocio extends Error {
  status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.status = status;

    Object.setPrototypeOf(this, ErrorNegocio.prototype);
  }
}

export function responderError(
  res: Response,
  error: any
) {
  if (error instanceof ErrorNegocio) {
    return res.status(error.status).json({
      error: error.message,
    });
  }

  console.error(error);

  return res.status(500).json({
    error: 'Error interno del servidor',
  });
}
