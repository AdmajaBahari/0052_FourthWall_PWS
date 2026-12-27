const authService = require('../services/authService');

async function register(req, res, next) {
  try {
    const user = await authService.register(req.body);
    return res.status(201).json(user);
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const result = await authService.login(req.body);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

async function refresh(req, res, next) {
  try {
    const result = await authService.refresh(req.body);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

async function profile(req, res, next) {
  try {
    const user = await authService.profile(req.user.id);
    return res.json(user);
  } catch (err) {
    return next(err);
  }
}

async function updateProfile(req, res, next) {
  try {
    const user = await authService.updateProfile(req.user.id, req.body);
    return res.json(user);
  } catch (err) {
    return next(err);
  }
}

async function updatePassword(req, res, next) {
  try {
    const result = await authService.updatePassword(req.user.id, req.body);
    return res.json(result);
  } catch (err) {
    return next(err);
  }
}

module.exports = { register, login, refresh, profile, updateProfile, updatePassword };
