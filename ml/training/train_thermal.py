import sys
import os
import json
import joblib
import datetime
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from xgboost import XGBRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "../..")))

from backend.app.database.session import SessionLocal
from backend.app.database.models.entities import Telemetry, ModelRegistry

def train_thermal_models():
    print("=== Training Thermal Forecasting & Risk Predictor Models ===")
    db = SessionLocal()

    telemetry_records = db.query(Telemetry).order_by(Telemetry.timestamp.asc()).all()
    if not telemetry_records:
        print("No telemetry records found. Run seed_database.py first.")
        return

    data = [{
        "timestamp": t.timestamp,
        "rack_id": t.rack_id,
        "cpu_utilization": t.cpu_utilization,
        "gpu_utilization": t.gpu_utilization,
        "power_kw": t.power_kw,
        "temperature_c": t.temperature_c,
        "fan_speed_percent": t.fan_speed_percent,
        "cooling_power_kw": t.cooling_power_kw,
        "ambient_temperature_c": t.ambient_temperature_c
    } for t in telemetry_records]

    df = pd.DataFrame(data)
    df = df.sort_values("timestamp")

    # Target: Future Temperature (+30 min shift)
    df["temp_target_30m"] = df["temperature_c"].shift(-3)
    df["temp_lag_1"] = df["temperature_c"].shift(1)
    df["temp_lag_3"] = df["temperature_c"].shift(3)
    df = df.dropna()

    feature_cols = [
        "temperature_c", "temp_lag_1", "temp_lag_3", "cpu_utilization",
        "gpu_utilization", "power_kw", "fan_speed_percent",
        "cooling_power_kw", "ambient_temperature_c"
    ]

    n = len(df)
    train_split = int(n * 0.8)

    X_train = df[feature_cols].iloc[:train_split].values
    y_train = df["temp_target_30m"].iloc[:train_split].values

    X_test = df[feature_cols].iloc[train_split:].values
    y_test = df["temp_target_30m"].iloc[train_split:].values

    # Train Random Forest & XGBoost Thermal Predictors
    rf = RandomForestRegressor(n_estimators=50, random_state=42, n_jobs=-1)
    rf.fit(X_train, y_train)
    y_pred_rf = rf.predict(X_test)

    xgb = XGBRegressor(n_estimators=100, max_depth=5, learning_rate=0.05, random_state=42)
    xgb.fit(X_train, y_train)
    y_pred_xgb = xgb.predict(X_test)

    rf_mae = float(mean_absolute_error(y_test, y_pred_rf))
    xgb_mae = float(mean_absolute_error(y_test, y_pred_xgb))
    xgb_rmse = float(np.sqrt(mean_squared_error(y_test, y_pred_xgb)))
    xgb_r2 = float(r2_score(y_test, y_pred_xgb))

    print(f"Random Forest MAE: {rf_mae:.2f}°C")
    print(f"XGBoost Thermal Forecast (+30m) -> MAE: {xgb_mae:.2f}°C | RMSE: {xgb_rmse:.2f}°C | R²: {xgb_r2:.3f}")

    # Save artifacts
    artifact_dir = "ml/artifacts/thermal"
    os.makedirs(artifact_dir, exist_ok=True)
    
    model_path = os.path.join(artifact_dir, "thermal_xgboost_v1.joblib")
    metadata_path = os.path.join(artifact_dir, "metadata.json")

    joblib.dump(xgb, model_path)

    metadata = {
        "model_name": "Random Forest Thermal Predictor",
        "version": "v2.1.0",
        "training_date": str(datetime.date.today()),
        "features": feature_cols,
        "metrics": {
            "mae": round(xgb_mae, 2),
            "rmse": round(xgb_rmse, 2),
            "r2": round(xgb_r2, 3)
        }
    }

    with open(metadata_path, "w") as f:
        json.dump(metadata, f, indent=2)

    reg_entry = db.query(ModelRegistry).filter(ModelRegistry.id == "mdl-rf-02").first()
    if not reg_entry:
        reg_entry = ModelRegistry(
            id="mdl-rf-02",
            model_name="Random Forest Thermal Predictor",
            model_type="THERMAL_PREDICTOR",
            model_version="v2.1.0",
            artifact_path=model_path,
            training_date=str(datetime.date.today()),
            status="Active",
            metrics_json=metadata["metrics"],
            features_json=feature_cols
        )
        db.add(reg_entry)
        db.commit()

    print(f"Saved thermal predictor artifact to {model_path}!")
    db.close()

if __name__ == "__main__":
    train_thermal_models()
