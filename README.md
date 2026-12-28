# FourthWall API (PWS)

REST API untuk FourthWall, tracker progres baca dan catatan pribadi manhwa.

Project Akhir mata kuliah Pengembangan Web Service 2026, Teknologi Informasi UMY.

**Nama:** Admaja Bahari

Backend ini dikembangkan dari backend project Pengembangan Aplikasi Mobile milik saya sendiri (https://github.com/AdmajaBahari/0052_API_FourthWall).

## Tautan Penting
- **API Production (Vercel):** https://0052-fourth-wall-pws.vercel.app
- **Swagger UI:** https://0052-fourth-wall-pws.vercel.app/api-docs
- **OpenAPI JSON:** https://0052-fourth-wall-pws.vercel.app/api-docs.json
- **ERD & Use Case:** [Google Docs ERD & Use Case](https://docs.google.com/document/d/1xBsHyQQXO2EvqgygXaNHav0_35B4XU32mNhljqUjY38/edit?usp=drivesdk)

## Teknologi
Node.js, Express 4, PostgreSQL (Supabase), Sequelize 6, `pg` & `pg-hstore`, JWT (`jsonwebtoken`), `bcryptjs`, `express-rate-limit`, OpenAPI 3.0 (Swagger UI via CDN), Jest & Supertest, Vercel.

## Fitur per Role
- **Publik (tanpa autentikasi):**
  - Cek status API (`/` dan `/api/health`) dan dokumentasi (`/api-docs`, `/api-docs.json`).
  - Registrasi akun `user`, login, dan refresh access token.
- **User (`role: 'user'`):**
  - Mengelola profil dan mengubah password akun sendiri.
  - Melihat, mencari, dan memfilter daftar genre dan katalog manhwa.
  - Mengelola progres baca manhwa pribadi (CRUDS, filter status, ringkasan, dan pencatatan streak membaca zona WIB).
  - Mengelola catatan baca pribadi (CRUDS, pencarian judul/isi, filter per manhwa).
  - Mengelola koleksi pribadi serta menambahkan/mengeluarkan manhwa dari koleksi.
- **Admin (`role: 'admin'`):**
  - Mengelola profil dan mengubah password akun sendiri.
  - Melihat serta mengelola master data genre (tambah, ubah, hapus).
  - Melihat serta mengelola katalog manhwa (tambah, ubah, hapus).

## Daftar Endpoint
| Modul | Method & Endpoint | Akses | Keterangan |
|---|---|---|---|
| Health | `GET /` | Publik | Informasi dasar API |
| Health | `GET /api/health` | Publik | Cek kesehatan server |
| Docs | `GET /api-docs` | Publik | Halaman Swagger UI |
| Docs | `GET /api-docs.json` | Publik | Spesifikasi OpenAPI 3.0 |
| Auth | `POST /api/auth/register` | Publik (auth limiter) | Registrasi user baru |
| Auth | `POST /api/auth/login` | Publik (auth limiter) | Login dan dapatkan token |
| Auth | `POST /api/auth/refresh` | Publik | Perbarui access token |
| Auth | `GET /api/auth/profile` | Login | Ambil profil user aktif |
| Auth | `PUT /api/auth/profile` | Login | Ubah nama profil |
| Auth | `PUT /api/auth/password` | Login | Ubah password |
| Genres | `GET /api/genres` | Login | Daftar & pencarian genre (`?search=`) |
| Genres | `GET /api/genres/:id` | Login | Detail genre |
| Genres | `POST /api/genres` | Admin | Tambah genre |
| Genres | `PUT /api/genres/:id` | Admin | Ubah genre |
| Genres | `DELETE /api/genres/:id` | Admin | Hapus genre |
| Manhwa | `GET /api/manhwa` | Login | Daftar, cari & filter manhwa (`?search=&genreId=`) |
| Manhwa | `GET /api/manhwa/:id` | Login | Detail manhwa |
| Manhwa | `POST /api/manhwa` | Admin | Tambah manhwa |
| Manhwa | `PUT /api/manhwa/:id` | Admin | Ubah manhwa |
| Manhwa | `DELETE /api/manhwa/:id` | Admin | Hapus manhwa |
| Progres | `GET /api/progres/ringkasan` | User | Ringkasan progres & streak WIB |
| Progres | `GET /api/progres` | User | Daftar, cari & filter progres (`?search=&status=`) |
| Progres | `GET /api/progres/:id` | User | Detail progres |
| Progres | `POST /api/progres` | User | Tambah progres baca |
| Progres | `PUT /api/progres/:id` | User | Ubah chapter terakhir & status |
| Progres | `DELETE /api/progres/:id` | User | Hapus progres baca |
| Catatan | `GET /api/catatan` | User | Daftar, cari & filter catatan (`?search=&manhwaId=`) |
| Catatan | `GET /api/catatan/:id` | User | Detail catatan |
| Catatan | `POST /api/catatan` | User | Tambah catatan |
| Catatan | `PUT /api/catatan/:id` | User | Ubah catatan |
| Catatan | `DELETE /api/catatan/:id` | User | Hapus catatan |
| Koleksi | `GET /api/koleksi` | User | Daftar & pencarian koleksi (`?search=`) |
| Koleksi | `GET /api/koleksi/:id` | User | Detail koleksi & daftar manhwa |
| Koleksi | `POST /api/koleksi` | User | Tambah koleksi |
| Koleksi | `PUT /api/koleksi/:id` | User | Ubah koleksi |
| Koleksi | `DELETE /api/koleksi/:id` | User | Hapus koleksi |
| Koleksi | `POST /api/koleksi/:id/manhwa` | User | Tambah manhwa ke koleksi |
| Koleksi | `DELETE /api/koleksi/:id/manhwa/:manhwaId` | User | Keluarkan manhwa dari koleksi |

## Cara Pakai API
1. **Register** akun user melalui `POST /api/auth/register` dengan body JSON `nama`, `email`, dan `password` (minimal 8 karakter).
2. **Login** melalui `POST /api/auth/login` menggunakan `email` dan `password` untuk mendapatkan `accessToken` dan `refreshToken`.
3. **Akses endpoint terproteksi** dengan menyertakan header:
   ```text
   Authorization: Bearer <accessToken>
   ```
4. **Perbarui access token** jika sudah kedaluwarsa dengan mengirim `refreshToken` ke `POST /api/auth/refresh`.

## Cara Menjalankan Lokal
1. Install dependency:
   ```bash
   npm install
   ```
2. Salin `.env.example` menjadi `.env`, lalu isi seluruh variabel database PostgreSQL, secret JWT, dan `ADMIN_PASSWORD`.
3. Jalankan skema database pada PostgreSQL/Supabase menggunakan file `database/schema.sql`.
4. Buat akun admin awal:
   ```bash
   node src/seed.js
   ```
5. Jalankan server development:
   ```bash
   npm run dev
   ```
6. Jalankan pengujian otomatis:
   ```bash
   npm test
   ```

## Struktur Folder
```text
├── database/
│   └── schema.sql
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── catatanController.js
│   │   ├── genreController.js
│   │   ├── koleksiController.js
│   │   ├── manhwaController.js
│   │   └── progresController.js
│   ├── docs/
│   │   └── openapi.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── rateLimit.js
│   ├── models/
│   │   ├── Catatan.js
│   │   ├── Genre.js
│   │   ├── Koleksi.js
│   │   ├── KoleksiManhwa.js
│   │   ├── Manhwa.js
│   │   ├── ProgresBaca.js
│   │   ├── User.js
│   │   └── index.js
│   ├── repositories/
│   │   ├── catatanRepository.js
│   │   ├── genreRepository.js
│   │   ├── koleksiRepository.js
│   │   ├── manhwaRepository.js
│   │   ├── progresRepository.js
│   │   └── userRepository.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── catatanRoutes.js
│   │   ├── genreRoutes.js
│   │   ├── koleksiRoutes.js
│   │   ├── manhwaRoutes.js
│   │   └── progresRoutes.js
│   ├── services/
│   │   ├── authService.js
│   │   ├── catatanService.js
│   │   ├── genreService.js
│   │   ├── koleksiService.js
│   │   ├── manhwaService.js
│   │   └── progresService.js
│   ├── app.js
│   └── seed.js
├── tests/
│   ├── auth.test.js
│   ├── genres.test.js
│   ├── genreService.test.js
│   └── progres.test.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── vercel.json
```

## Keterbatasan
- **Rate limit di memori:** `express-rate-limit` menggunakan store in-memory bawaan, sehingga hitungan batas request tidak dibagikan antar-instance pada lingkungan serverless seperti Vercel.
- **Pengujian memakai mock:** Seluruh unit test dan integration test di folder `tests/` me-mock lapisan repository sehingga belum menguji kueri langsung ke database PostgreSQL.

## Progres Mingguan
### Minggu 1 (27 Desember 2026)
- Inisialisasi repository.
- Keputusan memakai MySQL sebagai database.
- Setup kerangka Express (`package.json`, `.gitignore`, `.env.example`, `src/app.js`, `server.js`).
- Penambahan endpoint `GET /` dan `GET /api/health`.

### Minggu 2 (28 Desember 2026)
- Penambahan autentikasi & otorisasi (`register`, `login`, `refresh`, `profile`, `updateProfile`, `updatePassword`, `verifyToken`, `requireRole`), script `src/seed.js`, dan middleware `notFound` & `errorHandler`.
- Perpindahan database dari MySQL ke PostgreSQL (Supabase) beserta penyesuaian `database/schema.sql` dengan Row Level Security.
- Implementasi CRUDS dan pencarian untuk `genres`, `manhwa`, `progres` (termasuk `ringkasan` & streak WIB), `catatan`, dan `koleksi` (termasuk tambah/keluarkan manhwa) dengan arsitektur repository → service → controller → routes.
- Penambahan rate limiter (`apiLimiter` dan `authLimiter`), dokumentasi OpenAPI 3.0 (`/api-docs.json` & `/api-docs` CDN), konfigurasi `vercel.json`, serta unit & integration test dengan Jest dan Supertest.

## Status Fitur
| Fitur | Status |
|---|---|
| Setup repository | Selesai |
| Kerangka Express | Selesai |
| Koneksi database (PostgreSQL Supabase) | Selesai |
| Autentikasi dan role | Selesai |
| CRUDS Genre, Manhwa, Progres, Catatan, Koleksi | Selesai |
| Rate limiting | Selesai |
| Swagger / OpenAPI | Selesai |
| Unit & integration test | Selesai |
| Deployment Vercel | Selesai |
