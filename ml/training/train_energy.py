import sys
import os
import json
import joblib
import datetime
import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from xgboost import XGBRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "../..")))

from backend.app.database.session import SessionLocal
from backend.app.database.models.entities import Telemetry, ModelRegistry
from ml.preprocessing.pipeline import FeaturePipeline

def calculate_mape(y_true, y_pred):
    y_true, y_pred = np.array(y_true), np.array(y_pred)
    non_zero = y_true != 0
    return np.mean(np.abs((y_true[non_zero] - y_pred[non_zero]) / y_true[non_zero])) * 100

def train_energy_models():
    print("=== Training Energy Consumption Forecast Models ===")
    db = SessionLocal()

    # Load Telemetry from SQLite DB
    telemetry_records = db.query(Telemetry).order_by(Telemetry.timestamp.asc()).all()
    if not telemetry_records:
        print("No telemetry records found in database! Run scripts/seed_database.py first.")
        return

    data = [{
        "timestamp": t.timestamp,
        "datacenter_id": t.datacenter_id,
        "rack_id": t.rack_id,
        "cpu_utilization": t.cpu_utilization,
        "gpu_utilization": t.gpu_utilization,
        "memory_utilization": t.memory_utilization,
        "power_kw": t.power_kw,
        "temperature_c": t.temperature_c,
        "fan_speed_percent": t.fan_speed_percent,
        "cooling_power_kw": t.cooling_power_kw,
        "ambient_temperature_c": t.ambient_temperature_c
    } for t in telemetry_records]

    df = pd.DataFrame(data)
    
    # Preprocessing & Feature Engineering
    pipeline = FeaturePipeline()
    df_feat = pipeline.create_features(df, target_col="power_kw")
    feature_cols = pipeline.get_feature_columns()

    # Chronological Split (No Shuffling!)
    n = len(df_feat)
    train_end = int(n * 0.70)
    val_end = int(n * 0.85)

    df_train = df_feat.iloc[:train_end]
    df_val = df_feat.iloc[train_end:val_end]
    df_test = df_feat.iloc[val_end:]

    X_train = pipeline.fit_transform(df_train, feature_cols)
    y_train = df_train["power_kw"].values

    X_test = pipeline.transform(df_test, feature_cols)
    y_test = df_test["power_kw"].values

    print(f"Data Split -> Train: {len(df_train)}, Val: {len(df_val)}, Test: {len(df_test)}")

    # Model Evaluation Storage
    results = {}

    # 1. Baseline: Naive Persistence (y_pred = power_lag_1)
    y_pred_base = df_test["power_lag_1"].values
    results["Persistence Baseline"] = {
        "mae": round(float(mean_absolute_error(y_test, y_pred_base)), 3),
        "rmse": round(float(np.sqrt(mean_squared_error(y_test, y_pred_base))), 3),
        "mape": round(float(calculate_mape(y_test, y_pred_base)), 2),
        "r2": round(float(r2_score(y_test, y_pred_base)), 3)
    }

    # 2. Linear Regression
    lr = LinearRegression()
    lr.fit(X_train, y_train)
    y_pred_lr = lr.predict(X_test)
    results["Linear Regression"] = {
        "mae": round(float(mean_absolute_error(y_test, y_pred_lr)), 3),
        "rmse": round(float(np.sqrt(mean_squared_error(y_test, y_pred_lr))), 3),
        "mape": round(float(calculate_mape(y_test, y_pred_lr)), 2),
        "r2": round(float(r2_score(y_test, y_pred_lr)), 3)
    }

    # 3. Random Forest Regressor
    rf = RandomForestRegressor(n_estimators=50, random_state=42, n_jobs=-1)
    rf.fit(X_train, y_train)
    y_pred_rf = rf.predict(X_test)
    results["Random Forest"] = {
        "mae": round(float(mean_absolute_error(y_test, y_pred_rf)), 3),
        "rmse": round(float(np.sqrt(mean_squared_error(y_test, y_pred_rf))), 3),
        "mape": round(float(calculate_mape(y_test, y_pred_rf)), 2),
        "r2": round(float(r2_score(y_test, y_pred_rf)), 3)
    }

    # 4. XGBoost Regressor (Best candidate)
    xgb = XGBRegressor(n_estimators=100, learning_rate=0.05, max_depth=6, random_state=42)
    xgb.fit(X_train, y_train)
    y_pred_xgb = xgb.predict(X_test)
    results["XGBoost Regressor"] = {
        "mae": round(float(mean_absolute_error(y_test, y_pred_xgb)), 3),
        "rmse": round(float(np.sqrt(mean_squared_error(y_test, y_pred_xgb))), 3),
        "mape": round(float(calculate_mape(y_test, y_pred_xgb)), 2),
        "r2": round(float(r2_score(y_test, y_pred_xgb)), 3)
    }

    print("\n=== Model Evaluation Comparison (Unseen Test Set) ===")
    for model_name, metrics in results.items():
        print(f"{model_name:22s} -> MAE: {metrics['mae']} kW | RMSE: {metrics['rmse']} kW | MAPE: {metrics['mape']}% | R²: {metrics['r2']}")

    # Save artifacts for best model (XGBoost)
    artifact_dir = "ml/artifacts/energy"
    os.makedirs(artifact_dir, exist_ok=True)
    
    model_path = os.path.join(artifact_dir, "energy_xgboost_v1.joblib")
    pipeline_path = os.path.join(artifact_dir, "feature_pipeline.joblib")
    metadata_path = os.path.join(artifact_dir, "metadata.json")

    joblib.dump(xgb, model_path)
    pipeline.save(pipeline_path)

    metadata = {
        "model_name": "XGBoost Energy Forecaster",
        "version": "v1.4.2",
        "training_date": str(datetime.date.today()),
        "dataset_samples": len(df),
        "features": feature_cols,
        "best_metrics": results["XGBoost Regressor"],
        "all_model_evaluations": results
    }

    with open(metadata_path, "w") as f:
        json.dump(metadata, f, indent=2)

    # Register in DB Model Registry
    reg_entry = db.query(ModelRegistry).filter(ModelRegistry.id == "mdl-xgb-01").first()
    if not reg_entry:
        reg_entry = ModelRegistry(
            id="mdl-xgb-01",
            model_name="XGBoost Energy Forecaster",
            model_type="ENERGY_FORECASTER",
            model_version="v1.4.2",
            artifact_path=model_path,
            training_date=str(datetime.date.today()),
            status="Active",
            metrics_json=results["XGBoost Regressor"],
            features_json=feature_cols
        )
        db.add(reg_entry)
        db.commit()

    print(f"\nSaved trained model artifact to {model_path}!")
    db.close()

if __name__ == "__main__":
    train_energy_models()
