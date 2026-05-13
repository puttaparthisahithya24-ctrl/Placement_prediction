import joblib


FEATURE_NAMES = [
    "MCQ Score",
    "Coding Score",
    "GitHub Score",
    "Resume Score"
]


# Load one strong classifier for explanation
readiness_model = joblib.load(
    "Ml_Backend/model/readiness_model.pkl"
)


def get_feature_explanation(features):
    """
    Explain prediction using RandomForest feature importance
    """

    importances = readiness_model.feature_importances_

    input_values = features[0]

    contributions = []

    for i, importance in enumerate(importances):
        contribution_score = round(
            input_values[i] * importance,
            2
        )

        contributions.append({
            "feature": FEATURE_NAMES[i],
            "importance": round(float(importance), 4),
            "input_value": input_values[i],
            "contribution_score": contribution_score
        })

    # sort highest contribution first
    contributions = sorted(
        contributions,
        key=lambda x: x["contribution_score"],
        reverse=True
    )

    return contributions