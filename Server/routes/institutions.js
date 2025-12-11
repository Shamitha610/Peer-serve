// Server/routes/institutions.js
import express from "express";
import pool from "../db.js";

const router = express.Router();

/**
 * GET /api/institutions
 * Returns list of all colleges/institutions.
 */
router.get("/", async (req, res) => {
  try {
    console.log("📥 GET /api/institutions called");
    const [rows] = await pool.query(
      "SELECT id, name FROM institutions ORDER BY name ASC"
    );
    console.log("✅ Institutions fetched:", rows.length);
    res.json(rows);
  } catch (err) {
    console.error("❌ Error fetching institutions:", err);
    res.status(500).json({ error: err.message });
  }
});

/**
 * POST /api/institutions
 * Add a new institution (admin only in future)
 */
router.post("/", async (req, res) => {
  try {
    const { name, code } = req.body;
    if (!name || !code)
      return res.status(400).json({ error: "Missing name or code" });

    const [result] = await pool.query(
      "INSERT INTO institutions (name, code) VALUES (?, ?)",
      [name, code]
    );
    res.json({ id: result.insertId, message: "Institution added" });
  } catch (err) {
    console.error("Error adding institution:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
