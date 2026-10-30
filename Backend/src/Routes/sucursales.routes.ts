import { Router } from 'express';
import { obtenerSucursales } from '../Controllers/sucursales.controller';
import { verificarToken } from '../Middleware/auth.middleware';

const router = Router();

router.get('/', verificarToken, obtenerSucursales);

export default router;