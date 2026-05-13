const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: function () {
      return this.auth_provider === "local";
    }
  },

  auth_provider: {
    type: String,
    enum: ["local", "google", "github"],
    default: "local"
  },

  github_username: {
    type: String,
    default: ""
  },

  githubProfile: {
    type: String,
    default: ""
  },

  collegeName: {
    type: String,
    default: ""
  },

  semester: {
    type: String,
    default: ""
  },

  cgpa: {
    type: Number,
    default: null
  },

  address: {
    type: String,
    default: ""
  },

  resumeUrl: {
    type: String,
    default: ""
  },

  mockTestScores: [
    {
      domain: String,
      score: Number,
      totalCorrect: Number,
      date: {
        type: Date,
        default: Date.now
      }
    }
  ],

  created_at: {
    type: Date,
    default: Date.now
  },

  last_login: {
    type: Date
  }
});

module.exports = mongoose.model("User", userSchema);