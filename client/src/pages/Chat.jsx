// src/pages/Chat.jsx
import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

export default function Chat({ bookingId, go }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const socketRef = useRef(null);

  // Decode userId from token
  const userId = JSON.parse(
    atob(localStorage.getItem("token").split(".")[1])
  ).id;

  useEffect(() => {
    const socket = io("http://localhost:5000", {
      transports: ["websocket", "polling"],
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    socket.on("connect", () =>
      console.log("✅ Connected to socket:", socket.id)
    );
    socket.on("connect_error", (err) =>
      console.error("❌ Socket connection error:", err.message)
    );
    socket.on("disconnect", (reason) =>
      console.warn("⚠️ Socket disconnected:", reason)
    );

    socket.emit("join", { bookingId, userId });

    socket.on("message", (msg) => setMessages((m) => [...m, msg]));
    socket.on("system", (msg) =>
      setMessages((m) => [...m, { system: true, ...msg }])
    );

    return () => socket.disconnect();
  }, [bookingId]);

  // ✅ Inline styles
  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      background: "linear-gradient(135deg, #2c3e50, #3498db)",
      padding: "20px",
      color: "#333",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    header: {
      display: "flex",
      alignItems: "center",
      marginBottom: "10px",
    },
    backButton: {
      background: "#fff",
      border: "none",
      borderRadius: "6px",
      padding: "6px 12px",
      fontSize: "0.9rem",
      cursor: "pointer",
      marginRight: "10px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
      transition: "all 0.3s ease",
    },
    chatBox: {
      flexGrow: 1,
      background: "#ffffff",
      borderRadius: "12px",
      padding: "15px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
      overflowY: "auto",
      display: "flex",
      flexDirection: "column",
      gap: "10px",
    },
    inputContainer: {
      display: "flex",
      marginTop: "12px",
      gap: "8px",
    },
    input: {
      flex: 1,
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "1rem",
      outline: "none",
    },
    sendButton: {
      background: "#2c3e50",
      color: "white",
      border: "none",
      borderRadius: "8px",
      padding: "10px 18px",
      fontSize: "1rem",
      cursor: "pointer",
      transition: "background 0.3s ease, transform 0.2s ease",
    },
    messageBubble: {
      maxWidth: "70%",
      padding: "10px 14px",
      borderRadius: "12px",
      lineHeight: "1.4",
      wordBreak: "break-word",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    },
    userMessage: {
      alignSelf: "flex-end",
      background: "#3498db",
      color: "#fff",
      borderTopRightRadius: "0",
    },
    peerMessage: {
      alignSelf: "flex-start",
      background: "#ecf0f1",
      borderTopLeftRadius: "0",
    },
    systemMessage: {
      textAlign: "center",
      fontStyle: "italic",
      color: "#7f8c8d",
      fontSize: "0.9rem",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backButton} onClick={() => go("market")}>
          ← Back
        </button>
        <h3 style={{ color: "#fff" }}>Chat (Booking #{bookingId})</h3>
      </div>

      <div style={styles.chatBox}>
        {messages.map((m, idx) =>
          m.system ? (
            <div key={idx} style={styles.systemMessage}>
              <i>{m.message}</i>
            </div>
          ) : (
            <div
              key={idx}
              style={{
                ...styles.messageBubble,
                ...(m.senderId === userId
                  ? styles.userMessage
                  : styles.peerMessage),
              }}
            >
              <b>{m.senderId === userId ? "You" : "Peer"}:</b> {m.content}
            </div>
          )
        )}
      </div>

      <div style={styles.inputContainer}>
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button
          style={styles.sendButton}
          onClick={() => {
            if (!input.trim()) return;
            socketRef.current.emit("message", {
              bookingId,
              senderId: userId,
              content: input,
            });
            setInput("");
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
