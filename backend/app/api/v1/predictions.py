from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.app.database.session import get_db
from backend.app.database.models.entities import PredictionRecord
from ml.explainability.shap_explainer import PredictionExplainer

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
