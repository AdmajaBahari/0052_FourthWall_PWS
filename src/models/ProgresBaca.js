const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ProgresBaca = sequelize.define('ProgresBaca', {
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
  chapter_terakhir: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
  status: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'Reading',
  },
}, {
  tableName: 'progres_baca',
});

module.exports = ProgresBaca;
