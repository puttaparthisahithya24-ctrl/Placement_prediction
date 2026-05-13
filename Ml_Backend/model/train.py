import pandas as pd
import joblib

from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder


# =========================
# Load dataset
# =========================
df = pd.read_csv("Ml_Backend/data/synthetic_training_data.csv")

# =========================
# Input features
# =========================
X = df[
    [
        "mcq_score",
        "coding_score",
        "github_score",
        "resume_score"
    ]
]

# =========================
# MODEL 1: Readiness
# =========================
y_readiness = df["placement_readiness"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y_readiness, test_size=0.2, random_state=42
)

readiness_model = RandomForestClassifier(n_estimators=200)
readiness_model.fit(X_train, y_train)

joblib.dump(
    readiness_model,
    "Ml_Backend/model/readiness_model.pkl"
)


# =========================
# MODEL 2: Company Type
# =========================
encoder = LabelEncoder()
df["company_encoded"] = encoder.fit_transform(df["company_type"])

y_company = df["company_encoded"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y_company, test_size=0.2, random_state=42
)


company_model = RandomForestClassifier(n_estimators=200)
company_model.fit(X_train, y_train)

joblib.dump(
    company_model,
    "Ml_Backend/model/company_model.pkl"
)

joblib.dump(
    encoder,
    "Ml_Backend/model/company_encoder.pkl"
)


# =========================
# MODEL 3: Salary
# =========================
y_salary = df["salary_lpa"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y_salary, test_size=0.2, random_state=42
)

salary_model = RandomForestRegressor(n_estimators=200)
salary_model.fit(X_train, y_train)

joblib.dump(
    salary_model,
    "Ml_Backend/model/salary_model.pkl"
)


print(" All models trained successfully")
