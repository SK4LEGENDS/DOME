from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from backend.app.database.session import get_db
from backend.app.database.models.entities import Workload

router = APIRouter(prefix="/workloads", tags=["Workloads"])

def normalize_dc_id(dc_id: str):
    return dc_id.replace("dc-", "dc-0") if len(dc_id) == 4 else dc_id

@router.get("")
def get_workloads(dc_id: str = "dc-1", db: Session = Depends(get_db)):
    dc_id_normalized = normalize_dc_id(dc_id)
    workloads = db.query(Workload).filter(Workload.datacenter_id == dc_id_normalized).all()
    
    # Fallback if no records found with normalized id
    if not workloads:
        workloads = db.query(Workload).filter(Workload.datacenter_id == dc_id).all()

    now = datetime.utcnow()
    results = []
    for w in workloads:
        # Calculate remaining time if end time is available
        remaining_minutes = 0
        if w.estimated_end_time and w.estimated_end_time > now:
            remaining_minutes = int((w.estimated_end_time - now).total_seconds() / 60)
            
        results.append({
            "id": w.id,
            "name": w.name,
            "type": w.workload_type,
            "rackId": w.rack_id,
            "serverId": w.server_id,
            "cpuUtilizationPercent": int(w.cpu_requirement),
            "gpuUtilizationPercent": int(w.gpu_requirement),
            "powerKw": w.power_kw,
            "cumulativeEnergyKwh": round(w.power_kw * 4.5, 1), # Roughly estimating for mock visualization
            "startTime": w.start_time.strftime("%H:%M UTC") if w.start_time else "12:30 UTC",
            "estimatedRemainingMinutes": remaining_minutes,
            "priority": w.priority,
            "status": w.status,
            "suggestedRackId": "R008" if w.rack_id in ["R017", "R17"] else "M012" if w.rack_id in ["M004", "M04"] else None,
            "potentialSavingPercent": 8.3 if w.rack_id in ["R017", "R17", "M004", "M04"] else None
        })
        
    return {
        "success": True,
        "data": results
    }

@router.get("/{job_id}")
def get_workload_by_id(job_id: str, db: Session = Depends(get_db)):
    w = db.query(Workload).filter(Workload.id == job_id).first()
    if not w:
        raise HTTPException(status_code=404, detail="Workload job not found")
        
    now = datetime.utcnow()
    remaining_minutes = 0
    if w.estimated_end_time and w.estimated_end_time > now:
        remaining_minutes = int((w.estimated_end_time - now).total_seconds() / 60)
        
    return {
        "success": True,
        "data": {
            "id": w.id,
            "name": w.name,
            "type": w.workload_type,
            "rackId": w.rack_id,
            "serverId": w.server_id,
            "cpuUtilizationPercent": int(w.cpu_requirement),
            "gpuUtilizationPercent": int(w.gpu_requirement),
            "powerKw": w.power_kw,
            "cumulativeEnergyKwh": round(w.power_kw * 4.5, 1),
            "startTime": w.start_time.strftime("%H:%M UTC") if w.start_time else "12:30 UTC",
            "estimatedRemainingMinutes": remaining_minutes,
            "priority": w.priority,
            "status": w.status,
            "suggestedRackId": "R008" if w.rack_id in ["R017", "R17"] else None,
            "potentialSavingPercent": 8.3 if w.rack_id in ["R017", "R17"] else None
        }
    }
