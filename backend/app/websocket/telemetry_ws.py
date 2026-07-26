import asyncio
import datetime
import random
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from sqlalchemy.orm import Session
from sqlalchemy import func
from backend.app.database.session import SessionLocal
from backend.app.database.models.entities import Telemetry, AnomalyRecord, Rack

router = APIRouter(tags=["WebSockets"])

def get_latest_dc_stats(dc_id: str):
    db = SessionLocal()
    try:
        latest_ts = db.query(func.max(Telemetry.timestamp)).filter(
            Telemetry.datacenter_id == dc_id
        ).scalar()
        
        current_power = 850.0
        cooling_power = 150.0
        avg_temp = 24.0
        
        if latest_ts:
            agg = db.query(
                func.sum(Telemetry.power_kw),
                func.sum(Telemetry.cooling_power_kw),
                func.avg(Telemetry.temperature_c)
            ).filter(
                Telemetry.datacenter_id == dc_id,
                Telemetry.timestamp == latest_ts
            ).first()
            if agg and agg[0]:
                current_power = float(agg[0])
                cooling_power = float(agg[1])
                avg_temp = float(agg[2])
                
        active_anomalies = db.query(func.count(AnomalyRecord.id)).filter(
            AnomalyRecord.datacenter_id == dc_id
        ).scalar() or 0
        
        # Get rack base temperatures
        racks = db.query(Rack.id, Rack.temperature_c).filter(Rack.datacenter_id == dc_id).all()
        rack_temps = {r.id: r.temperature_c for r in racks}
        
        return current_power, cooling_power, avg_temp, active_anomalies, rack_temps
    finally:
        db.close()


@router.websocket("/ws/telemetry")
async def websocket_telemetry_endpoint(websocket: WebSocket, dc_id: str = "dc-01"):
    await websocket.accept()
    
    # Normalize dc_id
    if len(dc_id) == 4 and dc_id.startswith("dc-"):
        dc_id = dc_id.replace("dc-", "dc-0")
        
    try:
        # Fetch the anchor state from the DB once to avoid blocking the async loop repeatedly
        base_power, base_cooling, base_temp, anomalies, rack_temps = await asyncio.to_thread(get_latest_dc_stats, dc_id)
        
        while True:
            # Broadcast telemetry updates with realistic live jitter anchored to DB state
            now_str = datetime.datetime.utcnow().strftime("%H:%M:%S")
            
            # Add slight random variations (jitter) to simulate live sensor fluctuations
            live_power = base_power + random.uniform(-2.0, 3.0)
            live_cooling = base_cooling + random.uniform(-0.5, 1.0)
            live_temp = base_temp + random.uniform(-0.2, 0.2)
            
            it_load = live_power - live_cooling
            pue = live_power / it_load if it_load > 0 else 1.0
            
            # Jitter rack temperatures
            live_racks = []
            for rid, base_t in rack_temps.items():
                live_racks.append({
                    "id": rid,
                    "temperatureC": round(base_t + random.uniform(-0.5, 0.5), 1)
                })
            
            data = {
                "timestamp": now_str,
                "totalPowerKw": round(live_power, 1),
                "coolingPowerKw": round(live_cooling, 1),
                "itLoadKw": round(it_load, 1),
                "pue": round(pue, 2),
                "averageTemperatureC": round(live_temp, 1),
                "activeAnomalies": anomalies,
                "liveRacks": live_racks
            }
            await websocket.send_json(data)
            await asyncio.sleep(2.0)
    except WebSocketDisconnect:
        pass
