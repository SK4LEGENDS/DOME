from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from backend.app.database.session import get_db
from backend.app.database.models.entities import DataCenter, Zone, Rack, Server, Telemetry

router = APIRouter(prefix="/infrastructure", tags=["Infrastructure"])

@router.get("/datacenters")
def get_datacenters(db: Session = Depends(get_db)):
    dcs = db.query(DataCenter).all()
    results = []
    for d in dcs:
        total_racks = db.query(func.count(Rack.id)).filter(Rack.datacenter_id == d.id).scalar() or 0
        active_racks = db.query(func.count(Rack.id)).filter(Rack.datacenter_id == d.id, Rack.status != "Offline").scalar() or 0
        results.append({
            "id": d.id,
            "name": d.name,
            "location": d.location,
            "totalCapacityKw": d.total_capacity_kw,
            "activeRacks": active_racks,
            "totalRacks": total_racks,
            "status": d.status
        })
    return {"success": True, "data": results}

@router.get("/zones")
def get_zones(dc_id: str = "dc-01", db: Session = Depends(get_db)):
    zones = db.query(Zone).filter(Zone.datacenter_id == dc_id).all()
    results = []
    for z in zones:
        rack_count = db.query(func.count(Rack.id)).filter(Rack.zone_id == z.id).scalar() or 0
        # Get latest telemetry averages for this zone
        latest_ts = db.query(func.max(Telemetry.timestamp)).filter(Telemetry.zone_id == z.id).scalar()
        avg_temp = 24.0
        total_power = 0.0
        if latest_ts:
            agg = db.query(
                func.avg(Telemetry.temperature_c),
                func.sum(Telemetry.power_kw),
            ).filter(Telemetry.zone_id == z.id, Telemetry.timestamp == latest_ts).first()
            avg_temp = round(agg[0] or 24.0, 1)
            total_power = round(agg[1] or 0, 1)

        results.append({
            "id": z.id,
            "datacenterId": z.datacenter_id,
            "name": z.name,
            "description": z.description,
            "rackCount": rack_count,
            "totalPowerKw": total_power,
            "avgTemperatureC": avg_temp,
            "status": z.status
        })
    return {"success": True, "data": results}

@router.get("/racks")
def get_racks(dc_id: str = "dc-01", zone_id: str = "all", status: str = "all", db: Session = Depends(get_db)):
    query = db.query(Rack).filter(Rack.datacenter_id == dc_id)
    if zone_id != "all":
        query = query.filter(Rack.zone_id == zone_id)
    if status != "all":
        query = query.filter(Rack.status == status)
    racks = query.all()

    # Get latest telemetry for each rack
    latest_ts = db.query(func.max(Telemetry.timestamp)).filter(Telemetry.datacenter_id == dc_id).scalar()
    rack_telemetry = {}
    if latest_ts:
        rows = db.query(Telemetry).filter(
            Telemetry.datacenter_id == dc_id, Telemetry.timestamp == latest_ts
        ).all()
        for t in rows:
            rack_telemetry[t.rack_id] = t

    results = []
    for r in racks:
        t = rack_telemetry.get(r.id)
        results.append({
            "id": r.id,
            "zoneId": r.zone_id,
            "datacenterId": r.datacenter_id,
            "name": r.name,
            "status": r.status,
            "powerKw": round(t.power_kw, 1) if t else 14.5,
            "maxCapacityKw": r.max_power_kw,
            "temperatureC": round(t.temperature_c, 1) if t else 24.0,
            "targetTemperatureC": 24.0,
            "cpuUtilization": round(t.cpu_utilization) if t else 50,
            "gpuUtilization": round(t.gpu_utilization) if t else 30,
            "memoryUtilization": round(t.memory_utilization) if t else 45,
            "activeWorkloadCount": 3,
            "serverCount": 8
        })
    return {"success": True, "data": results}

@router.get("/servers")
def get_servers(dc_id: str = "dc-01", zone_id: str = "all", rack_id: str = "all", status: str = "all", db: Session = Depends(get_db)):
    query = db.query(Server).join(Rack).filter(Rack.datacenter_id == dc_id)
    if zone_id != "all":
        query = query.filter(Rack.zone_id == zone_id)
    if rack_id != "all":
        query = query.filter(Server.rack_id == rack_id)
    if status != "all":
        query = query.filter(Server.status == status)
    servers = query.all()

    # Get latest rack telemetry
    latest_ts = db.query(func.max(Telemetry.timestamp)).filter(Telemetry.datacenter_id == dc_id).scalar()
    rack_telemetry = {}
    if latest_ts:
        rows = db.query(Telemetry).filter(Telemetry.datacenter_id == dc_id, Telemetry.timestamp == latest_ts).all()
        for t in rows:
            rack_telemetry[t.rack_id] = t

    results = []
    for s in servers:
        t = rack_telemetry.get(s.rack_id)
        results.append({
            "id": s.id,
            "rackId": s.rack_id,
            "model": s.gpu_model,
            "cpuUtilization": round(t.cpu_utilization) if t else 50,
            "gpuUtilization": round(t.gpu_utilization) if t else 30,
            "memoryUtilization": round(t.memory_utilization) if t else 45,
            "powerKw": round(t.power_kw / 8, 1) if t else 2.5,  # Per-server = rack / 8
            "temperatureC": round(t.temperature_c, 1) if t else 24.0,
            "status": s.status,
            "activeJobsCount": 1
        })
    return {"success": True, "data": results}

@router.get("/racks/{rack_id}")
def get_rack_by_id(rack_id: str, db: Session = Depends(get_db)):
    rack = db.query(Rack).filter(Rack.id == rack_id).first()
    if not rack:
        raise HTTPException(status_code=404, detail="Rack not found")

    # Get latest telemetry for this rack
    t = db.query(Telemetry).filter(Telemetry.rack_id == rack_id).order_by(Telemetry.timestamp.desc()).first()

    servers = db.query(Server).filter(Server.rack_id == rack_id).all()
    server_list = [
        {
            "id": s.id,
            "rackId": s.rack_id,
            "model": s.gpu_model,
            "cpuUtilization": round(t.cpu_utilization) if t else 50,
            "gpuUtilization": round(t.gpu_utilization) if t else 30,
            "memoryUtilization": round(t.memory_utilization) if t else 45,
            "powerKw": round(t.power_kw / 8, 1) if t else 2.5,
            "temperatureC": round(t.temperature_c, 1) if t else 24.0,
            "status": s.status,
            "activeJobsCount": 1
        } for s in servers
    ]

    return {
        "success": True,
        "data": {
            "id": rack.id,
            "zoneId": rack.zone_id,
            "datacenterId": rack.datacenter_id,
            "name": rack.name,
            "status": rack.status,
            "powerKw": round(t.power_kw, 1) if t else 14.5,
            "maxCapacityKw": rack.max_power_kw,
            "temperatureC": round(t.temperature_c, 1) if t else 24.0,
            "targetTemperatureC": 24.0,
            "cpuUtilization": round(t.cpu_utilization) if t else 50,
            "gpuUtilization": round(t.gpu_utilization) if t else 30,
            "memoryUtilization": round(t.memory_utilization) if t else 45,
            "servers": server_list
        }
    }
