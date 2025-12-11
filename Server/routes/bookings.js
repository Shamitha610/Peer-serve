// Server/routes/bookings.js
import express from "express";
import jwt from "jsonwebtoken";
import pool from "../db.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "secret123";

// ✅ Middleware: verify JWT
function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ error: "Missing Authorization header" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.error("JWT decode error:", err.message);
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

// ✅ POST /api/bookings — Create a new booking
router.post("/", auth, async (req, res) => {
  try {
    const { serviceId } = req.body;
    const buyerId = req.user.id;

    console.log("📦 Incoming booking request:", { serviceId, buyerId });

    if (!serviceId) return res.status(400).json({ error: "Missing serviceId" });

    // ✅ Check if the service exists
    const [serviceRows] = await pool.query(
      "SELECT id, provider_id FROM services WHERE id = ?",
      [serviceId]
    );

    if (serviceRows.length === 0)
      return res.status(404).json({ error: "Service not found" });

    const providerId = serviceRows[0].provider_id;

    // ✅ Prevent self-booking
    if (providerId === buyerId)
      return res
        .status(400)
        .json({ error: "You cannot book your own service" });

    // ✅ Insert booking
    const [result] = await pool.query(
      "INSERT INTO bookings (service_id, buyer_id, provider_id, status) VALUES (?, ?, ?, 'pending')",
      [serviceId, buyerId, providerId]
    );

    console.log("✅ Booking created:", result);

    res.json({
      id: result.insertId,
      serviceId,
      buyerId,
      providerId,
      status: "pending",
    });
  } catch (err) {
    console.error("❌ Booking creation error details:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET /api/bookings/me — Get user’s bookings
router.get("/me", auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const [rows] = await pool.query(
      "SELECT * FROM bookings WHERE buyer_id = ? OR provider_id = ? ORDER BY created_at DESC",
      [userId, userId]
    );
    res.json(rows);
  } catch (err) {
    console.error("Get bookings error:", err);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

export default router;
