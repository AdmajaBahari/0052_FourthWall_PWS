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

async function create(data) {
  const baru = await Manhwa.create(data);
  return Manhwa.findByPk(baru.id, { include: SERTAKAN_GENRE });
}

async function update(manhwa, data) {
  await manhwa.update(data);
  await manhwa.reload({ include: SERTAKAN_GENRE });
  return manhwa;
}

async function remove(manhwa) {
  return manhwa.destroy();
}

module.exports = { findAll, findById, create, update, remove };
