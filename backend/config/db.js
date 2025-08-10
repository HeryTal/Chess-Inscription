
import { Sequelize } from 'sequelize';

const db = new Sequelize('chessdb', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
});

export default db;