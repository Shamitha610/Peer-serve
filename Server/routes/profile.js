// Server/routes/profile.js
import express from "express";
import pool from "../db.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

/**
 * GET /api/profile/me
 */
router.get("/me", requireAuth, async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, email, institution_id, bio, created_at FROM users WHERE id = ?",
      [req.user.id]
    );
    if (rows.length === 0)
      return res.status(404).json({ error: "User not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * PUT /api/profile/me
 */
router.put("/me", requireAuth, async (req, res) => {
  try {
    const { name, bio, institution_id } = req.body;
    await pool.query(
      "UPDATE users SET name = ?, bio = ?, institution_id = ? WHERE id = ?",
      [name, bio, institution_id, req.user.id]
    );
    res.json({ message: "Profile updated" });
  } catch (err) {
    console.error("Error updating profile:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
