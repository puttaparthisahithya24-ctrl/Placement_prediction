const express = require("express");
const { getJobRecommendations } = require("../controllers/jobController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/recommendations", protect, getJobRecommendations);

module.exports = router;
