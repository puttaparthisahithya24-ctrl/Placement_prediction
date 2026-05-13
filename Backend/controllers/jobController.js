const { GoogleGenAI } = require('@google/genai');

exports.getJobRecommendations = async (req, res) => {
  try {
    const { role, skills, salary, companyType } = req.body;

    if (!role || !skills) {
      return res.status(400).json({ message: "Role and skills are required to fetch jobs." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ message: "GEMINI_API_KEY is not configured on the server." });
    }

    // Initialize Gemini API
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt = `You are a recruitment AI. Generate a list of exactly 4 realistic job openings tailored to the following candidate profile:
    - Predicted Role: ${role}
    - Skills: ${skills.join(', ')}
    - Expected Salary (LPA): ${salary ? salary : 'Not specified'}
    - Company Type Preference: ${companyType || 'Any'}

    Return ONLY a valid JSON array of objects matching this exact schema:
    [
      {
        "id": "uuid-or-number",
        "jobTitle": "String (e.g. Frontend Developer)",
        "company": "String (e.g. Amazon, TCS, Zomato)",
        "location": "String (e.g. Bangalore, Remote, Hyderabad)",
        "salaryEstimate": "String (e.g. ₹12L - ₹15L PA)",
        "matchPercentage": "Number (e.g. 95)",
        "platform": "String (either 'Naukri', 'Indeed', or 'LinkedIn')",
        "searchQuery": "String (e.g. frontend-developer)" 
      }
    ]
    Do not wrap it in markdown. Do not include any other text.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: "application/json"
        }
    });

    let jobsData;
    try {
      jobsData = JSON.parse(response.text);
    } catch (parseError) {
      console.error("AI Jobs parsing error:", parseError);
      return res.status(500).json({ message: "Failed to parse AI response into valid JSON." });
    }

    res.status(200).json({ jobs: jobsData });

  } catch (error) {
    console.error("Job recommendations API error (falling back to generated defaults):", error.message || error);
    
    // Fallback dynamic generator if the model is overloaded (e.g. 503)
    const baseRole = (req && req.body && req.body.role) ? req.body.role : "Software Engineer";
    const baseSalary = (req && req.body && req.body.salary) ? parseInt(req.body.salary) : 8;
    
    const fallbackJobs = [
      {
        "id": "fallback-1",
        "jobTitle": `Senior ${baseRole}`,
        "company": "Tech Innovations Inc.",
        "location": "Bangalore / Remote",
        "salaryEstimate": `₹${baseSalary}L - ₹${baseSalary + 4}L PA`,
        "matchPercentage": 92,
        "platform": "Naukri",
        "searchQuery": baseRole.toLowerCase().replace(" ", "-")
      },
      {
        "id": "fallback-2",
        "jobTitle": baseRole,
        "company": "Global Solutions Ltd.",
        "location": "Hyderabad",
        "salaryEstimate": `₹${Math.max(4, baseSalary - 2)}L - ₹${baseSalary + 2}L PA`,
        "matchPercentage": 88,
        "platform": "LinkedIn",
        "searchQuery": baseRole.toLowerCase().replace(" ", "-")
      },
      {
        "id": "fallback-3",
        "jobTitle": `Lead ${baseRole}`,
        "company": "NextGen Startups",
        "location": "Pune",
        "salaryEstimate": `₹${baseSalary + 1}L - ₹${baseSalary + 5}L PA`,
        "matchPercentage": 85,
        "platform": "Indeed",
        "searchQuery": baseRole.toLowerCase().replace(" ", "-")
      },
      {
        "id": "fallback-4",
        "jobTitle": `${baseRole} Engineer`,
        "company": "Fintech Pioneers",
        "location": "Mumbai",
        "salaryEstimate": `₹${baseSalary}L - ₹${baseSalary + 3}L PA`,
        "matchPercentage": 79,
        "platform": "Naukri",
        "searchQuery": baseRole.toLowerCase().replace(" ", "-")
      }
    ];

    res.status(200).json({ jobs: fallbackJobs });
  }
};
