import sys
import os
import math
import random
import datetime

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from sqlalchemy.orm import Session
from backend.app.database.session import SessionLocal, engine, Base
from backend.app.database.models.entities import (
    DataCenter, Zone, Rack, Server, Telemetry, Workload,
    AnomalyRecord, PredictionRecord, OptimizationRun,
    ModelRegistry, CoolingUnit, SustainabilityRecord
)
from backend.app.core.logging import logger


def generate_telemetry_point(timestamp, rack_id, dc_id, is_anomaly=False):
    """Physics-based telemetry generation from DataCenterSimulator."""
    hour = timestamp.hour + timestamp.minute / 60.0
    diurnal = 0.5 + 0.4 * math.sin((hour - 6) * math.pi / 12) if 6 <= hour <= 18 else 0.3 + 0.1 * math.sin(hour * math.pi / 12)

    is_gpu_rack = rack_id in ["R014", "R017", "M004", "M008", "M012", "R015", "R016", "R018"]
    if is_gpu_rack:
        gpu_util = min(99.0, max(20.0, diurnal * 95.0 + random.uniform(-10, 10)))
        cpu_util = min(95.0, max(30.0, diurnal * 80.0 + random.uniform(-8, 8)))
    else:
        gpu_util = min(60.0, max(5.0, diurnal * 40.0 + random.uniform(-5, 5)))
        cpu_util = min(85.0, max(15.0, diurnal * 65.0 + random.uniform(-10, 10)))

    memory_util = min(95.0, max(25.0, (cpu_util + gpu_util) / 2.0 + random.uniform(-5, 5)))
    rack_power = 8.0 + (cpu_util / 100.0) * 8.0 + (gpu_util / 100.0) * 14.0

    if dc_id == "dc-02":
        rack_power *= 1.3
        gpu_util = min(99.0, gpu_util * 1.15)

    fan_speed = min(98.0, max(50.0, 55.0 + (rack_power / 30.0) * 40.0 + random.uniform(-3, 3)))
    temp_c = 22.0 + (rack_power * 1.8) - (fan_speed * 0.12) + random.uniform(-1.0, 1.0)
    cooling_power = rack_power * (0.18 + (temp_c / 100.0) * 0.15)

    if is_anomaly:
        if dc_id == "dc-02":
            temp_c = random.uniform(75.5, 82.0)
            rack_power = random.uniform(26.0, 29.8)
            gpu_util = 99.0
        else:
            temp_c = random.uniform(72.5, 76.0)
            rack_power = random.uniform(23.5, 26.0)

    return {
        "cpu_utilization": round(cpu_util, 1),
        "gpu_utilization": round(gpu_util, 1),
        "memory_utilization": round(memory_util, 1),
        "power_kw": round(rack_power, 2),
        "temperature_c": round(temp_c, 1),
        "humidity": round(45.0 + random.uniform(-5, 5), 1),
        "fan_speed_percent": round(fan_speed, 1),
        "cooling_power_kw": round(cooling_power, 2),
        "network_mbps": round(random.uniform(500, 4500), 1),
        "ambient_temperature_c": round(24.0 + random.uniform(-2.0, 3.0), 1),
    }


def seed():
    # Delete existing DB file and recreate
    db_path = os.path.join(os.path.dirname(__file__), "..", "aura_energy.db")
    if os.path.exists(db_path):
        os.remove(db_path)
        logger.info("Removed old aura_energy.db")

    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    random.seed(42)

    logger.info("=== SEEDING DATABASE (Full Production Data) ===")

    # ─── 1. DATA CENTERS ───
    dcs = [
        DataCenter(id="dc-01", name="Chennai DC-01", location="Siruseri IT Park, Chennai, India",
                   total_capacity_kw=3200, cooling_capacity_kw=1200, status="Operational"),
        DataCenter(id="dc-02", name="Mumbai DC-02", location="Navi Mumbai Data Hub, Mumbai, India",
                   total_capacity_kw=4500, cooling_capacity_kw=1800, status="Critical Stress"),
        DataCenter(id="dc-03", name="Bengaluru DC-03", location="Whitefield Cyber Park, Bengaluru, India",
                   total_capacity_kw=2800, cooling_capacity_kw=1000, status="Operational"),
    ]
    db.add_all(dcs)
    db.commit()
    logger.info(f"  ✓ {len(dcs)} Data Centers")

    # ─── 2. ZONES ───
    zones = [
        Zone(id="za-01", datacenter_id="dc-01", name="Zone A - General Compute", description="High-density general purpose compute racks"),
        Zone(id="zb-01", datacenter_id="dc-01", name="Zone B - GPU AI Clusters", description="NVIDIA H100 GPU training clusters"),
        Zone(id="zc-01", datacenter_id="dc-01", name="Zone C - DB & Storage", description="Database and distributed storage"),
        Zone(id="zd-01", datacenter_id="dc-01", name="Zone D - High Density Liquid", description="Liquid-cooled high performance racks"),

        Zone(id="za-02", datacenter_id="dc-02", name="Zone A - High Density AI GPUs", description="Critical GPU cluster under thermal stress", status="Critical"),
        Zone(id="zb-02", datacenter_id="dc-02", name="Zone B - LLM Training Cluster", description="Large language model training zone", status="Critical"),
        Zone(id="zc-02", datacenter_id="dc-02", name="Zone C - Enterprise Core", description="Enterprise application servers", status="Warning"),
        Zone(id="zd-02", datacenter_id="dc-02", name="Zone D - Storage Matrix", description="High-capacity storage arrays"),

        Zone(id="za-03", datacenter_id="dc-03", name="Zone A - Microservices & APIs", description="Containerized microservices workloads"),
        Zone(id="zb-03", datacenter_id="dc-03", name="Zone B - Analytics Engine", description="Data analytics and ML inference"),
        Zone(id="zc-03", datacenter_id="dc-03", name="Zone C - Backup & Recovery", description="Disaster recovery and cold storage"),
    ]
    db.add_all(zones)
    db.commit()
    logger.info(f"  ✓ {len(zones)} Zones")

    # ─── 3. RACKS & SERVERS ───
    dc_zone_map = {
        "dc-01": [("za-01", 12), ("zb-01", 12), ("zc-01", 12), ("zd-01", 12)],
        "dc-02": [("za-02", 15), ("zb-02", 15), ("zc-02", 15), ("zd-02", 15)],
        "dc-03": [("za-03", 12), ("zb-03", 12), ("zc-03", 12)],
    }
    prefixes = {"dc-01": "R", "dc-02": "M", "dc-03": "B"}
    anomaly_racks = {"R014", "R017", "M004", "M008", "M012"}

    all_racks = []
    all_servers = []

    for dc_id, zone_list in dc_zone_map.items():
        prefix = prefixes[dc_id]
        rack_num = 1
        for zone_id, count in zone_list:
            for i in range(count):
                rack_id = f"{prefix}{rack_num:03d}"
                is_mumbai = dc_id == "dc-02"

                status = "Healthy"
                if rack_id in anomaly_racks:
                    status = "Critical"
                elif is_mumbai and i % 3 == 0 and rack_id not in anomaly_racks:
                    status = "Warning"

                rack = Rack(
                    id=rack_id,
                    zone_id=zone_id,
                    datacenter_id=dc_id,
                    name=f"Rack {rack_num}",
                    status=status,
                    max_power_kw=35.0 if is_mumbai else 28.0 if dc_id == "dc-01" else 25.0,
                    max_temperature_c=80.0 if is_mumbai else 75.0
                )
                all_racks.append(rack)

                for j in range(8):
                    srv = Server(
                        id=f"SRV-{rack_id}-{j+1:02d}",
                        rack_id=rack_id,
                        hostname=f"host-{dc_id}-{rack_id.lower()}-s{j+1}",
                        status=status,
                        gpu_model="NVIDIA H100 SXM" if zone_id in ["zb-01", "za-02", "zb-02"] else "NVIDIA A100",
                        gpu_count=8 if zone_id in ["zb-01", "za-02", "zb-02"] else 4
                    )
                    all_servers.append(srv)

                rack_num += 1

    db.add_all(all_racks)
    db.commit()
    db.add_all(all_servers)
    db.commit()
    logger.info(f"  ✓ {len(all_racks)} Racks, {len(all_servers)} Servers")

    # ─── 4. TELEMETRY (24 hours, every 30 min per rack) ───
    now = datetime.datetime.utcnow().replace(minute=0, second=0, microsecond=0)
    telemetry_batch = []

    for rack in all_racks:
        is_anomaly = rack.id in anomaly_racks
        for hours_ago in range(48):  # 48 half-hour slots = 24 hours
            ts = now - datetime.timedelta(minutes=30 * hours_ago)
            point = generate_telemetry_point(ts, rack.id, rack.datacenter_id, is_anomaly)

            t = Telemetry(
                timestamp=ts,
                datacenter_id=rack.datacenter_id,
                zone_id=rack.zone_id,
                rack_id=rack.id,
                server_id=None,
                **point
            )
            telemetry_batch.append(t)

    db.bulk_save_objects(telemetry_batch)
    db.commit()
    logger.info(f"  ✓ {len(telemetry_batch)} Telemetry records (24h × {len(all_racks)} racks)")

    # ─── 5. COOLING UNITS ───
    cooling_units = [
        CoolingUnit(id="CRAC-01", datacenter_id="dc-01", zone_id="za-01", name="Precision CRAC Unit 01", unit_type="CRAC", power_kw=38.5, fan_speed_percent=85, cooling_output_kw=140.0, efficiency_cop=3.64, setpoint_c=22.0, status="Healthy"),
        CoolingUnit(id="CRAC-02", datacenter_id="dc-01", zone_id="zb-01", name="Precision CRAC Unit 02", unit_type="CRAC", power_kw=42.1, fan_speed_percent=92, cooling_output_kw=155.0, efficiency_cop=3.68, setpoint_c=21.0, status="Healthy"),
        CoolingUnit(id="CRAC-03", datacenter_id="dc-01", zone_id="zb-01", name="Precision CRAC Unit 03", unit_type="CRAC", power_kw=43.8, fan_speed_percent=95, cooling_output_kw=138.0, efficiency_cop=3.15, setpoint_c=23.0, status="Warning"),
        CoolingUnit(id="CRAC-04", datacenter_id="dc-01", zone_id="zd-01", name="In-Row Liquid Chiller 01", unit_type="Liquid Cooling", power_kw=24.0, fan_speed_percent=70, cooling_output_kw=190.0, efficiency_cop=4.80, setpoint_c=19.5, status="Healthy"),
        CoolingUnit(id="CRAC-05", datacenter_id="dc-01", zone_id="zc-01", name="Precision CRAC Unit 04", unit_type="CRAC", power_kw=35.2, fan_speed_percent=78, cooling_output_kw=128.0, efficiency_cop=3.64, setpoint_c=22.5, status="Healthy"),

        CoolingUnit(id="CRAC-M01", datacenter_id="dc-02", zone_id="za-02", name="Mumbai High-Cap Chiller 01", unit_type="Chiller", power_kw=68.2, fan_speed_percent=98, cooling_output_kw=220.0, efficiency_cop=2.85, setpoint_c=20.0, status="Critical"),
        CoolingUnit(id="CRAC-M02", datacenter_id="dc-02", zone_id="zb-02", name="Mumbai Liquid Cool Tower 02", unit_type="Liquid Cooling", power_kw=59.4, fan_speed_percent=95, cooling_output_kw=240.0, efficiency_cop=3.40, setpoint_c=20.5, status="Warning"),
        CoolingUnit(id="CRAC-M03", datacenter_id="dc-02", zone_id="zc-02", name="Mumbai CRAC Unit 03", unit_type="CRAC", power_kw=48.6, fan_speed_percent=88, cooling_output_kw=165.0, efficiency_cop=3.39, setpoint_c=21.0, status="Warning"),
        CoolingUnit(id="CRAC-M04", datacenter_id="dc-02", zone_id="zd-02", name="Mumbai Storage Cooler 04", unit_type="CRAC", power_kw=32.8, fan_speed_percent=72, cooling_output_kw=120.0, efficiency_cop=3.66, setpoint_c=22.0, status="Healthy"),

        CoolingUnit(id="CRAC-B01", datacenter_id="dc-03", zone_id="za-03", name="Bengaluru Eco Chiller 01", unit_type="Chiller", power_kw=28.1, fan_speed_percent=65, cooling_output_kw=130.0, efficiency_cop=4.20, setpoint_c=22.5, status="Healthy"),
        CoolingUnit(id="CRAC-B02", datacenter_id="dc-03", zone_id="zb-03", name="Bengaluru CRAC Unit 02", unit_type="CRAC", power_kw=31.5, fan_speed_percent=70, cooling_output_kw=125.0, efficiency_cop=3.97, setpoint_c=22.0, status="Healthy"),
        CoolingUnit(id="CRAC-B03", datacenter_id="dc-03", zone_id="zc-03", name="Bengaluru Backup Cooler 03", unit_type="CRAC", power_kw=22.4, fan_speed_percent=55, cooling_output_kw=95.0, efficiency_cop=4.24, setpoint_c=23.0, status="Healthy"),
    ]
    db.add_all(cooling_units)
    db.commit()
    logger.info(f"  ✓ {len(cooling_units)} Cooling Units")

    # ─── 6. WORKLOADS ───
    workloads = [
        Workload(id="J-182", job_id="J-182", datacenter_id="dc-01", rack_id="R017", server_id="SRV-R017-02",
                 name="Llama-3-70B Fine-Tuning Batch", workload_type="LLM Training", priority="Critical",
                 cpu_requirement=88, gpu_requirement=95, power_kw=23.8,
                 start_time=now - datetime.timedelta(hours=6), estimated_end_time=now + datetime.timedelta(minutes=45), status="Running"),
        Workload(id="J-204", job_id="J-204", datacenter_id="dc-01", rack_id="R004", server_id="SRV-R004-01",
                 name="Realtime Sensor Anomaly Stream", workload_type="Analytics", priority="High",
                 cpu_requirement=74, gpu_requirement=45, power_kw=14.2,
                 start_time=now - datetime.timedelta(hours=10), estimated_end_time=now + datetime.timedelta(hours=2), status="Running"),
        Workload(id="J-215", job_id="J-215", datacenter_id="dc-01", rack_id="R028", server_id="SRV-R028-05",
                 name="PostgreSQL Replica Sync", workload_type="Database", priority="Medium",
                 cpu_requirement=55, gpu_requirement=0, power_kw=11.5,
                 start_time=now - datetime.timedelta(hours=3), estimated_end_time=now + datetime.timedelta(hours=1), status="Running"),

        Workload(id="J-M88", job_id="J-M88", datacenter_id="dc-02", rack_id="M004", server_id="SRV-M004-01",
                 name="DeepSeek-V3 671B Master Training", workload_type="LLM Training", priority="Critical",
                 cpu_requirement=98, gpu_requirement=99, power_kw=29.4,
                 start_time=now - datetime.timedelta(hours=18), estimated_end_time=now + datetime.timedelta(hours=6), status="Running"),
        Workload(id="J-M92", job_id="J-M92", datacenter_id="dc-02", rack_id="M012", server_id="SRV-M012-03",
                 name="Mumbai Thermal CFD Simulation", workload_type="AI Inference", priority="High",
                 cpu_requirement=92, gpu_requirement=96, power_kw=26.8,
                 start_time=now - datetime.timedelta(hours=8), estimated_end_time=now + datetime.timedelta(hours=3), status="Running"),
        Workload(id="J-M95", job_id="J-M95", datacenter_id="dc-02", rack_id="M020", server_id="SRV-M020-02",
                 name="Enterprise SAP Batch Processing", workload_type="Batch", priority="Medium",
                 cpu_requirement=68, gpu_requirement=10, power_kw=16.2,
                 start_time=now - datetime.timedelta(hours=2), estimated_end_time=now + datetime.timedelta(hours=4), status="Running"),

        Workload(id="J-B12", job_id="J-B12", datacenter_id="dc-03", rack_id="B002", server_id="SRV-B002-01",
                 name="Bengaluru Customer Analytics", workload_type="Analytics", priority="Medium",
                 cpu_requirement=45, gpu_requirement=20, power_kw=9.8,
                 start_time=now - datetime.timedelta(hours=4), estimated_end_time=now + datetime.timedelta(hours=1, minutes=30), status="Running"),
        Workload(id="J-B18", job_id="J-B18", datacenter_id="dc-03", rack_id="B015", server_id="SRV-B015-04",
                 name="ML Inference Pipeline v2", workload_type="AI Inference", priority="High",
                 cpu_requirement=62, gpu_requirement=78, power_kw=15.4,
                 start_time=now - datetime.timedelta(hours=1), estimated_end_time=now + datetime.timedelta(hours=5), status="Running"),
    ]
    db.add_all(workloads)
    db.commit()
    logger.info(f"  ✓ {len(workloads)} Workloads")

    # ─── 7. ANOMALIES ───
    anomalies = [
        AnomalyRecord(id="ANM-204", datacenter_id="dc-01", entity_type="COOLING_UNIT", entity_id="CRAC-03",
                       entity_name="Precision CRAC Unit 03", anomaly_type="COOLING_ANOMALY",
                       observed_value="43.8 kW", expected_min="32 kW", expected_max="38 kW",
                       anomaly_score=0.89, severity="critical", status="Open",
                       probable_cause="Compressor valve degradation under sustained thermal load",
                       timestamp=now - datetime.timedelta(hours=2)),
        AnomalyRecord(id="ANM-207", datacenter_id="dc-01", entity_type="RACK", entity_id="R017",
                       entity_name="Rack R017 (GPU Cluster)", anomaly_type="THERMAL_ANOMALY",
                       observed_value="72.4°C", expected_min="45°C", expected_max="65°C",
                       anomaly_score=0.91, severity="critical", status="Investigating",
                       probable_cause="GPU thermal throttling due to workload J-182 saturation",
                       timestamp=now - datetime.timedelta(hours=1, minutes=30)),

        AnomalyRecord(id="ANM-M01", datacenter_id="dc-02", entity_type="RACK", entity_id="M004",
                       entity_name="Rack M04 (High GPU Cluster)", anomaly_type="THERMAL_ANOMALY",
                       observed_value="78.5°C", expected_min="45°C", expected_max="65°C",
                       anomaly_score=0.96, severity="critical", status="Critical",
                       probable_cause="Extreme GPU thermal throttling and fan failure on DeepSeek training",
                       timestamp=now - datetime.timedelta(minutes=45)),
        AnomalyRecord(id="ANM-M02", datacenter_id="dc-02", entity_type="COOLING_UNIT", entity_id="CRAC-M01",
                       entity_name="Mumbai High-Cap Chiller 01", anomaly_type="POWER_ANOMALY",
                       observed_value="68.2 kW", expected_min="40 kW", expected_max="50 kW",
                       anomaly_score=0.92, severity="critical", status="Critical",
                       probable_cause="Cooling pump motor overload in Zone A due to GPU thermal cascade",
                       timestamp=now - datetime.timedelta(minutes=30)),
        AnomalyRecord(id="ANM-M03", datacenter_id="dc-02", entity_type="RACK", entity_id="M008",
                       entity_name="Rack M08 (LLM Training)", anomaly_type="THERMAL_ANOMALY",
                       observed_value="76.2°C", expected_min="45°C", expected_max="65°C",
                       anomaly_score=0.88, severity="warning", status="Open",
                       probable_cause="Adjacent rack M04 heat bleed affecting Zone A airflow",
                       timestamp=now - datetime.timedelta(hours=1)),
    ]
    db.add_all(anomalies)
    db.commit()
    logger.info(f"  ✓ {len(anomalies)} Anomaly Records")

    # ─── 8. PREDICTION RECORDS ───
    predictions = []
    for offset_min in [10, 20, 30, 60, 120]:
        for rack_id, dc_id, pred_type in [("R017", "dc-01", "THERMAL"), ("M004", "dc-02", "THERMAL"), ("M008", "dc-02", "THERMAL")]:
            base_temp = 72.4 if rack_id == "R017" else 78.5 if rack_id == "M004" else 76.2
            predicted = base_temp + offset_min * 0.08
            predictions.append(PredictionRecord(
                id=f"PRED-{rack_id}-T{offset_min}", prediction_type=pred_type,
                entity_type="RACK", entity_id=rack_id,
                target_timestamp=now + datetime.timedelta(minutes=offset_min),
                predicted_value=round(predicted, 1),
                lower_bound=round(predicted - 1.5, 1), upper_bound=round(predicted + 1.5, 1),
                confidence=0.94 if offset_min <= 30 else 0.88,
                model_name="Random Forest Thermal Predictor", model_version="v2.1.0"
            ))

    # Energy predictions (facility-wide)
    for dc_id, base_power in [("dc-01", 842), ("dc-02", 1680), ("dc-03", 610)]:
        for hour_offset in range(1, 7):
            ts = now + datetime.timedelta(hours=hour_offset)
            predicted = base_power + random.uniform(-40, 60)
            predictions.append(PredictionRecord(
                id=f"PRED-{dc_id}-E{hour_offset}", prediction_type="ENERGY",
                entity_type="FACILITY", entity_id=dc_id,
                target_timestamp=ts,
                predicted_value=round(predicted, 1),
                lower_bound=round(predicted - 25, 1), upper_bound=round(predicted + 25, 1),
                confidence=0.95 - hour_offset * 0.01,
                model_name="XGBoost Energy Forecaster", model_version="v1.4.2"
            ))

    db.add_all(predictions)
    db.commit()
    logger.info(f"  ✓ {len(predictions)} Prediction Records")

    # ─── 9. SUSTAINABILITY RECORDS (per DC, last 7 days) ───
    sustainability = []
    dc_sustainability_params = {
        "dc-01": {"energy_base": 18420, "co2_base": 7.2, "renewable": 38.5, "water_base": 14200, "saved_base": 1120, "carbon_avoided": 1.4, "pue": 1.24, "wue": 0.38},
        "dc-02": {"energy_base": 23025, "co2_base": 9.0, "renewable": 45.2, "water_base": 17750, "saved_base": 1400, "carbon_avoided": 1.75, "pue": 1.42, "wue": 0.52},
        "dc-03": {"energy_base": 15657, "co2_base": 6.1, "renewable": 28.5, "water_base": 12070, "saved_base": 952, "carbon_avoided": 1.19, "pue": 1.18, "wue": 0.31},
    }
    for dc_id, params in dc_sustainability_params.items():
        for days_ago in range(7):
            date_str = (now - datetime.timedelta(days=days_ago)).strftime("%Y-%m-%d")
            jitter = 1.0 + random.uniform(-0.05, 0.05)
            sustainability.append(SustainabilityRecord(
                datacenter_id=dc_id, recorded_date=date_str,
                total_energy_kwh=round(params["energy_base"] * jitter),
                estimated_co2_tons=round(params["co2_base"] * jitter, 1),
                renewable_energy_percent=round(params["renewable"] + random.uniform(-2, 2), 1),
                grid_energy_percent=round(100 - params["renewable"] + random.uniform(-2, 2), 1),
                water_consumption_liters=round(params["water_base"] * jitter),
                optimized_energy_saved_kwh=round(params["saved_base"] * jitter),
                carbon_avoided_tons=round(params["carbon_avoided"] * jitter, 2),
                pue=round(params["pue"] + random.uniform(-0.03, 0.03), 2),
                wue=round(params["wue"] + random.uniform(-0.02, 0.02), 2),
            ))

    db.add_all(sustainability)
    db.commit()
    logger.info(f"  ✓ {len(sustainability)} Sustainability Records")

    # ─── 10. MODEL REGISTRY ───
    models = [
        ModelRegistry(id="mdl-xgb-01", model_name="XGBoost Energy Forecaster", model_type="ENERGY_FORECASTER",
                      model_version="v1.4.2", artifact_path="ml/artifacts/xgboost_energy_model.pkl",
                      training_date="2026-07-15", status="Active",
                      metrics_json={"mae": 18.4, "rmse": 24.2, "mape": 2.1, "r2": 0.948},
                      features_json=["GPU_Load", "CPU_Load", "Power_kW", "CRAC_FanSpeed", "Ambient_Temp", "Hour_of_Day", "Day_of_Week"]),
        ModelRegistry(id="mdl-rf-02", model_name="Random Forest Thermal Predictor", model_type="THERMAL_PREDICTOR",
                      model_version="v2.1.0", artifact_path="ml/artifacts/rf_thermal_model.pkl",
                      training_date="2026-07-10", status="Active",
                      metrics_json={"mae": 1.2, "rmse": 1.8, "mape": 1.8, "r2": 0.920},
                      features_json=["Rack_Power_kW", "GPU_Util", "Fan_Speed", "Cooling_Output_kW", "Adjacent_Rack_Temp"]),
        ModelRegistry(id="mdl-if-03", model_name="Isolation Forest Anomaly Detector", model_type="ANOMALY_DETECTOR",
                      model_version="v1.2.0", artifact_path="ml/artifacts/isolation_forest_model.pkl",
                      training_date="2026-07-18", status="Active",
                      metrics_json={"precision": 0.92, "recall": 0.88, "f1": 0.90, "r2": 0.965},
                      features_json=["Power_kW", "Temperature_C", "GPU_Util", "Fan_Speed", "Cooling_Power_kW"]),
        ModelRegistry(id="mdl-dqn-04", model_name="Deep Q-Network Cooling Optimizer", model_type="COOLING_OPTIMIZER",
                      model_version="v0.9.4", artifact_path="ml/artifacts/dqn_cooling_agent.pt",
                      training_date="2026-07-20", status="Staging",
                      metrics_json={"mae": 8.5, "rmse": 11.2, "mape": 3.4, "r2": 0.898},
                      features_json=["Current_PUE", "Cooling_Power_kW", "IT_Load_kW", "Ambient_Temp", "Setpoint_C"]),
    ]
    db.add_all(models)
    db.commit()
    logger.info(f"  ✓ {len(models)} ML Models")

    # ─── 11. OPTIMIZATION RUN ───
    opt = OptimizationRun(
        id="OPT-001", datacenter_id="dc-01",
        current_power_kw=842.0, predicted_power_kw=880.0, optimized_power_kw=766.0,
        current_pue=1.24, optimized_pue=1.18,
        estimated_energy_reduction_percent=9.0, estimated_cooling_reduction_percent=14.0, estimated_cost_reduction_percent=11.5,
        status="Completed", algorithm="SciPy Constrained Minimization",
        actions_json=[
            {"action": "Lower CRAC-02 setpoint by 1.5°C", "impact": "Reduce Zone B thermal load by 8%"},
            {"action": "Migrate J-182 from R17 to R08", "impact": "Reduce R17 power by 23.8 kW"},
            {"action": "Enable liquid cooling bypass for Zone D", "impact": "Save 12 kW cooling overhead"},
        ]
    )
    db.add(opt)
    db.commit()
    logger.info("  ✓ 1 Optimization Run")

    db.close()
    logger.info("=== DATABASE SEEDED SUCCESSFULLY ===")


if __name__ == "__main__":
    seed()
