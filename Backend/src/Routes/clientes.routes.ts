import { Router } from 'express';
import { obtenerClientes, crearCliente } from '../Controllers/clientes.controller';
import { verificarToken } from '../Middleware/auth.middleware';

const router = Router();

router.get('/', verificarToken, obtenerClientes);
router.post('/', verificarToken, crearCliente);

export default router;