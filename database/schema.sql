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

CREATE TABLE IF NOT EXISTS progres_baca (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    manhwa_id INTEGER NOT NULL,
    chapter_terakhir INTEGER NOT NULL DEFAULT 0,
    status VARCHAR(20) NOT NULL DEFAULT 'Reading' CHECK (status IN ('Reading', 'Completed', 'On Hold', 'Dropped')),
    CONSTRAINT uq_progres_user_manhwa UNIQUE (user_id, manhwa_id),
    CONSTRAINT fk_progres_user
        FOREIGN KEY (user_id) REFERENCES users (id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT fk_progres_manhwa
        FOREIGN KEY (manhwa_id) REFERENCES manhwa (id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_progres_manhwa_id ON progres_baca (manhwa_id);

ALTER TABLE progres_baca ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS catatan (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    manhwa_id INTEGER NOT NULL,
    judul VARCHAR(200) NOT NULL,
    isi TEXT NOT NULL,
    CONSTRAINT fk_catatan_user
        FOREIGN KEY (user_id) REFERENCES users (id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT fk_catatan_manhwa
        FOREIGN KEY (manhwa_id) REFERENCES manhwa (id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_catatan_user_id ON catatan (user_id);
CREATE INDEX IF NOT EXISTS idx_catatan_manhwa_id ON catatan (manhwa_id);

ALTER TABLE catatan ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS koleksi (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    nama VARCHAR(150) NOT NULL,
    deskripsi TEXT NULL,
    CONSTRAINT fk_koleksi_user
        FOREIGN KEY (user_id) REFERENCES users (id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_koleksi_user_id ON koleksi (user_id);

ALTER TABLE koleksi ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS koleksi_manhwa (
    koleksi_id INTEGER NOT NULL,
    manhwa_id INTEGER NOT NULL,
    PRIMARY KEY (koleksi_id, manhwa_id),
    CONSTRAINT fk_koleksi_manhwa_koleksi
        FOREIGN KEY (koleksi_id) REFERENCES koleksi (id)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT fk_koleksi_manhwa_manhwa
        FOREIGN KEY (manhwa_id) REFERENCES manhwa (id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_koleksi_manhwa_manhwa_id ON koleksi_manhwa (manhwa_id);

ALTER TABLE koleksi_manhwa ENABLE ROW LEVEL SECURITY;
