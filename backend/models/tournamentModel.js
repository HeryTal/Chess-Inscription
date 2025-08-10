
import { Sequelize } from 'sequelize';
import db from '../config/db.js';

const { DataTypes } = Sequelize;

const Tournament = db.define('tournament', {
   id: {
    type: DataTypes.INTEGER,
    autoIncrement: true, 
    primaryKey: true,
  },
    titre: DataTypes.STRING,
    description: DataTypes.STRING,
    image: DataTypes.STRING,
    url: DataTypes.STRING, 
}, {
    freezeTableName: true,
    timestamps: false 
});

export default Tournament;

// Synchronise la table avec la base de données
(async () => {
    await db.sync(); // Correction: db.sync() au lieu de db.async()
})();