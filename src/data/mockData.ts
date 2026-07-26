import { 
  DataCenter, 
  Rack, 
  Zone, 
  CoolingUnit, 
  Workload, 
  EnergyReading, 
  MetricReading, 
  EnergyPrediction, 
  ThermalPrediction, 
  OptimizationRecommendation, 
  Anomaly, 
  MLModel, 
  CandidateBenchmark, 
  SustainabilityMetrics, 
  Notification, 
  UserSettings 
} from '../types';

export const mockDataCenters: DataCenter[] = [
  {
    id: 'dc-01',
    name: 'Chennai DC-01',
    location: 'Siruseri IT Park, Chennai, India',
    totalCapacityKw: 1200,
    activeRacks: 46,
    totalRacks: 48,
    status: 'Operational',
  },
  {
    id: 'dc-02',
    name: 'Mumbai DC-02',
    location: 'Navi Mumbai Data Hub, Mumbai, India',
    totalCapacityKw: 1500,
    activeRacks: 58,
    totalRacks: 60,
    status: 'Operational',
  },
  {
    id: 'dc-03',
    name: 'Bengaluru DC-03',
    location: 'Whitefield Cyber Park, Bengaluru, India',
    totalCapacityKw: 900,
    activeRacks: 34,
    totalRacks: 36,
    status: 'Operational',
  },
];

export const mockZones: Zone[] = [
  { id: 'zone-a', name: 'Zone A — General Compute Cluster', rackCount: 12, totalPowerKw: 184, avgTemperatureC: 23.4, status: 'Normal' },
  { id: 'zone-b', name: 'Zone B — High Density GPU Cluster', rackCount: 12, totalPowerKw: 342, avgTemperatureC: 31.8, status: 'Warning' },
  { id: 'zone-c', name: 'Zone C — Storage & Database Cluster', rackCount: 12, totalPowerKw: 195, avgTemperatureC: 24.1, status: 'Normal' },
  { id: 'zone-d', name: 'Zone D — Network & Core Gateway', rackCount: 12, totalPowerKw: 121, avgTemperatureC: 22.8, status: 'Normal' },
];

export const mockRacks: Rack[] = Array.from({ length: 48 }, (_, i) => {
  const index = i + 1;
  const rackId = `R${index.toString().padStart(2, '0')}`;
  let zoneId = 'zone-a';
  if (index > 12 && index <= 24) zoneId = 'zone-b';
  else if (index > 24 && index <= 36) zoneId = 'zone-c';
  else if (index > 36) zoneId = 'zone-d';

  // Specific highlighted racks
  if (rackId === 'R17') {
    return {
      id: 'R17',
      zoneId: 'zone-b',
      status: 'Warning',
      powerKw: 28.2,
      maxCapacityKw: 32.0,
      temperatureC: 67.8,
      targetTemperatureC: 45.0,
      cpuUtilization: 78,
      gpuUtilization: 98,
      memoryUtilization: 88,
      networkThroughputGbps: 42.5,
      coolingRequirementKw: 14.8,
      activeWorkloadCount: 4,
      serverCount: 8,
      historicalPowerKw: [22.1, 23.5, 25.0, 26.8, 27.4, 28.2],
      historicalTempC: [52.1, 56.4, 60.1, 63.8, 66.2, 67.8],
    };
  }

  if (rackId === 'R12') {
    return {
      id: 'R12',
      zoneId: 'zone-b',
      status: 'Healthy',
      powerKw: 24.5,
      maxCapacityKw: 32.0,
      temperatureC: 61.4,
      targetTemperatureC: 45.0,
      cpuUtilization: 72,
      gpuUtilization: 94,
      memoryUtilization: 82,
      networkThroughputGbps: 38.0,
      coolingRequirementKw: 12.2,
      activeWorkloadCount: 3,
      serverCount: 8,
      historicalPowerKw: [20.2, 21.8, 23.0, 23.9, 24.1, 24.5],
      historicalTempC: [50.0, 52.4, 55.8, 58.2, 60.1, 61.4],
    };
  }

  if (rackId === 'R08') {
    return {
      id: 'R08',
      zoneId: 'zone-a',
      status: 'Healthy',
      powerKw: 14.1,
      maxCapacityKw: 30.0,
      temperatureC: 48.2,
      targetTemperatureC: 45.0,
      cpuUtilization: 38,
      gpuUtilization: 12,
      memoryUtilization: 44,
      networkThroughputGbps: 12.4,
      coolingRequirementKw: 6.1,
      activeWorkloadCount: 2,
      serverCount: 8,
      historicalPowerKw: [13.8, 14.0, 13.9, 14.2, 14.0, 14.1],
      historicalTempC: [47.5, 48.0, 47.9, 48.1, 48.0, 48.2],
    };
  }

  if (rackId === 'R14') {
    return {
      id: 'R14',
      zoneId: 'zone-b',
      status: 'Critical',
      powerKw: 43.8,
      maxCapacityKw: 35.0,
      temperatureC: 71.2,
      targetTemperatureC: 45.0,
      cpuUtilization: 92,
      gpuUtilization: 96,
      memoryUtilization: 94,
      networkThroughputGbps: 68.2,
      coolingRequirementKw: 22.4,
      activeWorkloadCount: 5,
      serverCount: 8,
      historicalPowerKw: [25.1, 26.0, 34.2, 39.8, 41.5, 43.8],
      historicalTempC: [51.0, 54.2, 62.8, 67.4, 69.8, 71.2],
    };
  }

  if (rackId === 'R47' || rackId === 'R48') {
    return {
      id: rackId,
      zoneId: 'zone-d',
      status: 'Offline',
      powerKw: 0.0,
      maxCapacityKw: 25.0,
      temperatureC: 21.0,
      targetTemperatureC: 45.0,
      cpuUtilization: 0,
      gpuUtilization: 0,
      memoryUtilization: 0,
      networkThroughputGbps: 0,
      coolingRequirementKw: 0,
      activeWorkloadCount: 0,
      serverCount: 8,
      historicalPowerKw: [0, 0, 0, 0, 0, 0],
      historicalTempC: [21, 21, 21, 21, 21, 21],
    };
  }

  // Generic rack initialization
  const isGpu = zoneId === 'zone-b';
  const basePower = isGpu ? 18 + (i % 8) : 10 + (i % 6);
  const baseTemp = isGpu ? 50 + (i % 10) : 38 + (i % 8);

  return {
    id: rackId,
    zoneId,
    status: baseTemp > 62 ? 'Warning' : 'Healthy',
    powerKw: basePower,
    maxCapacityKw: isGpu ? 32.0 : 25.0,
    temperatureC: baseTemp,
    targetTemperatureC: 45.0,
    cpuUtilization: 45 + (i % 35),
    gpuUtilization: isGpu ? 65 + (i % 30) : (i % 20),
    memoryUtilization: 50 + (i % 30),
    networkThroughputGbps: 15.0 + (i % 25),
    coolingRequirementKw: basePower * 0.45,
    activeWorkloadCount: 2 + (i % 3),
    serverCount: 8,
    historicalPowerKw: Array.from({ length: 6 }, (_, idx) => basePower - 2 + idx * 0.5),
    historicalTempC: Array.from({ length: 6 }, (_, idx) => baseTemp - 3 + idx * 0.6),
  };
});

export const mockCoolingUnits: CoolingUnit[] = [
  { id: 'CRAC-01', name: 'Precision CRAC Unit 01', type: 'CRAC', powerKw: 42.5, fanSpeedPercent: 78, coolingOutputKw: 110, efficiencyCop: 3.4, setpointC: 21.5, status: 'Healthy', zoneId: 'zone-a' },
  { id: 'CRAC-02', name: 'Precision CRAC Unit 02', type: 'CRAC', powerKw: 56.8, fanSpeedPercent: 88, coolingOutputKw: 145, efficiencyCop: 3.1, setpointC: 20.0, status: 'Healthy', zoneId: 'zone-b' },
  { id: 'CRAC-03', name: 'Precision CRAC Unit 03 (High Consumption)', type: 'CRAC', powerKw: 64.2, fanSpeedPercent: 95, coolingOutputKw: 130, efficiencyCop: 2.3, setpointC: 19.5, status: 'Warning', zoneId: 'zone-b' },
  { id: 'Chiller-01', name: 'Central Plant Chiller 01', type: 'Chiller', powerKw: 85.0, fanSpeedPercent: 70, coolingOutputKw: 280, efficiencyCop: 4.2, setpointC: 18.0, status: 'Healthy', zoneId: 'zone-c' },
  { id: 'LiquidCool-01', name: 'Direct-to-Chip Liquid Cooling System', type: 'Liquid Cooling', powerKw: 18.4, fanSpeedPercent: 62, coolingOutputKw: 95, efficiencyCop: 5.1, setpointC: 24.0, status: 'Healthy', zoneId: 'zone-b' },
];

export const mockWorkloads: Workload[] = [
  {
    id: 'J-182',
    name: 'LLM Fine-Tuning Job (Llama-3-70B)',
    type: 'LLM Training',
    rackId: 'R12',
    serverId: 'SRV-R12-04',
    cpuUtilizationPercent: 74,
    gpuUtilizationPercent: 94,
    powerKw: 18.5,
    cumulativeEnergyKwh: 242.5,
    startTime: '2026-07-23 10:15:00',
    estimatedRemainingMinutes: 145,
    priority: 'High',
    status: 'Running',
    suggestedRackId: 'R08',
    potentialSavingPercent: 8.3,
    performanceImpactPercent: 0.4,
  },
  {
    id: 'J-284',
    name: 'Distributed Vision Transformer Training',
    type: 'ML Training',
    rackId: 'R17',
    serverId: 'SRV-R17-02',
    cpuUtilizationPercent: 88,
    gpuUtilizationPercent: 98,
    powerKw: 22.1,
    cumulativeEnergyKwh: 310.2,
    startTime: '2026-07-23 08:30:00',
    estimatedRemainingMinutes: 80,
    priority: 'Critical',
    status: 'Running',
    suggestedRackId: 'R08',
    potentialSavingPercent: 12.4,
    performanceImpactPercent: 0.2,
  },
  {
    id: 'J-301',
    name: 'Real-Time Neural Speech Synthesis Inference',
    type: 'AI Inference',
    rackId: 'R04',
    serverId: 'SRV-R04-01',
    cpuUtilizationPercent: 62,
    gpuUtilizationPercent: 70,
    powerKw: 9.4,
    cumulativeEnergyKwh: 78.4,
    startTime: '2026-07-23 00:00:00',
    estimatedRemainingMinutes: 1440,
    priority: 'High',
    status: 'Running',
  },
  {
    id: 'J-112',
    name: 'Daily Telemetry Log Analytics ETL',
    type: 'Analytics',
    rackId: 'R22',
    serverId: 'SRV-R22-06',
    cpuUtilizationPercent: 82,
    gpuUtilizationPercent: 0,
    powerKw: 11.2,
    cumulativeEnergyKwh: 44.8,
    startTime: '2026-07-23 14:00:00',
    estimatedRemainingMinutes: 35,
    priority: 'Medium',
    status: 'Running',
  },
  {
    id: 'J-094',
    name: 'Primary Financial DB Replication Node',
    type: 'Database',
    rackId: 'R31',
    serverId: 'SRV-R31-03',
    cpuUtilizationPercent: 45,
    gpuUtilizationPercent: 0,
    powerKw: 6.8,
    cumulativeEnergyKwh: 163.2,
    startTime: '2026-07-20 00:00:00',
    estimatedRemainingMinutes: 9999,
    priority: 'Critical',
    status: 'Running',
  },
];

// Historical Actual vs ML Prediction Time Series
export const mockLiveEnergyData: MetricReading[] = [
  { timestamp: '14:00', actualPowerKw: 820, predictedPowerKw: 818, confidenceLowerKw: 805, confidenceUpperKw: 832 },
  { timestamp: '14:15', actualPowerKw: 825, predictedPowerKw: 824, confidenceLowerKw: 810, confidenceUpperKw: 838 },
  { timestamp: '14:30', actualPowerKw: 831, predictedPowerKw: 829, confidenceLowerKw: 814, confidenceUpperKw: 844 },
  { timestamp: '14:45', actualPowerKw: 838, predictedPowerKw: 836, confidenceLowerKw: 820, confidenceUpperKw: 852 },
  { timestamp: '15:00', actualPowerKw: 842, predictedPowerKw: 840, confidenceLowerKw: 824, confidenceUpperKw: 856 }, // Current
  { timestamp: '15:15', actualPowerKw: undefined, predictedPowerKw: 858, confidenceLowerKw: 838, confidenceUpperKw: 878 },
  { timestamp: '15:30', actualPowerKw: undefined, predictedPowerKw: 875, confidenceLowerKw: 852, confidenceUpperKw: 898 },
  { timestamp: '15:45', actualPowerKw: undefined, predictedPowerKw: 894, confidenceLowerKw: 870, confidenceUpperKw: 918 },
  { timestamp: '16:00', actualPowerKw: undefined, predictedPowerKw: 917, confidenceLowerKw: 892, confidenceUpperKw: 942, isPeakForecast: true },
  { timestamp: '16:15', actualPowerKw: undefined, predictedPowerKw: 905, confidenceLowerKw: 880, confidenceUpperKw: 930 },
  { timestamp: '16:30', actualPowerKw: undefined, predictedPowerKw: 888, confidenceLowerKw: 864, confidenceUpperKw: 912 },
  { timestamp: '16:45', actualPowerKw: undefined, predictedPowerKw: 865, confidenceLowerKw: 842, confidenceUpperKw: 888 },
];

export const mockEnergyReadings: EnergyReading = {
  timestamp: '2026-07-23 15:00:00',
  totalPowerKw: 842,
  itPowerKw: 679,
  coolingPowerKw: 163,
  networkPowerKw: 42,
  conversionPowerKw: 28,
  otherPowerKw: 15,
  pue: 1.24,
};

export const mockThermalPredictions: ThermalPrediction[] = [
  {
    rackId: 'R17',
    currentTempC: 67.8,
    temp10MinC: 69.4,
    temp20MinC: 71.8,
    temp30MinC: 74.2,
    riskLevel: 'Critical',
    confidence: 0.94,
    contributingFactors: [
      { factor: 'GPU Utilization (Workload J-284)', impactC: +4.8 },
      { factor: 'CRAC-03 Airflow Deficit', impactC: +2.1 },
      { factor: 'Adjacent Rack Heat Dissipation', impactC: +0.9 },
    ],
    recommendedAction: 'Relocate Workload J-284 to Rack R08 or increase CRAC-03 fan speed by 15%',
  },
  {
    rackId: 'R12',
    currentTempC: 61.4,
    temp10MinC: 62.8,
    temp20MinC: 64.5,
    temp30MinC: 66.1,
    riskLevel: 'Medium',
    confidence: 0.91,
    contributingFactors: [
      { factor: 'GPU Utilization (Workload J-182)', impactC: +3.6 },
      { factor: 'Ambient Temperature Elevation', impactC: +1.1 },
    ],
    recommendedAction: 'Schedule workload rebalancing during upcoming 16:00 peak',
  },
];

export const mockOptimizationRecommendations: OptimizationRecommendation[] = [
  {
    id: 'OPT-101',
    action: 'Move Workload J-182',
    category: 'Workload Migration',
    affectedEntity: 'Rack R12 → Rack R08',
    currentConfig: 'Rack R12 (24.5 kW, 61.4°C)',
    proposedConfig: 'Rack R08 (14.1 kW, 48.2°C)',
    estimatedSavingKw: 21.0,
    coolingImpactC: -3.8,
    thermalImpactC: -4.2,
    performanceImpactPercent: 0.3,
    confidence: 0.95,
    risk: 'low',
    status: 'Pending',
  },
  {
    id: 'OPT-102',
    action: 'Dynamic Chiller Setpoint Adjustment',
    category: 'Cooling Setpoint',
    affectedEntity: 'Central Chiller-01',
    currentConfig: 'Setpoint 18.0°C (Fan 88%)',
    proposedConfig: 'Setpoint 19.5°C (Fan 72%)',
    estimatedSavingKw: 18.4,
    coolingImpactC: +0.8,
    thermalImpactC: +0.5,
    performanceImpactPercent: 0.0,
    confidence: 0.92,
    risk: 'low',
    status: 'Pending',
  },
  {
    id: 'OPT-103',
    action: 'CRAC-03 Fan Speed Optimization',
    category: 'Fan Speed Adjustment',
    affectedEntity: 'CRAC-03 (Zone B)',
    currentConfig: 'Fan Speed 95% (Power 64.2 kW)',
    proposedConfig: 'Fan Speed 82% (Power 52.6 kW)',
    estimatedSavingKw: 11.6,
    coolingImpactC: -1.2,
    thermalImpactC: -1.5,
    performanceImpactPercent: 0.0,
    confidence: 0.89,
    risk: 'medium',
    status: 'Pending',
  },
];

export const mockAnomalies: Anomaly[] = [
  {
    id: 'ANM-204',
    timestamp: '14:48:12',
    entityId: 'CRAC-03',
    entityName: 'Precision CRAC-03 (Zone B)',
    type: 'Power anomaly',
    observedValue: '43.8 kW',
    expectedRange: '24.0 – 31.0 kW',
    anomalyScore: 0.94,
    severity: 'critical',
    status: 'Critical',
    probableCauses: ['Motor mechanical friction', 'Filter obstruction', 'Inverter control calibration drift'],
    historicalContext: 'Consumption spiked suddenly at 14:42 UTC without corresponding increase in thermal heat load in Zone B.',
  },
  {
    id: 'ANM-205',
    timestamp: '14:22:05',
    entityId: 'R17',
    entityName: 'Rack R17 (GPU Cluster)',
    type: 'Thermal anomaly',
    observedValue: '67.8°C',
    expectedRange: '42.0 – 52.0°C',
    anomalyScore: 0.88,
    severity: 'high',
    status: 'Warning',
    probableCauses: ['Airflow obstruction in cold aisle', 'GPU Workload J-284 peak execution'],
    historicalContext: 'Temperature elevated +15.8°C over historical baseline for current workload volume.',
  },
];

export const mockMLModels: MLModel[] = [
  {
    id: 'mdl-xgb-01',
    name: 'XGBoost Energy Forecaster',
    task: 'Energy Forecasting',
    algorithm: 'Gradient Boosted Trees (XGBoost Regressor)',
    version: 'v1.4.2',
    status: 'Active',
    mae: 18.4,
    rmse: 24.7,
    mapePercent: 2.8,
    r2Score: 0.94,
    trainingDate: '2026-07-15',
    datasetInfo: '90 days of 1-minute resolution telemetry (129,600 samples)',
    features: ['GPU Utilization', 'CPU Utilization', 'Cooling Load', 'Ambient Temperature', 'Active Workloads Count', 'Time of Day', 'Day of Week'],
    targetVariable: 'Total Facility Power (kW)',
    description: 'Main operational forecasting model predicting facility-wide power demand up to 24 hours ahead.',
  },
  {
    id: 'mdl-rf-02',
    name: 'Random Forest Thermal Predictor',
    task: 'Thermal Prediction',
    algorithm: 'Random Forest Regressor (100 Trees)',
    version: 'v2.1.0',
    status: 'Active',
    mae: 1.2,
    rmse: 1.8,
    mapePercent: 2.1,
    r2Score: 0.92,
    trainingDate: '2026-07-18',
    datasetInfo: '60 days of rack thermal sensor readings across 48 racks',
    features: ['Rack Power kW', 'Fan Speed %', 'CRAC Airflow Rate', 'Adjacent Rack Temps', 'Workload Intensity'],
    targetVariable: 'Rack Temperature 30min Horizon (°C)',
    description: 'Predicts rack-level hotspot emergence 30 minutes in advance to prevent thermal throttling.',
  },
  {
    id: 'mdl-if-03',
    name: 'Isolation Forest Anomaly Detector',
    task: 'Anomaly Detection',
    algorithm: 'Isolation Forest (Contamination 0.05)',
    version: 'v1.2.0',
    status: 'Active',
    mae: 0,
    rmse: 0,
    mapePercent: 0,
    r2Score: 0,
    precision: 0.94,
    recall: 0.91,
    f1Score: 0.92,
    anomalyThreshold: 0.75,
    trainingDate: '2026-07-10',
    datasetInfo: 'Unsupervised baseline of normal operational telemetry',
    features: ['Power Consumption', 'Temperature Gradient', 'Fan Speed Ratio', 'Vibration Index', 'Voltage Drift'],
    targetVariable: 'Anomaly Score [0, 1]',
    description: 'Unsupervised anomaly detector flagging hardware malfunctions and power spikes.',
  },
  {
    id: 'mdl-dqn-04',
    name: 'Deep Q-Network Cooling Optimizer',
    task: 'Cooling Optimization',
    algorithm: 'Deep Q-Learning (DQN) with Thermal Constraints',
    version: 'v0.9.4',
    status: 'Staging',
    mae: 8.5,
    rmse: 12.1,
    mapePercent: 3.4,
    r2Score: 0.89,
    trainingDate: '2026-07-20',
    datasetInfo: 'Reinforcement learning environment trained on physics-based thermal simulation',
    features: ['Thermal Map', 'IT Load Distribution', 'Outdoor Wet-Bulb Temp', 'CRAC Efficiency COP'],
    targetVariable: 'Optimal CRAC Setpoints & Fan Speeds',
    description: 'Reinforcement learning agent recommending energy-minimal cooling setpoints.',
  },
];

export const mockCandidateBenchmarks: CandidateBenchmark[] = [
  { modelName: 'Linear Regression Baseline', mapePercent: 8.9, rmse: 62.4, r2Score: 0.74, isSelected: false },
  { modelName: 'Random Forest Regressor', mapePercent: 4.6, rmse: 38.1, r2Score: 0.88, isSelected: false },
  { modelName: 'XGBoost Regressor (Selected)', mapePercent: 2.8, rmse: 24.7, r2Score: 0.94, isSelected: true },
  { modelName: 'LSTM Recurrent Neural Net', mapePercent: 3.1, rmse: 27.2, r2Score: 0.93, isSelected: false },
];

export const mockSustainabilityMetrics: SustainabilityMetrics = {
  totalEnergyKwhToday: 18420,
  estimatedCo2TonsToday: 7.2,
  renewableEnergySharePercent: 38.5,
  gridEnergySharePercent: 61.5,
  waterConsumptionLitersToday: 4250,
  optimizedEnergySavedKwhToday: 1120,
  carbonAvoidedTonsToday: 0.44,
};

export const mockNotifications: Notification[] = [
  { id: 'notif-1', title: 'Thermal Warning', message: 'Rack R17 predicted to reach 74.2°C in 23 mins.', type: 'Thermal warning', timestamp: '14:52', read: false, link: '/infrastructure/racks/R17' },
  { id: 'notif-2', title: 'Power Anomaly Detected', message: 'CRAC-03 power consumption is 14% above baseline.', type: 'New anomaly', timestamp: '14:48', read: false, link: '/anomalies/ANM-204' },
  { id: 'notif-3', title: 'Optimization Available', message: 'Relocating J-182 can save 21 kW (8.3%).', type: 'Optimization available', timestamp: '14:30', read: true, link: '/optimization' },
  { id: 'notif-4', title: 'Model Updated', message: 'XGBoost Energy Forecaster re-trained successfully (MAPE 2.8%).', type: 'Model warning', timestamp: '12:00', read: true, link: '/models/mdl-xgb-01' },
];

export const mockDefaultSettings: UserSettings = {
  dcName: 'Chennai DC-01',
  timezone: 'Asia/Kolkata (IST +05:30)',
  units: 'Metric (°C, kW)',
  electricityCostPerKwh: 0.14,
  peakPowerThresholdKw: 950,
  warningTempC: 62.0,
  criticalTempC: 72.0,
  optimizationPreference: 'Balanced',
  riskTolerance: 'Moderate',
  autoAnalysisEnabled: true,
  alertThermal: true,
  alertAnomaly: true,
  alertOptimization: true,
  theme: 'dark',
  compactMode: false,
};
