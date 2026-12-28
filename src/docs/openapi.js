const errorSchema = { $ref: '#/components/schemas/ErrorResponse' };

const errorResponses = {
  400: { description: 'Permintaan tidak valid', content: { 'application/json': { schema: errorSchema } } },
  401: { description: 'Autentikasi gagal atau token tidak valid', content: { 'application/json': { schema: errorSchema } } },
  403: { description: 'Tidak memiliki akses ke resource ini', content: { 'application/json': { schema: errorSchema } } },
  404: { description: 'Resource tidak ditemukan', content: { 'application/json': { schema: errorSchema } } },
  409: { description: 'Konflik data', content: { 'application/json': { schema: errorSchema } } },
  429: { description: 'Terlalu banyak permintaan', content: { 'application/json': { schema: errorSchema } } },
};

const openapi = {
  openapi: '3.0.3',
  info: {
    title: 'FourthWall API',
    version: '1.0.0',
    description: 'REST API untuk FourthWall, tracker progres baca dan catatan pribadi manhwa.',
  },
  servers: [{ url: '/' }],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      ErrorResponse: {
        type: 'object',
        properties: {
          message: { type: 'string' },
        },
        required: ['message'],
      },
      MessageResponse: {
        type: 'object',
        properties: {
          message: { type: 'string' },
        },
        required: ['message'],
      },
      User: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          nama: { type: 'string' },
          email: { type: 'string', format: 'email' },
          role: { type: 'string', enum: ['admin', 'user'] },
        },
        required: ['id', 'nama', 'email', 'role'],
      },
      RegisterRequest: {
        type: 'object',
        required: ['nama', 'email', 'password'],
        properties: {
          nama: { type: 'string', minLength: 3, maxLength: 100 },
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 8 },
        },
      },
      LoginRequest: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string' },
        },
      },
      LoginResponse: {
        type: 'object',
        properties: {
          accessToken: { type: 'string' },
          refreshToken: { type: 'string' },
          user: { $ref: '#/components/schemas/User' },
        },
        required: ['accessToken', 'refreshToken', 'user'],
      },
      RefreshRequest: {
        type: 'object',
        required: ['refreshToken'],
        properties: {
          refreshToken: { type: 'string' },
        },
      },
      RefreshResponse: {
        type: 'object',
        properties: {
          accessToken: { type: 'string' },
        },
        required: ['accessToken'],
      },
      UpdateProfileRequest: {
        type: 'object',
        required: ['nama'],
        properties: {
          nama: { type: 'string', minLength: 3, maxLength: 100 },
        },
      },
      UpdatePasswordRequest: {
        type: 'object',
        required: ['passwordLama', 'passwordBaru', 'konfirmasiPassword'],
        properties: {
          passwordLama: { type: 'string' },
          passwordBaru: { type: 'string', minLength: 8 },
          konfirmasiPassword: { type: 'string', minLength: 8 },
        },
      },
      Genre: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          nama: { type: 'string' },
          jumlahManhwa: { type: 'integer' },
        },
        required: ['id', 'nama', 'jumlahManhwa'],
      },
      GenreRequest: {
        type: 'object',
        required: ['nama'],
        properties: {
          nama: { type: 'string', minLength: 2, maxLength: 100 },
        },
      },
      Manhwa: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          genreId: { type: 'integer' },
          genre: { type: 'string' },
          judul: { type: 'string' },
          author: { type: 'string' },
          sinopsis: { type: 'string' },
          coverPath: { type: 'string', nullable: true },
          chapterTerbaru: { type: 'integer' },
          statusTerbit: { type: 'string', enum: ['Ongoing', 'Tamat'] },
        },
        required: ['id', 'genreId', 'genre', 'judul', 'author', 'sinopsis', 'coverPath', 'chapterTerbaru', 'statusTerbit'],
      },
      ManhwaRequest: {
        type: 'object',
        required: ['genreId', 'judul', 'author', 'sinopsis', 'chapterTerbaru', 'statusTerbit'],
        properties: {
          genreId: { type: 'integer', minimum: 1 },
          judul: { type: 'string', maxLength: 200 },
          author: { type: 'string', maxLength: 150 },
          sinopsis: { type: 'string', maxLength: 5000 },
          coverPath: { type: 'string', maxLength: 500, nullable: true },
          chapterTerbaru: { type: 'integer', minimum: 0, maximum: 100000 },
          statusTerbit: { type: 'string', enum: ['Ongoing', 'Tamat'] },
        },
      },
      Progres: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          manhwaId: { type: 'integer' },
          judul: { type: 'string' },
          genre: { type: 'string' },
          coverPath: { type: 'string', nullable: true },
          chapterTerbaru: { type: 'integer' },
          statusTerbit: { type: 'string', enum: ['Ongoing', 'Tamat'] },
          chapterTerakhir: { type: 'integer' },
          status: { type: 'string', enum: ['Reading', 'Completed', 'On Hold', 'Dropped'] },
        },
        required: ['id', 'manhwaId', 'judul', 'genre', 'coverPath', 'chapterTerbaru', 'statusTerbit', 'chapterTerakhir', 'status'],
      },
      ProgresCreateRequest: {
        type: 'object',
        required: ['manhwaId', 'chapterTerakhir', 'status'],
        properties: {
          manhwaId: { type: 'integer', minimum: 1 },
          chapterTerakhir: { type: 'integer', minimum: 0, maximum: 100000 },
          status: { type: 'string', enum: ['Reading', 'Completed', 'On Hold', 'Dropped'] },
        },
      },
      ProgresUpdateRequest: {
        type: 'object',
        required: ['chapterTerakhir', 'status'],
        properties: {
          chapterTerakhir: { type: 'integer', minimum: 0, maximum: 100000 },
          status: { type: 'string', enum: ['Reading', 'Completed', 'On Hold', 'Dropped'] },
        },
      },
      RingkasanResponse: {
        type: 'object',
        properties: {
          reading: { type: 'integer' },
          completed: { type: 'integer' },
          catatan: { type: 'integer' },
          streak: { type: 'integer' },
        },
        required: ['reading', 'completed', 'catatan', 'streak'],
      },
      Catatan: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          manhwaId: { type: 'integer' },
          manhwaJudul: { type: 'string' },
          judul: { type: 'string' },
          isi: { type: 'string' },
        },
        required: ['id', 'manhwaId', 'manhwaJudul', 'judul', 'isi'],
      },
      CatatanCreateRequest: {
        type: 'object',
        required: ['manhwaId', 'judul', 'isi'],
        properties: {
          manhwaId: { type: 'integer', minimum: 1 },
          judul: { type: 'string', maxLength: 200 },
          isi: { type: 'string', maxLength: 10000 },
        },
      },
      CatatanUpdateRequest: {
        type: 'object',
        required: ['judul', 'isi'],
        properties: {
          judul: { type: 'string', maxLength: 200 },
          isi: { type: 'string', maxLength: 10000 },
        },
      },
      KoleksiSummary: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          nama: { type: 'string' },
          deskripsi: { type: 'string' },
          jumlahManhwa: { type: 'integer' },
          manhwaIds: { type: 'array', items: { type: 'integer' } },
          coverPath: { type: 'string', nullable: true },
        },
        required: ['id', 'nama', 'deskripsi', 'jumlahManhwa', 'manhwaIds', 'coverPath'],
      },
      KoleksiDetail: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          nama: { type: 'string' },
          deskripsi: { type: 'string' },
          manhwa: { type: 'array', items: { $ref: '#/components/schemas/Manhwa' } },
        },
        required: ['id', 'nama', 'deskripsi', 'manhwa'],
      },
      KoleksiRequest: {
        type: 'object',
        required: ['nama'],
        properties: {
          nama: { type: 'string', maxLength: 150 },
          deskripsi: { type: 'string', maxLength: 2000 },
        },
      },
      KoleksiAddManhwaRequest: {
        type: 'object',
        required: ['manhwaId'],
        properties: {
          manhwaId: { type: 'integer', minimum: 1 },
        },
      },
    },
  },
  paths: {
    '/': {
      get: {
        tags: ['Health'],
        summary: 'Informasi dasar API',
        responses: {
          200: {
            description: 'API berjalan',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    app: { type: 'string' },
                    status: { type: 'string' },
                    cek: { type: 'string' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/health': {
      get: {
        tags: ['Health'],
        summary: 'Cek kesehatan server',
        responses: {
          200: {
            description: 'Server sehat',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string' },
                    app: { type: 'string' },
                  },
                },
              },
            },
          },
          429: errorResponses[429],
        },
      },
    },
    '/api/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Registrasi akun user baru',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/RegisterRequest' } } },
        },
        responses: {
          201: { description: 'User berhasil dibuat', content: { 'application/json': { schema: { $ref: '#/components/schemas/User' } } } },
          400: errorResponses[400],
          409: errorResponses[409],
          429: errorResponses[429],
        },
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Login user atau admin',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginRequest' } } },
        },
        responses: {
          200: { description: 'Login berhasil', content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginResponse' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          429: errorResponses[429],
        },
      },
    },
    '/api/auth/refresh': {
      post: {
        tags: ['Auth'],
        summary: 'Perbarui access token menggunakan refresh token',
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/RefreshRequest' } } },
        },
        responses: {
          200: { description: 'Access token baru', content: { 'application/json': { schema: { $ref: '#/components/schemas/RefreshResponse' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          429: errorResponses[429],
        },
      },
    },
    '/api/auth/profile': {
      get: {
        tags: ['Auth'],
        summary: 'Ambil profil pengguna yang sedang login',
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: 'Profil pengguna', content: { 'application/json': { schema: { $ref: '#/components/schemas/User' } } } },
          401: errorResponses[401],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
      put: {
        tags: ['Auth'],
        summary: 'Perbarui nama profil pengguna',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/UpdateProfileRequest' } } },
        },
        responses: {
          200: { description: 'Profil berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/User' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
    },
    '/api/auth/password': {
      put: {
        tags: ['Auth'],
        summary: 'Ubah password pengguna',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/UpdatePasswordRequest' } } },
        },
        responses: {
          200: { description: 'Password berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
    },
    '/api/genres': {
      get: {
        tags: ['Genres'],
        summary: 'Daftar dan pencarian genre',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Kata kunci pencarian nama genre' },
        ],
        responses: {
          200: { description: 'Daftar genre', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Genre' } } } } },
          401: errorResponses[401],
          429: errorResponses[429],
        },
      },
      post: {
        tags: ['Genres'],
        summary: 'Tambah genre baru (khusus admin)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/GenreRequest' } } },
        },
        responses: {
          201: { description: 'Genre berhasil dibuat', content: { 'application/json': { schema: { $ref: '#/components/schemas/Genre' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          409: errorResponses[409],
          429: errorResponses[429],
        },
      },
    },
    '/api/genres/{id}': {
      get: {
        tags: ['Genres'],
        summary: 'Detail genre berdasarkan ID',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Detail genre', content: { 'application/json': { schema: { $ref: '#/components/schemas/Genre' } } } },
          401: errorResponses[401],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
      put: {
        tags: ['Genres'],
        summary: 'Ubah nama genre (khusus admin)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/GenreRequest' } } },
        },
        responses: {
          200: { description: 'Genre berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/Genre' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          409: errorResponses[409],
          429: errorResponses[429],
        },
      },
      delete: {
        tags: ['Genres'],
        summary: 'Hapus genre (khusus admin)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Genre berhasil dihapus', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          409: errorResponses[409],
          429: errorResponses[429],
        },
      },
    },
    '/api/manhwa': {
      get: {
        tags: ['Manhwa'],
        summary: 'Daftar, pencarian, dan filter manhwa',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Kata kunci pencarian judul manhwa' },
          { name: 'genreId', in: 'query', schema: { type: 'integer', minimum: 1 }, description: 'Filter berdasarkan ID genre' },
        ],
        responses: {
          200: { description: 'Daftar manhwa', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Manhwa' } } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          429: errorResponses[429],
        },
      },
      post: {
        tags: ['Manhwa'],
        summary: 'Tambah manhwa baru (khusus admin)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ManhwaRequest' } } },
        },
        responses: {
          201: { description: 'Manhwa berhasil dibuat', content: { 'application/json': { schema: { $ref: '#/components/schemas/Manhwa' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          429: errorResponses[429],
        },
      },
    },
    '/api/manhwa/{id}': {
      get: {
        tags: ['Manhwa'],
        summary: 'Detail manhwa berdasarkan ID',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Detail manhwa', content: { 'application/json': { schema: { $ref: '#/components/schemas/Manhwa' } } } },
          401: errorResponses[401],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
      put: {
        tags: ['Manhwa'],
        summary: 'Ubah data manhwa (khusus admin)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ManhwaRequest' } } },
        },
        responses: {
          200: { description: 'Manhwa berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/Manhwa' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
      delete: {
        tags: ['Manhwa'],
        summary: 'Hapus manhwa (khusus admin)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Manhwa berhasil dihapus', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
    },
    '/api/progres/ringkasan': {
      get: {
        tags: ['Progres'],
        summary: 'Ringkasan progres baca dan streak membaca user',
        security: [{ bearerAuth: [] }],
        responses: {
          200: { description: 'Ringkasan progres', content: { 'application/json': { schema: { $ref: '#/components/schemas/RingkasanResponse' } } } },
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
    },
    '/api/progres': {
      get: {
        tags: ['Progres'],
        summary: 'Daftar, pencarian, dan filter progres baca user',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Kata kunci pencarian judul manhwa' },
          { name: 'status', in: 'query', schema: { type: 'string', enum: ['Reading', 'Completed', 'On Hold', 'Dropped'] }, description: 'Filter berdasarkan status baca' },
        ],
        responses: {
          200: { description: 'Daftar progres', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Progres' } } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          429: errorResponses[429],
        },
      },
      post: {
        tags: ['Progres'],
        summary: 'Tambah progres baca manhwa (khusus user)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ProgresCreateRequest' } } },
        },
        responses: {
          201: { description: 'Progres berhasil dibuat', content: { 'application/json': { schema: { $ref: '#/components/schemas/Progres' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          409: errorResponses[409],
          429: errorResponses[429],
        },
      },
    },
    '/api/progres/{id}': {
      get: {
        tags: ['Progres'],
        summary: 'Detail progres baca berdasarkan ID',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Detail progres', content: { 'application/json': { schema: { $ref: '#/components/schemas/Progres' } } } },
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
      put: {
        tags: ['Progres'],
        summary: 'Perbarui chapter terakhir dan status baca (khusus user)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ProgresUpdateRequest' } } },
        },
        responses: {
          200: { description: 'Progres berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/Progres' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
      delete: {
        tags: ['Progres'],
        summary: 'Hapus progres baca (khusus user)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Progres berhasil dihapus', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
    },
    '/api/catatan': {
      get: {
        tags: ['Catatan'],
        summary: 'Daftar, pencarian, dan filter catatan pribadi user',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Kata kunci pencarian pada judul atau isi catatan' },
          { name: 'manhwaId', in: 'query', schema: { type: 'integer', minimum: 1 }, description: 'Filter berdasarkan ID manhwa' },
        ],
        responses: {
          200: { description: 'Daftar catatan', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Catatan' } } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          429: errorResponses[429],
        },
      },
      post: {
        tags: ['Catatan'],
        summary: 'Tambah catatan baru (khusus user)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/CatatanCreateRequest' } } },
        },
        responses: {
          201: { description: 'Catatan berhasil dibuat', content: { 'application/json': { schema: { $ref: '#/components/schemas/Catatan' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          429: errorResponses[429],
        },
      },
    },
    '/api/catatan/{id}': {
      get: {
        tags: ['Catatan'],
        summary: 'Detail catatan berdasarkan ID',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Detail catatan', content: { 'application/json': { schema: { $ref: '#/components/schemas/Catatan' } } } },
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
      put: {
        tags: ['Catatan'],
        summary: 'Ubah catatan (khusus user)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/CatatanUpdateRequest' } } },
        },
        responses: {
          200: { description: 'Catatan berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/Catatan' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
      delete: {
        tags: ['Catatan'],
        summary: 'Hapus catatan (khusus user)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Catatan berhasil dihapus', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
    },
    '/api/koleksi': {
      get: {
        tags: ['Koleksi'],
        summary: 'Daftar dan pencarian koleksi pribadi user',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Kata kunci pencarian nama koleksi' },
        ],
        responses: {
          200: { description: 'Daftar koleksi', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/KoleksiSummary' } } } } },
          401: errorResponses[401],
          403: errorResponses[403],
          429: errorResponses[429],
        },
      },
      post: {
        tags: ['Koleksi'],
        summary: 'Tambah koleksi baru (khusus user)',
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/KoleksiRequest' } } },
        },
        responses: {
          201: { description: 'Koleksi berhasil dibuat', content: { 'application/json': { schema: { $ref: '#/components/schemas/KoleksiSummary' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          429: errorResponses[429],
        },
      },
    },
    '/api/koleksi/{id}': {
      get: {
        tags: ['Koleksi'],
        summary: 'Detail koleksi beserta daftar manhwa di dalamnya',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Detail koleksi', content: { 'application/json': { schema: { $ref: '#/components/schemas/KoleksiDetail' } } } },
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
      put: {
        tags: ['Koleksi'],
        summary: 'Ubah nama dan deskripsi koleksi (khusus user)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/KoleksiRequest' } } },
        },
        responses: {
          200: { description: 'Koleksi berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas/KoleksiSummary' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
      delete: {
        tags: ['Koleksi'],
        summary: 'Hapus koleksi (khusus user)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Koleksi berhasil dihapus', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
    },
    '/api/koleksi/{id}/manhwa': {
      post: {
        tags: ['Koleksi'],
        summary: 'Tambahkan manhwa ke dalam koleksi (khusus user)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        requestBody: {
          required: true,
          content: { 'application/json': { schema: { $ref: '#/components/schemas/KoleksiAddManhwaRequest' } } },
        },
        responses: {
          201: { description: 'Manhwa ditambahkan ke koleksi', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
          400: errorResponses[400],
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
    },
    '/api/koleksi/{id}/manhwa/{manhwaId}': {
      delete: {
        tags: ['Koleksi'],
        summary: 'Keluarkan manhwa dari koleksi (khusus user)',
        security: [{ bearerAuth: [] }],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'integer' } },
          { name: 'manhwaId', in: 'path', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          200: { description: 'Manhwa dikeluarkan dari koleksi', content: { 'application/json': { schema: { $ref: '#/components/schemas/MessageResponse' } } } },
          401: errorResponses[401],
          403: errorResponses[403],
          404: errorResponses[404],
          429: errorResponses[429],
        },
      },
    },
  },
};

module.exports = openapi;
