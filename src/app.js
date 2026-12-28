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
const openapi = require('./docs/openapi');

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

app.get('/api-docs.json', (req, res) => {
  res.json(openapi);
});

app.get('/api-docs', (req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FourthWall API Docs</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
  <script>
    SwaggerUIBundle({
      url: '/api-docs.json',
      dom_id: '#swagger-ui',
      presets: [SwaggerUIBundle.presets.apis, SwaggerUIBundle.SwaggerUIStandalonePreset],
      layout: 'BaseLayout',
    });
  </script>
</body>
</html>`);
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;
