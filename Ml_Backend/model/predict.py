import joblib


# =========================
# Load trained models once
# =========================
readiness_model = joblib.load(
    "Ml_Backend/model/readiness_model.pkl"
)

company_model = joblib.load(
    "Ml_Backend/model/company_model.pkl"
)

salary_model = joblib.load(
    "Ml_Backend/model/salary_model.pkl"
)

company_encoder = joblib.load(
    "Ml_Backend/model/company_encoder.pkl"
)


def predict_all(features):
    """
    Predict readiness, company type, and salary
    """

    # 🎯 Predict readiness
    readiness = int(
        readiness_model.predict(features)[0]
    )

    # 🏢 Predict company type
    company_encoded = company_model.predict(features)[0]
    company_type = company_encoder.inverse_transform(
        [company_encoded]
    )[0]

    # 💰 Predict salary
    salary = round(
        float(salary_model.predict(features)[0]),
        2
    )

    return {
        "placement_readiness": readiness,
        "company_type": company_type,
        "salary_lpa": salary
    }