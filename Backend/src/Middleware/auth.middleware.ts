import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JwtPayload } from '../Interfaces/types';

// Extensión global para que TypeScript reconozca 'usuario' dentro de Request de Express
declare global {
  namespace Express {
    interface Request {
      usuario?: JwtPayload;
    }
  }
}

// Se lee al momento de usarse para que dotenv ya haya cargado el .env
export const obtenerSecreto = (): string => {
  const secreto = process.env.JWT_SECRET?.trim();
  if (!secreto || secreto.length < 32) {
    throw new Error('JWT_SECRET debe estar configurado con al menos 32 caracteres en Backend/.env');
  }
  return secreto;
};

export function verificarToken(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Token no proporcionado' });
    return;
  }
  try {
    const token = header.slice(7);
    req.usuario = jwt.verify(token, obtenerSecreto()) as JwtPayload;
    next();
  } catch {
    res.status(401).json({ error: 'Token inválido o vencido' });
  }
}

export function soloAdmin(req: Request, res: Response, next: NextFunction): void {
  // Asumiendo que el rol_id 1 corresponde al administrador según tu tabla de roles
  if (req.usuario?.rol_id !== 1) {
    res.status(403).json({ error: 'Solo el administrador puede hacer esto' });
    return;
  }
  next();
}

export function permitirRoles(...roles: number[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.usuario || !roles.includes(req.usuario.rol_id)) {
      res.status(403).json({ error: 'No tienes permisos para realizar esta acción' });
      return;
    }
    next();
  };
}
