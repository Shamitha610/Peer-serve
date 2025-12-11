import React, { useEffect, useState } from "react";
import { listServices } from "../api.js";

export default function Marketplace({ onOpen }) {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const data = await listServices();
        setItems(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error loading services:", err);
        setError(err.message || "Failed to load services.");
      }
    })();
  }, []);

  const handleSearch = async () => {
    try {
      const data = await listServices(q);
      setItems(Array.isArray(data) ? data : []);
      setError("");
    } catch (err) {
      console.error("Search error:", err);
      setError(err.message || "Failed to search services.");
    }
  };

  const styles = {
    container: {
      padding: "40px",
      backgroundColor: "#f8f9fa",
      minHeight: "100vh",
      fontFamily: "'Segoe UI', sans-serif",
    },
    searchRow: {
      display: "flex",
      justifyContent: "center",
      marginBottom: "20px",
      gap: "10px",
    },
    searchInput: {
      width: "400px",
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "1rem",
    },
    searchBtn: {
      backgroundColor: "#2c3e50",
      color: "white",
      padding: "10px 16px",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "500",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
      gap: "20px",
    },
    card: {
      backgroundColor: "white",
      padding: "16px",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    },
    title: { fontWeight: "bold", color: "#2c3e50" },
    category: { color: "#555" },
    price: { fontWeight: "600", color: "#2c3e50" },
    button: {
      backgroundColor: "#3498db",
      color: "white",
      border: "none",
      padding: "8px 12px",
      borderRadius: "6px",
      cursor: "pointer",
      marginTop: "8px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.searchRow}>
        <input
          style={styles.searchInput}
          placeholder="Search services..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button style={styles.searchBtn} onClick={handleSearch}>
          Search
        </button>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={styles.grid}>
        {items.map((s) => (
          <div key={s.id} style={styles.card}>
            <p style={styles.title}>{s.title}</p>
            <p>{s.description}</p>
            <p style={styles.category}>{s.category}</p>
            <p style={styles.price}>₹{Number(s.price || 0).toFixed(2)}</p>

            <button style={styles.button} onClick={() => onOpen(s.id)}>
              View
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
