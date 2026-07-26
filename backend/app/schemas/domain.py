from typing import Optional, List, Dict, Any
from pydantic import BaseModel, Field
import datetime

# Facility Schemas
class DataCenterSchema(BaseModel):
    id: str
    name: str
    location: str
    timezone: str = "UTC"
    status: str
    totalCapacityKw: float
    coolingCapacityKw: float
    activeRacks: int = 46
    totalRacks: int = 48

class ZoneSchema(BaseModel):
    id: str
    datacenterId: str
    name: str
    description: Optional[str] = None
    rackCount: int = 12
    totalPowerKw: float = 240.0
    avgTemperatureC: float = 24.5
    status: str = "Normal"

class RackSchema(BaseModel):
    id: str
    zoneId: str
    datacenterId: str = "dc-1"
    name: str
    status: str
    powerKw: float
    maxCapacityKw: float = 30.0
    temperatureC: float
    targetTemperatureC: float = 24.0
    cpuUtilization: float
    gpuUtilization: float
    memoryUtilization: float
    networkThroughputGbps: float = 10.0
    coolingRequirementKw: float = 5.2
    activeWorkloadCount: int = 3
    serverCount: int = 8

class ServerSchema(BaseModel):
    id: str
    rackId: str
    model: str = "NVIDIA HGX H100 8-GPU"
    cpuUtilization: float
    gpuUtilization: float
    memoryUtilization: float
    powerKw: float
    temperatureC: float
    status: str = "Healthy"
    activeJobsCount: int = 1

# Telemetry & Energy Metrics
class EnergyOverviewSchema(BaseModel):
    currentPowerKw: float
    pue: float
    coolingPowerKw: float
    itLoadKw: float
    energyTodayMwh: float
    costTodayUsd: float
    carbonEmissionsTons: float
    aiSavingsKw: float
    powerChangePercent: float

class MetricReadingSchema(BaseModel):
    timestamp: str
    actualPowerKw: float
    predictedPowerKw: float
    confidenceLowerKw: float
    confidenceUpperKw: float
    baselinePowerKw: float
    coolingPowerKw: float
    itLoadKw: float
    pue: float

# Workloads
class WorkloadSchema(BaseModel):
    id: str
    name: str
    type: str
    rackId: str
    serverId: Optional[str] = None
    cpuUtilizationPercent: int
    gpuUtilizationPercent: int
    powerKw: float
    cumulativeEnergyKwh: float
    startTime: str
    estimatedRemainingMinutes: int
    priority: str
    status: str
    suggestedRackId: Optional[str] = None
    potentialSavingPercent: Optional[float] = None

# Anomalies
class AnomalySchema(BaseModel):
    id: str
    timestamp: str
    entityId: str
    entityName: str
    type: str
    observedValue: str
    expectedRange: str
    anomalyScore: float
    severity: str
    status: str
    probableCauses: List[str]

# Optimization & Action
class OptimizationActionSchema(BaseModel):
    actionType: str
    entityType: str
    entityId: str
    currentConfiguration: str
    proposedConfiguration: str
    estimatedPowerSavingKw: float
    thermalImpactC: float
    performanceImpactPercent: float
    risk: str
    confidence: float

class OptimizationRecommendationSchema(BaseModel):
    id: str
    timestamp: str
    title: str
    category: str
    estimatedSavingKw: float
    estimatedSavingUsdPerMonth: float
    pueImpact: float
    riskLevel: str
    confidenceScore: float
    description: str
    actions: List[OptimizationActionSchema]
    beforeAfter: Dict[str, List[float]]

# Simulation
class SimulationRequestSchema(BaseModel):
    name: Optional[str] = "What-If Scenario"
    gpuWorkloadPercent: float = 70.0
    cpuWorkloadPercent: float = 60.0
    ambientTempC: float = 24.0
    coolingCapacityPercent: float = 85.0
    electricityPricePerKwh: float = 0.14

class SimulationResultSchema(BaseModel):
    scenarioName: str
    baseline: Dict[str, Any]
    simulated: Dict[str, Any]
    aiOptimized: Dict[str, Any]
    isUnsafe: bool
    warnings: List[str]

# ML Model Center
class MLModelSchema(BaseModel):
    id: str
    name: str
    task: str
    algorithm: str
    version: str
    status: str
    mae: float
    rmse: float
    mapePercent: float
    r2Score: float
    trainingDate: str
    datasetInfo: str = "Telemetry synthetic dataset (2.4M samples)"
    features: List[str]
    targetVariable: str = "Power_Kw_Forecast"
    description: str

# SHAP Prediction Explanation
class FeatureImportanceSchema(BaseModel):
    feature: str
    contributionKw: float
    importancePercent: float
    description: str

class PredictionExplanationSchema(BaseModel):
    predictionId: str
    predictedValueKw: float
    baselineValueKw: float
    features: List[FeatureImportanceSchema]
    summary: str

# Energy AI Chat
class ChatRequestSchema(BaseModel):
    message: str
    page: Optional[str] = "Overview"
    entityType: Optional[str] = None
    entityId: Optional[str] = None

class ChatResponseSchema(BaseModel):
    reply: str
    model: str = "EnergyAI-LLM v1.4"
    confidence: float = 0.94
    toolsExecuted: Optional[List[str]] = None
