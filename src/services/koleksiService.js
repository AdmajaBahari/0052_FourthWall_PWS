const koleksiRepository = require('../repositories/koleksiRepository');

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

function bacaKoleksi(body = {}) {
  const nama = teks(body.nama);
  const deskripsi = teks(body.deskripsi);

  if (!nama || nama.length > 150) {
    throw httpError(400, 'Nama koleksi wajib diisi, maksimal 150 karakter');
  }
  if (deskripsi.length > 2000) {
    throw httpError(400, 'Deskripsi maksimal 2000 karakter');
  }
  return { nama, deskripsi: deskripsi || null };
}

function manhwaKeJson(m) {
  return {
    id: m.id,
    genreId: m.genre_id,
    genre: m.genre ? m.genre.nama : '',
    judul: m.judul,
    author: m.author,
    sinopsis: m.sinopsis,
    coverPath: m.cover_path,
    chapterTerbaru: m.chapter_terbaru,
    statusTerbit: m.status_terbit,
  };
}

function ringkasKeJson(k) {
  const daftarManhwa = Array.isArray(k.manhwa) ? k.manhwa : [];
  const coverPertama = daftarManhwa.find((m) => m.cover_path)?.cover_path || null;
  return {
    id: k.id,
    nama: k.nama,
    deskripsi: k.deskripsi || '',
    jumlahManhwa: daftarManhwa.length,
    manhwaIds: daftarManhwa.map((m) => m.id),
    coverPath: coverPertama,
  };
}

async function list(userId, query = {}) {
  const search = teks(query.search);
  const daftar = await koleksiRepository.findAll({ userId, search });
  return daftar.map(ringkasKeJson);
}

async function detail(userId, rawId) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Koleksi tidak ditemukan');
  }

  const koleksi = await koleksiRepository.findByIdAndUserWithManhwa(id, userId);
  if (!koleksi) {
    throw httpError(404, 'Koleksi tidak ditemukan');
  }

  const daftarManhwa = Array.isArray(koleksi.manhwa) ? koleksi.manhwa : [];
  return {
    id: koleksi.id,
    nama: koleksi.nama,
    deskripsi: koleksi.deskripsi || '',
    manhwa: daftarManhwa.map(manhwaKeJson),
  };
}

async function create(userId, payload = {}) {
  const data = bacaKoleksi(payload);
  const baru = await koleksiRepository.create({
    ...data,
    user_id: userId,
  });
  return ringkasKeJson(baru);
}

async function update(userId, rawId, payload = {}) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Koleksi tidak ditemukan');
  }

  const koleksi = await koleksiRepository.findByIdAndUserWithSummary(id, userId);
  if (!koleksi) {
    throw httpError(404, 'Koleksi tidak ditemukan');
  }

  const data = bacaKoleksi(payload);
  await koleksiRepository.update(koleksi, data);
  return ringkasKeJson(koleksi);
}

async function remove(userId, rawId) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Koleksi tidak ditemukan');
  }

  const koleksi = await koleksiRepository.findByIdAndUser(id, userId);
  if (!koleksi) {
    throw httpError(404, 'Koleksi tidak ditemukan');
  }

  await koleksiRepository.remove(koleksi);
  return { message: 'Koleksi berhasil dihapus' };
}

module.exports = { list, detail, create, update, remove };
