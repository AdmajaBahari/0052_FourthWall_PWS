const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function teks(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function buatAccessToken(user) {
  return jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: process.env.JWT_ACCESS_EXPIRES || '15m' }
  );
}

function buatRefreshToken(user) {
  return jwt.sign(
    { id: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRES || '7d' }
  );
}

async function register(payload = {}) {
  const nama = teks(payload.nama);
  const email = teks(payload.email);
  const password = typeof payload.password === 'string' ? payload.password : '';

  if (!nama || !email || !password) {
    throw httpError(400, 'Nama, email, dan password wajib diisi');
  }
  if (nama.length < 3 || nama.length > 100) {
    throw httpError(400, 'Nama harus 3 sampai 100 karakter');
  }
  if (!EMAIL_REGEX.test(email)) {
    throw httpError(400, 'Format email tidak valid');
  }
  if (password.length < 8) {
    throw httpError(400, 'Password minimal 8 karakter');
  }

  const sudahAda = await userRepository.findByEmail(email);
  if (sudahAda) {
    throw httpError(409, 'Email sudah terdaftar');
  }

  const password_hash = await bcrypt.hash(password, 10);
  const user = await userRepository.createUser({ nama, email, password_hash });

  return {
    id: user.id,
    nama: user.nama,
    email: user.email,
    role: user.role,
  };
}

async function login(payload = {}) {
  const email = teks(payload.email);
  const password = typeof payload.password === 'string' ? payload.password : '';

  if (!email || !password) {
    throw httpError(400, 'Email dan password wajib diisi');
  }

  const user = await userRepository.findByEmail(email);
  if (!user) {
    throw httpError(401, 'Email atau password salah');
  }

  const cocok = await bcrypt.compare(password, user.password_hash);
  if (!cocok) {
    throw httpError(401, 'Email atau password salah');
  }

  return {
    accessToken: buatAccessToken(user),
    refreshToken: buatRefreshToken(user),
    user: {
      id: user.id,
      nama: user.nama,
      email: user.email,
      role: user.role,
    },
  };
}

async function refresh(payload = {}) {
  const { refreshToken } = payload;

  if (!refreshToken) {
    throw httpError(400, 'Refresh token wajib diisi');
  }

  let decoded;
  try {
    decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  } catch (err) {
    throw httpError(401, 'Refresh token tidak valid atau kedaluwarsa');
  }

  const user = await userRepository.findById(decoded.id);
  if (!user) {
    throw httpError(401, 'User tidak ditemukan');
  }

  return {
    accessToken: buatAccessToken(user),
  };
}

async function profile(userId) {
  const user = await userRepository.findById(userId);
  if (!user) {
    throw httpError(404, 'User tidak ditemukan');
  }

  return {
    id: user.id,
    nama: user.nama,
    email: user.email,
    role: user.role,
  };
}

module.exports = { register, login, refresh, profile };
