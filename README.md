# FourthWall API (PWS)

REST API untuk FourthWall, tracker progres baca dan catatan pribadi manhwa.

Project Akhir mata kuliah Pengembangan Web Service 2026, Teknologi Informasi UMY.

**Nama:** Admaja Bahari

Backend ini dikembangkan dari backend project Pengembangan Aplikasi Mobile milik saya sendiri (https://github.com/AdmajaBahari/0052_API_FourthWall).

## Rencana Teknologi
Node.js, Express, PostgreSQL (Supabase), Sequelize, JWT, bcrypt, Swagger, Vercel.

## Cara Menjalankan
1. Install dependency:
   ```bash
   npm install
   ```
2. Salin `.env.example` ke `.env`.
3. Jalankan server development:
   ```bash
   npm run dev
   ```

## Progres Mingguan
### Minggu 1 (27 Desember 2026)
- Inisialisasi repository.
- Keputusan memakai MySQL sebagai database.
- Setup kerangka Express (`package.json`, `.gitignore`, `.env.example`, `src/app.js`, `server.js`).
- Penambahan endpoint `GET /` dan `GET /api/health`.

### Minggu 2 (28 Desember 2026)
- Penambahan endpoint `POST /api/auth/register`, `POST /api/auth/login`, dan `POST /api/auth/refresh`.
- Penambahan middleware autentikasi dan role (`verifyToken`, `requireRole`).
- Penambahan endpoint `GET /api/auth/profile`, `PUT /api/auth/profile`, dan `PUT /api/auth/password`.
- Penambahan script seed admin (`src/seed.js`).
- Penambahan error handler (`notFound` dan `errorHandler`).
- Perpindahan database dari MySQL ke PostgreSQL (Supabase).

## Status Fitur
| Fitur | Status |
|---|---|
| Setup repository | Selesai |
| Kerangka Express | Selesai |
| Koneksi database | Selesai |
| Autentikasi dan role | Selesai |
| CRUDS Genre, Manhwa, Progres, Catatan, Koleksi | Belum |
| Swagger | Belum |
| Deployment Vercel | Belum |
