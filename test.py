import traceback
from Ml_Backend.model.predict import predict_all

try:
    predict_all([[80, 80, 50, 50]])
except Exception as e:
    traceback.print_exc()
