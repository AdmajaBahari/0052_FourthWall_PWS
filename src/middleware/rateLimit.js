const { rateLimit } = require('express-rate-limit');

const PESAN_LIMIT = { message: 'Terlalu banyak permintaan, coba lagi nanti' };
const LIMA_BELAS_MENIT = 15 * 60 * 1000;

const apiLimiter = rateLimit({
  windowMs: LIMA_BELAS_MENIT,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: PESAN_LIMIT,
});

const authLimiter = rateLimit({
  windowMs: LIMA_BELAS_MENIT,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: PESAN_LIMIT,
});

module.exports = { apiLimiter, authLimiter };
