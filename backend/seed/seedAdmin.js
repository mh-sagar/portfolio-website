// Run this once with: npm run seed:admin
// It creates (or updates) the admin account you'll use to log into the dashboard.
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Admin from '../models/Admin.js';
import mongoose from 'mongoose';

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      console.error('Please set ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD in your .env file');
      process.exit(1);
    }

    const existing = await Admin.findOne({ email: ADMIN_EMAIL.toLowerCase() });

    if (existing) {
      existing.password = ADMIN_PASSWORD; // will be re-hashed by the pre-save hook
      existing.name = ADMIN_NAME || existing.name;
      await existing.save();
      console.log(`Admin account updated for ${ADMIN_EMAIL}`);
    } else {
      await Admin.create({
        name: ADMIN_NAME || 'Admin',
        email: ADMIN_EMAIL.toLowerCase(),
        password: ADMIN_PASSWORD,
      });
      console.log(`Admin account created for ${ADMIN_EMAIL}`);
    }

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error.message);
    process.exit(1);
  }
};

seedAdmin();
