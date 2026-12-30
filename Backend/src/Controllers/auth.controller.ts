import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Usuario } from "../Models/Usuario";
import { obtenerSecreto } from "../Middleware/auth.middleware";

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  try {
    // Buscar el usuario en la base de datos
    const usuario = await Usuario.findOne({ where: { email } });
    if (!usuario) {
      res.status(401).json({ error: "Correo o contraseña incorrectos" });
      return;
    }
    if (!usuario.activo) {
      res.status(401).json({ error: 'La cuenta está desactivada' });
      return;
    }

    // ⚠️ CAMBIO CLAVE: Usamos 'password_hash' según tu nueva interfaz
    const passwordValida = await bcrypt.compare(
      password,
      usuario.password_hash,
    );
    if (!passwordValida) {
      res.status(401).json({ error: "Correo o contraseña incorrectos" });
      return;
    }

    // Generar el Token JWT con los datos de tu nueva estructura
    const token = jwt.sign(
      {
        id: usuario.id,
        email: usuario.email,
        rol_id: usuario.rol_id,
        sucursal_id: usuario.sucursal_id ?? null,
      },
      obtenerSecreto(),
      { expiresIn: "8h" },
    );

    res.json({
      message: "Inicio de sesión exitoso",
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol_id: usuario.rol_id,
        sucursal_id: usuario.sucursal_id,
      },
    });
  } catch (error: any) {
    console.error("Error en el login:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};
