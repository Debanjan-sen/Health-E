import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";

// Import routes
import userRouter from "./routes/userRoute.js";
import doctorRouter from "./routes/doctorRoute.js";
import adminRouter from "./routes/adminRoute.js";
import reportRouter from "./routes/reportRoutes.js";

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 4000;

// Connect database + cloudinary
try {
  await connectDB();
  connectCloudinary();
} catch (err) {
  console.error("❌ DB/Cloudinary connection failed:", err.message);
  process.exit(1); // stop app if DB fails
}

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/user", userRouter);
app.use("/api/admin", adminRouter);
app.use("/api/doctor", doctorRouter);
app.use("/api/reports", reportRouter);

// Health check
app.get("/", (req, res) => {
  res.send("✅ API is Working");
});

// Error handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
