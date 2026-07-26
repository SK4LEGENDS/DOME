import sys
import os

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "../..")))

from ml.training.train_energy import train_energy_models
from ml.training.train_thermal import train_thermal_models
from ml.training.train_anomaly import train_anomaly_models

def train_all():
    print("==========================================================")
    print("      STARTING AURA ENERGY FULL ML TRAINING PIPELINE      ")
    print("==========================================================")

    train_energy_models()
    print("\n----------------------------------------------------------\n")
    train_thermal_models()
    print("\n----------------------------------------------------------\n")
    train_anomaly_models()

    print("\n==========================================================")
    print("      ALL ML MODEL PIPELINES TRAINED & REGISTERED!        ")
    print("==========================================================")

if __name__ == "__main__":
    train_all()
