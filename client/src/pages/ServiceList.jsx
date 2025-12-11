import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ServiceList({ token }) {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      const res = await axios.get("/api/services", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setServices(res.data);
    };
    fetchServices();
  }, [token]);

  // ✅ Internal CSS styles
  const styles = {
    container: {
      maxWidth: "800px",
      margin: "50px auto",
      padding: "30px",
      background: "linear-gradient(135deg, #ecf0f1, #ffffff)",
      borderRadius: "16px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: "#2c3e50",
    },
    heading: {
      textAlign: "center",
      fontSize: "1.8rem",
      fontWeight: "700",
      marginBottom: "25px",
      color: "#2c3e50",
    },
    empty: {
      textAlign: "center",
      color: "#7f8c8d",
      fontSize: "1.1rem",
      marginTop: "20px",
    },
    list: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: "15px",
    },
    listItem: {
      background: "#fff",
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "15px 20px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
      cursor: "pointer",
    },
    listItemHover: {
      transform: "translateY(-3px)",
      boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
    },
    title: {
      fontSize: "1.2rem",
      fontWeight: "600",
      color: "#2c3e50",
    },
    price: {
      fontSize: "1rem",
      fontWeight: "500",
      color: "#27ae60",
    },
    details: {
      fontSize: "0.9rem",
      color: "#7f8c8d",
      marginTop: "4px",
    },
  };

  const [hoverIndex, setHoverIndex] = useState(null);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Available Services (College Specific)</h2>

      {services.length === 0 ? (
        <p style={styles.empty}>No services found in your college.</p>
      ) : (
        <ul style={styles.list}>
          {services.map((s, i) => (
            <li
              key={s.id}
              style={{
                ...styles.listItem,
                ...(hoverIndex === i ? styles.listItemHover : {}),
              }}
              onMouseEnter={() => setHoverIndex(i)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              <div style={styles.title}>{s.title}</div>
              <div style={styles.price}>₹{s.price}</div>
              <div style={styles.details}>
                {s.category || "General"} | Provider: {s.provider_name}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
