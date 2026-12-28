const { Op } = require('sequelize');
const sequelize = require('../config/database');
const { Genre, Manhwa } = require('../models');

async function findAllWithCount(search) {
  return Genre.findAll({
    where: search ? { nama: { [Op.iLike]: `%${search}%` } } : {},
    attributes: [
      'id',
      'nama',
      [sequelize.fn('COUNT', sequelize.col('manhwa.id')), 'jumlahManhwa'],
    ],
    include: [{ model: Manhwa, as: 'manhwa', attributes: [] }],
    group: ['Genre.id'],
    order: [['nama', 'ASC']],
    raw: true,
  });
}

async function findById(id) {
  return Genre.findByPk(id);
}

async function countManhwa(genreId) {
  return Manhwa.count({ where: { genre_id: genreId } });
}

async function create({ nama }) {
  return Genre.create({ nama });
}

async function update(genre, { nama }) {
  return genre.update({ nama });
}

async function remove(genre) {
  return genre.destroy();
}

module.exports = {
  findAllWithCount,
  findById,
  countManhwa,
  create,
  update,
  remove,
};
