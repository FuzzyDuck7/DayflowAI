
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());

// Basic route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to DAYFLOW AI API",
    status: "Running",
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DAYFLOW AI backend is healthy!",
    timestamp: new Date().toISOString(),
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`DAYFLOW AI server running on port ${PORT}`);
});
