const { UniqueConstraintError, ForeignKeyConstraintError } = require('sequelize');

jest.mock('../src/repositories/genreRepository', () => ({
  findAllWithCount: jest.fn(),
  findById: jest.fn(),
  countManhwa: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
}));

const genreRepository = require('../src/repositories/genreRepository');
const genreService = require('../src/services/genreService');

describe('genreService (Unit)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('list mengembalikan daftar genre dengan jumlahManhwa bertipe number', async () => {
    genreRepository.findAllWithCount.mockResolvedValue([
      { id: 1, nama: 'Action', jumlahManhwa: '3' },
    ]);

    const res = await genreService.list('  act ');
    expect(genreRepository.findAllWithCount).toHaveBeenCalledWith('act');
    expect(res).toEqual([{ id: 1, nama: 'Action', jumlahManhwa: 3 }]);
  });

  test('getById melempar 404 jika id bukan angka positif', async () => {
    await expect(genreService.getById('abc')).rejects.toMatchObject({
      status: 404,
      message: 'Genre tidak ditemukan',
    });
    await expect(genreService.getById('0')).rejects.toMatchObject({
      status: 404,
      message: 'Genre tidak ditemukan',
    });
  });

  test('create melempar 400 jika nama kurang dari 2 karakter', async () => {
    await expect(genreService.create({ nama: 'A' })).rejects.toMatchObject({
      status: 400,
      message: 'Nama genre harus 2 sampai 100 karakter',
    });
  });

  test('create memetakan UniqueConstraintError menjadi 409', async () => {
    genreRepository.create.mockRejectedValue(new UniqueConstraintError({ message: 'dup' }));

    await expect(genreService.create({ nama: 'Action' })).rejects.toMatchObject({
      status: 409,
      message: 'Nama genre sudah ada',
    });
  });

  test('remove melempar 409 jika genre masih dipakai manhwa', async () => {
    genreRepository.findById.mockResolvedValue({ id: 1, nama: 'Action' });
    genreRepository.countManhwa.mockResolvedValue(2);

    await expect(genreService.remove('1')).rejects.toMatchObject({
      status: 409,
      message: 'Genre masih dipakai 2 manhwa',
    });
  });

  test('remove memetakan ForeignKeyConstraintError menjadi 409', async () => {
    genreRepository.findById.mockResolvedValue({ id: 1, nama: 'Action' });
    genreRepository.countManhwa.mockResolvedValue(0);
    genreRepository.remove.mockRejectedValue(new ForeignKeyConstraintError({ message: 'fk' }));

    await expect(genreService.remove('1')).rejects.toMatchObject({
      status: 409,
      message: 'Genre masih dipakai manhwa',
    });
  });
});
