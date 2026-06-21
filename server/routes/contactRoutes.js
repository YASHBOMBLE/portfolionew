import express from "express";
import Message from "../models/Message.js";
import protect from "../middleware/authMiddleware.js";
import transporter from "../config/email.js";

const router = express.Router();

// ─────────────────────────────────────────────
// POST /api/contact
// PUBLIC — visitor submits the contact form
//
// This does THREE things:
// 1. Saves the message to MongoDB
// 2. Sends YOU (the owner) a notification email
// 3. Sends the VISITOR a confirmation email
// ─────────────────────────────────────────────
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email, and message are required." });
    }

    // 1️⃣ Save message to database
    const newMessage = new Message({ name, email, subject, message });
    await newMessage.save();

    // 2️⃣ Send notification email to the site owner (you)
    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${process.env.EMAIL_USER}>`,
      to: process.env.NOTIFY_EMAIL, // your email — where you receive alerts
      subject: `New Contact Form Message: ${subject || "No subject"}`,
      html: `
        <h2>New message from your portfolio website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject || "No subject"}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    // 3️⃣ Send confirmation email to the visitor who contacted you
    await transporter.sendMail({
      from: `"Your Portfolio" <${process.env.EMAIL_USER}>`,
      to: email, // visitor's email
      subject: "Thanks for reaching out!",
      html: `
        <h2>Hi ${name},</h2>
        <p>Thank you for contacting me. I've received your message and will get back to you as soon as possible.</p>
        <p><strong>Your message:</strong></p>
        <p>${message}</p>
        <br/>
        <p>Best regards,</p>
        <p>Your Name</p>
      `,
    });

    res.status(201).json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact form error:", error);
    res.status(500).json({ message: "Failed to send message", error: error.message });
  }
});

// ─────────────────────────────────────────────
// GET /api/contact
// ADMIN ONLY — view all messages received
// ─────────────────────────────────────────────
router.get("/", protect, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// PUT /api/contact/:id/read
// ADMIN ONLY — mark a message as read
// ─────────────────────────────────────────────
router.put("/:id/read", protect, async (req, res) => {
  try {
    const updated = await Message.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// DELETE /api/contact/:id
// ADMIN ONLY — delete a message
// ─────────────────────────────────────────────
router.delete("/:id", protect, async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: "Message deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;
