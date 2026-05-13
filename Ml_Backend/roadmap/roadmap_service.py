def generate_roadmap(
    mcq_score,
    coding_score,
    github_score,
    resume_score,
    prediction
):
    roadmap = []

    # 📘 MCQ improvement
    if mcq_score < 70:
        roadmap.append(
            "Improve aptitude, DBMS, OS, CN and MCQ accuracy to 80+"
        )

    # 💻 Coding improvement
    if coding_score < 75:
        roadmap.append(
            "Solve 2-3 DSA medium problems daily and improve speed"
        )

    # 🐙 GitHub improvement
    if github_score < 75:
        roadmap.append(
            "Build 2 deployed real-world projects and increase GitHub consistency"
        )

    # 📄 Resume improvement
    if resume_score < 80:
        roadmap.append(
            "Improve resume ATS structure, project impact, and certifications"
        )

    # 🏢 Company specific roadmap
    company_type = prediction["company_type"]

    if company_type == "service":
        roadmap.append(
            "Focus on aptitude + core CS subjects for service companies"
        )

    elif company_type == "startup":
        roadmap.append(
            "Strengthen full-stack deployment and real-world project delivery"
        )

    elif company_type == "product":
        roadmap.append(
            "Target advanced DSA, LLD, DBMS and scalable system projects"
        )

    elif company_type == "ai_ml":
        roadmap.append(
            "Deepen ML system design, RAG, LLMs, and production deployment"
        )

    # 💰 Salary growth roadmap
    if prediction["salary_lpa"] < 10:
        roadmap.append(
            "Increase strong projects + coding score to cross 10+ LPA"
        )
    elif prediction["salary_lpa"] < 18:
        roadmap.append(
            "Focus on system design and high-impact deployed products for 18+ LPA"
        )
    else:
        roadmap.append(
            "Prepare for premium product companies with advanced design rounds"
        )

    return roadmap