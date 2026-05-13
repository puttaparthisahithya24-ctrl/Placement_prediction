const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const { protect } = require("../middleware/authMiddleware");

const { signup, login, updateProfile, getProfile } = require("../controllers/authController");

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, `${req.user.id}-${Date.now()}${path.extname(file.originalname)}`);
  }
});
const upload = multer({ storage: storage });

router.post("/signup", signup);
router.post("/login", login);
router.put("/profile", protect, upload.single("resume"), updateProfile);
router.get("/profile", protect, getProfile);

module.exports = router;