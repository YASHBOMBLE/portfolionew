import express from "express";
import Project from "../models/Project.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// ─────────────────────────────────────────────
// GET /api/projects
// PUBLIC — returns only visible projects, for the website
// ─────────────────────────────────────────────
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find({ isVisible: true }).sort({ order: 1, createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// GET /api/projects/all
// ADMIN ONLY — returns ALL projects (visible + hidden) for admin panel
// ─────────────────────────────────────────────
router.get("/all", protect, async (req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// POST /api/projects
// ADMIN ONLY — create a new project
// ─────────────────────────────────────────────
router.post("/", protect, async (req, res) => {
  try {
    const newProject = new Project(req.body);
    const saved = await newProject.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// PUT /api/projects/:id
// ADMIN ONLY — update a project (edit details, toggle visibility)
// ─────────────────────────────────────────────
router.put("/:id", protect, async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // return the updated document
    });
    if (!updated) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ─────────────────────────────────────────────
// DELETE /api/projects/:id
// ADMIN ONLY — delete a project
// ─────────────────────────────────────────────
router.delete("/:id", protect, async (req, res) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;
