import joblib
import traceback

def patch_model(model):
    if hasattr(model, "estimators_"):
        for est in model.estimators_:
            patch_model(est)
    if not hasattr(model, "monotonic_cst"):
        try:
            model.monotonic_cst = None
        except Exception:
            pass

try:
    m1 = joblib.load("Ml_Backend/model/readiness_model.pkl")
    m2 = joblib.load("Ml_Backend/model/company_model.pkl")
    m3 = joblib.load("Ml_Backend/model/salary_model.pkl")

    patch_model(m1)
    patch_model(m2)
    patch_model(m3)

    print("Success loading and patching.")
    m1.predict([[80, 80, 50, 50]])
    print("Predict m1 successful")
except Exception as e:
    traceback.print_exc()
