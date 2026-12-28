const { Op } = require('sequelize');
const { Manhwa, Catatan } = require('../models');

const SERTAKAN_MANHWA = [{ model: Manhwa, as: 'manhwa', attributes: ['id', 'judul'] }];

async function findAll({ userId, manhwaId, search } = {}) {
  const where = { user_id: userId };
  if (manhwaId !== undefined) where.manhwa_id = manhwaId;
  if (search) {
    where[Op.or] = [
      { judul: { [Op.iLike]: `%${search}%` } },
      { isi: { [Op.iLike]: `%${search}%` } },
    ];
  }

  return Catatan.findAll({
    where,
    include: SERTAKAN_MANHWA,
    order: [['id', 'DESC']],
  });
}

async function findByIdAndUser(id, userId, { includeManhwa = false } = {}) {
  return Catatan.findOne({
    where: { id, user_id: userId },
    ...(includeManhwa ? { include: SERTAKAN_MANHWA } : {}),
  });
}

async function findByIdWithManhwa(id) {
  return Catatan.findByPk(id, { include: SERTAKAN_MANHWA });
}

async function create(data) {
  return Catatan.create(data);
}

async function update(catatan, data) {
  return catatan.update(data);
}

async function remove(catatan) {
  return catatan.destroy();
}

module.exports = {
  findAll,
  findByIdAndUser,
  findByIdWithManhwa,
  create,
  update,
  remove,
};
