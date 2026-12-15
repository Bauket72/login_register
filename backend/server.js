// import packages
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.js";

dotenv.config();


const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.CLIENT_URL || "https://login-register-lrx5.vercel.app/register",
    credentials: true
}));
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Welcome dear user!!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`The Server is running correctly on port ${PORT}`);
});
