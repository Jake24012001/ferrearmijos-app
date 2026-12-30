import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Usuario } from '../Models';
import { obtenerSecreto } from '../Middleware/auth.middleware';
import { ErrorNegocio, responderError } from '../Services/inventario.service';

const ROL_NOMBRE: Record<number, string> = {
  1: 'admin',
  2: 'vendedor',
  3: 'bodeguero',
};

const publico = (u: Usuario) => ({
  id: u.id,
  nombre: u.nombre,
  email: u.email,
  rol_id: u.rol_id,
  rol: ROL_NOMBRE[u.rol_id] ?? 'vendedor',
  sucursal_id: u.sucursal_id,
  activo: u.activo,
});

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const email = String(req.body.email).trim().toLowerCase();
    const usuario = await Usuario.findOne({ where: { email } });
    const ok = usuario && (await bcrypt.compare(req.body.password, usuario.password_hash));
    if (!usuario || !ok || !usuario.activo) throw new ErrorNegocio('Correo o contraseña incorrectos', 401);

    const token = jwt.sign(
      {
        id: usuario.id,
        email: usuario.email,
        rol_id: usuario.rol_id,
        sucursal_id: usuario.sucursal_id ?? null,
      },
      obtenerSecreto(),
      { expiresIn: '8h' }
    );
    res.json({ token, usuario: publico(usuario) });
  } catch (e) {
    responderError(res, e);
  }
}

export async function crear(req: Request, res: Response): Promise<void> {
  try {
    const email = String(req.body.email).trim().toLowerCase();
    if (await Usuario.findOne({ where: { email } }))
      throw new ErrorNegocio('Ya existe un usuario con ese correo', 409);

    const validRoles = [1, 2, 3];
    const rol_id = validRoles.includes(Number(req.body.rol_id))
      ? Number(req.body.rol_id)
      : req.body.rol === 'admin' ? 1 : 2;

    const usuario = await Usuario.create({
      nombre: String(req.body.nombre).trim(),
      email,
      password_hash: await bcrypt.hash(req.body.password, 10),
      rol_id,
      activo: typeof req.body.activo === 'boolean' ? req.body.activo : true,
      sucursal_id: req.body.sucursal_id ? Number(req.body.sucursal_id) : undefined,
    });
    res.status(201).json(publico(usuario));
  } catch (e) {
    responderError(res, e);
  }
}

export async function actualizar(req: Request, res: Response): Promise<void> {
  try {
    const usuario = await Usuario.findByPk(Number(req.params.id));
    if (!usuario) throw new ErrorNegocio('Usuario no encontrado', 404);
    const nombre = String(req.body.nombre ?? '').trim();
    const email = String(req.body.email ?? '').trim().toLowerCase();
    const rolId = Number(req.body.rol_id);
    const sucursalId = req.body.sucursal_id ? Number(req.body.sucursal_id) : null;
    if (nombre.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || ![1, 2, 3].includes(rolId)) {
      throw new ErrorNegocio('Nombre, correo o rol inválido');
    }
    const existente = await Usuario.findOne({ where: { email } });
    if (existente && existente.id !== usuario.id) throw new ErrorNegocio('Ya existe un usuario con ese correo', 409);
    usuario.nombre = nombre;
    usuario.email = email;
    usuario.rol_id = rolId;
    usuario.sucursal_id = sucursalId ?? undefined;
    if (typeof req.body.activo === 'boolean') usuario.activo = req.body.activo;
    if (req.body.password) {
      if (String(req.body.password).length < 6) throw new ErrorNegocio('La contraseña debe tener al menos 6 caracteres');
      usuario.password_hash = await bcrypt.hash(String(req.body.password), 10);
    }
    await usuario.save();
    res.json(publico(usuario));
  } catch (e) { responderError(res, e); }
}

export async function desactivar(req: Request, res: Response): Promise<void> {
  try {
    const usuario = await Usuario.findByPk(Number(req.params.id));
    if (!usuario) throw new ErrorNegocio('Usuario no encontrado', 404);
    if (usuario.id === req.usuario?.id) throw new ErrorNegocio('No puedes desactivar tu propia cuenta');
    await usuario.update({ activo: false });
    res.json({ mensaje: 'Usuario desactivado' });
  } catch (e) { responderError(res, e); }
}

export async function listar(_req: Request, res: Response): Promise<void> {
  try {
    const usuarios = await Usuario.findAll({ order: [['nombre', 'ASC']] });
    res.json(usuarios.map(publico));
  } catch (e) {
    responderError(res, e);
  }
}

export async function perfil(req: Request, res: Response): Promise<void> {
  try {
    const usuario = await Usuario.findByPk(req.usuario!.id);
    if (!usuario) throw new ErrorNegocio('Usuario no encontrado', 404);
    res.json(publico(usuario));
  } catch (e) {
    responderError(res, e);
  }
}
