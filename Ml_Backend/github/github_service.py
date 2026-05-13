import re
from Ml_Backend.github.github_fetch import fetch_github_metrics


def get_github_url(manual_url: str = None, student_profile: dict = None):
    # ✅ Manual mode now
    if manual_url:
        return manual_url

    # ✅ Future MongoDB auto-fetch
    # elif student_profile:
    #     return student_profile["github_url"]

    return None


def extract_username(github_url: str):
    match = re.search(r"github\.com/([^/]+)", github_url)
    return match.group(1) if match else ""


def calculate_github_score(metrics: dict):
    """
    Final real GitHub scoring engine
    """

    repo_score = min(metrics["repos"] * 2, 20)
    star_score = min(metrics["stars"] * 0.5, 20)
    fork_score = min(metrics["forks"] * 0.5, 15)
    follower_score = min(metrics["followers"] * 0.5, 15)
    language_score = min(metrics["languages"] * 5, 15)
    profile_score = 15

    total_score = (
        repo_score
        + star_score
        + fork_score
        + follower_score
        + language_score
        + profile_score
    )

    return round(total_score, 2)


def get_github_score(manual_url: str = None, student_profile: dict = None):
    github_url = get_github_url(manual_url, student_profile)

    if not github_url:
        return {"github_score": 0}

    username = extract_username(github_url)
    metrics = fetch_github_metrics(username)

    if not metrics:
        return {
            "username": username,
            "github_score": 0,
            "metrics": {}
        }

    score = calculate_github_score(metrics)

    return {
        "username": username,
        "github_score": score,
        "metrics": metrics
    }