import asyncio
import datetime
import random
from fastapi import APIRouter, WebSocket, WebSocketDisconnect

router = APIRouter(tags=["WebSockets"])

@router.websocket("/ws/telemetry")
async def websocket_telemetry_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Broadcast telemetry updates every 2 seconds
            now_str = datetime.datetime.utcnow().strftime("%H:%M:%S")
            data = {
                "timestamp": now_str,
                "totalPowerKw": round(842.0 + random.uniform(-15.0, 20.0), 1),
                "coolingPowerKw": round(163.0 + random.uniform(-5.0, 8.0), 1),
                "itLoadKw": round(679.0 + random.uniform(-10.0, 15.0), 1),
                "pue": round(1.24 + random.uniform(-0.02, 0.03), 2),
                "averageTemperatureC": round(47.8 + random.uniform(-1.0, 1.5), 1),
                "activeAnomalies": 2
            }
            await websocket.send_json(data)
            await asyncio.sleep(2.0)
    except WebSocketDisconnect:
        pass
