// server.js
import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";

import authRoutes from "./routes/auth.js";
import serviceRoutes from "./routes/services.js";
import bookingRoutes from "./routes/bookings.js";
import reviewRoutes from "./routes/reviews.js";
import profileRoutes from "./routes/profile.js";
import institutionRoutes from "./routes/institutions.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

// ✅ Middleware
app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());

// ✅ Root route
app.get("/", (req, res) => res.json({ status: "Peer-Serve API running" }));

// ✅ API routes
app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/institutions", institutionRoutes);

// ✅ Socket.io setup
const io = new Server(server, {
  cors: {
    origin: CLIENT_ORIGIN,
    methods: ["GET", "POST"],
    credentials: true,
  },
  transports: ["websocket", "polling"],
});

io.on("connection", (socket) => {
  console.log("🟢 New user connected:", socket.id);

  // ✅ When user joins a booking room
  socket.on("join", ({ bookingId, userId }) => {
    const room = `booking:${bookingId}`;
    socket.join(room);
    console.log(`User ${userId} joined room ${room}`);
    io.to(room).emit("system", { message: `User ${userId} joined the chat.` });
  });

  // ✅ Handle messages
  socket.on("message", async ({ bookingId, senderId, content }) => {
    const room = `booking:${bookingId}`;
    const trimmed = content.trim().toLowerCase();

    // Save to DB
    try {
      await pool.execute(
        "INSERT INTO messages (booking_id, sender_id, content) VALUES (?,?,?)",
        [bookingId, senderId, content]
      );
      console.log(`💬 Message saved in ${room}:`, content);
    } catch (err) {
      console.error("Failed to save message:", err);
    }

    // Send user's message to room
    io.to(room).emit("message", {
      bookingId,
      senderId,
      content,
      created_at: new Date().toISOString(),
    });

    // ✅ Simple chatbot logic
    let botReply = null;

    if (["hi", "hello", "hey"].includes(trimmed)) {
      botReply = "Hello! 👋 How can I help you today?";
    } else if (trimmed.includes("help")) {
      botReply =
        "You can ask me about services, bookings, or Peer-Serve features!";
    } else if (trimmed.includes("price")) {
      botReply = "Prices vary by service — check the Marketplace section!";
    } else if (trimmed.includes("thanks")) {
      botReply = "You're welcome! 😊";
    }

    // ✅ If there's a bot reply, send it back
    if (botReply) {
      setTimeout(async () => {
        try {
          await pool.execute(
            "INSERT INTO messages (booking_id, sender_id, content) VALUES (?,?,?)",
            [bookingId, 0, botReply] // senderId 0 = Bot
          );
        } catch (err) {
          console.error("Failed to save bot reply:", err);
        }

        io.to(room).emit("message", {
          bookingId,
          senderId: 0,
          content: botReply,
          created_at: new Date().toISOString(),
        });
      }, 1000);
    }
  });

  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
