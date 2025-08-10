import express from 'express';
import {
  getPlayer,
  getPlayerById,
  createplayer,
  updateplayer,
  deleteplayer
} from '../controller/playerController.js';

const router = express.Router();

router.get('/', getPlayer);
router.get('/:tableName', getPlayer);
router.get('/:tableName/:id', getPlayerById);
router.post('/', createplayer);
router.patch('/:tableName/:id', updateplayer);
router.delete('/:tableName/:id', deleteplayer);

export default router;