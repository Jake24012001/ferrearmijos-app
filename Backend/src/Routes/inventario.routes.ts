import { Router } from 'express';
import { ajustarInventario, obtenerInventarioPorSucursal, obtenerStockBajo } from '../Controllers/inventario.controller';
import { permitirRoles, verificarToken } from '../Middleware/auth.middleware';

const router = Router();

// GET /api/inventario?sucursal_id=1
router.get('/', verificarToken, obtenerInventarioPorSucursal);

// GET /api/inventario/stock-bajo
router.get('/stock-bajo', verificarToken, obtenerStockBajo);
router.post('/ajustes', verificarToken, permitirRoles(1, 3), ajustarInventario);

export default router;
