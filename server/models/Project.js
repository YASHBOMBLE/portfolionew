import mongoose from "mongoose";

// ─────────────────────────────────────────────
// Project Schema — each project shown on the portfolio
// ─────────────────────────────────────────────

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String, // URL of the project screenshot
      default: "",
    },
    techStack: {
      type: [String], // e.g. ["React", "Node.js", "MongoDB"]
      default: [],
    },
    githubLink: {
      type: String,
      default: "",
    },
    liveLink: {
      type: String,
      default: "",
    },
    // Controls whether this project shows on the public website
    isVisible: {
      type: Boolean,
      default: true,
    },
    // Controls display order (lower number = shown first)
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
