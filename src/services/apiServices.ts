import { 
  DataCenter, 
  Rack, 
  Zone, 
  CoolingUnit, 
  Workload, 
  EnergyReading, 
  MetricReading, 
  ThermalPrediction, 
  OptimizationRecommendation, 
  Anomaly, 
  SimulationScenario, 
  SimulationResult, 
  MLModel, 
  CandidateBenchmark, 
  SustainabilityMetrics, 
  Notification, 
  UserSettings,
  PredictionExplanation
} from '../types';
import { 
  mockDataCenters,
  mockZones,
  mockRacks,
  mockCoolingUnits,
  mockWorkloads,
  mockAnomalies,
  mockMLModels,
  mockLiveEnergyData, 
  mockEnergyReadings, 
  mockThermalPredictions, 
  mockOptimizationRecommendations, 
  mockCandidateBenchmarks, 
  mockNotifications, 
  mockDefaultSettings 
} from '../data/mockData';
import { initSQLiteDatabase } from './sqliteDatabase';

const API_BASE_URL = '/api/v1';

// Helper for fetching backend API with graceful fallback to client-side SQLite or Mock Data
const fetchApiOrSql = async (endpoint: string, fallbackFn: () => Promise<any>): Promise<any> => {
  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`);
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.data) {
        return json.data;
      }
    }
  } catch (e) {
    // API server offline or proxy unavailable
  }

  try {
    return await fallbackFn();
  } catch (err) {
    console.warn(`Fallback execution failed for ${endpoint}:`, err);
  }

  return null;
};

const querySql = async (sql: string, params: any[] = []): Promise<any[]> => {
  try {
    const db = await initSQLiteDatabase();
    if (!db) return [];
    const stmt = db.prepare(sql);
    if (params.length > 0) stmt.bind(params);

    const results: any[] = [];
    while (stmt.step()) {
      results.push(stmt.getAsObject());
    }
    stmt.free();
    return results;
  } catch (e) {
    console.warn('SQLite query failed, using mock data:', e);
    return [];
  }
};

export const energyService = {
  getOverviewMetrics: async (dcId: string = 'dc-1'): Promise<{
    currentPowerKw: number;
    pue: number;
    coolingPowerKw: number;
    itLoadKw: number;
    energyTodayMwh: number;
    costTodayUsd: number;
    carbonEmissionsTons: number;
    aiSavingsKw: number;
    powerChangePercent: number;
  }> => {
    const data = await fetchApiOrSql(`/overview?dc_id=${dcId}`, async () => {
      const isMumbai = dcId === 'dc-2';
      const isBlr = dcId === 'dc-3';

      const currentPowerKw = isMumbai ? 1680 : isBlr ? 610 : 842;
      const coolingPowerKw = isMumbai ? 480 : isBlr ? 110 : 163;
      const pue = isMumbai ? 1.42 : isBlr ? 1.18 : 1.24;

      return {
        currentPowerKw,
        pue,
        coolingPowerKw,
        itLoadKw: currentPowerKw - coolingPowerKw,
        energyTodayMwh: Number((currentPowerKw * 0.024).toFixed(1)),
        costTodayUsd: Math.round(currentPowerKw * 0.14 * 24),
        carbonEmissionsTons: Number((currentPowerKw * 0.0085).toFixed(1)),
        aiSavingsKw: isMumbai ? 142 : 51,
        powerChangePercent: isMumbai ? 8.4 : -4.2,
      };
    });

    const metricsData = data?.metrics || data;

    return metricsData || {
      currentPowerKw: 842,
      pue: 1.24,
      coolingPowerKw: 163,
      itLoadKw: 679,
      energyTodayMwh: 18.4,
      costTodayUsd: 2576,
      carbonEmissionsTons: 7.2,
      aiSavingsKw: 51,
      powerChangePercent: -4.2,
    };
  },

  getLiveEnergySeries: async (_timeRange: string): Promise<MetricReading[]> => {
    const data = await fetchApiOrSql(`/energy/history?time_range=${_timeRange}`, async () => mockLiveEnergyData);
    return data || mockLiveEnergyData;
  },

  getEnergyBreakdown: async (): Promise<EnergyReading> => {
    return mockEnergyReadings;
  },
};

export const infrastructureService = {
  getDataCenters: async (): Promise<DataCenter[]> => {
    const data = await fetchApiOrSql('/infrastructure/datacenters', async () => {
      const rows = await querySql('SELECT * FROM data_centers');
      if (rows.length === 0) return [];
      return rows.map(r => ({
        id: r.id,
        name: r.name,
        location: r.location,
        totalCapacityKw: r.total_capacity_kw,
        activeRacks: r.active_racks,
        totalRacks: r.total_racks,
        status: r.status as any,
      }));
    });
    return data || [];
  },

  getZones: async (dcId: string = 'dc-1'): Promise<Zone[]> => {
    const data = await fetchApiOrSql(`/infrastructure/zones?dc_id=${dcId}`, async () => {
      const rows = await querySql('SELECT * FROM zones WHERE dc_id = ?', [dcId]);
      if (rows.length === 0) return mockZones;
      return rows.map(r => ({
        id: r.id,
        name: r.name,
        rackCount: r.rack_count,
        totalPowerKw: r.total_power_kw,
        avgTemperatureC: r.avg_temperature_c,
        status: r.status as any,
      }));
    });
    return data || mockZones;
  },

  getRacks: async (dcId: string = 'dc-1', filters?: { zoneId?: string; status?: string }): Promise<Rack[]> => {
    const params = new URLSearchParams({ dc_id: dcId });
    if (filters?.zoneId) params.append('zone_id', filters.zoneId);
    if (filters?.status) params.append('status', filters.status);

    const data = await fetchApiOrSql(`/infrastructure/racks?${params.toString()}`, async () => {
      let sql = 'SELECT * FROM racks WHERE dc_id = ?';
      const sqlParams: any[] = [dcId];

      if (filters?.zoneId && filters.zoneId !== 'all') {
        sql += ' AND zone_id = ?';
        sqlParams.push(filters.zoneId);
      }
      if (filters?.status && filters.status !== 'all') {
        sql += ' AND status = ?';
        sqlParams.push(filters.status);
      }

      const rows = await querySql(sql, sqlParams);
      if (rows.length === 0) return mockRacks;

      return rows.map(r => ({
        id: r.id,
        zoneId: r.zone_id,
        status: r.status as any,
        powerKw: r.power_kw,
        maxCapacityKw: r.max_capacity_kw,
        temperatureC: r.temperature_c,
        targetTemperatureC: r.target_temperature_c,
        cpuUtilization: r.cpu_utilization,
        gpuUtilization: r.gpu_utilization,
        memoryUtilization: r.memory_utilization,
        networkThroughputGbps: 10,
        coolingRequirementKw: Number((r.powerKw * 0.22).toFixed(1)),
        activeWorkloadCount: r.active_workload_count,
        serverCount: r.server_count,
      }));
    });

    return data || mockRacks;
  },

  getServers: async (dcId: string = 'dc-1', filters?: { zoneId?: string; rackId?: string; status?: string }): Promise<any[]> => {
    const params = new URLSearchParams({ dc_id: dcId });
    if (filters?.zoneId) params.append('zone_id', filters.zoneId);
    if (filters?.rackId) params.append('rack_id', filters.rackId);
    if (filters?.status) params.append('status', filters.status);

    const data = await fetchApiOrSql(`/infrastructure/servers?${params.toString()}`, async () => {
      let sql = `
        SELECT s.* FROM servers s
        JOIN racks r ON s.rack_id = r.id
        WHERE r.datacenter_id = ?
      `;
      const sqlParams: any[] = [dcId];

      if (filters?.zoneId && filters.zoneId !== 'all') {
        sql += ' AND r.zone_id = ?';
        sqlParams.push(filters.zoneId);
      }
      if (filters?.rackId && filters.rackId !== 'all') {
        sql += ' AND s.rack_id = ?';
        sqlParams.push(filters.rackId);
      }
      if (filters?.status && filters.status !== 'all') {
        sql += ' AND s.status = ?';
        sqlParams.push(filters.status);
      }

      const rows = await querySql(sql, sqlParams);
      if (rows.length === 0) return [];

      return rows.map(r => ({
        id: r.id,
        rackId: r.rack_id,
        model: r.gpu_model,
        cpuUtilization: 65, 
        gpuUtilization: 45, 
        memoryUtilization: 55, 
        powerKw: 3.2, 
        temperatureC: 26.5, 
        status: r.status as any,
        activeJobsCount: 1, 
      }));
    });

    return data || [];
  },

  getRackById: async (rackId: string): Promise<Rack | undefined> => {
    const data = await fetchApiOrSql(`/infrastructure/racks/${rackId}`, async () => {
      const rows = await querySql('SELECT * FROM racks WHERE LOWER(id) = LOWER(?)', [rackId]);
      if (rows.length === 0) return mockRacks.find(r => r.id.toLowerCase() === rackId.toLowerCase());
      const r = rows[0];

      const rack: Rack = {
        id: r.id,
        zoneId: r.zone_id,
        status: r.status as any,
        powerKw: r.power_kw,
        maxCapacityKw: r.max_capacity_kw,
        temperatureC: r.temperature_c,
        targetTemperatureC: r.target_temperature_c,
        cpuUtilization: r.cpu_utilization,
        gpuUtilization: r.gpu_utilization,
        memoryUtilization: r.memory_utilization,
        networkThroughputGbps: 10,
        coolingRequirementKw: Number((r.powerKw * 0.22).toFixed(1)),
        activeWorkloadCount: r.active_workload_count,
        serverCount: r.server_count,
      };

      rack.servers = Array.from({ length: rack.serverCount }, (_, idx) => ({
        id: `SRV-${rack.id}-${(idx + 1).toString().padStart(2, '0')}`,
        rackId: rack.id,
        model: idx % 2 === 0 ? 'NVIDIA HGX H100 8-GPU' : 'Dell PowerEdge R760',
        cpuUtilization: Math.max(10, Math.min(99, rack.cpuUtilization + (idx % 5 - 2) * 3)),
        gpuUtilization: rack.gpuUtilization > 0 ? Math.max(10, Math.min(99, rack.gpuUtilization + (idx % 5 - 2) * 2)) : 0,
        memoryUtilization: Math.max(20, Math.min(95, rack.memoryUtilization + (idx % 4 - 2) * 2)),
        powerKw: Number((rack.powerKw / rack.serverCount).toFixed(2)),
        temperatureC: Number((rack.temperatureC - 2 + (idx % 4) * 1.2).toFixed(1)),
        status: rack.status === 'Critical' ? (idx === 0 ? 'Critical' : 'Healthy') : rack.status,
        activeJobsCount: idx < 3 ? 1 : 0,
      }));

      return rack;
    });

    return data || mockRacks.find(r => r.id.toLowerCase() === rackId.toLowerCase());
  },
};

export const thermalService = {
  getCoolingUnits: async (dcId: string = 'dc-1'): Promise<CoolingUnit[]> => {
    const data = await fetchApiOrSql(`/thermal/cooling-units?dc_id=${dcId}`, async () => {
      const rows = await querySql('SELECT * FROM cooling_units WHERE dc_id = ?', [dcId]);
      if (rows.length === 0) return mockCoolingUnits;
      return rows.map(r => ({
        id: r.id,
        name: r.name,
        type: r.type as any,
        powerKw: r.power_kw,
        fanSpeedPercent: r.fan_speed_percent,
        coolingOutputKw: r.cooling_output_kw,
        efficiencyCop: r.efficiency_cop,
        setpointC: r.setpoint_c,
        status: r.status as any,
        zoneId: r.zone_id,
      }));
    });
    return data || mockCoolingUnits;
  },

  getThermalPredictions: async (): Promise<ThermalPrediction[]> => {
    const data = await fetchApiOrSql('/thermal/predictions', async () => mockThermalPredictions);
    return data || mockThermalPredictions;
  },

  getRackThermalForecast: async (rackId: string): Promise<ThermalPrediction | undefined> => {
    return mockThermalPredictions.find(p => p.rackId.toLowerCase() === rackId.toLowerCase());
  },
};

export const workloadService = {
  getWorkloads: async (dcId: string = 'dc-1'): Promise<Workload[]> => {
    const data = await fetchApiOrSql(`/workloads?dc_id=${dcId}`, async () => {
      const rows = await querySql('SELECT * FROM workloads WHERE dc_id = ?', [dcId]);
      if (rows.length === 0) return mockWorkloads;
      return rows.map(r => ({
        id: r.id,
        name: r.name,
        type: r.type as any,
        rackId: r.rack_id,
        serverId: r.server_id,
        cpuUtilizationPercent: r.cpu_utilization_percent,
        gpuUtilizationPercent: r.gpu_utilization_percent,
        powerKw: r.power_kw,
        cumulativeEnergyKwh: r.cumulative_energy_kwh,
        startTime: r.start_time,
        estimatedRemainingMinutes: r.estimated_remaining_minutes,
        priority: r.priority as any,
        status: r.status as any,
        suggestedRackId: r.suggested_rack_id,
        potentialSavingPercent: r.potential_saving_percent,
      }));
    });
    return data || mockWorkloads;
  },

  getWorkloadById: async (jobId: string): Promise<Workload | undefined> => {
    const data = await fetchApiOrSql(`/workloads/${jobId}`, async () => {
      const rows = await querySql('SELECT * FROM workloads WHERE LOWER(id) = LOWER(?)', [jobId]);
      if (rows.length === 0) return mockWorkloads.find(w => w.id.toLowerCase() === jobId.toLowerCase());
      const r = rows[0];
      return {
        id: r.id,
        name: r.name,
        type: r.type as any,
        rackId: r.rack_id,
        serverId: r.server_id,
        cpuUtilizationPercent: r.cpu_utilization_percent,
        gpuUtilizationPercent: r.gpu_utilization_percent,
        powerKw: r.power_kw,
        cumulativeEnergyKwh: r.cumulative_energy_kwh,
        startTime: r.start_time,
        estimatedRemainingMinutes: r.estimated_remaining_minutes,
        priority: r.priority as any,
        status: r.status as any,
        suggestedRackId: r.suggested_rack_id,
        potentialSavingPercent: r.potential_saving_percent,
      };
    });

    return data || mockWorkloads.find(w => w.id.toLowerCase() === jobId.toLowerCase());
  },
};

export const predictionService = {
  getEnergyPredictions: async (): Promise<MetricReading[]> => {
    const data = await fetchApiOrSql('/predictions/energy', async () => mockLiveEnergyData);
    return data || mockLiveEnergyData;
  },

  getPowerForecast: async (dcId: string = 'dc-01'): Promise<any[]> => {
    const data = await fetchApiOrSql(`/predictions/forecast?dc_id=${dcId}`, async () => []);
    return data || [];
  },

  getPredictionExplanation: async (predictionId: string): Promise<PredictionExplanation> => {
    const data = await fetchApiOrSql(`/predictions/${predictionId}/explanation`, async () => ({
      predictionId,
      predictedValueKw: 917,
      baselineValueKw: 785,
      features: [
        { feature: 'GPU Utilization (LLM Jobs)', contributionKw: 84, importancePercent: 31, description: 'High GPU compute load' },
        { feature: 'Cooling Unit Load (CRAC-03)', contributionKw: 31, importancePercent: 22, description: 'Increased fan speed & refrigeration load' },
        { feature: 'CPU Utilization', contributionKw: 14, importancePercent: 18, description: 'ETL and Analytics processing' },
        { feature: 'Ambient Temperature', contributionKw: 9, importancePercent: 13, description: 'External ambient heat wave' },
      ],
      summary: 'GPU cluster workload scaling combined with cooling power is the primary driver of predicted power peak.',
    }));

    return data || {
      predictionId,
      predictedValueKw: 917,
      baselineValueKw: 785,
      features: [
        { feature: 'GPU Utilization (LLM Jobs)', contributionKw: 84, importancePercent: 31, description: 'High GPU compute load' },
        { feature: 'Cooling Unit Load (CRAC-03)', contributionKw: 31, importancePercent: 22, description: 'Increased fan speed & refrigeration load' },
      ],
      summary: 'GPU cluster workload scaling is driving energy demand.',
    };
  },
};

export const optimizationService = {
  getRecommendations: async (): Promise<OptimizationRecommendation[]> => {
    const data = await fetchApiOrSql('/optimization/recommendations', async () => mockOptimizationRecommendations);
    return data || mockOptimizationRecommendations;
  },

  runOptimizationAnalysis: async (): Promise<{
    configurationsFound: number;
    topRecommendation: OptimizationRecommendation;
    beforeAfter: {
      powerKw: [number, number];
      coolingKw: [number, number];
      pue: [number, number];
      maxTempC: [number, number];
      costPerHour: [number, number];
      slaPercent: [number, number];
    };
  }> => {
    const data = await fetchApiOrSql('/optimization/run', async () => ({
      configurationsFound: 7,
      topRecommendation: mockOptimizationRecommendations[0],
      beforeAfter: {
        powerKw: [842, 791],
        coolingKw: [163, 142],
        pue: [1.24, 1.19],
        maxTempC: [67.8, 63.6],
        costPerHour: [117.8, 110.7],
        slaPercent: [99.9, 99.9],
      },
    }));

    return data || {
      configurationsFound: 7,
      topRecommendation: mockOptimizationRecommendations[0],
      beforeAfter: {
        powerKw: [842, 791],
        coolingKw: [163, 142],
        pue: [1.24, 1.19],
        maxTempC: [67.8, 63.6],
        costPerHour: [117.8, 110.7],
        slaPercent: [99.9, 99.9],
      },
    };
  },
};

export const anomalyService = {
  getAnomalies: async (dcId: string = 'dc-1'): Promise<Anomaly[]> => {
    const data = await fetchApiOrSql(`/anomalies?dc_id=${dcId}`, async () => {
      const rows = await querySql('SELECT * FROM anomalies WHERE dc_id = ?', [dcId]);
      if (rows.length === 0) return mockAnomalies;
      return rows.map(r => ({
        id: r.id,
        timestamp: r.timestamp,
        entityId: r.entity_id,
        entityName: r.entity_name,
        type: r.type as any,
        observedValue: r.observed_value,
        expectedRange: r.expected_range,
        anomalyScore: r.anomaly_score,
        severity: r.severity as any,
        status: r.status as any,
        probableCauses: [r.probable_cause],
      }));
    });

    return data || mockAnomalies;
  },

  getAnomalyById: async (id: string): Promise<Anomaly | undefined> => {
    const data = await fetchApiOrSql(`/anomalies/${id}`, async () => {
      const rows = await querySql('SELECT * FROM anomalies WHERE LOWER(id) = LOWER(?)', [id]);
      if (rows.length === 0) return mockAnomalies.find(a => a.id.toLowerCase() === id.toLowerCase());
      const r = rows[0];
      return {
        id: r.id,
        timestamp: r.timestamp,
        entityId: r.entity_id,
        entityName: r.entity_name,
        type: r.type as any,
        observedValue: r.observed_value,
        expectedRange: r.expected_range,
        anomalyScore: r.anomaly_score,
        severity: r.severity as any,
        status: r.status as any,
        probableCauses: [r.probable_cause],
      };
    });

    return data || mockAnomalies.find(a => a.id.toLowerCase() === id.toLowerCase());
  },
};

export const simulationService = {
  runSimulation: async (scenario: SimulationScenario): Promise<SimulationResult> => {
    try {
      const res = await fetch('/api/v1/simulations/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(scenario),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) return json.data;
      }
    } catch (e) {
      // Fallback
    }

    const gpuFactor = scenario.gpuWorkloadPercent / 100;
    const cpuFactor = scenario.cpuWorkloadPercent / 100;
    const ambientDelta = scenario.ambientTempC - 24;

    const simPowerKw = Math.round(500 + 400 * gpuFactor + 150 * cpuFactor + ambientDelta * 8);
    const simCoolingKw = Math.round(120 + 80 * gpuFactor + ambientDelta * 12);
    const simPue = Number((1 + simCoolingKw / simPowerKw).toFixed(2));
    const simMaxTempC = Number((50 + 22 * gpuFactor + ambientDelta * 1.2).toFixed(1));
    const simHotspots = simMaxTempC > 70 ? 5 : simMaxTempC > 64 ? 2 : 0;
    const isUnsafe = simMaxTempC >= 72 || simPue >= 1.35;

    return {
      scenarioName: scenario.name || 'Custom Scenario',
      baseline: { powerKw: 842, coolingKw: 163, pue: 1.24, maxTempC: 67.8, hotspotCount: 1, costPerHour: 117.88 },
      simulated: { powerKw: simPowerKw, coolingKw: simCoolingKw, pue: simPue, maxTempC: simMaxTempC, hotspotCount: simHotspots, costPerHour: Number((simPowerKw * scenario.electricityPricePerKwh).toFixed(2)) },
      aiOptimized: { powerKw: Math.round(simPowerKw * 0.91), coolingKw: Math.round(simCoolingKw * 0.86), pue: Number((simPue - 0.05).toFixed(2)), maxTempC: Number((simMaxTempC - 4.2).toFixed(1)), hotspotCount: Math.max(0, simHotspots - 2), savingKw: Math.round(simPowerKw * 0.09), costPerHour: Number((simPowerKw * 0.91 * scenario.electricityPricePerKwh).toFixed(2)) },
      isUnsafe,
      warnings: [],
    };
  },
};

export const modelService = {
  getModels: async (): Promise<MLModel[]> => {
    const data = await fetchApiOrSql('/models', async () => {
      const rows = await querySql('SELECT * FROM ml_models');
      if (rows.length === 0) return mockMLModels;
      return rows.map(r => ({
        id: r.id,
        name: r.name,
        task: r.task as any,
        algorithm: r.algorithm,
        version: r.version,
        status: r.status as any,
        mae: r.mae,
        rmse: r.rmse,
        mapePercent: r.mape_percent,
        r2Score: r.r2_score,
        trainingDate: r.training_date,
        datasetInfo: 'Sensor telemetry dataset (2.4M samples)',
        features: ['GPU_Load', 'Power_kW', 'CRAC_FanSpeed', 'Ambient_Temp'],
        targetVariable: 'Power_Kw_Forecast',
        description: r.description,
      }));
    });

    return data || mockMLModels;
  },

  getModelById: async (modelId: string): Promise<MLModel | undefined> => {
    const data = await fetchApiOrSql(`/models/${modelId}`, async () => {
      const rows = await querySql('SELECT * FROM ml_models WHERE LOWER(id) = LOWER(?)', [modelId]);
      if (rows.length === 0) return mockMLModels.find(m => m.id.toLowerCase() === modelId.toLowerCase());
      const r = rows[0];
      return {
        id: r.id,
        name: r.name,
        task: r.task as any,
        algorithm: r.algorithm,
        version: r.version,
        status: r.status as any,
        mae: r.mae,
        rmse: r.rmse,
        mapePercent: r.mape_percent,
        r2Score: r.r2_score,
        trainingDate: r.training_date,
        datasetInfo: 'Sensor telemetry dataset (2.4M samples)',
        features: ['GPU_Load', 'Power_kW', 'CRAC_FanSpeed', 'Ambient_Temp'],
        targetVariable: 'Power_Kw_Forecast',
        description: r.description,
      };
    });

    return data || mockMLModels.find(m => m.id.toLowerCase() === modelId.toLowerCase());
  },

  getCandidateBenchmarks: async (): Promise<CandidateBenchmark[]> => {
    return mockCandidateBenchmarks;
  },
};

export const sustainabilityService = {
  getMetrics: async (facilityId: string = 'DC-01'): Promise<SustainabilityMetrics> => {
    // Simple logic to vary data slightly per facility
    const multiplier = facilityId?.includes('02') ? 1.25 : facilityId?.includes('03') ? 0.85 : 1.0;
    const renewableShare = facilityId?.includes('02') ? 45.2 : facilityId?.includes('03') ? 28.5 : 38.5;
    
    const baseData = {
      totalEnergyKwhToday: Math.round(18420 * multiplier),
      estimatedCo2TonsToday: Number((7.2 * multiplier).toFixed(1)),
      renewableEnergySharePercent: renewableShare,
      gridEnergySharePercent: Number((100 - renewableShare).toFixed(1)),
      waterConsumptionLitersToday: Math.round(14200 * multiplier),
      optimizedEnergySavedKwhToday: Math.round(1120 * multiplier),
      carbonAvoidedTonsToday: Number((1.4 * multiplier).toFixed(1)),
    };

    const data = await fetchApiOrSql(`/sustainability/summary?facility=${facilityId}`, async () => baseData);

    return data || baseData;
  },
};

export const notificationService = {
  getNotifications: async (): Promise<Notification[]> => {
    return mockNotifications;
  },
};

export const settingsService = {
  getSettings: (): UserSettings => {
    const saved = localStorage.getItem('datacenter_app_settings');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* use default */ }
    }
    return mockDefaultSettings;
  },

  saveSettings: (settings: UserSettings): void => {
    localStorage.setItem('datacenter_app_settings', JSON.stringify(settings));
  },
};

export const aiService = {
  chatWithEnergyAi: async (message: string, context: any = {}): Promise<any> => {
    try {
      const res = await fetch(`${API_BASE_URL}/ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          page: context.page || 'Unknown',
          entityType: context.entityType,
          entityId: context.entityId
        })
      });
      if (!res.ok) throw new Error('API returned an error');
      const json = await res.json();
      return json.data;
    } catch (e) {
      console.error('Failed to communicate with Energy AI Backend', e);
      return {
        reply: "Sorry, I am unable to connect to the backend AI engine right now. Please check your network or server status.",
        model: "Error Fallback",
        confidence: 0,
        toolsExecuted: []
      };
    }
  }
};
