const User = require('../models/User');

async function findByEmail(email) {
  return User.findOne({ where: { email } });
}

async function findById(id) {
  return User.findByPk(id);
}

async function createUser({ nama, email, password_hash }) {
  return User.create({ nama, email, password_hash });
}

async function updateUser(user, data) {
  return user.update(data);
}

module.exports = { findByEmail, findById, createUser, updateUser };
