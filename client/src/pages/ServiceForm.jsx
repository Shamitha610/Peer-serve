// src/pages/ServiceForm.jsx
import React, { useState } from "react";
import { createService } from "../api.js";

export default function ServiceForm({ go }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("General");
  const [price, setPrice] = useState("0");
  const [msg, setMsg] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "linear-gradient(135deg, #2c3e50, #3498db)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    card: {
      background: "#fff",
      padding: "40px 30px",
      borderRadius: "12px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
      width: "420px",
      textAlign: "center",
      animation: "fadeIn 0.6s ease-in-out",
    },
    title: {
      fontSize: "1.8rem",
      marginBottom: "20px",
      color: "#2c3e50",
    },
    input: {
      display: "block",
      width: "100%",
      padding: "12px",
      marginBottom: "15px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "1rem",
      outline: "none",
      transition: "border-color 0.3s ease",
    },
    textarea: {
      display: "block",
      width: "100%",
      minHeight: "100px",
      padding: "12px",
      marginBottom: "15px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "1rem",
      outline: "none",
      resize: "vertical",
    },
    button: {
      width: "100%",
      backgroundColor: "#2c3e50",
      color: "white",
      padding: "12px",
      border: "none",
      borderRadius: "8px",
      fontSize: "1rem",
      cursor: "pointer",
      transition: "background-color 0.3s ease, transform 0.2s ease",
    },
    buttonHover: {
      backgroundColor: "#3498db",
      transform: "translateY(-2px)",
    },
    message: {
      marginTop: "15px",
      fontWeight: "500",
      color: "#2c3e50",
    },
    linkText: {
      marginTop: "20px",
      fontSize: "0.9rem",
      color: "#3498db",
      cursor: "pointer",
      fontWeight: 600,
      textDecoration: "underline",
    },
  };

  const handlePublish = async () => {
    const res = await createService({
      title,
      description,
      category,
      price: Number(price || 0),
    });

    if (res.id) {
      setMsg("✅ Service posted!");
      setTimeout(() => go("market"), 800);
    } else {
      setMsg(res.error || "Failed to post service");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h3 style={styles.title}>Post a Service ✨</h3>

        <input
          style={styles.input}
          placeholder="Service Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          style={styles.textarea}
          placeholder="Service Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Category (e.g. Tutoring, Tech Repair)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          style={styles.input}
          type="number"
          placeholder="Price (₹)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button
          style={{
            ...styles.button,
            ...(isHovered ? styles.buttonHover : {}),
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={handlePublish}
        >
          Publish Service
        </button>

        {msg && <p style={styles.message}>{msg}</p>}

        <p style={styles.linkText} onClick={() => go("market")}>
          ← Back to Marketplace
        </p>
      </div>
    </div>
  );
}
