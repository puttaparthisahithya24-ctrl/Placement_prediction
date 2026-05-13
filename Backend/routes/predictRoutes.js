const express = require("express");
const router = express.Router();
const multer = require("multer");
const predictController = require("../controllers/predictController");
const { protect } = require("../middleware/authMiddleware");

// Use memory storage so we can forward the file buffer directly
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// POST /api/predict/run
router.post("/run", protect, upload.single("resume"), predictController.runPrediction);

module.exports = router;
