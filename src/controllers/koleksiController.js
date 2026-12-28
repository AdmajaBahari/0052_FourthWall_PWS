const koleksiService = require('../services/koleksiService');

async function list(req, res, next) {
  try {
    const daftar = await koleksiService.list(req.user.id, req.query);
    return res.json(daftar);
  } catch (err) {
    return next(err);
  }
}

async function detail(req, res, next) {
  try {
    const koleksi = await koleksiService.detail(req.user.id, req.params.id);
    return res.json(koleksi);
  } catch (err) {
    return next(err);
  }
}

async function create(req, res, next) {
  try {
    const koleksi = await koleksiService.create(req.user.id, req.body);
    return res.status(201).json(koleksi);
  } catch (err) {
    return next(err);
  }
}

async function update(req, res, next) {
  try {
    const koleksi = await koleksiService.update(req.user.id, req.params.id, req.body);
    return res.json(koleksi);
  } catch (err) {
    return next(err);
  }
}

async function remove(req, res, next) {
  try {
    const result = await koleksiService.remove(req.user.id, req.params.id);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

async function addManhwa(req, res, next) {
  try {
    const result = await koleksiService.addManhwa(req.user.id, req.params.id, req.body);
    return res.status(201).json(result);
  } catch (err) {
    return next(err);
  }
}

async function removeManhwa(req, res, next) {
  try {
    const result = await koleksiService.removeManhwa(req.user.id, req.params.id, req.params.manhwaId);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

module.exports = { list, detail, create, update, remove, addManhwa, removeManhwa };
