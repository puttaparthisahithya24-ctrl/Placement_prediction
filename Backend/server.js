const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

// Load env variables FIRST
dotenv.config();

// Initialize app BEFORE using it
const app = express();

const path = require("path");

// Middleware
app.use(express.json());
app.use(cors());

// Serve static files from the uploads directory
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Connect Database
connectDB();

// Routes
app.use("/api/auth", authRoutes);
const testRoutes = require("./routes/testRoutes");
app.use("/api/tests", testRoutes);
const predictRoutes = require("./routes/predictRoutes");
app.use("/api/predict", predictRoutes);
const jobRoutes = require("./routes/jobRoutes");
app.use("/api/jobs", jobRoutes);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});