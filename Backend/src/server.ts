import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import sequelize, { asegurarBaseDeDatos } from './Config/database';
import { obtenerSecreto } from './Middleware/auth.middleware';
import './Models'; // registra modelos y relaciones

import productosRoutes from './Routes/productos.routes';
import usuariosRoutes from './Routes/usuarios.routes';
import ventasRoutes from './Routes/ventas.routes';
import proveedoresRoutes from './Routes/proveedores.routes';
import categoriasRoutes from './Routes/categorias.routes';
import clientesRoutes from './Routes/clientes.routes';
import sucursalesRoutes from './Routes/sucursales.routes';
import inventarioRoutes from './Routes/inventario.routes';
import authRoutes from './Routes/auth.routes';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.json({ mensaje: 'API FerreArmijos funcionando' });
});

app.use('/api/productos', productosRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/ventas', ventasRoutes);
app.use('/api/proveedores', proveedoresRoutes);
app.use('/api/categorias', categoriasRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/sucursales', sucursalesRoutes);
app.use('/api/inventario', inventarioRoutes);
app.use('/api/auth', authRoutes);
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// JSON mal formado y otros errores no controlados
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.message);
  res.status(400).json({ error: 'Solicitud inválida' });
});

async function iniciar() {
  obtenerSecreto();
  await asegurarBaseDeDatos(); // crea la base si no existe
  await sequelize.sync(); // crea las tablas si no existen
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

iniciar().catch((e) => {
  console.error('No se pudo iniciar el servidor. Revisa Backend/.env y la disponibilidad de PostgreSQL:');
  console.error(e);
  process.exit(1);
});
