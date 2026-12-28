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

function keJson(m) {
  return {
    id: m.id,
    genreId: m.genre_id,
    genre: m.genre.nama,
    judul: m.judul,
    author: m.author,
    sinopsis: m.sinopsis,
    coverPath: m.cover_path,
    chapterTerbaru: m.chapter_terbaru,
    statusTerbit: m.status_terbit,
  };
}

async function list(query = {}) {
  const search = teks(query.search);
  let genreId;

  if (query.genreId !== undefined) {
    genreId = Number(query.genreId);
    if (!Number.isInteger(genreId) || genreId < 1) {
      throw httpError(400, 'genreId tidak valid');
    }
  }

  const daftar = await manhwaRepository.findAll({ search, genreId });
  return daftar.map(keJson);
}

async function detail(rawId) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Manhwa tidak ditemukan');
  }

  const manhwa = await manhwaRepository.findById(id);
  if (!manhwa) {
    throw httpError(404, 'Manhwa tidak ditemukan');
  }

  return keJson(manhwa);
}

module.exports = { list, detail };
