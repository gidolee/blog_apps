import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./src/config/db.js";
import postRoutes from "./src/routes/postRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Routes first
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api/posts", postRoutes);

// ✅ Static files last (optional)
app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 4200;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
