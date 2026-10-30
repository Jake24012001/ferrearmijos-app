import path from 'path';
import dotenv from 'dotenv';

// Cargar .env tanto si se ejecuta en src (ts-node) como en dist (node) o desde la raíz
dotenv.config();
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config({ path: path.resolve(__dirname, '.env') });

import { Sequelize } from 'sequelize';
import { Client } from 'pg';

const DB_NAME = process.env.DB_NAME || 'ferrearmijos';
const DB_USER = process.env.DB_USER || 'postgres';
const DB_PASSWORD = String(process.env.DB_PASSWORD || '');
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_PORT = Number(process.env.DB_PORT) || 5432;

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: 'postgres',
  logging: false,
});

// Crea la base de datos "ferrearmijos" si todavía no existe,
// para que no tengas que crearla a mano en pgAdmin.
export async function asegurarBaseDeDatos(): Promise<void> {
  const client = new Client({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
    database: 'postgres',
  });
  await client.connect();
  const r = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [DB_NAME]);
  if (r.rowCount === 0) {
    await client.query(`CREATE DATABASE "${DB_NAME}"`);
    console.log(`Base de datos "${DB_NAME}" creada`);
  }
  await client.end();
}

export default sequelize;
