import express from 'express';
import {
  getTournaments,
  getTournamentById,
  createTournament,
  updateTournament,
  deleteTournament
} from '../controller/tournamentController.js';
import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = 'public/images';
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

const router = express.Router();

router.get('/', getTournaments);
router.get('/:id', getTournamentById);
router.post('/', upload.single('file'), createTournament);
router.patch('/:id', updateTournament);
router.delete('/:id', deleteTournament);

export default router;