process.env.JWT_ACCESS_SECRET = 'test_access_secret';
process.env.JWT_REFRESH_SECRET = 'test_refresh_secret';

const bcrypt = require('bcryptjs');
const request = require('supertest');

jest.mock('../src/repositories/userRepository', () => ({
  findByEmail: jest.fn(),
  findById: jest.fn(),
  createUser: jest.fn(),
  updateUser: jest.fn(),
}));

const userRepository = require('../src/repositories/userRepository');
const app = require('../src/app');

describe('Auth API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/auth/register', () => {
    test('sukses mendaftarkan user baru', async () => {
      userRepository.findByEmail.mockResolvedValue(null);
      userRepository.createUser.mockResolvedValue({
        id: 1,
        nama: 'Admaja',
        email: 'admaja@example.com',
        role: 'user',
      });

      const res = await request(app)
        .post('/api/auth/register')
        .send({
          nama: 'Admaja',
          email: 'Admaja@Example.COM',
          password: 'password123',
        });

      expect(res.status).toBe(201);
      expect(res.body).toEqual({
        id: 1,
        nama: 'Admaja',
        email: 'admaja@example.com',
        role: 'user',
      });
      expect(userRepository.createUser).toHaveBeenCalledWith(
        expect.objectContaining({
          nama: 'Admaja',
          email: 'admaja@example.com',
          password_hash: expect.any(String),
        })
      );
    });

    test('gagal validasi 400 jika data tidak lengkap atau tidak valid', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ nama: 'Ab', email: 'salah', password: '123' });

      expect(res.status).toBe(400);
      expect(res.body).toEqual({ message: 'Nama harus 3 sampai 100 karakter' });
    });

    test('gagal 409 jika email sudah terdaftar', async () => {
      userRepository.findByEmail.mockResolvedValue({ id: 1, email: 'admaja@example.com' });

      const res = await request(app)
        .post('/api/auth/register')
        .send({
          nama: 'Admaja',
          email: 'admaja@example.com',
          password: 'password123',
        });

      expect(res.status).toBe(409);
      expect(res.body).toEqual({ message: 'Email sudah terdaftar' });
    });
  });

  describe('POST /api/auth/login', () => {
    test('sukses login dan mengembalikan token serta data user', async () => {
      const passwordHash = await bcrypt.hash('password123', 10);
      userRepository.findByEmail.mockResolvedValue({
        id: 1,
        nama: 'Admaja',
        email: 'admaja@example.com',
        password_hash: passwordHash,
        role: 'user',
      });

      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'Admaja@Example.COM', password: 'password123' });

      expect(res.status).toBe(200);
      expect(res.body.accessToken).toEqual(expect.any(String));
      expect(res.body.refreshToken).toEqual(expect.any(String));
      expect(res.body.user).toEqual({
        id: 1,
        nama: 'Admaja',
        email: 'admaja@example.com',
        role: 'user',
      });
    });

    test('gagal validasi 400 jika email atau password kosong', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: '', password: '' });

      expect(res.status).toBe(400);
      expect(res.body).toEqual({ message: 'Email dan password wajib diisi' });
    });

    test('gagal 401 jika password salah', async () => {
      const passwordHash = await bcrypt.hash('password123', 10);
      userRepository.findByEmail.mockResolvedValue({
        id: 1,
        nama: 'Admaja',
        email: 'admaja@example.com',
        password_hash: passwordHash,
        role: 'user',
      });

      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'admaja@example.com', password: 'passwordsalah' });

      expect(res.status).toBe(401);
      expect(res.body).toEqual({ message: 'Email atau password salah' });
    });
  });

  describe('GET /api/auth/profile', () => {
    test('gagal 401 jika tanpa token', async () => {
      const res = await request(app).get('/api/auth/profile');

      expect(res.status).toBe(401);
      expect(res.body).toEqual({ message: 'Token tidak ditemukan' });
    });

    test('sukses mengambil profil dengan token valid', async () => {
      const passwordHash = await bcrypt.hash('password123', 10);
      userRepository.findByEmail.mockResolvedValue({
        id: 1,
        nama: 'Admaja',
        email: 'admaja@example.com',
        password_hash: passwordHash,
        role: 'user',
      });
      userRepository.findById.mockResolvedValue({
        id: 1,
        nama: 'Admaja',
        email: 'admaja@example.com',
        role: 'user',
      });

      const loginRes = await request(app)
        .post('/api/auth/login')
        .send({ email: 'admaja@example.com', password: 'password123' });

      const res = await request(app)
        .get('/api/auth/profile')
        .set('Authorization', `Bearer ${loginRes.body.accessToken}`);

      expect(res.status).toBe(200);
      expect(res.body).toEqual({
        id: 1,
        nama: 'Admaja',
        email: 'admaja@example.com',
        role: 'user',
      });
    });
  });
});
