import express from "express";
const router = express.Router();

// Simple placeholder Chatbot route
router.post("/", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "Message is required" });

    // Example static response (you can later replace with AI logic)
    let reply = "🤖 Hello! I'm the Peer-Serve bot. How can I assist you?";
    if (message.toLowerCase().includes("service"))
      reply = "You can explore or post services in the marketplace section!";
    else if (message.toLowerCase().includes("hello"))
      reply = "👋 Hi there! Welcome to Peer-Serve.";
    else if (message.toLowerCase().includes("help"))
      reply = "Type your question about Peer-Serve, and I’ll guide you.";

    res.json({ reply });
  } catch (err) {
    console.error("Chatbot error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
