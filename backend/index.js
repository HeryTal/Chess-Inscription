import express from 'express';
import cors from 'cors';
import fileUpload from 'express-fileupload';
import tournamentRoute from './route/tournamentRoute.js';
import infoUserRoute from './route/infoUserRoute.js';
import playerRoute from './route/playerRoute.js';
import UserInfo from './models/infoUserModel.js';
import './models/tournamentModel.js'; 
import User from './models/userModel.js'; // Assurez-vous que ce modèle existe
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql';
import multer from 'multer';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ✅ CORS config pour autoriser le frontend React
app.use(cors({
  origin: 'http://localhost:5173', // URL du frontend
  credentials: true               // Permet l'envoi des cookies/headers sécurisés
}));

// Middleware

app.use(express.json());

// ✅ MySQL Database
const db = mysql.createConnection({
  user: 'root',
  host: 'localhost',
  password: '',
  database: 'chessdb'
});

// ✅ Test de connexion MySQL
db.connect((err) => {
  if (err) {
    console.error("Erreur de connexion à la base de données :", err);
  } else {
    console.log("Connecté à la base de données MySQL");
  }
});

// ✅ Routes principales
app.use('/api/tournament', tournamentRoute);
app.use('/api/players', playerRoute);
app.use('/api/userinfo', infoUserRoute);

User.hasOne(UserInfo, { foreignKey: 'user_id' });
UserInfo.belongsTo(User, { foreignKey: 'user_id' });

// ✅ Route inscription
app.post('/register', (req, res) => {
  const { Name, Email, Password } = req.body;
  const SQL = 'INSERT INTO user (name, email, password) VALUES (?, ?, ?)';

  db.query(SQL, [Name, Email, Password], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'User registered successfully' });
  });
});

// ✅ Route connexion
app.post('/login', (req, res) => {
  const { LoginName, LoginPassword } = req.body;
  const SQL = 'SELECT * FROM user WHERE TRIM(name) = ?';

  db.query(SQL, [LoginName.trim()], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: "User not found" });

    const user = results[0];
    if (LoginPassword !== user.password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // ✅ Exemple : envoyer un cookie de session (facultatif)
    // res.cookie('user', user.id, { httpOnly: true, sameSite: 'Lax' });

    res.json({ success: true, user: { id: user.id, name: user.name, email:user.email } });
  });
});


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join('public', 'images');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// Fonction utilitaire pour sécuriser le nom de la table
function sanitizeTableName(name) {
  return name.replace(/[^a-zA-Z0-9_]/g, '_');
}

// Route pour enregistrer un joueur dans une table dynamique
app.post('/api/:tableName', upload.single('photo'), (req, res) => {
  let { tableName } = req.params;
  console.log("Insertion dans la table :", tableName);
  console.log("Corps de la requête :", req.body);
  console.log("Fichier reçu :", req.file);
  if (!tableName) {
    return res.status(400).json({ error: "Nom de table manquant." });
  }
  tableName = sanitizeTableName(tableName);
  const { name, birthday, rating, email, gender } = req.body;
  const photo = req.file ? req.file.filename : null;
  const url = req.file ? `http://localhost:3002/images/${req.file.filename}` : null;
  const sql = `
    INSERT INTO \`${tableName}\` (photo, url, name, birthday, rating, email, gender)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(sql, [photo, url, name, birthday, rating, email, gender], (err, result) => {
    if (err) {
      console.error("Erreur SQL:", err);
      return res.status(500).json({ error: "Erreur lors de l'enregistrement du joueur.", details: err.message });
    }
    res.json({ message: `Joueur enregistré dans la table ${tableName}` });
  });
});


// ✅ Route pour créer dynamiquement une table pour un tournoi

console.log('Route POST /create-table enregistrée');
app.post('/create-table', (req, res) => {
  let { tableName } = req.body;
  if (!tableName) {
    return res.status(400).json({ error: 'Nom de table manquant.' });
  }
  tableName = sanitizeTableName(tableName);
  const sql = `CREATE TABLE IF NOT EXISTS \`${tableName}\` (
    id INT AUTO_INCREMENT PRIMARY KEY,
    photo VARCHAR(255),
    url VARCHAR(255),
    name VARCHAR(100),
    birthday VARCHAR(50),
    rating VARCHAR(20),
    email VARCHAR(100),
    gender VARCHAR(20)
  )`;
  db.query(sql, (err) => {
    if (err) {
      console.error('Erreur lors de la création de la table:', err);
      return res.status(500).json({ error: "Erreur lors de la création de la table." });
    }
    res.json({ message: `Table ${tableName} créée avec succès.` });
  });
});

// Middleware statique APRÈS les routes API
app.use(express.static("public"));
app.use('/uploads', express.static(path.join(__dirname, 'public/images')));
app.use('/images', express.static(path.join(__dirname, 'public/images'), {
  etag: false,
  maxAge: 0,
  setHeaders: (res) => {
    res.set('Cache-Control', 'no-store');
  }
}));


// ✅ Démarrer le serveur
const PORT = 3002;
app.listen(PORT, () => {
  console.log(`✅ Serveur démarré sur http://localhost:${PORT}`);
});
