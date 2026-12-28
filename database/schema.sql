CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(10) NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
    streak_saat_ini INTEGER NOT NULL DEFAULT 0,
    tanggal_aktif_terakhir DATE NULL
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
