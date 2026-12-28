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

async function create(req, res, next) {
  try {
    const manhwa = await manhwaService.create(req.body);
    return res.status(201).json(manhwa);
  } catch (err) {
    return next(err);
  }
}

async function update(req, res, next) {
  try {
    const manhwa = await manhwaService.update(req.params.id, req.body);
    return res.json(manhwa);
  } catch (err) {
    return next(err);
  }
}

async function remove(req, res, next) {
  try {
    const result = await manhwaService.remove(req.params.id);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

module.exports = { list, detail, create, update, remove };
