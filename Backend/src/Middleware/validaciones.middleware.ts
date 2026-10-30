import { Request, Response, NextFunction } from 'express';
import { Resultado } from '../Interfaces/types';

/* eslint-disable @typescript-eslint/no-explicit-any */

const esNumero = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const esTexto = (v: unknown, min = 1): v is string =>
  typeof v === 'string' && v.trim().length >= min;
const emailValido = (v: unknown) => typeof v === 'string' && /^\S+@\S+\.\S+$/.test(v);

function resultado(errores: string[]): Resultado {
  return { valido: errores.length === 0, errores };
}

export function validarProducto(b: any): Resultado {
  const errores: string[] = [];
  const precio = b?.precio !== undefined ? b.precio : b?.precio_venta;
  const stock = b?.stock !== undefined ? b.stock : (b?.stock_inicial !== undefined ? b.stock_inicial : 0);
  const stockMin = b?.stockMinimo !== undefined ? b.stockMinimo : b?.stock_minimo;

  if (!esTexto(b?.nombre, 2)) errores.push('El nombre es obligatorio (mínimo 2 caracteres)');
  if (!esNumero(precio) || precio <= 0) errores.push('El precio debe ser un número mayor a 0');
  if (!Number.isInteger(stock) || stock < 0)
    errores.push('El stock debe ser un entero mayor o igual a 0');
  if (stockMin !== undefined && (!Number.isInteger(stockMin) || stockMin < 0))
    errores.push('El stock mínimo debe ser un entero mayor o igual a 0');
  return resultado(errores);
}

export function validarUsuario(b: any): Resultado {
  const errores: string[] = [];
  if (!esTexto(b?.nombre, 2)) errores.push('El nombre es obligatorio');
  if (!emailValido(b?.email)) errores.push('El correo no es válido');
  if (!esTexto(b?.password, 6)) errores.push('La contraseña debe tener al menos 6 caracteres');
  if (b?.rol !== undefined && !['admin', 'vendedor'].includes(b.rol))
    errores.push('El rol debe ser admin o vendedor');
  return resultado(errores);
}

export function validarLogin(b: any): Resultado {
  const errores: string[] = [];
  if (!emailValido(b?.email)) errores.push('El correo no es válido');
  if (!esTexto(b?.password)) errores.push('La contraseña es obligatoria');
  return resultado(errores);
}

export function validarVenta(b: any): Resultado {
  const errores: string[] = [];
  if (!Array.isArray(b?.items) || b.items.length === 0) {
    errores.push('La venta debe tener al menos un producto');
  } else {
    b.items.forEach((it: any, i: number) => {
      if (!Number.isInteger(it?.productoId) || it.productoId <= 0)
        errores.push(`Item ${i + 1}: productoId inválido`);
      if (!Number.isInteger(it?.cantidad) || it.cantidad <= 0)
        errores.push(`Item ${i + 1}: la cantidad debe ser un entero mayor a 0`);
    });
  }
  return resultado(errores);
}

// Convierte una función de validación en middleware de Express
export const validar =
  (fn: (body: any) => Resultado) => (req: Request, res: Response, next: NextFunction): void => {
    const r = fn(req.body);
    if (!r.valido) {
      res.status(400).json({ error: r.errores[0], detalles: r.errores });
      return;
    }
    next();
  };
