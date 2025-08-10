import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import Tournament from '../models/tournamentModel.js';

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

export const getTournaments = async (req, res) => {
  try {
    console.log("🎯 Requête GET /api/tournament reçue");
    const tournaments = await Tournament.findAll({
      attributes: ['id', 'titre', 'description', 'url'],
      order: [['id', 'DESC']]
    });
    // Patch: always return { success: true, data: [...] }
    res.json({ success: true, data: Array.isArray(tournaments) ? tournaments : [] });
  } catch (error) {
    console.error('❌ Erreur dans getTournaments:', error);
    res.status(500).json({ 
      success: false,
      error: 'Erreur serveur',
      details: error.message
    });
  }
};

export const getTournamentById = async (req, res) => {
  try {
    const tournament = await Tournament.findByPk(req.params.id);
    if (!tournament) {
      return res.status(404).json({ success: false, error: 'Tournoi non trouvé' });
    }
    res.json({ success: true, data: tournament });
  } catch (error) {
    console.error('Get tournament by ID error:', error);
    res.status(500).json({ 
      success: false,
      error: 'Erreur serveur',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const createTournament = async (req, res) => {
  try {
    // Utilise multer: req.file pour l'image, req.body pour les champs texte
    if (!req.file) {
      return res.status(400).json({ success: false, error: "Aucun fichier uploadé" });
    }
    const { titre, description } = req.body;
    if (!titre || !description) {
      return res.status(400).json({ 
        success: false,
        error: "Titre et description requis" 
      });
    }
    // Vérification de l'extension
    const ext = path.extname(req.file.originalname).toLowerCase();
    const allowedTypes = ['.png', '.jpg', '.jpeg'];
    if (!allowedTypes.includes(ext)) {
      return res.status(415).json({ 
        success: false,
        error: "Seuls les formats PNG, JPG et JPEG sont acceptés" 
      });
    }
    // Vérification de la taille
    if (req.file.size > 5 * 1024 * 1024) {
      return res.status(413).json({ 
        success: false,
        error: "La taille maximale est de 5MB" 
      });
    }
    // Le nom du fichier est déjà généré par multer (voir storage.filename)
    const fileName = req.file.filename;
    const url = `${req.protocol}://${req.get('host')}/images/${fileName}`;
    // Création du tournoi
    const tournament = await Tournament.create({
      titre,
      description,
      image: fileName,
      url
    });
    return res.status(201).json({
      success: true,
      data: tournament,
      message: "Tournoi créé avec succès"
    });
  } catch (error) {
    console.error("Create tournament error:", error);
    return res.status(500).json({
      success: false,
      error: "Erreur serveur",
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

export const updateTournament = async (req, res) => {
  const tournament = await Tournament.findOne({
    where: { id: req.params.id }
  });
  if (!tournament) return res.status(404).json({ msg: "no tournament found" });

  let fileName = "";

  if (!req.files) {
    fileName = tournament.image;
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

    const oldPath = `./public/images/${tournament.image}`;
    if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);

    await file.mv(`./public/images/${fileName}`, (err) => {
      if (err) return res.status(500).json({ msg: err.message });
    });
  }

  const { titre, description } = req.body;
  const url = `${req.protocol}://${req.get('host')}/images/${fileName}`;

  try {
    await Tournament.update(
      { titre, description, image: fileName, url },
      { where: { id: req.params.id } }
    );
    res.status(200).json({ msg: "Tournament updated" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Erreur lors de la mise à jour du tournoi" });
  }
};

export const deleteTournament = async (req, res) => {
  const tournament = await Tournament.findOne({
    where: { id: req.params.id }
  });
  if (!tournament) return res.status(404).json({ msg: "no tournament found" });

  try {
    const filePath = `./public/images/${tournament.image}`;
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await Tournament.destroy({
      where: { id: req.params.id }
    });

    res.status(200).json({ msg: "Tournament deleted" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: "Erreur lors de la suppression du tournoi" });
  }
};
