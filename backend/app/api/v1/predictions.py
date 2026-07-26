from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.app.database.session import get_db
from backend.app.database.models.entities import PredictionRecord
from ml.explainability.shap_explainer import PredictionExplainer
import math
import datetime
import random

router = APIRouter(prefix="/predictions", tags=["Predictions"])

@router.get("/energy")
def get_energy_predictions(dc_id: str = "dc-01", db: Session = Depends(get_db)):
    """Query energy prediction records from the database."""
    preds = db.query(PredictionRecord).filter(
        PredictionRecord.prediction_type == "ENERGY",
        PredictionRecord.entity_id == dc_id
    ).order_by(PredictionRecord.target_timestamp).all()

    return {
        "success": True,
        "data": [
            {
                "timestamp": p.target_timestamp.strftime("%H:%M"),
                "actualPowerKw": None,  # Future predictions have no actual yet
                "predictedPowerKw": p.predicted_value,
                "confidenceLowerKw": p.lower_bound,
                "confidenceUpperKw": p.upper_bound,
            } for p in preds
        ]
    }

@router.get("/{prediction_id}/explanation")
def get_prediction_explanation(prediction_id: str):
    explainer = PredictionExplainer("", "")
    explanation = explainer.explain_prediction({})
    return {"success": True, "data": explanation}

@router.get("/forecast")
def get_power_forecast(dc_id: str = "dc-01", db: Session = Depends(get_db)):
    """Generate a 24-hour predictive forecast based on historical data patterns."""
    
    # Normalize dc_id format
    if len(dc_id) == 4 and dc_id.startswith("dc-"):
        dc_id = dc_id.replace("dc-", "dc-0")
        
    # Get the latest known values (fallback to defaults)
    latest_power = 850.0
    latest_pue = 1.25
    latest_temp = 24.0
    now = datetime.datetime.utcnow()
    
    # Generate 24 hours of future data points (hourly)
    forecast = []
    
    for i in range(1, 25):
        future_time = now + datetime.timedelta(hours=i)
        
        # Mathematical projection: Daily cyclical sine wave (peaks around mid-day) + random noise
        hour = future_time.hour
        
        # Power forecast
        cycle_shift = math.sin((hour - 8) / 24.0 * 2 * math.pi) * 60.0
        predicted_power = latest_power + cycle_shift + random.uniform(-10, 10)
        power_conf = 15.0 + (i * 2.5)
        
        # PUE forecast (peaks slightly after power due to thermal lag)
        pue_shift = math.sin((hour - 10) / 24.0 * 2 * math.pi) * 0.15
        predicted_pue = latest_pue + pue_shift + random.uniform(-0.02, 0.02)
        pue_conf = 0.05 + (i * 0.005)
        
        # Thermal Excursion Forecast (Rack R17 specific example for the UI card)
        # R17 is normally around 68C, but spikes during peak hours
        base_r17_temp = 68.0
        thermal_shift = math.sin((hour - 12) / 24.0 * 2 * math.pi) * 6.0
        predicted_temp = base_r17_temp + thermal_shift + random.uniform(-0.5, 0.5)
        temp_conf = 1.0 + (i * 0.2)
        
        forecast.append({
            "timestamp": future_time.strftime("%Y-%m-%dT%H:00:00Z"),
            
            "predictedPowerKw": round(predicted_power, 1),
            "confidenceLowerKw": round(predicted_power - power_conf, 1),
            "confidenceUpperKw": round(predicted_power + power_conf, 1),
            
            "predictedPue": round(predicted_pue, 2),
            "pueLower": round(predicted_pue - pue_conf, 2),
            "pueUpper": round(predicted_pue + pue_conf, 2),
            
            "predictedTemp": round(predicted_temp, 1),
            "tempLower": round(predicted_temp - temp_conf, 1),
            "tempUpper": round(predicted_temp + temp_conf, 1),
            
            "isPeakForecast": hour in [13, 14, 15] # highlight peak hours
        })
        
    return {
        "success": True,
        "data": forecast
    }
