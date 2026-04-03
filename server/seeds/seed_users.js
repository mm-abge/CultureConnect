require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');
const User = require('../models/User');

async function seedUsers() {
  try {
    await sequelize.authenticate();
    console.log('✓ Database connected');

    // Sync just the users table
    await User.sync({ alter: true });
    console.log('✓ Users table synced');

    const SALT_ROUNDS = 10;
    const password = 'password123';
    const hash = await bcrypt.hash(password, SALT_ROUNDS);

    const users = [
      { username: 'admin',         password_hash: hash, role: 'admin',    ref_id: null },
      { username: 'sme_user',      password_hash: hash, role: 'sme',      ref_id: 1    },
      { username: 'resident_user', password_hash: hash, role: 'resident', ref_id: 1    },
    ];

    for (const u of users) {
      const [user, created] = await User.findOrCreate({
        where: { username: u.username },
        defaults: u,
      });
      if (!created) {
        await user.update({ password_hash: hash, role: u.role });
        console.log(`  ↻ Updated: ${u.username} (${u.role})`);
      } else {
        console.log(`  ✓ Created: ${u.username} (${u.role})`);
      }
    }

    console.log('\n🎉 Seed complete! Login credentials:');
    console.log('   admin / password123       → role: admin');
    console.log('   sme_user / password123    → role: sme');
    console.log('   resident_user / password123 → role: resident');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

seedUsers();
