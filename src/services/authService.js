const bcrypt = require('bcryptjs');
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

module.exports = { register };
