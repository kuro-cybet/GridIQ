from pydantic import BaseModel, Field
from typing import List, Optional, Literal

class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    username: str
    role: Literal['operator', 'viewer']
    token: str
    message: str

class TelemetryData(BaseModel):
    solar_generation: float = Field(..., description="Solar Output in MW")
    wind_generation: float = Field(..., description="Wind Output in MW")
    total_generation: float = Field(..., description="Total Renewable Output in MW")
    grid_demand: float = Field(..., description="Current Load Demand in MW")
    net_power: float = Field(..., description="Net Balance (Generation - Demand) in MW")
    battery_soc: float = Field(..., description="Battery State of Charge in %")
    battery_power: float = Field(..., description="Battery Current Dispatch in MW")
    battery_mode: Literal['AUTO', 'STANDBY', 'CHARGE', 'DISCHARGE']
    grid_frequency: float = Field(..., description="Grid Frequency in Hz")
    active_alerts_count: int
    system_status: Literal['OPTIMAL', 'WARNING', 'CRITICAL']
    timestamp: str

class Asset(BaseModel):
    id: str
    name: str
    type: Literal['Solar', 'Wind', 'Biomass', 'BESS']
    capacity_mw: float
    output_mw: float
    capacity_factor: float
    temperature_c: float
    efficiency_pct: float
    status: Literal['Online', 'Degraded', 'Maintenance', 'Offline']
    location: str

class BatteryDispatch(BaseModel):
    mode: Literal['AUTO', 'STANDBY', 'CHARGE', 'DISCHARGE']

class Alert(BaseModel):
    id: str
    severity: Literal['Critical', 'High', 'Medium', 'Low']
    asset: str
    message: str
    time: str
    status: Literal['Active', 'Acknowledged', 'Resolved']

class AlertStatusUpdate(BaseModel):
    status: Literal['Acknowledged', 'Resolved']

class ForecastHour(BaseModel):
    time: str
    solar_mw: float
    wind_mw: float
    demand_mw: float
    weather_condition: str
    irradiance_wm2: float
    wind_speed_ms: float
    deficit_warning: bool

class ReportSummary(BaseModel):
    period: str
    renewable_fraction_pct: float
    total_generated_mwh: float
    peak_demand_mw: float
    curtailment_losses_mwh: float
    carbon_offset_tco2: float
    system_uptime_pct: float
    bess_efficiency_pct: float
