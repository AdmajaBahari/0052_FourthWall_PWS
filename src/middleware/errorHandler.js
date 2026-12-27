function notFound(req, res) {
  return res.status(404).json({ message: 'Endpoint tidak ditemukan' });
}

function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400 && 'body' in err)) {
    return res.status(400).json({ message: 'Format JSON tidak valid' });
  }

  if (err.status && err.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: err.message });
  }

  console.error(err);
  return res.status(500).json({ message: 'Terjadi kesalahan server' });
}

module.exports = { notFound, errorHandler };
