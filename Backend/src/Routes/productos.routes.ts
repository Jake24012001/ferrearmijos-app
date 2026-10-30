import { Router } from 'express';
import * as c from '../Controllers/productos.controller';
import { verificarToken, soloAdmin, permitirRoles } from '../Middleware/auth.middleware';
import { validar, validarProducto } from '../Middleware/validaciones.middleware';

const router = Router();

router.get('/', verificarToken, c.listar);
router.get('/:id', verificarToken, c.obtener);
// Admin (1) y Bodeguero (3) pueden registrar o actualizar productos
router.post('/', verificarToken, permitirRoles(1, 3), validar(validarProducto), c.crear);
router.put('/:id', verificarToken, permitirRoles(1, 3), validar(validarProducto), c.actualizar);
// Solo Admin puede eliminar productos
router.delete('/:id', verificarToken, soloAdmin, c.eliminar);

export default router;