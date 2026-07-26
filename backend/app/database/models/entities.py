import datetime
from sqlalchemy import Column, String, Float, Integer, DateTime, ForeignKey, Index, Text, JSON, Boolean
from sqlalchemy.orm import relationship
from backend.app.database.session import Base

class DataCenter(Base):
    __tablename__ = "data_centers"

    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    location = Column(String, nullable=False)
    timezone = Column(String, default="UTC")
    status = Column(String, default="Operational")
    total_capacity_kw = Column(Float, nullable=False)
    cooling_capacity_kw = Column(Float, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    zones = relationship("Zone", back_populates="datacenter", cascade="all, delete-orphan")


class Zone(Base):
    __tablename__ = "zones"

    id = Column(String, primary_key=True)
    datacenter_id = Column(String, ForeignKey("data_centers.id"), nullable=False)
    name = Column(String, nullable=False)
    description = Column(String, nullable=True)
    status = Column(String, default="Normal")

    datacenter = relationship("DataCenter", back_populates="zones")
    racks = relationship("Rack", back_populates="zone", cascade="all, delete-orphan")


class Rack(Base):
    __tablename__ = "racks"

    id = Column(String, primary_key=True)
    zone_id = Column(String, ForeignKey("zones.id"), nullable=False)
    datacenter_id = Column(String, nullable=False)
    name = Column(String, nullable=False)
    status = Column(String, default="Healthy")
    max_power_kw = Column(Float, default=30.0)
    max_temperature_c = Column(Float, default=75.0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    zone = relationship("Zone", back_populates="racks")
    servers = relationship("Server", back_populates="rack", cascade="all, delete-orphan")


class Server(Base):
    __tablename__ = "servers"

    id = Column(String, primary_key=True)
    rack_id = Column(String, ForeignKey("racks.id"), nullable=False)
    hostname = Column(String, nullable=False)
    cpu_model = Column(String, default="Intel Xeon Platinum 8480+")
    cpu_count = Column(Integer, default=2)
    gpu_model = Column(String, default="NVIDIA HGX H100")
    gpu_count = Column(Integer, default=8)
    memory_gb = Column(Integer, default=512)
    rated_power_kw = Column(Float, default=3.5)
    status = Column(String, default="Healthy")

    rack = relationship("Rack", back_populates="servers")


class Telemetry(Base):
    __tablename__ = "telemetry"

    id = Column(Integer, primary_key=True, autoincrement=True)
    timestamp = Column(DateTime, nullable=False, index=True)
    datacenter_id = Column(String, nullable=False, index=True)
    zone_id = Column(String, nullable=False)
    rack_id = Column(String, nullable=False, index=True)
    server_id = Column(String, nullable=True, index=True)

    cpu_utilization = Column(Float, default=0.0)
    gpu_utilization = Column(Float, default=0.0)
    memory_utilization = Column(Float, default=0.0)

    power_kw = Column(Float, default=0.0)
    temperature_c = Column(Float, default=0.0)
    humidity = Column(Float, default=45.0)

    fan_speed_percent = Column(Float, default=60.0)
    cooling_power_kw = Column(Float, default=0.0)
    network_mbps = Column(Float, default=100.0)
    ambient_temperature_c = Column(Float, default=24.0)

    __table_args__ = (
        Index("idx_telemetry_rack_time", "rack_id", "timestamp"),
        Index("idx_telemetry_server_time", "server_id", "timestamp"),
        Index("idx_telemetry_dc_time", "datacenter_id", "timestamp"),
    )


class Workload(Base):
    __tablename__ = "workloads"

    id = Column(String, primary_key=True)
    job_id = Column(String, nullable=False)
    datacenter_id = Column(String, nullable=False)
    server_id = Column(String, ForeignKey("servers.id"), nullable=True)
    rack_id = Column(String, ForeignKey("racks.id"), nullable=False)

    name = Column(String, nullable=False)
    workload_type = Column(String, nullable=False)  # LLM_TRAINING, ML_TRAINING, AI_INFERENCE, BATCH, ANALYTICS, DATABASE
    priority = Column(String, default="Medium")  # Critical, High, Medium, Low

    cpu_requirement = Column(Float, default=50.0)
    gpu_requirement = Column(Float, default=50.0)
    power_kw = Column(Float, default=10.0)

    start_time = Column(DateTime, default=datetime.datetime.utcnow)
    estimated_end_time = Column(DateTime, nullable=True)
    actual_end_time = Column(DateTime, nullable=True)

    status = Column(String, default="Running")  # Running, Queued, Completed, Paused


class PredictionRecord(Base):
    __tablename__ = "predictions"

    id = Column(String, primary_key=True)
    prediction_type = Column(String, nullable=False)  # ENERGY, THERMAL, WORKLOAD
    entity_type = Column(String, nullable=False)  # FACILITY, RACK, SERVER
    entity_id = Column(String, nullable=False)

    prediction_timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    target_timestamp = Column(DateTime, nullable=False)

    predicted_value = Column(Float, nullable=False)
    lower_bound = Column(Float, nullable=False)
    upper_bound = Column(Float, nullable=False)
    confidence = Column(Float, default=0.95)

    model_name = Column(String, nullable=False)
    model_version = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)


class AnomalyRecord(Base):
    __tablename__ = "anomalies"

    id = Column(String, primary_key=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    datacenter_id = Column(String, nullable=False)
    entity_type = Column(String, nullable=False)
    entity_id = Column(String, nullable=False)
    entity_name = Column(String, nullable=False)

    anomaly_type = Column(String, nullable=False)  # POWER_ANOMALY, THERMAL_ANOMALY, COOLING_ANOMALY, WORKLOAD_ANOMALY
    observed_value = Column(String, nullable=False)
    expected_min = Column(String, nullable=False)
    expected_max = Column(String, nullable=False)

    anomaly_score = Column(Float, nullable=False)
    severity = Column(String, default="warning")  # critical, warning, info
    status = Column(String, default="Open")  # Open, Investigating, Resolved
    probable_cause = Column(Text, nullable=True)

    model_name = Column(String, default="Isolation Forest")
    model_version = Column(String, default="v1.2.0")

    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    resolved_at = Column(DateTime, nullable=True)


class OptimizationRun(Base):
    __tablename__ = "optimization_runs"

    id = Column(String, primary_key=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    datacenter_id = Column(String, nullable=False)

    current_power_kw = Column(Float, nullable=False)
    predicted_power_kw = Column(Float, nullable=False)
    optimized_power_kw = Column(Float, nullable=False)

    current_pue = Column(Float, nullable=False)
    optimized_pue = Column(Float, nullable=False)

    estimated_energy_reduction_percent = Column(Float, nullable=False)
    estimated_cooling_reduction_percent = Column(Float, nullable=False)
    estimated_cost_reduction_percent = Column(Float, nullable=False)

    status = Column(String, default="Completed")
    algorithm = Column(String, default="SciPy Constrained Minimization")
    actions_json = Column(JSON, nullable=True)


class SimulationRun(Base):
    __tablename__ = "simulation_runs"

    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    input_parameters = Column(JSON, nullable=False)

    baseline_energy_kw = Column(Float, nullable=False)
    scenario_energy_kw = Column(Float, nullable=False)
    optimized_energy_kw = Column(Float, nullable=False)

    baseline_temperature = Column(Float, nullable=False)
    scenario_temperature = Column(Float, nullable=False)
    optimized_temperature = Column(Float, nullable=False)

    baseline_pue = Column(Float, nullable=False)
    scenario_pue = Column(Float, nullable=False)
    optimized_pue = Column(Float, nullable=False)

    hotspot_count = Column(Integer, default=0)
    status = Column(String, default="Completed")


class ModelRegistry(Base):
    __tablename__ = "model_registry"

    id = Column(String, primary_key=True)
    model_name = Column(String, nullable=False)
    model_type = Column(String, nullable=False)  # ENERGY_FORECASTER, THERMAL_PREDICTOR, ANOMALY_DETECTOR
    model_version = Column(String, nullable=False)
    artifact_path = Column(String, nullable=False)

    training_date = Column(String, nullable=False)
    dataset_name = Column(String, default="Telemetry Synthetic Dataset")
    status = Column(String, default="Active")  # Active, Staging, Retraining Required

    metrics_json = Column(JSON, nullable=False)  # MAE, RMSE, MAPE, R2
    features_json = Column(JSON, nullable=False)  # List of feature names

    created_at = Column(DateTime, default=datetime.datetime.utcnow)


class CoolingUnit(Base):
    __tablename__ = "cooling_units"

    id = Column(String, primary_key=True)
    datacenter_id = Column(String, nullable=False)
    zone_id = Column(String, nullable=False)
    name = Column(String, nullable=False)
    unit_type = Column(String, nullable=False)  # CRAC, Chiller, Liquid Cooling
    status = Column(String, default="Healthy")

    power_kw = Column(Float, default=0.0)
    fan_speed_percent = Column(Float, default=60.0)
    cooling_output_kw = Column(Float, default=0.0)
    efficiency_cop = Column(Float, default=3.5)
    setpoint_c = Column(Float, default=22.0)


class SustainabilityRecord(Base):
    __tablename__ = "sustainability_records"

    id = Column(Integer, primary_key=True, autoincrement=True)
    datacenter_id = Column(String, nullable=False, index=True)
    recorded_date = Column(String, nullable=False)

    total_energy_kwh = Column(Float, nullable=False)
    estimated_co2_tons = Column(Float, nullable=False)
    renewable_energy_percent = Column(Float, nullable=False)
    grid_energy_percent = Column(Float, nullable=False)
    water_consumption_liters = Column(Float, nullable=False)
    optimized_energy_saved_kwh = Column(Float, nullable=False)
    carbon_avoided_tons = Column(Float, nullable=False)
    pue = Column(Float, default=1.24)
    wue = Column(Float, default=0.38)
