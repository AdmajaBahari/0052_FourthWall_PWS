const { ForeignKeyConstraintError } = require('sequelize');
const manhwaRepository = require('../repositories/manhwaRepository');
const genreRepository = require('../repositories/genreRepository');

const STATUS_TERBIT = ['Ongoing', 'Tamat'];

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

async function bacaInput(body = {}) {
  const judul = teks(body.judul);
  const author = teks(body.author);
  const sinopsis = teks(body.sinopsis);
  const { genreId, chapterTerbaru, statusTerbit, coverPath } = body;

  if (!judul || judul.length > 200) {
    throw httpError(400, 'Judul wajib diisi, maksimal 200 karakter');
  }
  if (!author || author.length > 150) {
    throw httpError(400, 'Author wajib diisi, maksimal 150 karakter');
  }
  if (!sinopsis || sinopsis.length > 5000) {
    throw httpError(400, 'Sinopsis wajib diisi, maksimal 5000 karakter');
  }
  if (!Number.isInteger(chapterTerbaru) || chapterTerbaru < 0 || chapterTerbaru > 100000) {
    throw httpError(400, 'Chapter terbaru harus angka 0 sampai 100000');
  }
  if (!STATUS_TERBIT.includes(statusTerbit)) {
    throw httpError(400, 'Status terbit harus Ongoing atau Tamat');
  }
  if (coverPath != null && (typeof coverPath !== 'string' || coverPath.length > 500)) {
    throw httpError(400, 'Path cover tidak valid');
  }
  if (!Number.isInteger(genreId) || genreId < 1 || !(await genreRepository.findById(genreId))) {
    throw httpError(400, 'Genre tidak ditemukan');
  }

  const data = {
    genre_id: genreId,
    judul,
    author,
    sinopsis,
    chapter_terbaru: chapterTerbaru,
    status_terbit: statusTerbit,
  };
  if (coverPath !== undefined) data.cover_path = coverPath;

  return data;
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

async function create(payload = {}) {
  const data = await bacaInput(payload);

  try {
    const manhwa = await manhwaRepository.create(data);
    return keJson(manhwa);
  } catch (err) {
    if (err instanceof ForeignKeyConstraintError) {
      throw httpError(400, 'Genre tidak ditemukan');
    }
    throw err;
  }
}

async function update(rawId, payload = {}) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Manhwa tidak ditemukan');
  }

  const manhwa = await manhwaRepository.findById(id);
  if (!manhwa) {
    throw httpError(404, 'Manhwa tidak ditemukan');
  }

  const data = await bacaInput(payload);

  try {
    const updated = await manhwaRepository.update(manhwa, data);
    return keJson(updated);
  } catch (err) {
    if (err instanceof ForeignKeyConstraintError) {
      throw httpError(400, 'Genre tidak ditemukan');
    }
    throw err;
  }
}

async function remove(rawId) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Manhwa tidak ditemukan');
  }

  const manhwa = await manhwaRepository.findById(id);
  if (!manhwa) {
    throw httpError(404, 'Manhwa tidak ditemukan');
  }

  await manhwaRepository.remove(manhwa);
  return { message: 'Manhwa berhasil dihapus' };
}

module.exports = { list, detail, create, update, remove };
