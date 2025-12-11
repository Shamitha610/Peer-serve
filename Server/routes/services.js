// routes/services.js
import express from "express";
import pool from "../db.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// list services - optional query q and optional institution filter via token
router.get("/", async (req, res) => {
  try {
    const q = req.query.q ? `%${req.query.q}%` : null;
    let sql = "SELECT * FROM services";
    const params = [];
    if (q) {
      sql += " WHERE title LIKE ? OR description LIKE ?";
      params.push(q, q);
    }
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error("list services error:", err);
    res.status(500).json({ error: "Failed to load services" });
  }
});

// get service by id
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM services WHERE id = ?", [
      req.params.id,
    ]);
    if (rows.length === 0) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error("get service error:", err);
    res.status(500).json({ error: "Failed" });
  }
});

// create service - requires auth
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, description, category, price } = req.body;
    const provider_id = req.user.id;
    const institution_id = req.user.institution_id || null;
    const [result] = await pool.query(
      "INSERT INTO services (title, description, category, price, provider_id, institution_id) VALUES (?, ?, ?, ?, ?, ?)",
      [
        title,
        description,
        category || "General",
        price || 0,
        provider_id,
        institution_id,
      ]
    );
    res.json({ id: result.insertId, message: "Service created" });
  } catch (err) {
    console.error("create service error:", err);
    res.status(500).json({ error: "Failed to create service" });
  }
});

export default router;
