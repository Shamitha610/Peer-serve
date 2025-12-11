// routes/auth.js
import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../db.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "secret123";

// helper
const makeToken = (user) =>
  jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role || "user",
      institution_id: user.institution_id || null,
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

// register
// -------------------- REGISTER --------------------
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, institution_id } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ error: "Missing required fields" });

    // ✅ Check if email already exists
    const [existing] = await pool.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );
    if (existing.length > 0) {
      return res.status(400).json({ error: "Email exists" });
    }

    // ✅ Hash password
    const hash = await bcrypt.hash(password, 10);

    // ✅ Insert user
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password_hash, institution_id) VALUES (?, ?, ?, ?)",
      [name, email, hash, institution_id || 1]
    );

    // ✅ Get newly created user
    const [userRows] = await pool.query(
      "SELECT id, name, email, institution_id FROM users WHERE id = ?",
      [result.insertId]
    );

    const user = userRows[0];
    const token = makeToken(user);

    res.json({ token, user });
  } catch (err) {
    console.error("Register error:", err);
    if (err.code === "ER_DUP_ENTRY") {
      res.status(400).json({ error: "Email already exists" });
    } else {
      res.status(500).json({ error: "Server error" });
    }
  }
});

// login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: "Missing email or password" });

    const [rows] = await pool.query(
      "SELECT id, name, email, password_hash, role, institution_id FROM users WHERE email = ?",
      [email.toLowerCase()]
    );
    if (rows.length === 0)
      return res.status(401).json({ error: "Invalid email or password" });

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid)
      return res.status(401).json({ error: "Invalid email or password" });

    const token = makeToken(user);
    console.log("✅ login ok for", user.email);
    res.json({ token, user });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
