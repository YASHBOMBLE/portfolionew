import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Admin from "./models/Admin.js";

dotenv.config();

// ─────────────────────────────────────────────
// This script creates ONE admin account using the
// email + password set in your .env file.
//
// Run it ONCE with: npm run create-admin
// ─────────────────────────────────────────────

const createAdmin = async () => {
  await connectDB();

  try {
    const existingAdmin = await Admin.findOne({ email: process.env.ADMIN_EMAIL });

    if (existingAdmin) {
      console.log("⚠️  Admin already exists with this email. No changes made.");
      process.exit();
    }

    // Hash the password before saving (never store plain text passwords)
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

    const admin = new Admin({
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword,
    });

    await admin.save();

    console.log("✅ Admin account created successfully!");
    console.log("   Email:", process.env.ADMIN_EMAIL);
    console.log("   You can now log in at /admin/login on your website.");
    process.exit();
  } catch (error) {
    console.error("❌ Error creating admin:", error.message);
    process.exit(1);
  }
};

createAdmin();
