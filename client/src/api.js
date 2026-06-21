import axios from "axios";

// ─────────────────────────────────────────────
// Central place for all API calls.
// Automatically attaches the admin JWT token (if logged in)
// to every request, and points to your backend URL.
//
// Default is the RELATIVE path "/api" — this works automatically
// in production because the Express server serves the React build
// AND the API from the same origin (see server/index.js).
//
// In local development, Create React App's dev server proxies any
// unknown request (like "/api/...") to http://localhost:5000 using the
// "proxy" field in client/package.json — so this also works with
// `npm start` without needing a .env file.
//
// Set REACT_APP_API_URL only if you deploy the frontend and backend
// to two DIFFERENT origins (e.g. frontend on Netlify, backend on Render).
// Remember: Create React App bakes env vars in at BUILD time, so you
// must set this in your hosting provider's dashboard BEFORE building.
// ─────────────────────────────────────────────

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "/api",
});

// Attach token automatically if it exists in localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
