const progresService = require('../services/progresService');

async function list(req, res, next) {
  try {
    const daftar = await progresService.list(req.user.id, req.query);
    return res.json(daftar);
  } catch (err) {
    return next(err);
  }
}

async function ringkasan(req, res, next) {
  try {
    const data = await progresService.ringkasan(req.user.id);
    return res.json(data);
  } catch (err) {
    return next(err);
  }
}

async function detail(req, res, next) {
  try {
    const progres = await progresService.detail(req.user.id, req.params.id);
    return res.json(progres);
  } catch (err) {
    return next(err);
  }
}

async function create(req, res, next) {
  try {
    const progres = await progresService.create(req.user.id, req.body);
    return res.status(201).json(progres);
  } catch (err) {
    return next(err);
  }
}

async function update(req, res, next) {
  try {
    const progres = await progresService.update(req.user.id, req.params.id, req.body);
    return res.json(progres);
  } catch (err) {
    return next(err);
  }
}

async function remove(req, res, next) {
  try {
    const result = await progresService.remove(req.user.id, req.params.id);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

module.exports = { list, ringkasan, detail, create, update, remove };
