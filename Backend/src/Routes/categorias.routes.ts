import { Router } from 'express';
import { obtenerCategorias, crearCategoria } from '../Controllers/categorias.controller';
import { permitirRoles, verificarToken } from '../Middleware/auth.middleware';

const router = Router();

// GET /api/categorias - Listar categorías
router.get('/', verificarToken, obtenerCategorias);

// POST /api/categorias - Crear categoría
router.post('/', verificarToken, permitirRoles(1, 3), crearCategoria);

export default router;
