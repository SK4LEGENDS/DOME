import initSqlJs, { Database } from 'sql.js';

let dbInstance: Database | null = null;

export const initSQLiteDatabase = async (): Promise<Database | null> => {
  if (dbInstance) return dbInstance;

  try {
    const SQL = await initSqlJs({
      locateFile: (file) => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.11.0/${file}`,
    });

    const db = new SQL.Database();
    dbInstance = db;

  // Create Schema Tables
  db.run(`
    CREATE TABLE data_centers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      location TEXT NOT NULL,
      total_capacity_kw REAL NOT NULL,
      active_racks INTEGER NOT NULL,
      total_racks INTEGER NOT NULL,
      status TEXT NOT NULL,
      theme_color TEXT NOT NULL,
      alert_level TEXT NOT NULL
    );

    CREATE TABLE zones (
      id TEXT PRIMARY KEY,
      dc_id TEXT NOT NULL,
      name TEXT NOT NULL,
      rack_count INTEGER NOT NULL,
      total_power_kw REAL NOT NULL,
      avg_temperature_c REAL NOT NULL,
      status TEXT NOT NULL
    );

    CREATE TABLE racks (
      id TEXT PRIMARY KEY,
      dc_id TEXT NOT NULL,
      zone_id TEXT NOT NULL,
      status TEXT NOT NULL,
      power_kw REAL NOT NULL,
      max_capacity_kw REAL NOT NULL,
      temperature_c REAL NOT NULL,
      target_temperature_c REAL NOT NULL,
      cpu_utilization REAL NOT NULL,
      gpu_utilization REAL NOT NULL,
      memory_utilization REAL NOT NULL,
      active_workload_count INTEGER NOT NULL,
      server_count INTEGER NOT NULL
    );

    CREATE TABLE cooling_units (
      id TEXT PRIMARY KEY,
      dc_id TEXT NOT NULL,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      power_kw REAL NOT NULL,
      fan_speed_percent INTEGER NOT NULL,
      cooling_output_kw REAL NOT NULL,
      efficiency_cop REAL NOT NULL,
      setpoint_c REAL NOT NULL,
      status TEXT NOT NULL,
      zone_id TEXT NOT NULL
    );

    CREATE TABLE workloads (
      id TEXT PRIMARY KEY,
      dc_id TEXT NOT NULL,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      rack_id TEXT NOT NULL,
      server_id TEXT NOT NULL,
      cpu_utilization_percent INTEGER NOT NULL,
      gpu_utilization_percent INTEGER NOT NULL,
      power_kw REAL NOT NULL,
      cumulative_energy_kwh REAL NOT NULL,
      start_time TEXT NOT NULL,
      estimated_remaining_minutes INTEGER NOT NULL,
      priority TEXT NOT NULL,
      status TEXT NOT NULL,
      suggested_rack_id TEXT,
      potential_saving_percent REAL
    );

    CREATE TABLE anomalies (
      id TEXT PRIMARY KEY,
      dc_id TEXT NOT NULL,
      timestamp TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      entity_name TEXT NOT NULL,
      type TEXT NOT NULL,
      observed_value TEXT NOT NULL,
      expected_range TEXT NOT NULL,
      anomaly_score REAL NOT NULL,
      severity TEXT NOT NULL,
      status TEXT NOT NULL,
      probable_cause TEXT NOT NULL
    );

    CREATE TABLE ml_models (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      task TEXT NOT NULL,
      algorithm TEXT NOT NULL,
      version TEXT NOT NULL,
      status TEXT NOT NULL,
      mae REAL NOT NULL,
      rmse REAL NOT NULL,
      mape_percent REAL NOT NULL,
      r2_score REAL NOT NULL,
      training_date TEXT NOT NULL,
      description TEXT NOT NULL
    );
  `);

  // Seed Data Centers
  db.run(`
    INSERT INTO data_centers VALUES 
    ('dc-1', 'Chennai DC-01', 'Siruseri IT Park, Chennai, India', 1200.0, 46, 48, 'Operational', 'emerald', 'normal'),
    ('dc-2', 'Mumbai DC-02', 'Navi Mumbai Data Hub, Mumbai, India', 1800.0, 58, 60, 'Critical Stress', 'red', 'critical'),
    ('dc-3', 'Bengaluru DC-03', 'Whitefield Cyber Park, Bengaluru, India', 950.0, 34, 36, 'Operational', 'teal', 'normal');
  `);

  // Seed Zones for Chennai (dc-1)
  db.run(`
    INSERT INTO zones VALUES 
    ('za-1', 'dc-1', 'Zone A - General Compute', 12, 240.0, 24.5, 'Normal'),
    ('zb-1', 'dc-1', 'Zone B - GPU AI Clusters', 12, 380.0, 31.2, 'Warning'),
    ('zc-1', 'dc-1', 'Zone C - DB & Storage', 12, 195.0, 26.0, 'Normal'),
    ('zd-1', 'dc-1', 'Zone D - High Density Liquid', 12, 227.0, 23.8, 'Normal');
  `);

  // Seed Zones for Mumbai (dc-2) - High Thermal Load
  db.run(`
    INSERT INTO zones VALUES 
    ('za-2', 'dc-2', 'Zone A - High Density AI GPUs', 15, 520.0, 36.8, 'Critical'),
    ('zb-2', 'dc-2', 'Zone B - LLM Training Cluster', 15, 610.0, 38.4, 'Critical'),
    ('zc-2', 'dc-2', 'Zone C - Enterprise Core', 15, 290.0, 29.5, 'Warning'),
    ('zd-2', 'dc-2', 'Zone D - Storage Matrix', 15, 240.0, 27.1, 'Normal');
  `);

  // Seed Zones for Bengaluru (dc-3)
  db.run(`
    INSERT INTO zones VALUES 
    ('za-3', 'dc-3', 'Zone A - Microservices & APIs', 12, 180.0, 23.1, 'Normal'),
    ('zb-3', 'dc-3', 'Zone B - Analytics Engine', 12, 290.0, 25.4, 'Normal'),
    ('zc-3', 'dc-3', 'Zone C - Backup & Recovery', 12, 140.0, 22.8, 'Normal');
  `);

  // Seed Racks for Chennai (dc-1)
  for (let i = 1; i <= 48; i++) {
    const rackId = `R${i < 10 ? '0' + i : i}`;
    const zoneId = i <= 12 ? 'za-1' : i <= 24 ? 'zb-1' : i <= 36 ? 'zc-1' : 'zd-1';
    let status = 'Healthy';
    let tempC = Math.floor(22 + Math.random() * 8);
    let powerKw = Number((12 + Math.random() * 8).toFixed(1));
    let gpu = Math.floor(20 + Math.random() * 40);

    if (rackId === 'R17') {
      status = 'Warning';
      tempC = 72.4;
      powerKw = 23.8;
      gpu = 95;
    } else if (rackId === 'R14') {
      status = 'Critical';
      tempC = 74.1;
      powerKw = 25.2;
      gpu = 98;
    }

    db.run(`INSERT INTO racks VALUES ('${rackId}', 'dc-1', '${zoneId}', '${status}', ${powerKw}, 28.0, ${tempC}, 24.0, ${Math.floor(40 + Math.random() * 40)}, ${gpu}, 65, 3, 8);`);
  }

  // Seed Racks for Mumbai (dc-2) - RED WARNING STATE
  for (let i = 1; i <= 60; i++) {
    const rackId = `M${i < 10 ? '0' + i : i}`;
    const zoneId = i <= 15 ? 'za-2' : i <= 30 ? 'zb-2' : i <= 45 ? 'zc-2' : 'zd-2';
    let status = 'Healthy';
    let tempC = Math.floor(28 + Math.random() * 12);
    let powerKw = Number((18 + Math.random() * 10).toFixed(1));
    let gpu = Math.floor(60 + Math.random() * 38);

    if (i % 4 === 0) {
      status = 'Critical';
      tempC = 78.5;
      powerKw = 27.6;
      gpu = 99;
    } else if (i % 3 === 0) {
      status = 'Warning';
      tempC = 69.2;
      powerKw = 24.1;
      gpu = 88;
    }

    db.run(`INSERT INTO racks VALUES ('${rackId}', 'dc-2', '${zoneId}', '${status}', ${powerKw}, 30.0, ${tempC}, 24.0, ${Math.floor(60 + Math.random() * 35)}, ${gpu}, 82, 5, 8);`);
  }

  // Seed Racks for Bengaluru (dc-3)
  for (let i = 1; i <= 36; i++) {
    const rackId = `B${i < 10 ? '0' + i : i}`;
    const zoneId = i <= 12 ? 'za-3' : i <= 24 ? 'zb-3' : 'zc-3';
    let status = 'Healthy';
    let tempC = Math.floor(21 + Math.random() * 6);
    let powerKw = Number((10 + Math.random() * 6).toFixed(1));
    let gpu = Math.floor(15 + Math.random() * 30);

    db.run(`INSERT INTO racks VALUES ('${rackId}', 'dc-3', '${zoneId}', '${status}', ${powerKw}, 25.0, ${tempC}, 23.0, ${Math.floor(35 + Math.random() * 35)}, ${gpu}, 50, 2, 8);`);
  }

  // Seed Cooling Units
  db.run(`
    INSERT INTO cooling_units VALUES 
    ('CRAC-01', 'dc-1', 'Precision CRAC Unit 01', 'CRAC', 38.5, 85, 140.0, 3.64, 22.0, 'Healthy', 'za-1'),
    ('CRAC-02', 'dc-1', 'Precision CRAC Unit 02', 'CRAC', 42.1, 92, 155.0, 3.68, 21.0, 'Healthy', 'zb-1'),
    ('CRAC-03', 'dc-1', 'Precision CRAC Unit 03', 'CRAC', 43.8, 95, 138.0, 3.15, 23.0, 'Warning', 'zb-1'),
    ('CRAC-04', 'dc-1', 'In-Row Liquid Chiller 01', 'Liquid Cooling', 24.0, 70, 190.0, 4.80, 19.5, 'Healthy', 'zd-1'),
    ('CRAC-M01', 'dc-2', 'Mumbai High-Cap Chiller 01', 'Chiller', 68.2, 98, 220.0, 2.85, 20.0, 'Critical', 'za-2'),
    ('CRAC-M02', 'dc-2', 'Mumbai Liquid Cool Tower 02', 'Liquid Cooling', 59.4, 95, 240.0, 3.40, 20.5, 'Warning', 'zb-2'),
    ('CRAC-B01', 'dc-3', 'Bengaluru Eco Chiller 01', 'Chiller', 28.1, 65, 130.0, 4.20, 22.5, 'Healthy', 'za-3');
  `);

  // Seed Workloads
  db.run(`
    INSERT INTO workloads VALUES 
    ('J-182', 'dc-1', 'Llama-3-70B Fine-Tuning Batch', 'LLM Training', 'R17', 'SRV-R17-02', 88, 95, 23.8, 142.5, '12:30 UTC', 45, 'Critical', 'Running', 'R08', 8.3),
    ('J-204', 'dc-1', 'Realtime Sensor Anomaly Stream', 'Analytics', 'R04', 'SRV-R04-01', 74, 45, 14.2, 88.0, '08:00 UTC', 120, 'High', 'Running', NULL, NULL),
    ('J-M88', 'dc-2', 'DeepSeek-V3 671B Master Training', 'LLM Training', 'M04', 'SRV-M04-01', 98, 99, 29.4, 380.0, '01:00 UTC', 360, 'Critical', 'Running', 'M12', 14.2),
    ('J-M92', 'dc-2', 'Mumbai Thermal CFD Simulation', 'AI Inference', 'M12', 'SRV-M12-03', 92, 96, 26.8, 210.0, '04:15 UTC', 180, 'High', 'Running', 'M18', 11.5),
    ('J-B12', 'dc-3', 'Bengaluru Customer Analytics', 'Analytics', 'B02', 'SRV-B02-01', 45, 20, 9.8, 42.0, '10:00 UTC', 90, 'Medium', 'Running', NULL, NULL);
  `);

  // Seed Anomalies
  db.run(`
    INSERT INTO anomalies VALUES 
    ('ANM-204', 'dc-1', '14:48 UTC', 'CRAC-03', 'Precision CRAC Unit 03', 'Cooling anomaly', '43.8 kW', '32-38 kW', 0.89, 'critical', 'Critical', 'Compressor valve degradation under thermal load'),
    ('ANM-M01', 'dc-2', '18:12 UTC', 'M04', 'Rack M04 (High GPU Cluster)', 'Thermal anomaly', '78.5°C', '45-65°C', 0.96, 'critical', 'Critical', 'Extreme GPU thermal throttling and fan failure'),
    ('ANM-M02', 'dc-2', '18:30 UTC', 'CRAC-M01', 'Mumbai Chiller 01', 'Power anomaly', '68.2 kW', '40-50 kW', 0.92, 'critical', 'Critical', 'Cooling pump motor overload in Zone A');
  `);

  // Seed ML Models
  db.run(`
    INSERT INTO ml_models VALUES 
    ('mdl-xgb-01', 'XGBoost Energy Forecaster', 'Energy Forecasting', 'Gradient Boosted Trees (XGBoost)', 'v1.4.2', 'Active', 18.4, 24.2, 2.1, 0.948, '2026-07-15', 'Main operational forecasting model predicting facility-wide power demand up to 24 hours ahead.'),
    ('mdl-rf-02', 'Random Forest Thermal Predictor', 'Thermal Prediction', 'Random Forest Regressor (100 Trees)', 'v2.1.0', 'Active', 1.2, 1.8, 1.8, 0.920, '2026-07-10', 'Predicts rack-level hotspot emergence 30 minutes in advance to prevent thermal throttling.'),
    ('mdl-if-03', 'Isolation Forest Anomaly Detector', 'Anomaly Detection', 'Isolation Forest (Contamination 0.05)', 'v1.2.0', 'Active', 0.0, 0.0, 0.0, 0.965, '2026-07-18', 'Unsupervised anomaly detector flagging hardware malfunctions and power spikes.'),
    ('mdl-dqn-04', 'Deep Q-Network Cooling Optimizer', 'Cooling Optimization', 'Deep Q-Learning (DQN) with Thermal Constraints', 'v0.9.4', 'Staging', 8.5, 11.2, 3.4, 0.898, '2026-07-20', 'Reinforcement learning agent recommending energy-minimal cooling setpoints.');
  `);

  return db;
  } catch (err) {
    console.warn("SQLite WASM initialization failed, falling back to mock data:", err);
    return null;
  }
};
