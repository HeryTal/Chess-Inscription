import { Sequelize } from 'sequelize';
import db from '../config/db.js';

const { DataTypes } = Sequelize;

const UserInfo = db.define('user_info', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  rating: {
    type: DataTypes.INTEGER,
    defaultValue: 1200,
  },
  chess_com: {
    type: DataTypes.STRING,
  },
  bio: {
    type: DataTypes.STRING,
  },
  nom_club: {
    type: DataTypes.STRING,
  },
  birthday: {
    type: DataTypes.DATE,
  },
  photo: {
    type: DataTypes.STRING,
  },
}, {
  tableName: 'user_info',
  timestamps: false
});

export default UserInfo;

// Synchroniser la table avec la base de données
(async () => {
  await db.sync(); // Ne fait ça qu'une fois ou pendant le dev
})();
