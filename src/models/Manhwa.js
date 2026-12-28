const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Manhwa = sequelize.define('Manhwa', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  genre_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  judul: {
    type: DataTypes.STRING(200),
    allowNull: false,
  },
  author: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  sinopsis: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  cover_path: {
    type: DataTypes.STRING(500),
    allowNull: true,
  },
  chapter_terbaru: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  status_terbit: {
    type: DataTypes.STRING(10),
    allowNull: false,
    defaultValue: 'Ongoing',
  },
}, {
  tableName: 'manhwa',
});

module.exports = Manhwa;
