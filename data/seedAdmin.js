const mongoose = require('mongoose');
require('dotenv').config();

// Use project's User model so pre-save hooks (password hashing) run
const User = require('../backend/models/User');

const MONGO = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/game-store';

async function connect() {
  await mongoose.connect(MONGO, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
}

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'AdminPass123';
const ADMIN_NAME = process.env.ADMIN_NAME || 'Admin';

async function seedAdmin() {
  try {
    await connect();
    console.log('Connected to MongoDB for seeding admin');

    let admin = await User.findOne({ email: ADMIN_EMAIL });

    if (!admin) {
      admin = new User({
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: 'admin',
        isActive: true
      });

      await admin.save();
      console.log(`Created admin user: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
    } else {
      // Update password and role to ensure admin access
      admin.password = ADMIN_PASSWORD;
      admin.role = 'admin';
      admin.isActive = true;
      await admin.save();
      console.log(`Updated admin user: ${ADMIN_EMAIL} (password reset)`);
    }
  } catch (err) {
    console.error('Seeding admin failed:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seedAdmin();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/game-store';
if (!mongoUri) {
	console.error('MONGO_URI not set. Set env var and retry.');
	process.exit(1);
}

mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
	.then(() => run())
	.catch(err => { console.error(err); process.exit(1); });

const userSchema = new mongoose.Schema({
	name: String,
	email: { type: String, index: true, unique: true },
	password: String,
	isAdmin: { type: Boolean, default: false },
	createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

// Change these credentials if you want different defaults
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'AdminPass123';
const ADMIN_NAME = process.env.ADMIN_NAME || 'Admin';

async function run() {
	try {
		const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10);
		const res = await User.updateOne(
			{ email: ADMIN_EMAIL },
			{ $set: { name: ADMIN_NAME, password: hashed, isAdmin: true } },
			{ upsert: true }
		);
		console.log(`Admin ensured: ${ADMIN_EMAIL}`);
		console.log('Use these credentials to sign in:');
		console.log(`  email: ${ADMIN_EMAIL}`);
		console.log(`  password: ${ADMIN_PASSWORD}`);
	} catch (err) {
		console.error('Failed to seed admin:', err.message);
	} finally {
		mongoose.disconnect();
	}
}
