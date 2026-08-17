import time
import math
import random
from datetime import datetime
from typing import List
from .models import TelemetryData, Asset, Alert, ForecastHour, ReportSummary

class GridSimulation:
    def __init__(self):
        self.battery_soc = 78.4
        self.battery_mode = "AUTO"
        self.solar_base = 2.4
        self.wind_base = 1.8
        self.demand_base = 5.2
        self.grid_frequency = 50.02
        
        self.alerts: List[Alert] = [
            Alert(id="ALT-104", severity="Critical", asset="Substation 02", message="Phase balance deviation exceeding 8%", time="2m", status="Active"),
            Alert(id="ALT-103", severity="High", asset="Wind Turbine #4", message="Generator bearing high temperature alert", time="12m", status="Active"),
            Alert(id="ALT-102", severity="Medium", asset="Solar Array Alpha", message="Inverter 3 string communication loss", time="45m", status="Acknowledged"),
            Alert(id="ALT-101", severity="Low", asset="BESS Central Hub", message="Scheduled cell balancing cycle completed", time="3h", status="Resolved"),
        ]
        
        self.assets: List[Asset] = [
            Asset(id="AST-01", name="Solar Array Alpha", type="Solar", capacity_mw=3.5, output_mw=2.8, capacity_factor=80.0, temperature_c=42.1, efficiency_pct=98.4, status="Online", location="Sector A-1"),
            Asset(id="AST-02", name="Solar Array Beta", type="Solar", capacity_mw=2.0, output_mw=1.4, capacity_factor=70.0, temperature_c=39.5, efficiency_pct=97.8, status="Online", location="Sector A-2"),
            Asset(id="AST-03", name="Wind Turbine #1", type="Wind", capacity_mw=2.5, output_mw=1.9, capacity_factor=76.0, temperature_c=58.2, efficiency_pct=95.1, status="Online", location="North Ridge"),
            Asset(id="AST-04", name="Wind Turbine #2", type="Wind", capacity_mw=2.5, output_mw=1.8, capacity_factor=72.0, temperature_c=61.0, efficiency_pct=94.5, status="Online", location="North Ridge"),
            Asset(id="AST-05", name="Wind Turbine #4", type="Wind", capacity_mw=2.5, output_mw=0.8, capacity_factor=32.0, temperature_c=82.4, efficiency_pct=88.0, status="Degraded", location="North Ridge"),
            Asset(id="AST-06", name="Central BESS", type="BESS", capacity_mw=5.0, output_mw=0.0, capacity_factor=85.0, temperature_c=28.5, efficiency_pct=96.2, status="Online", location="Main Substation"),
        ]

    def step(self):
        # Fluctuate solar and wind with random walk
        solar_jitter = (random.random() - 0.5) * 0.1
        wind_jitter = (random.random() - 0.5) * 0.15
        demand_jitter = (random.random() - 0.5) * 0.08
        
        self.solar_base = max(0.5, min(4.5, self.solar_base + solar_jitter))
        self.wind_base = max(0.5, min(4.0, self.wind_base + wind_jitter))
        self.demand_base = max(3.5, min(7.5, self.demand_base + demand_jitter))
        self.grid_frequency = round(50.0 + (random.random() - 0.5) * 0.06, 2)
        
        # Battery state simulation based on mode
        if self.battery_mode == "CHARGE":
            self.battery_soc = min(100.0, self.battery_soc + 0.3)
        elif self.battery_mode == "DISCHARGE":
            self.battery_soc = max(10.0, self.battery_soc - 0.3)
        elif self.battery_mode == "AUTO":
            # Auto charge if excess generation, discharge if deficit
            total_gen = self.solar_base + self.wind_base
            if total_gen > self.demand_base and self.battery_soc < 95.0:
                self.battery_soc = min(100.0, self.battery_soc + 0.1)
            elif total_gen < self.demand_base and self.battery_soc > 20.0:
                self.battery_soc = max(10.0, self.battery_soc - 0.1)

    def get_telemetry(self) -> TelemetryData:
        self.step()
        total_gen = round(self.solar_base + self.wind_base, 2)
        grid_dem = round(self.demand_base, 2)
        net = round(total_gen - grid_dem, 2)
        
        b_power = 0.0
        if self.battery_mode == "CHARGE":
            b_power = 4.2
        elif self.battery_mode == "DISCHARGE":
            b_power = -3.8
            
        active_alerts = len([a for a in self.alerts if a.status == "Active"])
        system_status = "OPTIMAL"
        if active_alerts > 0:
            system_status = "CRITICAL" if any(a.severity == "Critical" and a.status == "Active" for a in self.alerts) else "WARNING"

        return TelemetryData(
            solar_generation=round(self.solar_base, 2),
            wind_generation=round(self.wind_base, 2),
            total_generation=total_gen,
            grid_demand=grid_dem,
            net_power=net,
            battery_soc=round(self.battery_soc, 1),
            battery_power=b_power,
            battery_mode=self.battery_mode, # type: ignore
            grid_frequency=self.grid_frequency,
            active_alerts_count=active_alerts,
            system_status=system_status,
            timestamp=datetime.now().strftime("%H:%M:%S")
        )

    def get_forecasts(self) -> List[ForecastHour]:
        hours = []
        now = datetime.now()
        for i in range(24):
            hour_str = f"{(now.hour + i) % 24:02d}:00"
            hour_val = (now.hour + i) % 24
            
            # Solar peak at noon (12:00)
            solar = max(0.0, round(3.8 * math.sin(max(0, min(math.pi, (hour_val - 6) / 12 * math.pi))), 1))
            wind = round(1.5 + 1.2 * math.sin(i * 0.4) + random.uniform(-0.3, 0.3), 1)
            demand = round(4.5 + 2.0 * math.sin((hour_val - 8) / 16 * math.pi) + random.uniform(-0.2, 0.2), 1)
            
            deficit = (solar + wind) < (demand * 0.7) and hour_val in [18, 19, 20, 21]
            weather = "Sunny" if 7 <= hour_val <= 17 else "Clear Night"
            if hour_val in [14, 15]:
                weather = "Partly Cloudy"

            hours.append(ForecastHour(
                time=hour_str,
                solar_mw=solar,
                wind_mw=max(0.2, wind),
                demand_mw=max(2.0, demand),
                weather_condition=weather,
                irradiance_wm2=round(solar * 220, 0),
                wind_speed_ms=round(wind * 3.4, 1),
                deficit_warning=deficit
            ))
        return hours

    def get_reports_summary(self, period: str = "daily") -> ReportSummary:
        return ReportSummary(
            period=period.capitalize(),
            renewable_fraction_pct=76.4 if period == "daily" else 74.2,
            total_generated_mwh=94.8 if period == "daily" else 642.5,
            peak_demand_mw=6.8,
            curtailment_losses_mwh=1.2,
            carbon_offset_tco2=42.6 if period == "daily" else 288.0,
            system_uptime_pct=99.8,
            bess_efficiency_pct=94.6
        )

# Singleton simulation instance
grid_sim = GridSimulation()
