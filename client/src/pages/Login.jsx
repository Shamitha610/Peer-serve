// src/pages/Login.jsx
import React, { useState } from "react";
import { login } from "../api.js";

export default function Login({ go }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  // ✅ Internal CSS Styles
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
      width: "350px",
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
    inputFocus: {
      borderColor: "#3498db",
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
    registerLink: {
      color: "#3498db",
      cursor: "pointer",
      fontWeight: 600,
    },
  };

  const handleLogin = async () => {
    setError("");
    const res = await login({ email, password });
    console.log("Login Response:", res);

    if (res.token) {
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      go("market"); // ✅ navigates to Marketplace
    } else {
      setError(res.error || "Invalid email or password");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h3 style={styles.title}>Welcome Back 👋</h3>

        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          style={{
            ...styles.button,
            ...(isHovered ? styles.buttonHover : {}),
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={handleLogin}
        >
          Login
        </button>

        {error && <p style={styles.error}>{error}</p>}

        <p style={{ marginTop: "20px" }}>
          Don’t have an account?{" "}
          <span style={styles.registerLink} onClick={() => go("register")}>
            Register here
          </span>
        </p>
      </div>
    </div>
  );
}
