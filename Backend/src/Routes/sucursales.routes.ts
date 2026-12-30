import { Router } from 'express';
import { actualizarSucursal, crearSucursal, desactivarSucursal, obtenerSucursales } from '../Controllers/sucursales.controller';
import { soloAdmin, verificarToken } from '../Middleware/auth.middleware';

const router = Router();

router.get('/', verificarToken, soloAdmin, obtenerSucursales);
router.post('/', verificarToken, soloAdmin, crearSucursal);
router.put('/:id', verificarToken, soloAdmin, actualizarSucursal);
router.delete('/:id', verificarToken, soloAdmin, desactivarSucursal);

export default router;
