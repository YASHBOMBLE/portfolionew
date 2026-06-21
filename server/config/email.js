import nodemailer from "nodemailer";

// ─────────────────────────────────────────────
// Creates a reusable "transporter" object that sends emails
// using your Gmail account + an App Password (not your real password)
// ─────────────────────────────────────────────
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  cure: false,
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  connectionTimeout: 10000
});

export default transporter;
