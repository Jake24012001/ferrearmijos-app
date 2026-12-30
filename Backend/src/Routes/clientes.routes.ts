import { Router } from 'express';
import { actualizarCliente, desactivarCliente, obtenerClientes, crearCliente } from '../Controllers/clientes.controller';
import { permitirRoles, verificarToken } from '../Middleware/auth.middleware';

const router = Router();

router.get('/', verificarToken, obtenerClientes);
router.post('/', verificarToken, permitirRoles(1, 2), crearCliente);
router.put('/:id', verificarToken, permitirRoles(1, 2), actualizarCliente);
router.delete('/:id', verificarToken, permitirRoles(1, 2), desactivarCliente);

export default router;
