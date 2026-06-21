import jwt from "jsonwebtoken";

// ─────────────────────────────────────────────
// protect middleware — checks if a valid JWT token
// was sent in the request header before allowing
// access to admin-only routes (like deleting projects)
// ─────────────────────────────────────────────

const protect = (req, res, next) => {
  // Token is expected in header as: Authorization: Bearer <token>
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded; // attach admin info to request
    next(); // token valid → continue to the actual route
  } catch (error) {
    return res.status(401).json({ message: "Not authorized, token invalid" });
  }
};

export default protect;
