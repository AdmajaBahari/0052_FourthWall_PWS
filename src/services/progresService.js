const { UniqueConstraintError } = require('sequelize');
const progresRepository = require('../repositories/progresRepository');
const manhwaRepository = require('../repositories/manhwaRepository');

const STATUS = ['Reading', 'Completed', 'On Hold', 'Dropped'];
const ZONA_WIB = 'Asia/Jakarta';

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

function keJson(p) {
  return {
    id: p.id,
    manhwaId: p.manhwa_id,
    judul: p.manhwa.judul,
    genre: p.manhwa.genre.nama,
    coverPath: p.manhwa.cover_path,
    chapterTerbaru: p.manhwa.chapter_terbaru,
    statusTerbit: p.manhwa.status_terbit,
    chapterTerakhir: p.chapter_terakhir,
    status: p.status,
  };
}

function bacaProgres(body = {}) {
  const { chapterTerakhir, status } = body;

  if (!Number.isInteger(chapterTerakhir) || chapterTerakhir < 0 || chapterTerakhir > 100000) {
    throw httpError(400, 'Chapter terakhir harus angka 0 sampai 100000');
  }
  if (!STATUS.includes(status)) {
    throw httpError(400, 'Status harus Reading, Completed, On Hold, atau Dropped');
  }
  return { chapter_terakhir: chapterTerakhir, status };
}

function hariWib() {
  const hariIni = new Intl.DateTimeFormat('en-CA', { timeZone: ZONA_WIB }).format(new Date());
  const [y, m, d] = hariIni.split('-').map(Number);
  const kemarin = new Date(Date.UTC(y, m - 1, d - 1)).toISOString().slice(0, 10);
  return { hariIni, kemarin };
}

async function catatAktivitas(userId, transaction) {
  const { hariIni, kemarin } = hariWib();
  const user = await progresRepository.findUserForUpdate(userId, transaction);
  if (!user) return;

  if (user.tanggal_aktif_terakhir === hariIni) return;

  user.streak_saat_ini = user.tanggal_aktif_terakhir === kemarin ? user.streak_saat_ini + 1 : 1;
  user.tanggal_aktif_terakhir = hariIni;
  await progresRepository.saveUser(user, transaction);
}

function streakTampil(user) {
  const { hariIni, kemarin } = hariWib();
  const terakhir = user.tanggal_aktif_terakhir;
  return terakhir === hariIni || terakhir === kemarin ? user.streak_saat_ini : 0;
}

async function ringkasan(userId) {
  const { reading, completed, catatan, user } = await progresRepository.getRingkasanData(userId);
  if (!user) {
    throw httpError(404, 'User tidak ditemukan');
  }

  return {
    reading,
    completed,
    catatan,
    streak: streakTampil(user),
  };
}

async function list(userId, query = {}) {
  let status;
  if (query.status !== undefined) {
    if (!STATUS.includes(query.status)) {
      throw httpError(400, 'Status tidak valid');
    }
    status = query.status;
  }

  const search = teks(query.search);
  const daftar = await progresRepository.findAll({ userId, status, search });
  return daftar.map(keJson);
}

async function detail(userId, rawId) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Progres tidak ditemukan');
  }

  const progres = await progresRepository.findByIdAndUser(id, userId, { includeManhwa: true });
  if (!progres) {
    throw httpError(404, 'Progres tidak ditemukan');
  }

  return keJson(progres);
}

async function create(userId, payload = {}) {
  const { manhwaId } = payload || {};
  if (!Number.isInteger(manhwaId) || manhwaId < 1 || !(await manhwaRepository.findById(manhwaId))) {
    throw httpError(400, 'Manhwa tidak ditemukan');
  }

  const data = bacaProgres(payload);

  let baru;
  try {
    baru = await progresRepository.createWithStreak(
      { ...data, user_id: userId, manhwa_id: manhwaId },
      (t) => catatAktivitas(userId, t)
    );
  } catch (err) {
    if (err instanceof UniqueConstraintError) {
      throw httpError(409, 'Progres untuk manhwa ini sudah ada');
    }
    throw err;
  }

  const lengkap = await progresRepository.findByIdWithManhwa(baru.id);
  return keJson(lengkap);
}

async function update(userId, rawId, payload = {}) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Progres tidak ditemukan');
  }

  const progres = await progresRepository.findByIdAndUser(id, userId);
  if (!progres) {
    throw httpError(404, 'Progres tidak ditemukan');
  }

  const data = bacaProgres(payload);
  const berubah = data.chapter_terakhir !== progres.chapter_terakhir
    || data.status !== progres.status;

  await progresRepository.updateWithStreak(
    progres,
    data,
    berubah ? (t) => catatAktivitas(userId, t) : null
  );

  const lengkap = await progresRepository.findByIdWithManhwa(progres.id);
  return keJson(lengkap);
}

async function remove(userId, rawId) {
  const id = parsePositiveId(rawId);
  if (!id) {
    throw httpError(404, 'Progres tidak ditemukan');
  }

  const progres = await progresRepository.findByIdAndUser(id, userId);
  if (!progres) {
    throw httpError(404, 'Progres tidak ditemukan');
  }

  await progresRepository.remove(progres);
  return { message: 'Progres berhasil dihapus' };
}

module.exports = { list, ringkasan, detail, create, update, remove };
