from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import func
from backend.app.database.session import get_db
from backend.app.database.models.entities import SustainabilityRecord

router = APIRouter(prefix="/sustainability", tags=["Sustainability"])

@router.get("/summary")
def get_sustainability_summary(facility: str = Query("dc-01"), db: Session = Depends(get_db)):
    """Query the latest sustainability record for the selected facility from SQLite."""
    record = db.query(SustainabilityRecord).filter(
        SustainabilityRecord.datacenter_id == facility
    ).order_by(SustainabilityRecord.recorded_date.desc()).first()

    if not record:
        return {"success": True, "data": {
            "totalEnergyKwhToday": 0, "estimatedCo2TonsToday": 0,
            "renewableEnergySharePercent": 0, "gridEnergySharePercent": 100,
            "waterConsumptionLitersToday": 0, "optimizedEnergySavedKwhToday": 0,
            "carbonAvoidedTonsToday": 0
        }}

    return {
        "success": True,
        "data": {
            "totalEnergyKwhToday": record.total_energy_kwh,
            "estimatedCo2TonsToday": record.estimated_co2_tons,
            "renewableEnergySharePercent": record.renewable_energy_percent,
            "gridEnergySharePercent": record.grid_energy_percent,
            "waterConsumptionLitersToday": record.water_consumption_liters,
            "optimizedEnergySavedKwhToday": record.optimized_energy_saved_kwh,
            "carbonAvoidedTonsToday": record.carbon_avoided_tons
        }
    }
