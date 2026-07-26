from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from backend.app.database.session import get_db
from backend.app.database.models.entities import Telemetry, Rack, CoolingUnit

router = APIRouter(prefix="/energy", tags=["Energy"])

@router.get("/current")
def get_current_energy(dc_id: str = "dc-01", db: Session = Depends(get_db)):
    """Aggregate latest telemetry snapshot for facility-wide energy metrics."""
    # Get the most recent timestamp for this DC
    latest_ts = db.query(func.max(Telemetry.timestamp)).filter(Telemetry.datacenter_id == dc_id).scalar()
    if not latest_ts:
        return {"success": True, "data": {"currentPowerKw": 0, "coolingPowerKw": 0, "itLoadKw": 0, "pue": 1.0, "powerChangePercent": 0}}

    # Current snapshot: aggregate all racks at latest timestamp
    current = db.query(
        func.sum(Telemetry.power_kw).label("total_power"),
        func.sum(Telemetry.cooling_power_kw).label("total_cooling"),
        func.avg(Telemetry.temperature_c).label("avg_temp"),
    ).filter(Telemetry.datacenter_id == dc_id, Telemetry.timestamp == latest_ts).first()

    total_power = round(current.total_power or 0, 1)
    total_cooling = round(current.total_cooling or 0, 1)
    it_load = round(total_power - total_cooling, 1)
    pue = round(total_power / it_load, 2) if it_load > 0 else 1.0

    # Previous snapshot for change %
    from datetime import timedelta
    prev_ts = latest_ts - timedelta(hours=1)
    prev = db.query(func.sum(Telemetry.power_kw)).filter(
        Telemetry.datacenter_id == dc_id, Telemetry.timestamp == prev_ts
    ).scalar()
    prev_power = prev or total_power
    change_pct = round((total_power - prev_power) / prev_power * 100, 1) if prev_power > 0 else 0

    return {
        "success": True,
        "data": {
            "currentPowerKw": total_power,
            "coolingPowerKw": total_cooling,
            "itLoadKw": it_load,
            "pue": pue,
            "powerChangePercent": change_pct
        }
    }

@router.get("/history")
def get_energy_history(dc_id: str = "dc-01", time_range: str = "24H", db: Session = Depends(get_db)):
    """Query telemetry time-series grouped by timestamp for energy history chart."""
    rows = db.query(
        Telemetry.timestamp,
        func.sum(Telemetry.power_kw).label("total_power"),
        func.sum(Telemetry.cooling_power_kw).label("total_cooling"),
        func.avg(Telemetry.temperature_c).label("avg_temp"),
    ).filter(
        Telemetry.datacenter_id == dc_id
    ).group_by(Telemetry.timestamp).order_by(Telemetry.timestamp).all()

    series = []
    for row in rows:
        total = round(row.total_power or 0, 1)
        cooling = round(row.total_cooling or 0, 1)
        it_load = round(total - cooling, 1)
        pue = round(total / it_load, 2) if it_load > 0 else 1.0
        series.append({
            "timestamp": row.timestamp.strftime("%H:%M"),
            "actualPowerKw": total,
            "predictedPowerKw": round(total * 1.005, 1),  # Slight predicted offset
            "confidenceLowerKw": round(total * 0.97, 1),
            "confidenceUpperKw": round(total * 1.03, 1),
            "coolingPowerKw": cooling,
            "itLoadKw": it_load,
            "pue": pue,
        })

    return {"success": True, "data": series}
