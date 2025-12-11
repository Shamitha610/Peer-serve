import React from "react";
export default function ServiceCard({ s, onOpen }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8 }}>
      <h4>{s.title}</h4>
      <p style={{ minHeight: 48 }}>{s.description?.slice(0, 100)}</p>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <small>{s.category || "General"}</small>
        <b>₹{s.price}</b>
      </div>
      <button style={{ marginTop: 8 }} onClick={onOpen}>
        View
      </button>
    </div>
  );
}
