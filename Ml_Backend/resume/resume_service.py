from Ml_Backend.resume.resume_parser import (
    extract_resume_text,
    detect_sections
)

IMPORTANT_SKILLS = [
    "python", "java", "sql", "mongodb", "fastapi",
    "react", "next.js", "docker", "machine learning",
    "deep learning", "tensorflow", "pytorch",
    "aws", "ci/cd", "rag", "llm", "vector db"
]

PROJECT_IMPACT_WORDS = [
    "deployed", "scalable", "real-time",
    "production", "optimized", "accuracy",
    "improved", "reduced", "increased"
]

EXPERIENCE_WORDS = [
    "internship", "freelance", "research",
    "open source", "hackathon"
]

CERTIFICATION_WORDS = [
    "nvidia", "oracle", "freecodecamp",
    "aws", "google", "microsoft"
]


def score_skills(text):
    matched_skills = [skill for skill in IMPORTANT_SKILLS if skill in text]
    matches = len(matched_skills)
    return min(matches * 4, 30), matches, matched_skills


def score_projects(text):
    matches = sum(1 for word in PROJECT_IMPACT_WORDS if word in text)
    return min(matches * 5, 25), matches


def score_experience(text):
    matches = sum(1 for word in EXPERIENCE_WORDS if word in text)
    return min(matches * 5, 15), matches


def score_certifications(text):
    matches = sum(1 for word in CERTIFICATION_WORDS if word in text)
    return min(matches * 4, 10), matches


def score_ats_structure(sections):
    score = 0

    for present in sections.values():
        if present:
            score += 4

    return min(score, 20)


def get_resume_score(file):
    text = extract_resume_text(file)
    sections = detect_sections(text)

    skill_score, skill_matches, matched_skills = score_skills(text)
    project_score, project_matches = score_projects(text)
    experience_score, experience_matches = score_experience(text)
    cert_score, cert_matches = score_certifications(text)
    ats_score = score_ats_structure(sections)

    total_score = (
        skill_score
        + project_score
        + experience_score
        + cert_score
        + ats_score
    )

    return {
        "resume_score": total_score,
        "details": {
            "skills_found": skill_matches,
            "matched_skills": matched_skills,
            "project_impact_matches": project_matches,
            "experience_matches": experience_matches,
            "certifications_found": cert_matches,
            "sections_detected": sections
        }
    }