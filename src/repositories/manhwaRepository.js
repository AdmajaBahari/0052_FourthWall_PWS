const { Op } = require('sequelize');
const { Genre, Manhwa } = require('../models');

const SERTAKAN_GENRE = [{ model: Genre, as: 'genre', attributes: ['id', 'nama'] }];

async function findAll({ search, genreId } = {}) {
  const where = {};
  if (search) where.judul = { [Op.iLike]: `%${search}%` };
  if (genreId !== undefined) where.genre_id = genreId;

  return Manhwa.findAll({
    where,
    include: SERTAKAN_GENRE,
    order: [['judul', 'ASC']],
  });
}

async function findById(id) {
  return Manhwa.findByPk(id, { include: SERTAKAN_GENRE });
}

module.exports = { findAll, findById };
