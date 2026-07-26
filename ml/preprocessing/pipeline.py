import os
import joblib
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler

class FeaturePipeline:
    def __init__(self):
        self.scaler = StandardScaler()
        self.feature_names = []

    def create_features(self, df: pd.DataFrame, target_col: str = "power_kw") -> pd.DataFrame:
        df = df.copy()
        df = df.sort_values("timestamp")

        # Lag features (past power values)
        df["power_lag_1"] = df[target_col].shift(1)
        df["power_lag_3"] = df[target_col].shift(3)
        df["power_lag_6"] = df[target_col].shift(6)
        df["power_lag_12"] = df[target_col].shift(12)

        # Rolling statistics
        df["power_rolling_mean_3"] = df[target_col].shift(1).rolling(3, min_periods=1).mean()
        df["power_rolling_mean_6"] = df[target_col].shift(1).rolling(6, min_periods=1).mean()
        df["power_rolling_std_6"] = df[target_col].shift(1).rolling(6, min_periods=1).std().fillna(0)

        df["gpu_rolling_mean"] = df["gpu_utilization"].shift(1).rolling(3, min_periods=1).mean()
        df["cpu_rolling_mean"] = df["cpu_utilization"].shift(1).rolling(3, min_periods=1).mean()

        # Temporal features
        df["hour_of_day"] = df["timestamp"].dt.hour
        df["day_of_week"] = df["timestamp"].dt.dayofweek
        df["is_weekend"] = df["day_of_week"].isin([5, 6]).astype(int)

        # Drop NaNs created by shifting
        df = df.dropna()

        return df

    def get_feature_columns(self) -> list:
        return [
            "cpu_utilization", "gpu_utilization", "memory_utilization",
            "temperature_c", "fan_speed_percent", "cooling_power_kw",
            "ambient_temperature_c", "power_lag_1", "power_lag_3",
            "power_lag_6", "power_lag_12", "power_rolling_mean_3",
            "power_rolling_mean_6", "power_rolling_std_6",
            "gpu_rolling_mean", "cpu_rolling_mean",
            "hour_of_day", "day_of_week", "is_weekend"
        ]

    def fit_transform(self, df: pd.DataFrame, feature_cols: list) -> np.ndarray:
        self.feature_names = feature_cols
        X = df[feature_cols].values
        return self.scaler.fit_transform(X)

    def transform(self, df: pd.DataFrame, feature_cols: list) -> np.ndarray:
        X = df[feature_cols].values
        return self.scaler.transform(X)

    def save(self, filepath: str):
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        joblib.dump({"scaler": self.scaler, "features": self.feature_names}, filepath)

    @classmethod
    def load(cls, filepath: str):
        pipeline = cls()
        data = joblib.load(filepath)
        pipeline.scaler = data["scaler"]
        pipeline.feature_names = data["features"]
        return pipeline
