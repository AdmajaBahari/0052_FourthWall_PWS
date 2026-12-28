const catatanService = require('../services/catatanService');

async function list(req, res, next) {
  try {
    const daftar = await catatanService.list(req.user.id, req.query);
    return res.json(daftar);
  } catch (err) {
    return next(err);
  }
}

async function detail(req, res, next) {
  try {
    const catatan = await catatanService.detail(req.user.id, req.params.id);
    return res.json(catatan);
  } catch (err) {
    return next(err);
  }
}

async function create(req, res, next) {
  try {
    const catatan = await catatanService.create(req.user.id, req.body);
    return res.status(201).json(catatan);
  } catch (err) {
    return next(err);
  }
}

async function update(req, res, next) {
  try {
    const catatan = await catatanService.update(req.user.id, req.params.id, req.body);
    return res.json(catatan);
  } catch (err) {
    return next(err);
  }
}

async function remove(req, res, next) {
  try {
    const result = await catatanService.remove(req.user.id, req.params.id);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

module.exports = { list, detail, create, update, remove };
