const { GoogleGenAI } = require('@google/genai');

const { HfInference } = require('@huggingface/inference');

exports.generateTest = async (req, res) => {
  try {
    const { domain } = req.body;

    if (!domain) {
      return res.status(400).json({ message: "Domain is required to generate a test." });
    }

    // Initialize HuggingFace API using the provided token
    const hfToken = process.env.HF_TOKEN;
    const hf = new HfInference(hfToken);

    const prompt = `You are an expert technical interviewer. Generate a technical multiple-choice test for the domain: "${domain}". 
    The test MUST contain exactly 20 questions of varying difficulty. 
    Each question must have exactly 4 string options, a correctOptionIndex (integer 0-3), and a difficulty ("easy", "medium", or "hard").
    Return ONLY a valid JSON array matching this exact schema for all 20 questions. Do not wrap it in markdown. Do not include any other text.
    [
      {
        "id": 1,
        "question": "What is the primary use of...",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctOptionIndex": 0,
        "difficulty": "medium"
      }
    ]`;

    // Using an open-weight model that runs well on HF free tier: Qwen 2.5
    const response = await hf.chatCompletion({
      model: "Qwen/Qwen2.5-7B-Instruct",
      messages: [
        { role: "system", content: "You output only valid JSON without markdown wrapping." },
        { role: "user", content: prompt }
      ],
      max_tokens: 3000,
    });

    let responseText = response.choices[0].message.content;

    let parsedData;
    try {
      // In case the model naturally outputs markdown wrapper anyway
      responseText = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
      parsedData = JSON.parse(responseText);
    } catch (parseError) {
      console.error("AI response parsing error. Raw output was:", responseText);
      return res.status(500).json({ message: "Failed to parse AI response into valid JSON." });
    }

    res.status(200).json({ questions: parsedData });

  } catch (error) {
    console.error("Test generation error:", error);
    res.status(500).json({ message: "Failed to generate test via HuggingFace API." });
  }
};

const User = require('../models/userModel');

exports.submitTestScore = async (req, res) => {
  try {
    const { domain, totalCorrect } = req.body;

    if (!domain || totalCorrect === undefined) {
      return res.status(400).json({ message: "Domain and totalCorrect are required" });
    }

    const score = totalCorrect * 5;

    const user = await User.findById(req.user.id || req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.mockTestScores.push({
      domain,
      score,
      totalCorrect
    });

    await user.save();

    res.status(200).json({ message: "Score saved successfully", score });
  } catch (error) {
    console.error("Submit score error:", error);
    res.status(500).json({ message: "Failed to save test score" });
  }
};
