import { Router } from 'express';
import {
  criar,
  listar,
  buscarPorId,
  deletar,
  alterarStatus
} from '../controllers/comandaController.js';

const router = Router();

router.post('/', criar);
router.get('/', listar);
router.get('/:id', buscarPorId);
router.patch('/:id/status', alterarStatus);
router.delete('/:id', deletar);

export default router;