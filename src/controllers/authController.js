const authService = require('../services/authService');

async function register(req, res) {
  try {
    const user = await authService.register(req.body);
    return res.status(201).json(user);
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({ message: err.message });
    }
    return res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
}

async function login(req, res) {
  try {
    const result = await authService.login(req.body);
    return res.json(result);
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({ message: err.message });
    }
    return res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
}

async function refresh(req, res) {
  try {
    const result = await authService.refresh(req.body);
    return res.json(result);
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({ message: err.message });
    }
    return res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
}

async function profile(req, res) {
  try {
    const user = await authService.profile(req.user.id);
    return res.json(user);
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({ message: err.message });
    }
    return res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
}

async function updateProfile(req, res) {
  try {
    const user = await authService.updateProfile(req.user.id, req.body);
    return res.json(user);
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({ message: err.message });
    }
    return res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
}

async function updatePassword(req, res) {
  try {
    const result = await authService.updatePassword(req.user.id, req.body);
    return res.json(result);
  } catch (err) {
    if (err.status) {
      return res.status(err.status).json({ message: err.message });
    }
    return res.status(500).json({ message: 'Terjadi kesalahan server' });
  }
}

module.exports = { register, login, refresh, profile, updateProfile, updatePassword };
