const catatanRepository = require('../repositories/catatanRepository');
const manhwaRepository = require('../repositories/manhwaRepository');

function teks(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function parsePositiveId(rawId) {
  const str = String(rawId);
  if (!/^\d+$/.test(str)) {
    return null;
  }
  const num = Number(str);
  return num > 0 ? num : null;
}

function keJson(c) {
  return {
    id: c.id,
    manhwaId: c.manhwa_id,
    manhwaJudul: c.manhwa.judul,
    judul: c.judul,
    isi: c.isi,
  };
}

function bacaCatatan(body = {}) {
  const judul = teks(body.judul);
  const isi = teks(body.isi);

  if (!judul || judul.length > 200) {
    throw httpError(400, 'Judul wajib diisi, maksimal 200 karakter');
  }
  if (!isi || isi.length > 10000) {
    throw httpError(400, 'Isi wajib diisi, maksimal 10000 karakter');
  }
  return { judul, isi };
}

async function list(userId, query = {}) {
  let manhwaId;
  if (query.manhwaId !== undefined) {
    manhwaId = Number(query.manhwaId);
    if (!Number.isInteger(manhwaId) || manhwaId < 1) {
      throw httpError(400, 'manhwaId tidak valid');
    }
  }

  const search = teks(query.search);
  const daftar = await catatanRepository.findAll({ userId, manhwaId, search });
  return daftar.map(keJson);
}

async function detail(userId, rawId) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Catatan tidak ditemukan');
  }

  const catatan = await catatanRepository.findByIdAndUser(id, userId, { includeManhwa: true });
  if (!catatan) {
    throw httpError(404, 'Catatan tidak ditemukan');
  }

  return keJson(catatan);
}

async function create(userId, payload = {}) {
  const { manhwaId } = payload || {};
  if (!Number.isInteger(manhwaId) || manhwaId < 1 || !(await manhwaRepository.findById(manhwaId))) {
    throw httpError(400, 'Manhwa tidak ditemukan');
  }

  const data = bacaCatatan(payload);
  const baru = await catatanRepository.create({
    ...data,
    user_id: userId,
    manhwa_id: manhwaId,
  });
  const lengkap = await catatanRepository.findByIdWithManhwa(baru.id);
  return keJson(lengkap);
}

async function update(userId, rawId, payload = {}) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Catatan tidak ditemukan');
  }

  const catatan = await catatanRepository.findByIdAndUser(id, userId);
  if (!catatan) {
    throw httpError(404, 'Catatan tidak ditemukan');
  }

  const data = bacaCatatan(payload);
  await catatanRepository.update(catatan, data);
  const lengkap = await catatanRepository.findByIdWithManhwa(catatan.id);
  return keJson(lengkap);
}

async function remove(userId, rawId) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Catatan tidak ditemukan');
  }

  const catatan = await catatanRepository.findByIdAndUser(id, userId);
  if (!catatan) {
    throw httpError(404, 'Catatan tidak ditemukan');
  }

  await catatanRepository.remove(catatan);
  return { message: 'Catatan berhasil dihapus' };
}

module.exports = { list, detail, create, update, remove };
