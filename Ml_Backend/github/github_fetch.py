import requests


def fetch_github_metrics(username: str, token: str = None):
    """
    Fetch real GitHub profile and repo metrics
    """

    headers = {}
    if token:
        headers["Authorization"] = f"token {token}"

    # User details
    user_url = f"https://api.github.com/users/{username}"
    user_response = requests.get(user_url, headers=headers)

    if user_response.status_code != 200:
        return None

    user_data = user_response.json()

    # Repositories
    repos_url = f"https://api.github.com/users/{username}/repos"
    repos_response = requests.get(repos_url, headers=headers)

    if repos_response.status_code != 200:
        return None

    repos_data = repos_response.json()

    total_stars = sum(repo.get("stargazers_count", 0) for repo in repos_data)
    total_forks = sum(repo.get("forks_count", 0) for repo in repos_data)

    languages_used = len(
        set(repo.get("language") for repo in repos_data if repo.get("language"))
    )

    return {
        "repos": user_data.get("public_repos", 0),
        "followers": user_data.get("followers", 0),
        "following": user_data.get("following", 0),
        "stars": total_stars,
        "forks": total_forks,
        "languages": languages_used
    }