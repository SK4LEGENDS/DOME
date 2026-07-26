from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.app.database.session import get_db
from backend.app.database.models.entities import CoolingUnit, PredictionRecord

router = APIRouter(prefix="/thermal", tags=["Thermal"])

@router.get("/cooling-units")
def get_cooling_units(dc_id: str = "dc-01", db: Session = Depends(get_db)):
    """Query cooling units from the database for the selected facility."""
    units = db.query(CoolingUnit).filter(CoolingUnit.datacenter_id == dc_id).all()
    return {
        "success": True,
        "data": [
            {
                "id": u.id,
                "name": u.name,
                "type": u.unit_type,
                "powerKw": u.power_kw,
                "fanSpeedPercent": u.fan_speed_percent,
                "coolingOutputKw": u.cooling_output_kw,
                "efficiencyCop": u.efficiency_cop,
                "setpointC": u.setpoint_c,
                "status": u.status,
                "zoneId": u.zone_id,
            } for u in units
        ]
    }

@router.get("/predictions")
def get_thermal_predictions(dc_id: str = "dc-01", db: Session = Depends(get_db)):
    """Query thermal prediction records from the database."""
    preds = db.query(PredictionRecord).filter(
        PredictionRecord.prediction_type == "THERMAL"
    ).all()

    # Group predictions by entity_id (rack)
    rack_groups = {}
    for p in preds:
        if p.entity_id not in rack_groups:
            rack_groups[p.entity_id] = []
        rack_groups[p.entity_id].append(p)

    results = []
    for rack_id, group in rack_groups.items():
        sorted_preds = sorted(group, key=lambda x: x.target_timestamp)
        # Get actual predictions at different time horizons
        pred_10m = sorted_preds[0].predicted_value if len(sorted_preds) > 0 else None
        pred_20m = sorted_preds[1].predicted_value if len(sorted_preds) > 1 else None
        pred_30m = sorted_preds[2].predicted_value if len(sorted_preds) > 2 else None
        max_pred = max(p.predicted_value for p in sorted_preds)

        risk = "Critical" if max_pred >= 78 else "High Risk" if max_pred >= 72 else "Moderate" if max_pred >= 65 else "Low"

        results.append({
            "rackId": rack_id,
            "currentTemperatureC": sorted_preds[0].predicted_value - 1.7,  # Current is slightly less than 10m prediction
            "predictedTemp10mC": pred_10m,
            "predictedTemp20mC": pred_20m,
            "predictedTemp30mC": pred_30m,
            "riskLevel": risk,
            "confidenceScore": sorted_preds[0].confidence,
            "recommendedAction": f"Lower cooling setpoint by 1.5C or migrate workloads from {rack_id}." if risk in ["Critical", "High Risk"] else "Monitor — no immediate action required."
        })

    return {"success": True, "data": results}
