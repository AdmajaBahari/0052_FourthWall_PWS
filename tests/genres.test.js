process.env.JWT_ACCESS_SECRET = 'test_access_secret';

const jwt = require('jsonwebtoken');
const request = require('supertest');
const { UniqueConstraintError } = require('sequelize');

jest.mock('../src/repositories/genreRepository', () => ({
  findAllWithCount: jest.fn(),
  findById: jest.fn(),
  countManhwa: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
}));

const genreRepository = require('../src/repositories/genreRepository');
const app = require('../src/app');

describe('Genres API (/api/genres)', () => {
  const userToken = jwt.sign({ id: 2, role: 'user' }, process.env.JWT_ACCESS_SECRET);
  const adminToken = jwt.sign({ id: 1, role: 'admin' }, process.env.JWT_ACCESS_SECRET);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('user biasa ditolak 403 saat POST /api/genres', async () => {
    const res = await request(app)
      .post('/api/genres')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ nama: 'Fantasy' });

    expect(res.status).toBe(403);
    expect(res.body).toEqual({ message: 'Anda tidak memiliki akses ke resource ini' });
  });

  test('admin berhasil membuat genre 201', async () => {
    genreRepository.create.mockResolvedValue({ id: 1, nama: 'Fantasy' });

    const res = await request(app)
      .post('/api/genres')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ nama: 'Fantasy' });

    expect(res.status).toBe(201);
    expect(res.body).toEqual({ id: 1, nama: 'Fantasy', jumlahManhwa: 0 });
  });

  test('gagal 409 jika nama genre sudah ada', async () => {
    genreRepository.create.mockRejectedValue(new UniqueConstraintError({ message: 'dup' }));

    const res = await request(app)
      .post('/api/genres')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ nama: 'Action' });

    expect(res.status).toBe(409);
    expect(res.body).toEqual({ message: 'Nama genre sudah ada' });
  });

  test('id tidak valid dibalas 404', async () => {
    const res = await request(app)
      .get('/api/genres/abc')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ message: 'Genre tidak ditemukan' });
  });
});
