// src/pages/Register.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Register({ onRegister }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    institution_id: "",
  });
  const [institutions, setInstitutions] = useState([]);
  const [error, setError] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  // ✅ Load institutions from backend
  useEffect(() => {
    const fetchInstitutions = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/institutions");
        setInstitutions(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Failed to load institutions:", err);
        setInstitutions([]);
      }
    };
    fetchInstitutions();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        form
      );
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        onRegister?.(); // ✅ callback from App.jsx → go("market")
      } else {
        setError(res.data.error || "Registration failed");
      }
    } catch (err) {
      console.error("Registration error:", err);
      setError(err.response?.data?.error || "Server error");
    }
  };

  // ✅ Styles consistent with Login.jsx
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
      width: "380px",
      textAlign: "center",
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
    error: {
      color: "red",
      marginTop: "10px",
      fontSize: "0.9rem",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <input
            style={styles.input}
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            style={styles.input}
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <select
            style={styles.input}
            name="institution_id"
            value={form.institution_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Your College</option>
            {institutions.length > 0 ? (
              institutions.map((inst) => (
                <option key={inst.id} value={inst.id}>
                  {inst.name}
                </option>
              ))
            ) : (
              <option disabled>Loading institutions...</option>
            )}
          </select>
          <button
            style={{
              ...styles.button,
              ...(isHovered ? styles.buttonHover : {}),
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            type="submit"
          >
            Register
          </button>
        </form>
        {error && <p style={styles.error}>{error}</p>}
      </div>
    </div>
  );
}
