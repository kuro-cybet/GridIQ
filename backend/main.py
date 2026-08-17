from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from .models import (
    LoginRequest, LoginResponse, TelemetryData, Asset,
    BatteryDispatch, Alert, AlertStatusUpdate, ForecastHour, ReportSummary
)
from .simulation import grid_sim

app = FastAPI(
    title="GridIQ Smart Renewable Grid API",
    description="Mock Backend REST API for the GridIQ Energy Management System & Microgrid SCADA Platform.",
    version="1.0.0"
)

# Enable CORS for local React/Vite development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/", tags=["Health"])
def health_check():
    return {
        "status": "online",
        "service": "GridIQ Mock SCADA Backend",
        "docs_url": "/docs"
    }

# ==================== AUTHENTICATION ====================
@app.post("/api/auth/login", response_model=LoginResponse, tags=["Authentication"])
def login(creds: LoginRequest):
    uname = creds.username.lower().strip()
    if not uname or not creds.password.strip():
        raise HTTPException(status_code=400, detail="Username and password are required")
    
    role = "operator" if ("admin" in uname or "operator" in uname) else "viewer"
    token = f"mock-token-{role}-sess-{int(creds.username.__hash__() if hasattr(creds.username, '__hash__') else 12345)}"
    
    return LoginResponse(
        username=creds.username,
        role=role,
        token=token,
        message=f"Authenticated successfully as {role.capitalize()}"
    )

# ==================== TELEMETRY ====================
@app.get("/api/telemetry/live", response_model=TelemetryData, tags=["Telemetry"])
def get_live_telemetry():
    """Retrieve real-time power generation, demand, battery state, and grid frequency."""
    return grid_sim.get_telemetry()

# ==================== ASSETS ====================
@app.get("/api/assets", response_model=List[Asset], tags=["Assets"])
def get_assets():
    """List all registered renewable energy assets and their health status."""
    return grid_sim.assets

# ==================== BESS / BATTERY ====================
@app.get("/api/battery/status", tags=["Battery Storage"])
def get_battery_status():
    """Get current BESS state of charge, operating mode, and capacity."""
    return {
        "soc_pct": round(grid_sim.battery_soc, 1),
        "mode": grid_sim.battery_mode,
        "capacity_mwh": 10.0,
        "current_stored_mwh": round((grid_sim.battery_soc / 100) * 10.0, 2),
        "temperature_c": 28.5 if grid_sim.battery_mode == "STANDBY" else 34.0,
        "cycle_count": 1248,
        "health_pct": 98.2
    }

@app.post("/api/battery/dispatch", tags=["Battery Storage"])
def dispatch_battery(dispatch: BatteryDispatch):
    """Set the BESS operating mode (AUTO, STANDBY, CHARGE, DISCHARGE)."""
    grid_sim.battery_mode = dispatch.mode
    return {
        "success": True,
        "new_mode": grid_sim.battery_mode,
        "current_soc": round(grid_sim.battery_soc, 1),
        "message": f"BESS mode updated to {dispatch.mode}"
    }

# ==================== FAULTS & INCIDENTS ====================
@app.get("/api/faults", response_model=List[Alert], tags=["Faults & Incidents"])
def get_faults():
    """Retrieve active and historical fault alerts."""
    return grid_sim.alerts

@app.patch("/api/faults/{alert_id}/status", tags=["Faults & Incidents"])
def update_fault_status(alert_id: str, update: AlertStatusUpdate):
    """Acknowledge or Resolve a specific grid incident."""
    for alert in grid_sim.alerts:
        if alert.id == alert_id:
            alert.status = update.status
            return {
                "success": True,
                "alert_id": alert_id,
                "new_status": update.status,
                "message": f"Incident {alert_id} marked as {update.status}"
            }
    raise HTTPException(status_code=404, detail=f"Alert with ID {alert_id} not found")

# ==================== FORECASTS ====================
@app.get("/api/forecasts/24h", response_model=List[ForecastHour], tags=["Forecasts"])
def get_24h_forecasts():
    """Retrieve 24-hour predictive solar/wind generation, demand, and weather feeds."""
    return grid_sim.get_forecasts()

# ==================== REPORTS ====================
@app.get("/api/reports/summary", response_model=ReportSummary, tags=["Reports"])
def get_reports_summary(period: str = "daily"):
    """Retrieve aggregated compliance, renewable fraction, and carbon offset reporting."""
    return grid_sim.get_reports_summary(period=period)
