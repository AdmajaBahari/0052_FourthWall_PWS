const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Catatan = sequelize.define('Catatan', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  manhwa_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  judul: {
    type: DataTypes.STRING(200),
    allowNull: false,
  },
  isi: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  tableName: 'catatan',
});

module.exports = Catatan;
