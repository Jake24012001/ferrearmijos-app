import { Router } from 'express';
import { obtenerInventarioPorSucursal, obtenerStockBajo } from '../Controllers/inventario.controller';
import { verificarToken } from '../Middleware/auth.middleware';

const router = Router();

// GET /api/inventario?sucursal_id=1
router.get('/', verificarToken, obtenerInventarioPorSucursal);

// GET /api/inventario/stock-bajo
router.get('/stock-bajo', verificarToken, obtenerStockBajo);

export default router;