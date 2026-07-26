import sys
import os
import datetime
import random

# Ensure root directory is on Python path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.app.database.session import Base, engine, SessionLocal
from backend.app.database.models.entities import (
    DataCenter, Zone, Rack, Server, Telemetry, Workload, AnomalyRecord, ModelRegistry
)
from simulator.generator import DataCenterSimulator

def seed_database():
    print("Initializing Database Schema...")
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()

    try:
        # Check if already seeded
        if db.query(DataCenter).count() > 0:
            print("Database already contains data center records. Skipping seeding.")
            return

        print("Seeding Data Centers...")
        dc1 = DataCenter(
            id="dc-01",
            name="Chennai DC-01",
            location="Siruseri IT Park, Chennai, India",
            timezone="Asia/Kolkata",
            status="Operational",
            total_capacity_kw=1200.0,
            cooling_capacity_kw=450.0
        )
        dc2 = DataCenter(
            id="dc-02",
            name="Mumbai DC-02",
            location="Navi Mumbai Data Hub, Mumbai, India",
            timezone="Asia/Kolkata",
            status="Critical Stress",
            total_capacity_kw=1800.0,
            cooling_capacity_kw=600.0
        )
        dc3 = DataCenter(
            id="dc-03",
            name="Bengaluru DC-03",
            location="Whitefield Cyber Park, Bengaluru, India",
            timezone="Asia/Kolkata",
            status="Operational",
            total_capacity_kw=950.0,
            cooling_capacity_kw=350.0
        )
        db.add_all([dc1, dc2, dc3])
        db.flush()

        print("Seeding Zones...")
        zones = [
            # Chennai (dc-01)
            Zone(id="za-1", datacenter_id="dc-01", name="Zone A - General Compute", status="Normal"),
            Zone(id="zb-1", datacenter_id="dc-01", name="Zone B - GPU AI Clusters", status="Warning"),
            Zone(id="zc-1", datacenter_id="dc-01", name="Zone C - DB & Storage", status="Normal"),
            Zone(id="zd-1", datacenter_id="dc-01", name="Zone D - High Density Liquid", status="Normal"),
            # Mumbai (dc-02)
            Zone(id="za-2", datacenter_id="dc-02", name="Zone A - High Density AI GPUs", status="Critical"),
            Zone(id="zb-2", datacenter_id="dc-02", name="Zone B - LLM Training Cluster", status="Critical"),
            Zone(id="zc-2", datacenter_id="dc-02", name="Zone C - Enterprise Core", status="Warning"),
            Zone(id="zd-2", datacenter_id="dc-02", name="Zone D - Storage Matrix", status="Normal"),
            # Bengaluru (dc-03)
            Zone(id="za-3", datacenter_id="dc-03", name="Zone A - Microservices & APIs", status="Normal"),
            Zone(id="zb-3", datacenter_id="dc-03", name="Zone B - Analytics Engine", status="Normal"),
            Zone(id="zc-3", datacenter_id="dc-03", name="Zone C - Backup & Recovery", status="Normal"),
        ]
        db.add_all(zones)
        db.flush()

        print("Seeding Racks & Servers...")
        # Create 48 racks for Chennai, 60 for Mumbai, 36 for Bengaluru
        facility_specs = [("dc-01", 48), ("dc-02", 60), ("dc-03", 36)]
        
        for dc_id, count in facility_specs:
            prefix = "R" if dc_id == "dc-01" else "M" if dc_id == "dc-02" else "B"
            for i in range(1, count + 1):
                rack_id = f"{prefix}{i:02d}"
                zone_num = (i % 4) + 1 if dc_id != "dc-03" else (i % 3) + 1
                zone_id = f"z{chr(96 + zone_num)}-{dc_id[-1]}"

                status = "Healthy"
                temp = round(random.uniform(22.0, 32.0), 1)
                power = round(random.uniform(12.0, 20.0), 1)

                if rack_id in ["R17", "M08"]:
                    status = "Warning"
                    temp = 69.4
                    power = 23.8
                elif rack_id in ["R14", "M04"]:
                    status = "Critical"
                    temp = 78.5 if dc_id == "dc-02" else 74.1
                    power = 27.6 if dc_id == "dc-02" else 25.2

                rack = Rack(
                    id=rack_id,
                    zone_id=zone_id,
                    datacenter_id=dc_id,
                    name=f"Rack {rack_id}",
                    status=status,
                    max_power_kw=30.0,
                    max_temperature_c=75.0
                )
                db.add(rack)

                # 8 servers per rack
                for s in range(1, 9):
                    server = Server(
                        id=f"SRV-{rack_id}-{s:02d}",
                        rack_id=rack_id,
                        hostname=f"srv-{rack_id.lower()}-{s:02d}.internal",
                        cpu_model="Intel Xeon Platinum 8480+" if s % 2 == 0 else "AMD EPYC 9654",
                        gpu_model="NVIDIA HGX H100 8-GPU" if s % 2 == 0 else "NVIDIA L40S",
                        memory_gb=512,
                        rated_power_kw=3.5,
                        status="Critical" if status == "Critical" and s == 1 else status
                    )
                    db.add(server)

        db.flush()

        print("Seeding Workloads...")
        workloads = [
            Workload(
                id="J-182", job_id="J-182", datacenter_id="dc-01", rack_id="R17", server_id="SRV-R17-02",
                name="Llama-3-70B Fine-Tuning Batch", workload_type="LLM_TRAINING", priority="Critical",
                cpu_requirement=88.0, gpu_requirement=95.0, power_kw=23.8, status="Running"
            ),
            Workload(
                id="J-204", job_id="J-204", datacenter_id="dc-01", rack_id="R04", server_id="SRV-R04-01",
                name="Realtime Sensor Anomaly Stream", workload_type="ANALYTICS", priority="High",
                cpu_requirement=74.0, gpu_requirement=45.0, power_kw=14.2, status="Running"
            ),
            Workload(
                id="J-M88", job_id="J-M88", datacenter_id="dc-02", rack_id="M04", server_id="SRV-M04-01",
                name="DeepSeek-V3 671B Master Training", workload_type="LLM_TRAINING", priority="Critical",
                cpu_requirement=98.0, gpu_requirement=99.0, power_kw=29.4, status="Running"
            ),
            Workload(
                id="J-M92", job_id="J-M92", datacenter_id="dc-02", rack_id="M12", server_id="SRV-M12-03",
                name="Mumbai Thermal CFD Simulation", workload_type="AI_INFERENCE", priority="High",
                cpu_requirement=92.0, gpu_requirement=96.0, power_kw=26.8, status="Running"
            ),
        ]
        db.add_all(workloads)

        print("Seeding Anomalies...")
        anomalies = [
            AnomalyRecord(
                id="ANM-204", datacenter_id="dc-01", entity_type="COOLING", entity_id="CRAC-03",
                entity_name="Precision CRAC Unit 03", anomaly_type="COOLING_ANOMALY",
                observed_value="43.8 kW", expected_min="32 kW", expected_max="38 kW",
                anomaly_score=0.89, severity="critical", status="Critical",
                probable_cause="Compressor valve degradation under thermal load"
            ),
            AnomalyRecord(
                id="ANM-M01", datacenter_id="dc-02", entity_type="RACK", entity_id="M04",
                entity_name="Rack M04 (High GPU Cluster)", anomaly_type="THERMAL_ANOMALY",
                observed_value="78.5°C", expected_min="45°C", expected_max="65°C",
                anomaly_score=0.96, severity="critical", status="Critical",
                probable_cause="Extreme GPU thermal throttling and fan failure"
            )
        ]
        db.add_all(anomalies)

        print("Generating 14 Days of Time-Series Telemetry...")
        sim = DataCenterSimulator()
        now = datetime.datetime.utcnow()

        telemetry_rows = []
        for day in range(14, -1, -1):
            for hr in range(0, 24):
                ts = now - datetime.timedelta(days=day, hours=hr)
                # Sample key racks
                for r_id in ["R01", "R04", "R14", "R17", "R24", "R48", "M01", "M04", "M08", "M60", "B01", "B12", "B36"]:
                    dc = "dc-02" if r_id.startswith("M") else "dc-03" if r_id.startswith("B") else "dc-01"
                    is_anom = r_id in ["R14", "M04"] and day < 2
                    p = sim.generate_telemetry_point(ts, r_id, dc, is_anomaly=is_anom)

                    telemetry_rows.append(Telemetry(
                        timestamp=p["timestamp"],
                        datacenter_id=p["datacenter_id"],
                        zone_id=p["zone_id"],
                        rack_id=p["rack_id"],
                        server_id=p["server_id"],
                        cpu_utilization=p["cpu_utilization"],
                        gpu_utilization=p["gpu_utilization"],
                        memory_utilization=p["memory_utilization"],
                        power_kw=p["power_kw"],
                        temperature_c=p["temperature_c"],
                        humidity=p["humidity"],
                        fan_speed_percent=p["fan_speed_percent"],
                        cooling_power_kw=p["cooling_power_kw"],
                        network_mbps=p["network_mbps"],
                        ambient_temperature_c=p["ambient_temperature_c"]
                    ))

        db.bulk_save_objects(telemetry_rows)
        db.commit()
        print("Database Seeding Completed Successfully!")

    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
        raise
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
