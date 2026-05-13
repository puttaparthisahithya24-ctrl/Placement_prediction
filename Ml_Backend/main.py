from fastapi import FastAPI, Request, UploadFile, File, Form
from fastapi.templating import Jinja2Templates
from fastapi.responses import HTMLResponse
from Ml_Backend.github.github_service import get_github_score
from Ml_Backend.resume.resume_service import get_resume_score
from Ml_Backend.mocktestscore.score_service import get_test_scores
from Ml_Backend.model.feature_builder import build_features
from Ml_Backend.model.predict import predict_all
from Ml_Backend.explainability.feature_importance import get_feature_explanation
from Ml_Backend.roadmap.roadmap_service import generate_roadmap

app = FastAPI(
    title="Placement Predictor API",
    version="1.0.0"
)

templates = Jinja2Templates(directory="Ml_Backend/templates")


# =========================
# Home Page
# =========================
@app.get("/", response_class=HTMLResponse)
def home(request: Request):
    return templates.TemplateResponse(
        request=request, name="index.html"
    )


# =========================
# Health Check
# =========================
@app.get("/health")
def health_check():
    return {"status": "running"}


# =========================
# FINAL PREDICT API
# =========================
@app.post("/predict")
async def predict(
    github_url: str = Form(...),
    mcq_score: int = Form(...),
    coding_score: int = Form(...),
    resume: UploadFile = File(...)
):
    print(f"\n[✔️] ML Backend Received Valid Payload:")
    print(f"  - GitHub URL: {github_url}")
    print(f"  - MCQ Score: {mcq_score}")
    print(f"  - Coding Score: {coding_score}")
    print(f"  - Resume PDF: {resume.filename}\n")

    # 🐙 GitHub scoring
    github_result = get_github_score(manual_url=github_url)
    github_score = github_result["github_score"]

    # 📄 Resume scoring
    resume_result = get_resume_score(resume)
    resume_score = resume_result["resume_score"]

    # 📝 Test scores
    scores = get_test_scores(mcq_score, coding_score)

    # 🤖 Build features
    features = build_features(
        scores["mcq_score"],
        scores["coding_score"],
        github_score,
        resume_score
    )

    # 🚀 ML prediction
    prediction = predict_all(features)
    explanation = get_feature_explanation(features)
    roadmap = generate_roadmap(
    scores["mcq_score"],
    scores["coding_score"],
    github_score,
    resume_score,
    prediction
)

    return {
        "input_scores": {
        "mcq_score": scores["mcq_score"],
        "coding_score": scores["coding_score"],
        "github_score": github_score,
        "resume_score": resume_score
    },
    "prediction": prediction,
    "explanation": explanation,
    "roadmap": roadmap,
    "github_metrics": github_result.get("metrics", {}),
    "resume_details": resume_result.get("details", {})
    }