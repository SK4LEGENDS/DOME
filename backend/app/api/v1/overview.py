from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from backend.app.database.session import get_db
from backend.app.database.models.entities import DataCenter, Rack, Telemetry, AnomalyRecord, CoolingUnit

router = APIRouter(prefix="/overview", tags=["Overview"])

@router.get("")
def get_overview_dashboard(dc_id: str = "dc-1", db: Session = Depends(get_db)):
    """Compute all overview metrics from Telemetry aggregates."""
    # Normalize dc_id format
    dc_id_normalized = dc_id.replace("dc-", "dc-0") if len(dc_id) == 4 else dc_id

    dc = db.query(DataCenter).filter(DataCenter.id == dc_id_normalized).first()
    if not dc:
        # Fallback: try original format
        dc = db.query(DataCenter).filter(DataCenter.id == dc_id).first()
        dc_id_normalized = dc_id

    racks = db.query(Rack).filter(Rack.datacenter_id == dc_id_normalized).all()
    anomaly_count = db.query(func.count(AnomalyRecord.id)).filter(
        AnomalyRecord.datacenter_id == dc_id_normalized
    ).scalar() or 0

    # Get latest telemetry aggregates
    latest_ts = db.query(func.max(Telemetry.timestamp)).filter(
        Telemetry.datacenter_id == dc_id_normalized
    ).scalar()

    current_power = 0
    cooling_power = 0
    avg_temp = 24.0
    if latest_ts:
        agg = db.query(
            func.sum(Telemetry.power_kw),
            func.sum(Telemetry.cooling_power_kw),
            func.avg(Telemetry.temperature_c),
        ).filter(
            Telemetry.datacenter_id == dc_id_normalized,
            Telemetry.timestamp == latest_ts
        ).first()
        current_power = round(agg[0] or 0, 1)
        cooling_power = round(agg[1] or 0, 1)
        avg_temp = round(agg[2] or 24.0, 1)

    it_load = round(current_power - cooling_power, 1)
    pue = round(current_power / it_load, 2) if it_load > 0 else 1.0

    # Cooling unit savings
    cooling_units = db.query(CoolingUnit).filter(CoolingUnit.datacenter_id == dc_id_normalized).all()
    ai_savings = round(sum(cu.cooling_output_kw * 0.08 for cu in cooling_units), 1)

    # Healthy vs total racks
    active = len([r for r in racks if r.status != "Offline"])

    return {
        "success": True,
        "data": {
            "facility": {
                "id": dc.id if dc else dc_id_normalized,
                "name": dc.name if dc else "Unknown",
                "location": dc.location if dc else "Unknown",
                "status": dc.status if dc else "Unknown"
            },
            "metrics": {
                "currentPowerKw": current_power,
                "pue": pue,
                "coolingPowerKw": cooling_power,
                "itLoadKw": it_load,
                "energyTodayMwh": round(current_power * 0.024, 1),
                "costTodayUsd": round(current_power * 0.14 * 24),
                "carbonEmissionsTons": round(current_power * 0.0085, 1),
                "aiSavingsKw": ai_savings,
                "powerChangePercent": round((current_power - 800) / 800 * 100, 1) if current_power > 0 else 0
            },
            "infrastructure": {
                "activeRacks": active,
                "totalRacks": len(racks),
                "totalServers": len(racks) * 8
            },
            "activeAnomaliesCount": anomaly_count
        }
    }
