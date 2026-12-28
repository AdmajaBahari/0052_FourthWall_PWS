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

CREATE TABLE IF NOT EXISTS genres (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_genres_nama_lower ON genres (LOWER(nama));

ALTER TABLE genres ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS manhwa (
    id SERIAL PRIMARY KEY,
    genre_id INTEGER NOT NULL,
    judul VARCHAR(200) NOT NULL,
    author VARCHAR(150) NOT NULL,
    sinopsis TEXT NOT NULL,
    cover_path VARCHAR(500) NULL,
    chapter_terbaru INTEGER NOT NULL DEFAULT 0,
    status_terbit VARCHAR(10) NOT NULL DEFAULT 'Ongoing' CHECK (status_terbit IN ('Ongoing', 'Tamat')),
    CONSTRAINT fk_manhwa_genre
        FOREIGN KEY (genre_id) REFERENCES genres (id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_manhwa_genre_id ON manhwa (genre_id);

ALTER TABLE manhwa ENABLE ROW LEVEL SECURITY;
