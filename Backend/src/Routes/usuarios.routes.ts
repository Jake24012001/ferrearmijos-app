import { Router } from 'express';
import * as c from '../Controllers/usuarios.controller';
import { verificarToken, soloAdmin } from '../Middleware/auth.middleware';
import { validar, validarLogin, validarUsuario } from '../Middleware/validaciones.middleware';

const router = Router();

router.post('/login', validar(validarLogin), c.login);
router.get('/perfil', verificarToken, c.perfil);
router.get('/', verificarToken, soloAdmin, c.listar);
router.post('/', verificarToken, soloAdmin, validar(validarUsuario), c.crear);
router.put('/:id', verificarToken, soloAdmin, c.actualizar);
router.delete('/:id', verificarToken, soloAdmin, c.desactivar);

export default router;
