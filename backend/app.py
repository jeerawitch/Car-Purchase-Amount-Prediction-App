from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import joblib
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# โหลด model + scaler
model = joblib.load("linear_model.pkl")
X_scaler = joblib.load("scaler_x.save")
logger.info(f"Scaled_x_min: {X_scaler.data_min_}, Scaled_x_min: {X_scaler.data_max_}")
y_scaler = joblib.load("scaler_y.save")
logger.info(f"Scaled_y_min: {y_scaler.data_min_}, Scaled_y_min: {y_scaler.data_max_}")

# โครงสร้าง input
class InputData(BaseModel):
    f1: float
    f2: float
    f3: float
    f4: float
    f5: float

@app.post("/predict")
def predict(data: InputData):
    try:
        # แปลงเป็น numpy
        x = np.array([[data.f1, data.f2, data.f3, data.f4, data.f5]])
        logger.info(f"Input x: {x} type: {x.dtype}")

        # scale X
        x_scaled = X_scaler.transform(x)
        logger.info(f"Scaled x: {x_scaled}")

        # predict
        y_scaled_pred = model.predict(x_scaled)
        logger.info(f"Scaled prediction: {y_scaled_pred} type: {y_scaled_pred.dtype}")

        # inverse scale y
        y_real = y_scaler.inverse_transform(y_scaled_pred)
        logger.info(f"Real prediction: {y_real}")

        # ผลลัพธ์
        result = (float(y_real[0][0]))

        return {"prediction": result}

    except Exception as e:
        return {"error": str(e)}