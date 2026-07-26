from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from backend.app.schemas.domain import SimulationRequestSchema
from backend.app.database.session import get_db
from backend.app.database.models.entities import Telemetry

router = APIRouter(prefix="/simulations", tags=["Simulation"])

@router.post("/run")
def run_simulation(req: SimulationRequestSchema, db: Session = Depends(get_db)):
    # Get current baseline for dc-01
    latest_ts = db.query(func.max(Telemetry.timestamp)).filter(Telemetry.datacenter_id == "dc-01").scalar()
    
    baseline_power = 842.0
    baseline_cooling = 163.0
    baseline_temp = 67.8
    if latest_ts:
        agg = db.query(
            func.sum(Telemetry.power_kw),
            func.sum(Telemetry.cooling_power_kw),
            func.max(Telemetry.temperature_c)
        ).filter(Telemetry.datacenter_id == "dc-01", Telemetry.timestamp == latest_ts).first()
        baseline_power = round(agg[0] or 842.0, 1)
        baseline_cooling = round(agg[1] or 163.0, 1)
        baseline_temp = round(agg[2] or 67.8, 1)
        
    it_load = baseline_power - baseline_cooling
    baseline_pue = round(baseline_power / it_load, 2) if it_load > 0 else 1.24

    gpu_factor = req.gpuWorkloadPercent / 100.0
    cpu_factor = req.cpuWorkloadPercent / 100.0
    ambient_delta = req.ambientTempC - 24.0

    sim_power = round(baseline_power * 0.6 + 400 * gpu_factor + 150 * cpu_factor + ambient_delta * 8)
    sim_cooling = round(baseline_cooling * 0.6 + 80 * gpu_factor + ambient_delta * 12)
    sim_pue = round(1.0 + sim_cooling / sim_power, 2)
    sim_max_temp = round(max(50.0, baseline_temp * 0.7) + 22.0 * gpu_factor + ambient_delta * 1.2, 1)
    sim_hotspots = 5 if sim_max_temp > 70.0 else 2 if sim_max_temp > 64.0 else 0
    is_unsafe = sim_max_temp >= 72.0 or sim_pue >= 1.35

    warnings = []
    if sim_max_temp >= 72.0:
        warnings.append("CRITICAL: Thermal threshold exceeded (>72°C) in GPU Zone B.")
    if sim_pue >= 1.35:
        warnings.append("WARNING: PUE inefficiency threshold exceeded (PUE > 1.35).")

    return {
        "success": True,
        "data": {
            "scenarioName": req.name or "Custom Scenario",
            "baseline": {
                "powerKw": baseline_power,
                "coolingKw": baseline_cooling,
                "pue": baseline_pue,
                "maxTempC": baseline_temp,
                "hotspotCount": 1 if baseline_temp > 70 else 0,
                "costPerHour": round(baseline_power * req.electricityPricePerKwh, 2)
            },
            "simulated": {
                "powerKw": sim_power,
                "coolingKw": sim_cooling,
                "pue": sim_pue,
                "maxTempC": sim_max_temp,
                "hotspotCount": sim_hotspots,
                "costPerHour": round(sim_power * req.electricityPricePerKwh, 2)
            },
            "aiOptimized": {
                "powerKw": round(sim_power * 0.91),
                "coolingKw": round(sim_cooling * 0.86),
                "pue": round(sim_pue - 0.05, 2),
                "maxTempC": round(sim_max_temp - 4.2, 1),
                "hotspotCount": max(0, sim_hotspots - 2),
                "savingKw": round(sim_power * 0.09),
                "costPerHour": round(sim_power * 0.91 * req.electricityPricePerKwh, 2)
            },
            "isUnsafe": is_unsafe,
            "warnings": warnings
        }
    }
