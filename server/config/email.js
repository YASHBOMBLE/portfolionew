import nodemailer from "nodemailer";
import dns from "dns"

// ─────────────────────────────────────────────
// Creates a reusable "transporter" object that sends emails
// using your Gmail account + an App Password (not your real password)
// ─────────────────────────────────────────────
import dotenv from "dotenv";
dotenv.config();
dns.setDefaultResultOrder('ipv4first');
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  cure: false,
  service: "gmail",
  family: 4,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
   
   tls: {
    rejectUnauthorized: false,
  },
  connectionTimeout: 10000
});
transporter.verify((err, success) => {
  if (err) {
    console.error('SMTP verify failed:', err);
  } else {
    console.log('SMTP server is ready to send messages');
  }
});
export default transporter;
