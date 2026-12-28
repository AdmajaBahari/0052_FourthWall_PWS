const { Op } = require('sequelize');
const { Koleksi, KoleksiManhwa, Manhwa, Genre } = require('../models');

const INCLUDE_RINGKAS = [
  {
    model: Manhwa,
    as: 'manhwa',
    attributes: ['id', 'cover_path'],
    through: { attributes: [] },
  },
];

async function findAll({ userId, search } = {}) {
  const where = { user_id: userId };
  if (search) {
    where.nama = { [Op.iLike]: `%${search}%` };
  }

  return Koleksi.findAll({
    where,
    include: INCLUDE_RINGKAS,
    order: [['id', 'DESC']],
  });
}

async function findByIdAndUserWithManhwa(id, userId) {
  return Koleksi.findOne({
    where: { id, user_id: userId },
    include: [
      {
        model: Manhwa,
        as: 'manhwa',
        through: { attributes: [] },
        include: [{ model: Genre, as: 'genre', attributes: ['id', 'nama'] }],
      },
    ],
  });
}

async function findByIdAndUserWithSummary(id, userId) {
  return Koleksi.findOne({
    where: { id, user_id: userId },
    include: INCLUDE_RINGKAS,
  });
}

async function findByIdAndUser(id, userId) {
  return Koleksi.findOne({
    where: { id, user_id: userId },
  });
}

async function create(data) {
  return Koleksi.create(data);
}

async function update(koleksi, data) {
  return koleksi.update(data);
}

async function remove(koleksi) {
  return koleksi.destroy();
}

async function addManhwa(koleksiId, manhwaId) {
  return KoleksiManhwa.findOrCreate({
    where: { koleksi_id: koleksiId, manhwa_id: manhwaId },
  });
}

async function removeManhwa(koleksiId, manhwaId) {
  return KoleksiManhwa.destroy({
    where: { koleksi_id: koleksiId, manhwa_id: manhwaId },
  });
}

module.exports = {
  findAll,
  findByIdAndUserWithManhwa,
  findByIdAndUserWithSummary,
  findByIdAndUser,
  create,
  update,
  remove,
  addManhwa,
  removeManhwa,
};
