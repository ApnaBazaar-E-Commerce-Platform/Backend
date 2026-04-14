import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";

import orderRoutes from "./routes/orderRoute.js";

dotenv.config();

const app = express();

// middleware
app.use(express.json());
app.use(cors());

// DB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

// test route
app.get("/", (req, res) => {
  res.send("API Running...");
});

// order routes
app.use("/api/orders", orderRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ message: "Route Not Found" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});