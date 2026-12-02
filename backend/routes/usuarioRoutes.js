import {Router} from 'express';
import { autenticar } from '../middlewares/auth.js';
import { criar,listar, buscarPorId, atualizar, excluir } from '../controllers/usuarioController.js';


const router = Router();

router.use(autenticar);
router.post('/', criar);
router.get('/', listar);
router.get('/:id', buscarPorId);
router.put('/:id', atualizar);
router.delete('/:id', excluir);


export default router;