import { Router } from 'express';
import { obtenerProveedores, crearProveedor } from '../Controllers/proveedores.controller';
import { verificarToken } from '../Middleware/auth.middleware';

const router = Router();

// GET /api/proveedores - Listar proveedores
router.get('/', verificarToken, obtenerProveedores);

// POST /api/proveedores - Registrar proveedor
router.post('/', verificarToken, crearProveedor);

export default router;