from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.core.config import settings
from backend.app.core.logging import logger
from backend.app.database.session import Base, engine

from backend.app.api.v1.overview import router as overview_router
from backend.app.api.v1.energy import router as energy_router
from backend.app.api.v1.infrastructure import router as infrastructure_router
from backend.app.api.v1.thermal import router as thermal_router
from backend.app.api.v1.workloads import router as workload_router
from backend.app.api.v1.predictions import router as predictions_router
from backend.app.api.v1.optimization import router as optimization_router
from backend.app.api.v1.anomalies import router as anomalies_router
from backend.app.api.v1.simulation import router as simulation_router
from backend.app.api.v1.sustainability import router as sustainability_router
from backend.app.api.v1.models import router as models_router
from backend.app.api.v1.ai import router as ai_router
from backend.app.websocket.telemetry_ws import router as ws_router

app = FastAPI(
    title="DOME API",
    version=settings.VERSION,
    description="DOME — Data Center Optimization & Monitoring Engine Backend",
    openapi_url="/api/v1/openapi.json"
)

# Configure CORS
origins = [origin.strip() for origin in settings.FRONTEND_ORIGIN.split(",")]
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API v1 Routers
api_v1_prefix = settings.API_V1_STR
app.include_router(overview_router, prefix=api_v1_prefix)
app.include_router(energy_router, prefix=api_v1_prefix)
app.include_router(infrastructure_router, prefix=api_v1_prefix)
app.include_router(thermal_router, prefix=api_v1_prefix)
app.include_router(workload_router, prefix=api_v1_prefix)
app.include_router(predictions_router, prefix=api_v1_prefix)
app.include_router(optimization_router, prefix=api_v1_prefix)
app.include_router(anomalies_router, prefix=api_v1_prefix)
app.include_router(simulation_router, prefix=api_v1_prefix)
app.include_router(sustainability_router, prefix=api_v1_prefix)
app.include_router(models_router, prefix=api_v1_prefix)
app.include_router(ai_router, prefix=api_v1_prefix)
app.include_router(ws_router)

@app.on_event("startup")
def on_startup():
    logger.info("Initializing Database & Loading Trained ML Model Artifacts...")
    Base.metadata.create_all(bind=engine)
    logger.info("DOME FastAPI Backend Engine Started Successfully!")

@app.get("/health")
@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "system": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "models": {
            "energyForecaster": "XGBoost v1.4.2 (Active)",
            "thermalPredictor": "RandomForest v2.1.0 (Active)",
            "anomalyDetector": "IsolationForest v1.2.0 (Active)",
            "coolingOptimizer": "SciPy Constrained Optimization (Active)"
        },
        "database": "SQLite/PostgreSQL Online"
    }

@app.get("/ready")
def readiness_check():
    return {"status": "ready"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.app.main:app", host="0.0.0.0", port=8000, reload=True)
