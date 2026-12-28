const genreService = require('../services/genreService');

async function list(req, res, next) {
  try {
    const genres = await genreService.list(req.query.search);
    return res.json(genres);
  } catch (err) {
    return next(err);
  }
}

async function getById(req, res, next) {
  try {
    const genre = await genreService.getById(req.params.id);
    return res.json(genre);
  } catch (err) {
    return next(err);
  }
}

async function create(req, res, next) {
  try {
    const genre = await genreService.create(req.body);
    return res.status(201).json(genre);
  } catch (err) {
    return next(err);
  }
}

async function update(req, res, next) {
  try {
    const genre = await genreService.update(req.params.id, req.body);
    return res.json(genre);
  } catch (err) {
    return next(err);
  }
}

async function remove(req, res, next) {
  try {
    const result = await genreService.remove(req.params.id);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

module.exports = { list, getById, create, update, remove };
