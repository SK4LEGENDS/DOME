import math
import random
import datetime

class DataCenterSimulator:
    def __init__(self, seed: int = 42):
        random.seed(seed)

    def generate_telemetry_point(
        self, 
        timestamp: datetime.datetime, 
        rack_id: str, 
        dc_id: str = "dc-1",
        is_anomaly: bool = False
    ) -> dict:
        hour = timestamp.hour + timestamp.minute / 60.0
        # Diurnal load curve: Peak load between 09:00 and 18:00 UTC
        diurnal_factor = 0.5 + 0.4 * math.sin((hour - 6) * math.pi / 12) if 6 <= hour <= 18 else 0.3 + 0.1 * math.sin(hour * math.pi / 12)
        
        # Base utilization
        if "GPU" in rack_id or rack_id in ["R14", "R17", "M04", "M08", "M12"]:
            gpu_util = min(99.0, max(20.0, diurnal_factor * 95.0 + random.uniform(-10, 10)))
            cpu_util = min(95.0, max(30.0, diurnal_factor * 80.0 + random.uniform(-8, 8)))
        else:
            gpu_util = min(60.0, max(5.0, diurnal_factor * 40.0 + random.uniform(-5, 5)))
            cpu_util = min(85.0, max(15.0, diurnal_factor * 65.0 + random.uniform(-10, 10)))

        memory_util = min(95.0, max(25.0, (cpu_util + gpu_util) / 2.0 + random.uniform(-5, 5)))

        # Physics formulas for power & heat
        # Power per rack (kW) = Idle base (8 kW) + CPU Contribution + GPU Contribution
        rack_power = 8.0 + (cpu_util / 100.0) * 8.0 + (gpu_util / 100.0) * 14.0

        # Mumbai DC-2 elevated thermal stress
        if dc_id == "dc-2":
            rack_power *= 1.3
            gpu_util = min(99.0, gpu_util * 1.25)

        # Thermal physics: Temperature (°C) = Base Ambient (22°C) + Power Heating - Cooling Fan Dissipation
        fan_speed = min(98.0, max(50.0, 55.0 + (rack_power / 30.0) * 40.0 + random.uniform(-3, 3)))
        temp_c = 22.0 + (rack_power * 1.8) - (fan_speed * 0.12) + random.uniform(-1.0, 1.0)

        # Cooling power & PUE
        cooling_power = rack_power * (0.18 + (temp_c / 100.0) * 0.15)
        network_mbps = random.uniform(500, 4500)
        ambient_temp = 24.0 + random.uniform(-2.0, 3.0)

        # Inject Anomalies if flagged
        if is_anomaly or rack_id in ["R14", "M04"]:
            if rack_id == "M04" or dc_id == "dc-2":
                temp_c = random.uniform(75.5, 82.0)
                rack_power = random.uniform(26.0, 29.8)
                gpu_util = 99.0
            else:
                temp_c = random.uniform(72.5, 76.0)
                rack_power = random.uniform(23.5, 26.0)

        return {
            "timestamp": timestamp,
            "datacenter_id": dc_id,
            "zone_id": f"za-{dc_id[-1]}",
            "rack_id": rack_id,
            "server_id": f"SRV-{rack_id}-01",
            "cpu_utilization": round(cpu_util, 1),
            "gpu_utilization": round(gpu_util, 1),
            "memory_utilization": round(memory_util, 1),
            "power_kw": round(rack_power, 2),
            "temperature_c": round(temp_c, 1),
            "humidity": round(45.0 + random.uniform(-3, 3), 1),
            "fan_speed_percent": round(fan_speed, 1),
            "cooling_power_kw": round(cooling_power, 2),
            "network_mbps": round(network_mbps, 1),
            "ambient_temperature_c": round(ambient_temp, 1)
        }
