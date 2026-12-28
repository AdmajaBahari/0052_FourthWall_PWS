const { UniqueConstraintError, ForeignKeyConstraintError } = require('sequelize');
const genreRepository = require('../repositories/genreRepository');

function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function bacaNama(body = {}) {
  const nama = typeof body?.nama === 'string' ? body.nama.trim() : '';
  return nama.length >= 2 && nama.length <= 100 ? nama : null;
}

function parsePositiveId(rawId) {
  const str = String(rawId);
  if (!/^\d+$/.test(str)) {
    return null;
  }
  const num = Number(str);
  return num > 0 ? num : null;
}

function mapConstraintError(err) {
  if (err instanceof UniqueConstraintError) {
    throw httpError(409, 'Nama genre sudah ada');
  }
  if (err instanceof ForeignKeyConstraintError) {
    throw httpError(409, 'Genre masih dipakai manhwa');
  }
  throw err;
}

async function list(searchQuery) {
  const search = typeof searchQuery === 'string' ? searchQuery.trim() : '';
  const genres = await genreRepository.findAllWithCount(search);

  return genres.map((g) => ({
    id: g.id,
    nama: g.nama,
    jumlahManhwa: Number(g.jumlahManhwa),
  }));
}

async function getById(rawId) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Genre tidak ditemukan');
  }

  const genre = await genreRepository.findById(id);
  if (!genre) {
    throw httpError(404, 'Genre tidak ditemukan');
  }

  const jumlahManhwa = await genreRepository.countManhwa(genre.id);
  return { id: genre.id, nama: genre.nama, jumlahManhwa };
}

async function create(payload = {}) {
  const nama = bacaNama(payload);
  if (!nama) {
    throw httpError(400, 'Nama genre harus 2 sampai 100 karakter');
  }

  try {
    const genre = await genreRepository.create({ nama });
    return { id: genre.id, nama: genre.nama, jumlahManhwa: 0 };
  } catch (err) {
    mapConstraintError(err);
  }
}

async function update(rawId, payload = {}) {
  const nama = bacaNama(payload);
  if (!nama) {
    throw httpError(400, 'Nama genre harus 2 sampai 100 karakter');
  }

  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Genre tidak ditemukan');
  }

  const genre = await genreRepository.findById(id);
  if (!genre) {
    throw httpError(404, 'Genre tidak ditemukan');
  }

  try {
    await genreRepository.update(genre, { nama });
  } catch (err) {
    mapConstraintError(err);
  }

  const jumlahManhwa = await genreRepository.countManhwa(genre.id);
  return { id: genre.id, nama: genre.nama, jumlahManhwa };
}

async function remove(rawId) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Genre tidak ditemukan');
  }

  const genre = await genreRepository.findById(id);
  if (!genre) {
    throw httpError(404, 'Genre tidak ditemukan');
  }

  const dipakai = await genreRepository.countManhwa(genre.id);
  if (dipakai > 0) {
    throw httpError(409, `Genre masih dipakai ${dipakai} manhwa`);
  }

  try {
    await genreRepository.remove(genre);
  } catch (err) {
    mapConstraintError(err);
  }

  return { message: 'Genre berhasil dihapus' };
}

module.exports = { list, getById, create, update, remove };
