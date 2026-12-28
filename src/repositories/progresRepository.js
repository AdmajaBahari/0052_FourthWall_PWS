const { Op, QueryTypes } = require('sequelize');
const sequelize = require('../config/database');
const { User, Genre, Manhwa, ProgresBaca } = require('../models');

const SERTAKAN_MANHWA = [{
  model: Manhwa,
  as: 'manhwa',
  include: [{ model: Genre, as: 'genre', attributes: ['id', 'nama'] }],
}];

async function findAll({ userId, status, search } = {}) {
  const where = { user_id: userId };
  if (status !== undefined) where.status = status;
  if (search) where['$manhwa.judul$'] = { [Op.iLike]: `%${search}%` };

  return ProgresBaca.findAll({
    where,
    include: SERTAKAN_MANHWA,
    order: [[{ model: Manhwa, as: 'manhwa' }, 'judul', 'ASC']],
  });
}

async function findByIdAndUser(id, userId, { includeManhwa = false } = {}) {
  return ProgresBaca.findOne({
    where: { id, user_id: userId },
    ...(includeManhwa ? { include: SERTAKAN_MANHWA } : {}),
  });
}

async function findByIdWithManhwa(id) {
  return ProgresBaca.findByPk(id, { include: SERTAKAN_MANHWA });
}

async function createWithStreak(data, onTransaction) {
  return sequelize.transaction(async (t) => {
    const progres = await ProgresBaca.create(data, { transaction: t });
    if (onTransaction) await onTransaction(t);
    return progres;
  });
}

async function updateWithStreak(progres, data, onTransaction) {
  return sequelize.transaction(async (t) => {
    await progres.update(data, { transaction: t });
    if (onTransaction) await onTransaction(t);
  });
}

async function remove(progres) {
  return progres.destroy();
}

async function findUserForUpdate(userId, transaction) {
  return User.findByPk(userId, { transaction, lock: transaction.LOCK.UPDATE });
}

async function saveUser(user, transaction) {
  return user.save({ transaction });
}

async function getRingkasanData(userId) {
  const [reading, completed, catatanRows, user] = await Promise.all([
    ProgresBaca.count({ where: { user_id: userId, status: 'Reading' } }),
    ProgresBaca.count({ where: { user_id: userId, status: 'Completed' } }),
    sequelize.query('SELECT COUNT(*) AS jumlah FROM catatan WHERE user_id = :userId', {
      replacements: { userId },
      type: QueryTypes.SELECT,
    }),
    User.findByPk(userId),
  ]);

  return {
    reading,
    completed,
    catatan: Number(catatanRows[0].jumlah),
    user,
  };
}

module.exports = {
  findAll,
  findByIdAndUser,
  findByIdWithManhwa,
  createWithStreak,
  updateWithStreak,
  remove,
  findUserForUpdate,
  saveUser,
  getRingkasanData,
};
