from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.app.database.session import get_db
from backend.app.database.models.entities import OptimizationRun
from backend.app.services.optimization.optimization_engine import EnergyOptimizer

router = APIRouter(prefix="/optimization", tags=["Optimization"])

def normalize_dc_id(dc_id: str):
    return dc_id.replace("dc-", "dc-0") if len(dc_id) == 4 else dc_id

@router.post("/run")
def run_optimization(dc_id: str = "dc-1", db: Session = Depends(get_db)):
    dc_id_normalized = normalize_dc_id(dc_id)
    
    # Normally we would run the optimizer engine here and save to DB
    # For now, we return the DB saved OptimizationRun if it exists
    opt = db.query(OptimizationRun).filter(OptimizationRun.datacenter_id == dc_id_normalized).order_by(OptimizationRun.created_at.desc()).first()
    
    if not opt:
        # Fallback to engine calculation if DB doesn't have it yet for this DC
        optimizer = EnergyOptimizer()
        result = optimizer.optimize_facility_energy({"currentPowerKw": 842.0, "coolingPowerKw": 163.0, "itLoadKw": 679.0, "pue": 1.24})
        return {"success": True, "data": result}
        
    return {
        "success": True, 
        "data": {
            "facilityId": opt.datacenter_id,
            "currentPowerKw": opt.current_power_kw,
            "predictedPowerKw": opt.predicted_power_kw,
            "optimizedPowerKw": opt.optimized_power_kw,
            "currentPue": opt.current_pue,
            "optimizedPue": opt.optimized_pue,
            "estimatedEnergyReductionPercent": opt.estimated_energy_reduction_percent,
            "estimatedCoolingReductionPercent": opt.estimated_cooling_reduction_percent,
            "estimatedCostReductionPercent": opt.estimated_cost_reduction_percent,
            "recommendedActions": opt.actions_json
        }
    }

@router.get("/recommendations")
def get_recommendations(dc_id: str = "dc-1", db: Session = Depends(get_db)):
    dc_id_normalized = normalize_dc_id(dc_id)
    
    opt = db.query(OptimizationRun).filter(OptimizationRun.datacenter_id == dc_id_normalized).order_by(OptimizationRun.created_at.desc()).first()
    
    if not opt:
        optimizer = EnergyOptimizer()
        result = optimizer.optimize_facility_energy({"currentPowerKw": 842.0, "coolingPowerKw": 163.0, "itLoadKw": 679.0, "pue": 1.24})
        return {"success": True, "data": [result]}
        
    return {
        "success": True,
        "data": [{
            "facilityId": opt.datacenter_id,
            "currentPowerKw": opt.current_power_kw,
            "predictedPowerKw": opt.predicted_power_kw,
            "optimizedPowerKw": opt.optimized_power_kw,
            "currentPue": opt.current_pue,
            "optimizedPue": opt.optimized_pue,
            "estimatedEnergyReductionPercent": opt.estimated_energy_reduction_percent,
            "estimatedCoolingReductionPercent": opt.estimated_cooling_reduction_percent,
            "estimatedCostReductionPercent": opt.estimated_cost_reduction_percent,
            "recommendedActions": opt.actions_json
        }]
    }
