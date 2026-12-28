const manhwaService = require('../services/manhwaService');

async function list(req, res, next) {
  try {
    const daftar = await manhwaService.list(req.query);
    return res.json(daftar);
  } catch (err) {
    return next(err);
  }
}

async function detail(req, res, next) {
  try {
    const manhwa = await manhwaService.detail(req.params.id);
    return res.json(manhwa);
  } catch (err) {
    return next(err);
  }
}

module.exports = { list, detail };
