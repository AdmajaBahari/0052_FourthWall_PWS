const User = require('../models/User');

async function findByEmail(email) {
  return User.findOne({ where: { email } });
}

async function createUser({ nama, email, password_hash }) {
  return User.create({ nama, email, password_hash });
}

module.exports = { findByEmail, createUser };
