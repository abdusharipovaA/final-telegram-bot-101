import "./src/bot/bot.js";
import mongoose from "mongoose";
import "dotenv/config";

// MONGO ulanish
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"))
  .catch((err) => console.log("DB connection error:", err));



console.log("Dastur boshlanmoqda...");
