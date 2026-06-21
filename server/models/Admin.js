import mongoose from "mongoose";

// ─────────────────────────────────────────────
// Admin Schema — stores the single admin login account
// ─────────────────────────────────────────────

const adminSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String, // stored as a bcrypt hash, never plain text
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Admin", adminSchema);
