require('dotenv').config();
const bcrypt = require('bcryptjs');
const sequelize = require('./config/database');
const User = require('./models/User');

async function seed() {
  try {
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword) {
      console.error('ADMIN_PASSWORD wajib diisi di environment');
      process.exit(1);
    }

    await sequelize.authenticate();
    console.log('Database terhubung');

    const passwordHash = await bcrypt.hash(adminPassword, 10);

    const [, created] = await User.findOrCreate({
      where: { email: 'admin@fourthwall.com' },
      defaults: {
        nama: 'Administrator',
        password_hash: passwordHash,
        role: 'admin',
      },
    });

    console.log(created ? 'Akun admin berhasil dibuat' : 'Akun admin sudah ada');
    process.exit(0);
  } catch (error) {
    console.error('Error seed:', error);
    process.exit(1);
  }
}

seed();
