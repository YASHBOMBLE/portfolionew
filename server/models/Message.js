import mongoose from "mongoose";

// ─────────────────────────────────────────────
// Message Schema — stores every contact form submission
// so the admin can view them later in the admin panel
// ─────────────────────────────────────────────

const messageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      default: "No subject",
    },
    message: {
      type: String,
      required: true,
    },
    isRead: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Message", messageSchema);
