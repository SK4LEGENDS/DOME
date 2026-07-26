from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.app.database.session import get_db
from backend.app.database.models.entities import AnomalyRecord

router = APIRouter(prefix="/anomalies", tags=["Anomalies"])

def normalize_dc_id(dc_id: str):
    return dc_id.replace("dc-", "dc-0") if len(dc_id) == 4 else dc_id

@router.get("")
def get_anomalies(dc_id: str = "dc-1", db: Session = Depends(get_db)):
    dc_id_normalized = normalize_dc_id(dc_id)
    anomalies = db.query(AnomalyRecord).filter(AnomalyRecord.datacenter_id == dc_id_normalized).all()
    
    # Fallback if no records found with normalized id
    if not anomalies:
        anomalies = db.query(AnomalyRecord).filter(AnomalyRecord.datacenter_id == dc_id).all()

    return {
        "success": True,
        "data": [
            {
                "id": a.id,
                "timestamp": a.timestamp.strftime("%H:%M UTC") if a.timestamp else "14:48 UTC",
                "entityId": a.entity_id,
                "entityName": a.entity_name,
                "type": "Cooling anomaly" if a.anomaly_type == "COOLING_ANOMALY" else "Power anomaly" if a.anomaly_type == "POWER_ANOMALY" else "Thermal anomaly",
                "observedValue": a.observed_value,
                "expectedRange": f"{a.expected_min}-{a.expected_max}",
                "anomalyScore": a.anomaly_score,
                "severity": a.severity,
                "status": a.status,
                "probableCauses": [a.probable_cause]
            } for a in anomalies
        ]
    }

@router.get("/{anomaly_id}")
def get_anomaly_by_id(anomaly_id: str, db: Session = Depends(get_db)):
    a = db.query(AnomalyRecord).filter(AnomalyRecord.id == anomaly_id).first()
    if not a:
        raise HTTPException(status_code=404, detail="Anomaly record not found")

    return {
        "success": True,
        "data": {
            "id": a.id,
            "timestamp": a.timestamp.strftime("%H:%M UTC") if a.timestamp else "14:48 UTC",
            "entityId": a.entity_id,
            "entityName": a.entity_name,
            "type": "Cooling anomaly" if a.anomaly_type == "COOLING_ANOMALY" else "Power anomaly" if a.anomaly_type == "POWER_ANOMALY" else "Thermal anomaly",
            "observedValue": a.observed_value,
            "expectedRange": f"{a.expected_min}-{a.expected_max}",
            "anomalyScore": a.anomaly_score,
            "severity": a.severity,
            "status": a.status,
            "probableCauses": [a.probable_cause]
        }
    }

@router.patch("/{anomaly_id}/status")
def update_anomaly_status(anomaly_id: str, status: str, db: Session = Depends(get_db)):
    a = db.query(AnomalyRecord).filter(AnomalyRecord.id == anomaly_id).first()
    if not a:
        raise HTTPException(status_code=404, detail="Anomaly record not found")
    a.status = status
    db.commit()
    return {"success": True, "data": {"id": a.id, "status": a.status}}
