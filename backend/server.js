import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.js";
import { initializeDatabase } from "./config/db.js";

dotenv.config();

const app = express();
const allowedOrigins = (
  process.env.CLIENT_URL ||
  "http://localhost:5173,https://login-register-lrx5.vercel.app"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Authentication API is running");
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use((err, req, res, next) => {
  console.error("Request failed:", err);
  if (res.headersSent) {
    return next(err);
  }
  res.status(500).json({ message: "Internal server error" });
});

const startServer = async () => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET must be set");
  }
  if (!process.env.DATABASE_URL && !process.env.DB_HOST) {
    throw new Error("DATABASE_URL or DB_HOST must be set");
  }

  await initializeDatabase();
  const port = Number(process.env.PORT) || 5000;
  app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exitCode = 1;
});
