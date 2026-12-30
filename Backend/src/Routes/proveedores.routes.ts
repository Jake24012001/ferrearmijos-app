import { Router } from 'express';
import { actualizarProveedor, desactivarProveedor, obtenerProveedores, crearProveedor } from '../Controllers/proveedores.controller';
import { permitirRoles, verificarToken } from '../Middleware/auth.middleware';

const router = Router();

// GET /api/proveedores - Listar proveedores
router.get('/', verificarToken, obtenerProveedores);

// POST /api/proveedores - Registrar proveedor
router.post('/', verificarToken, permitirRoles(1, 3), crearProveedor);
router.put('/:id', verificarToken, permitirRoles(1, 3), actualizarProveedor);
router.delete('/:id', verificarToken, permitirRoles(1, 3), desactivarProveedor);

export default router;
