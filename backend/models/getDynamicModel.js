import { DataTypes } from 'sequelize';
import db from '../config/db.js';

export const getDynamicModel = (tableName) => {
  const sanitized = tableName.replace(/\s+/g, '_').replace(/[^\w]/g, '').toLowerCase();

  return db.define(sanitized, {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    photo: DataTypes.STRING,
    url: DataTypes.STRING,
    name: DataTypes.STRING,
    birthday: DataTypes.STRING,
    rating: DataTypes.STRING,
    email: DataTypes.STRING,
    gender: DataTypes.STRING
  }, {
    freezeTableName: true,
    timestamps: false
  });
};
