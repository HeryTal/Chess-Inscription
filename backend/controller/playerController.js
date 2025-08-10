import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { getDynamicModel } from '../models/getDynamicModel.js';

// Configuration des chemins
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, '..', 'public', 'images');

// Middleware pour vérifier le répertoire upload
const ensureUploadDirExists = () => {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
};

export const getPlayer = async (req, res) => {
  try {
    const PlayerModel = getDynamicModel(req.params.tableName);
    const players = await PlayerModel.findAll({
      attributes: ['id', 'name','birthday','rating','gender','email', 'url'],
      order: [['id', 'DESC']]
    });
    res.json({ success: true, data: players });
  } catch (error) {
    console.error('❌ Erreur dans getplayer:', error);
    res.status(500).json({ 
      success: false,
      error: 'Erreur serveur',
      details: error.message
    });
  }
};

export const getPlayerById = async (req, res) => {
  try {
    const PlayerModel = getDynamicModel(req.params.tableName);
    const player = await PlayerModel.findByPk(req.params.id);
    if (!player) {
      return res.status(404).json({ success: false, error: 'joueur non trouvé' });
    }
    res.json({ success: true, data: player });
  } catch (error) {
    console.error('Get player by ID error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Erreur serveur',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const createplayer = async (req, res) => {
  try {
    ensureUploadDirExists();

    if (!req.files?.file) {
      return res.status(400).json({ success: false, error: "Aucun fichier uploadé" });
    }

    const { name,birthday,rating,email,gender } = req.body;
    if (!name || !birthday||!rating||!email||!gender) {
      return res.status(400).json({ 
        success: false,
        error: " formulaires requis" 
      });
    }

    const file = req.files.file;
    const ext = path.extname(file.name).toLowerCase();
    const allowedTypes = ['.png', '.jpg', '.jpeg'];

    if (!allowedTypes.includes(ext)) {
      return res.status(415).json({ 
        success: false,
        error: "Seuls les formats PNG, JPG et JPEG sont acceptés" 
      });
    }

    if (file.size > 5 * 1024 * 1024) {
      return res.status(413).json({ 
        success: false,
        error: "La taille maximale est de 5MB" 
      });
    }

    const fileName = `${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
    const filePath = path.join(uploadDir, fileName);
    const url = `${req.protocol}://${req.get('host')}/images/${fileName}`;

    await file.mv(filePath);

    const PlayerModel = getDynamicModel(req.params.tableName);
    const player = await PlayerModel.create({
      name,
      birthday,
      rating,
      email,
      gender,
      image: fileName,
      url
    });

    return res.status(201).json({
      success: true,
      data: player,
      message: "player créé avec succès"
    });

  } catch (error) {
    console.error("Create player error:", error);
    return res.status(500).json({
      success: false,
      error: "Erreur serveur",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const updateplayer = async (req, res) => {
  const PlayerModel = getDynamicModel(req.params.tableName);
  const player = await PlayerModel.findOne({
    where: { id: req.params.id }
  });
  if (!player) return res.status(404).json({ msg: "no player found" });

  let fileName = "";

  if (!req.files) {
    fileName = player.image;
  } else {
    const file = req.files.file;
    const ext = path.extname(file.name).toLowerCase();
    fileName = file.md5 + ext;
    const allowedTypes = ['.png', '.jpg', '.jpeg'];

    if (!allowedTypes.includes(ext)) {
      return res.status(415).json({ 
        success: false,
        error: "Seuls les formats PNG, JPG et JPEG sont acceptés" 
      });
    }

    if (file.size > 5 * 1024 * 1024) {
      return res.status(413).json({ 
        success: false,
        error: "La taille maximale est de 5MB" 
      });
    }

    const oldPath = `./public/images/${player.image}`;
    if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);

    await file.mv(`./public/images/${fileName}`, (err) => {
      if (err) return res.status(500).json({ msg: err.message });
    });
  }

  const { name, birthday, rating, email, gender } = req.body;
  const url = `${req.protocol}://${req.get('host')}/images/${fileName}`;

  try {
    await PlayerModel.update(
      { name, birthday, rating, email, gender, image: fileName, url },
      { where: { id: req.params.id } }
    );
    res.status(200).json({ msg: "player updated" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Erreur lors de la mise à jour du player" });
  }
};

export const deleteplayer = async (req, res) => {
  const PlayerModel = getDynamicModel(req.params.tableName);
  const player = await PlayerModel.findOne({
    where: { id: req.params.id }
  });
  if (!player) return res.status(404).json({ msg: "no player found" });

  try {
    const filePath = `./public/images/${player.image}`;
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await player.destroy();

    res.status(200).json({ msg: "Player deleted" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Erreur lors de la suppression du player" });
  }
};
