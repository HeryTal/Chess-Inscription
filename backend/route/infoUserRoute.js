import express from 'express';
import {
  getUserInfos,
  getUserInfoById,
  createUserInfo,
  updateUserInfo,
  deleteUserInfo
} from '../controller/infoUserController.js';
import multer from 'multer';
import path from 'path';

// Configuration du stockage des fichiers
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = 'public/images';
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

const router = express.Router();

// Routes
router.get('/', getUserInfos);
router.get('/:id', getUserInfoById);
router.post('/', upload.single('file'), createUserInfo);
router.patch('/:id', upload.single('file'), updateUserInfo);
router.delete('/:id', deleteUserInfo);

export default router;
