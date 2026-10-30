import { Router } from 'express';
import { obtenerCategorias, crearCategoria } from '../Controllers/categorias.controller';
import { verificarToken } from '../Middleware/auth.middleware';

const router = Router();

// GET /api/categorias - Listar categorías
router.get('/', verificarToken, obtenerCategorias);

// POST /api/categorias - Crear categoría
router.post('/', verificarToken, crearCategoria);

export default router;