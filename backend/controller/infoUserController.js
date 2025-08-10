import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import UserInfo from '../models/infoUserModel.js';

// Config des chemins
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, '..', 'public', 'images');

// Crée le dossier si nécessaire
const ensureUploadDirExists = () => {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
};

export const getUserInfos = async (req, res) => {
  try {
    const users = await UserInfo.findAll({ order: [['id', 'DESC']] });
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getUserInfoById = async (req, res) => {
  try {
    const user = await UserInfo.findOne({ where: { user_id: req.params.id } });
    if (!user) return res.status(404).json({ success: false, error: 'Utilisateur non trouvé' });
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const createUserInfo = async (req, res) => {
  try {
    const { user_id, rating, chess_com, bio, nom_club, birthday } = req.body;

    if (!user_id || !rating || !chess_com || !bio || !nom_club || !birthday) {
      return res.status(400).json({ success: false, error: "Champs requis manquants" });
    }

    let photoFilename = null;
    if (req.file) {
      const ext = path.extname(req.file.originalname).toLowerCase();
      const allowedTypes = ['.png', '.jpg', '.jpeg'];

      if (!allowedTypes.includes(ext)) {
        return res.status(415).json({ success: false, error: "Formats autorisés : PNG, JPG, JPEG" });
      }

      photoFilename = req.file.filename;
    }

    const newUser = await UserInfo.create({
      user_id,
      rating,
      chess_com,
      bio,
      nom_club,
      birthday,
      photo: photoFilename
    });

    res.status(201).json({ success: true, message: "Utilisateur créé", data: newUser });

  } catch (error) {
    console.error("Erreur createUserInfo :", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

export const updateUserInfo = async (req, res) => {
      console.log("📦 Fichier reçu :", req.files); 
  try {
    const user = await UserInfo.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, error: "Utilisateur non trouvé" });
    }

    let updatedPhoto = user.photo;

    // ✅ Si une nouvelle image est envoyée via req.files.file (express-fileupload)
    if (req.files?.file) {
      const file = req.files.file;
      const ext = path.extname(file.name).toLowerCase();
      const allowedTypes = ['.png', '.jpg', '.jpeg'];

      if (!allowedTypes.includes(ext)) {
        return res.status(415).json({ success: false, error: "Formats autorisés : PNG, JPG, JPEG" });
      }

      if (file.size > 5 * 1024 * 1024) {
        return res.status(413).json({ success: false, error: "Image trop lourde (max 5MB)" });
      }

      // Supprimer l'ancienne photo
      if (user.photo) {
        const oldPath = path.join(uploadDir, user.photo);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      const fileName = `${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
      const filePath = path.join(uploadDir, fileName);
      await file.mv(filePath);
      updatedPhoto = fileName;
    }

    // ✅ Mettre à jour tous les champs (avec fallback aux valeurs existantes si vide)
    const dataToUpdate = {
      rating: req.body.rating ?? user.rating,
      chess_com: req.body.chess_com ?? user.chess_com,
      bio: req.body.bio ?? user.bio,
      nom_club: req.body.nom_club ?? user.nom_club,
      birthday: req.body.birthday ?? user.birthday,
      photo: updatedPhoto
    };

    console.log("🛠 Données à mettre à jour :", dataToUpdate);

    await user.update(dataToUpdate, {
      fields: ['rating', 'chess_com', 'bio', 'nom_club', 'birthday', 'photo']
    });

    res.json({ success: true, message: "Utilisateur mis à jour avec succès" });

  } catch (error) {
    console.error("❌ Erreur updateUserInfo :", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteUserInfo = async (req, res) => {
  try {
    const user = await UserInfo.findByPk(req.params.id);
    if (!user) return res.status(404).json({ success: false, error: "Utilisateur non trouvé" });

    const filePath = path.join(uploadDir, user.photo);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await user.destroy();
    res.json({ success: true, message: "Utilisateur supprimé" });

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
