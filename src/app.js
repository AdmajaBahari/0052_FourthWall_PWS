const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const genreRoutes = require('./routes/genreRoutes');
const manhwaRoutes = require('./routes/manhwaRoutes');
const progresRoutes = require('./routes/progresRoutes');
const catatanRoutes = require('./routes/catatanRoutes');
const koleksiRoutes = require('./routes/koleksiRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const { apiLimiter } = require('./middleware/rateLimit');

const app = express();

app.set('trust proxy', 1);
app.use(cors());
app.use(express.json());
app.use('/api', apiLimiter);

app.get('/', (req, res) => {
  res.json({
    app: 'FourthWall API',
    status: 'berjalan',
    cek: '/api/health',
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'FourthWall API' });
});

app.use('/api/auth', authRoutes);
app.use('/api/genres', genreRoutes);
app.use('/api/manhwa', manhwaRoutes);
app.use('/api/progres', progresRoutes);
app.use('/api/catatan', catatanRoutes);
app.use('/api/koleksi', koleksiRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
