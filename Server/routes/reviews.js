import { Router } from "express";
import pool from "../db.js";
import { requireAuth } from "../middleware/auth.js";
const router = Router();

// Add review
router.post("/", requireAuth, async (req, res) => {
  const { serviceId, rating, comment } = req.body;
  try {
    await pool.execute(
      "INSERT INTO reviews (service_id, reviewer_id, rating, comment) VALUES (?,?,?,?)",
      [serviceId, req.user.id, rating, comment]
    );
    res.json({ message: "Review added" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

// List reviews for a service
router.get("/:serviceId", async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT r.*, u.name AS reviewer_name FROM reviews r 
       JOIN users u ON r.reviewer_id = u.id 
       WHERE r.service_id = ? ORDER BY r.created_at DESC`,
      [req.params.serviceId]
    );
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
