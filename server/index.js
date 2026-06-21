import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB
connectDB();

// ── ESM equivalent of __dirname (not available by default with "type": "module") ──
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ── Middleware ──────────────────────────────
// Supports a single origin (CLIENT_URL=https://example.com) or a comma
// separated list (CLIENT_URL=https://a.com,https://b.com) for cases where
// you serve the frontend from a different origin than this API.
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
/*
app.use(
  cors({
    origin(origin, callback) {
      // Allow requests with no origin (curl, Postman, same-origin page loads)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
  })
);
*/
app.use(cors());
app.use(express.json()); // allows reading JSON in req.body

// ── API Routes ───────────────────────────────
app.use("/api/auth", authRoutes); // admin login
app.use("/api/projects", projectRoutes); // project CRUD
app.use("/api/contact", contactRoutes); // contact form + messages

// API health check — moved off "/" so it doesn't collide with the
// React app's index.html, which is also served at "/" below.
app.get("/api", (req, res) => {
  res.json({ message: "Portfolio API is running ✅" });
});

// ── Serve the React production build ─────────
// client/build is created by running `npm run build` inside /client.
// This makes the Express server a single, self-contained deployment:
// it serves the API *and* the frontend from the same origin, so the
// frontend's relative "/api/..." calls always reach the right place.
const clientBuildPath = path.join(__dirname, "../client/build");

app.use(express.static(clientBuildPath));

// SPA fallback: any request that didn't match an API route or a static
// file above falls through to index.html, so React Router can handle
// client-side routes like /admin/login on a hard refresh.
// (Using a path-less app.use(...) instead of app.get('*', ...) keeps this
// compatible with both Express 4 and Express 5's stricter route syntax.)
app.use((req, res) => {
  res.sendFile(path.join(clientBuildPath, "index.html"));
});

// ── Start Server ─────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
