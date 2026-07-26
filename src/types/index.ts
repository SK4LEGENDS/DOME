export type TimeRange = '1H' | '6H' | '24H' | '7D' | '30D';

export type RackStatus = 'Healthy' | 'Warning' | 'Critical' | 'Offline';
export type Severity = 'low' | 'medium' | 'high' | 'critical';
export type AnomalyType = 'Power anomaly' | 'Thermal anomaly' | 'Cooling anomaly' | 'Workload anomaly' | 'Sensor anomaly';
export type WorkloadType = 'LLM Training' | 'ML Training' | 'AI Inference' | 'Batch Processing' | 'Analytics' | 'Database' | 'Web Service';
export type ModelStatus = 'Active' | 'Staging' | 'Training' | 'Deprecated';

export interface DataCenter {
  id: string;
  name: string;
  location: string;
  totalCapacityKw: number;
  activeRacks: number;
  totalRacks: number;
  status: 'Operational' | 'Degraded' | 'Maintenance';
}

export interface MetricReading {
  timestamp: string;
  actualPowerKw?: number;
  predictedPowerKw?: number;
  confidenceLowerKw?: number;
  confidenceUpperKw?: number;
  isPeakForecast?: boolean;
}

export interface EnergyReading {
  timestamp: string;
  totalPowerKw: number;
  itPowerKw: number;
  coolingPowerKw: number;
  networkPowerKw: number;
  conversionPowerKw: number;
  otherPowerKw: number;
  pue: number;
}

export interface Server {
  id: string;
  rackId: string;
  model: string;
  cpuUtilization: number;
  gpuUtilization: number;
  memoryUtilization: number;
  powerKw: number;
  temperatureC: number;
  status: 'Healthy' | 'Warning' | 'Critical' | 'Offline';
  activeJobsCount: number;
}

export interface Rack {
  id: string;
  zoneId: string;
  status: RackStatus;
  powerKw: number;
  maxCapacityKw: number;
  temperatureC: number;
  targetTemperatureC: number;
  cpuUtilization: number;
  gpuUtilization: number;
  memoryUtilization: number;
  networkThroughputGbps: number;
  coolingRequirementKw: number;
  activeWorkloadCount: number;
  serverCount: number;
  servers?: Server[];
  historicalPowerKw?: number[];
  historicalTempC?: number[];
}

export interface Zone {
  id: string;
  name: string;
  rackCount: number;
  totalPowerKw: number;
  avgTemperatureC: number;
  status: 'Normal' | 'Warning' | 'Critical';
}

export interface CoolingUnit {
  id: string;
  name: string;
  type: 'CRAC' | 'Chiller' | 'Liquid Cooling' | 'In-Row Cooling';
  powerKw: number;
  fanSpeedPercent: number;
  coolingOutputKw: number;
  efficiencyCop: number; // Coefficient of Performance
  setpointC: number;
  status: 'Healthy' | 'Warning' | 'Critical' | 'Maintenance';
  zoneId: string;
}

export interface Workload {
  id: string;
  name: string;
  type: WorkloadType;
  rackId: string;
  serverId: string;
  cpuUtilizationPercent: number;
  gpuUtilizationPercent: number;
  powerKw: number;
  cumulativeEnergyKwh: number;
  startTime: string;
  estimatedRemainingMinutes: number;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Running' | 'Queued' | 'Completed' | 'Failed';
  suggestedRackId?: string;
  potentialSavingPercent?: number;
  performanceImpactPercent?: number;
}

export interface EnergyPrediction {
  timestamp: string;
  predictedPowerKw: number;
  actualPowerKw?: number;
  lowerBoundKw: number;
  upperBoundKw: number;
  confidence: number;
  horizonMinutes: number;
  modelVersion: string;
}

export interface ThermalPrediction {
  rackId: string;
  currentTempC: number;
  temp10MinC: number;
  temp20MinC: number;
  temp30MinC: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  confidence: number;
  contributingFactors: { factor: string; impactC: number }[];
  recommendedAction: string;
}

export interface FeatureImportance {
  feature: string;
  contributionKw: number;
  importancePercent: number;
  description: string;
}

export interface PredictionExplanation {
  predictionId: string;
  predictedValueKw: number;
  baselineValueKw: number;
  features: FeatureImportance[];
  summary: string;
}

export interface OptimizationRecommendation {
  id: string;
  action: string;
  category: 'Workload Migration' | 'Cooling Setpoint' | 'Fan Speed Adjustment' | 'Power Capping';
  affectedEntity: string;
  currentConfig: string;
  proposedConfig: string;
  estimatedSavingKw: number;
  coolingImpactC: number;
  thermalImpactC: number;
  performanceImpactPercent: number;
  confidence: number;
  risk: Severity;
  status: 'Pending' | 'Simulated' | 'Approved' | 'Rejected';
}

export interface Anomaly {
  id: string;
  timestamp: string;
  entityId: string;
  entityName: string;
  type: AnomalyType;
  observedValue: string;
  expectedRange: string;
  anomalyScore: number; // 0 to 1
  severity: Severity;
  status: 'Critical' | 'Warning' | 'Investigating' | 'Resolved';
  probableCauses: string[];
  historicalContext?: string;
}

export interface SimulationScenario {
  id?: string;
  name: string;
  gpuWorkloadPercent: number;
  cpuWorkloadPercent: number;
  ambientTempC: number;
  coolingCapacityPercent: number;
  fanSpeedPercent: number;
  electricityPricePerKwh: number;
  renewableSharePercent: number;
  activeWorkloadsCount: number;
  targetRackIds?: string[];
  targetZoneId?: string;
  timestamp?: string;
}

export interface SimulationResult {
  scenarioName: string;
  baseline: {
    powerKw: number;
    coolingKw: number;
    pue: number;
    maxTempC: number;
    hotspotCount: number;
    costPerHour: number;
  };
  simulated: {
    powerKw: number;
    coolingKw: number;
    pue: number;
    maxTempC: number;
    hotspotCount: number;
    costPerHour: number;
  };
  aiOptimized?: {
    powerKw: number;
    coolingKw: number;
    pue: number;
    maxTempC: number;
    hotspotCount: number;
    savingKw: number;
    costPerHour: number;
  };
  isUnsafe: boolean;
  warnings: string[];
}

export interface SustainabilityMetrics {
  totalEnergyKwhToday: number;
  estimatedCo2TonsToday: number;
  renewableEnergySharePercent: number;
  gridEnergySharePercent: number;
  waterConsumptionLitersToday: number;
  optimizedEnergySavedKwhToday: number;
  carbonAvoidedTonsToday: number;
}

export interface MLModel {
  id: string;
  name: string;
  task: 'Energy Forecasting' | 'Thermal Prediction' | 'Anomaly Detection' | 'Cooling Optimization' | 'Workload Demand';
  algorithm: string;
  version: string;
  status: ModelStatus;
  mae: number;
  rmse: number;
  mapePercent: number;
  r2Score: number;
  precision?: number;
  recall?: number;
  f1Score?: number;
  anomalyThreshold?: number;
  trainingDate: string;
  datasetInfo: string;
  features: string[];
  targetVariable: string;
  description: string;
}

export interface CandidateBenchmark {
  modelName: string;
  mapePercent: number;
  rmse: number;
  r2Score: number;
  isSelected: boolean;
}

export interface AiContextState {
  page: string;
  entityType?: 'Rack' | 'Workload' | 'Anomaly' | 'Prediction' | 'Model' | 'General';
  entityId?: string;
  selectedTimeRange?: TimeRange;
  selectedMetric?: string;
}

export interface AiMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  context?: AiContextState;
  suggestedActions?: { label: string; action: () => void }[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'Thermal warning' | 'Energy spike' | 'New anomaly' | 'Optimization available' | 'Model warning' | 'System notification';
  timestamp: string;
  read: boolean;
  link?: string;
}

export interface UserSettings {
  dcName: string;
  timezone: string;
  units: 'Metric (°C, kW)' | 'Imperial (°F, kW)';
  electricityCostPerKwh: number;
  peakPowerThresholdKw: number;
  warningTempC: number;
  criticalTempC: number;
  optimizationPreference: 'Balanced' | 'Maximum Energy Savings' | 'SLA & Performance First';
  riskTolerance: 'Conservative' | 'Moderate' | 'Aggressive';
  autoAnalysisEnabled: boolean;
  alertThermal: boolean;
  alertAnomaly: boolean;
  alertOptimization: boolean;
  theme: 'dark' | 'light';
  compactMode: boolean;
}
