import React from "react";

export default function Navbar({ go }) {
  const handleLogout = () => {
    localStorage.clear();
    go("login");
  };

  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#2c3e50",
    color: "white",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const linkStyle = {
    margin: "0 10px",
    color: "white",
    cursor: "pointer",
    textDecoration: "none",
    fontWeight: 500,
  };

  const logoStyle = {
    fontWeight: "bold",
    fontSize: "1.3rem",
    cursor: "pointer",
  };

  return (
    <nav style={navStyle}>
      <span style={logoStyle} onClick={() => go("market")}>
        Peer-Serve
      </span>
      <div>
        <span style={linkStyle} onClick={() => go("market")}>
          Marketplace
        </span>
        <span style={linkStyle} onClick={() => go("serviceform")}>
          Post Service
        </span>
        <span style={linkStyle} onClick={handleLogout}>
          Logout
        </span>
      </div>
    </nav>
  );
}
