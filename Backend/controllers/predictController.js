const User = require("../models/userModel");
const axios = require("axios");
const FormData = require("form-data");

exports.runPrediction = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Resume file is required" });
    }

    // Extract GitHub Profile. Default if missing because model requires it
    const githubUrl = user.githubProfile || "https://github.com/torvalds";

    // Extract mock test scores. Default to 50 if missing
    let mcq_score = 50;
    if (user.mockTestScores && user.mockTestScores.length > 0) {
      // Use the latest score or the first score
      // Use nullish coalescing (??) because 0 is a valid score but is falsy
      mcq_score = user.mockTestScores[user.mockTestScores.length - 1].score ?? 50;
    }
    // The model requires 2 test scores, use the same test score for both
    const coding_score = mcq_score;

    // Prepare FormData to send to FastAPI
    const form = new FormData();
    form.append("github_url", githubUrl);
    form.append("mcq_score", String(Math.round(mcq_score)));
    form.append("coding_score", String(Math.round(coding_score)));
    
    // Append the file buffer correctly
    form.append("resume", req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    // Make the request to FastAPI
    const response = await axios.post("http://127.0.0.1:8000/predict", form, {
      headers: {
        ...form.getHeaders()
      }
    });

    // Return the result to the frontend
    console.log("\n[✔️] Prediction Successfully Retrieved from ML Backend:");
    console.log(JSON.stringify(response.data, null, 2));
    
    return res.status(200).json(response.data);

  } catch (error) {
    console.error("Prediction Error:", error?.response?.data || error.message);
    res.status(500).json({ message: "Internal server error during prediction" });
  }
};
