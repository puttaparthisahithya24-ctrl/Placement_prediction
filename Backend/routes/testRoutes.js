const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { generateTest, submitTestScore } = require("../controllers/testController");

// Use protect middleware so only authenticated users can generate AI tests
router.post("/generate", protect, generateTest);
router.post("/submit", protect, submitTestScore);

module.exports = router;
