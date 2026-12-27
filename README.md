# FourthWall API (PWS)

REST API untuk FourthWall, tracker progres baca dan catatan pribadi manhwa.

Project Akhir mata kuliah Pengembangan Web Service 2026, Teknologi Informasi UMY.

**Nama:** Admaja Bahari

Backend ini dikembangkan dari backend project Pengembangan Aplikasi Mobile milik saya sendiri (https://github.com/AdmajaBahari/0052_API_FourthWall).

## Rencana Teknologi
Node.js, Express, MySQL, Sequelize, JWT, bcrypt, Swagger, Vercel.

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

## Status Fitur
| Fitur | Status |
|---|---|
| Setup repository | Selesai |
| Kerangka Express | Selesai |
| Koneksi database | Belum |
| Autentikasi dan role | Belum |
| CRUDS Genre, Manhwa, Progres, Catatan, Koleksi | Belum |
| Swagger | Belum |
| Deployment Vercel | Belum |
