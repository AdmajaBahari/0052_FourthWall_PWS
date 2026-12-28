const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Koleksi = sequelize.define('Koleksi', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  nama: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  deskripsi: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'koleksi',
});

module.exports = Koleksi;
