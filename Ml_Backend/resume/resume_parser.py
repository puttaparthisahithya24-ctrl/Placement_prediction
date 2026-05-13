import fitz
import re


def extract_resume_text(file):
    """
    Extract clean text from uploaded PDF
    """
    content = file.file.read()
    pdf = fitz.open(stream=content, filetype="pdf")

    text = ""
    for page in pdf:
        text += page.get_text()

    # clean extra spaces/newlines
    text = re.sub(r"\s+", " ", text)

    return text.lower()


def detect_sections(text: str):
    """
    Detect major resume sections
    """
    sections = {
        "skills": "skills" in text,
        "projects": "projects" in text,
        "experience": "experience" in text,
        "education": "education" in text,
        "certifications": "certification" in text or "certificate" in text
    }

    return sections