process.env.JWT_ACCESS_SECRET = 'test_access_secret';

const jwt = require('jsonwebtoken');
const request = require('supertest');

jest.mock('../src/repositories/progresRepository', () => ({
  findAll: jest.fn(),
  findByIdAndUser: jest.fn(),
  findByIdWithManhwa: jest.fn(),
  createWithStreak: jest.fn(),
  updateWithStreak: jest.fn(),
  remove: jest.fn(),
  findUserForUpdate: jest.fn(),
  saveUser: jest.fn(),
  getRingkasanData: jest.fn(),
}));

jest.mock('../src/repositories/manhwaRepository', () => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
}));

const manhwaRepository = require('../src/repositories/manhwaRepository');
const app = require('../src/app');

describe('Progres API (/api/progres)', () => {
  const adminToken = jwt.sign({ id: 1, role: 'admin' }, process.env.JWT_ACCESS_SECRET);
  const userToken = jwt.sign({ id: 2, role: 'user' }, process.env.JWT_ACCESS_SECRET);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('admin ditolak 403 saat mengakses /api/progres', async () => {
    const res = await request(app)
      .get('/api/progres')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(403);
    expect(res.body).toEqual({ message: 'Anda tidak memiliki akses ke resource ini' });
  });

  test('validasi 400 jika filter status tidak valid pada GET /api/progres', async () => {
    const res = await request(app)
      .get('/api/progres?status=Invalid')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ message: 'Status tidak valid' });
  });

  test('validasi 400 jika chapterTerakhir atau status tidak valid pada POST /api/progres', async () => {
    manhwaRepository.findById.mockResolvedValue({ id: 1 });

    const resChapter = await request(app)
      .post('/api/progres')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ manhwaId: 1, chapterTerakhir: -1, status: 'Reading' });

    expect(resChapter.status).toBe(400);
    expect(resChapter.body).toEqual({ message: 'Chapter terakhir harus angka 0 sampai 100000' });

    const resStatus = await request(app)
      .post('/api/progres')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ manhwaId: 1, chapterTerakhir: 10, status: 'Salah' });

    expect(resStatus.status).toBe(400);
    expect(resStatus.body).toEqual({ message: 'Status harus Reading, Completed, On Hold, atau Dropped' });
  });
});
