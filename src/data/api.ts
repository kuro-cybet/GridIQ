/**
 * GridIQ Backend API Client
 * Connects to FastAPI mock backend on /api/* (proxied to localhost:8000)
 */

export interface BackendTelemetry {
  solar_generation: number;
  wind_generation: number;
  total_generation: number;
  grid_demand: number;
  net_power: number;
  battery_soc: number;
  battery_power: number;
  battery_mode: 'AUTO' | 'STANDBY' | 'CHARGE' | 'DISCHARGE';
  grid_frequency: number;
  active_alerts_count: number;
  system_status: 'OPTIMAL' | 'WARNING' | 'CRITICAL';
  timestamp: string;
}

export interface BackendAsset {
  id: string;
  name: string;
  type: 'Solar' | 'Wind' | 'Biomass' | 'BESS';
  capacity_mw: number;
  output_mw: number;
  capacity_factor: number;
  temperature_c: number;
  efficiency_pct: number;
  status: 'Online' | 'Degraded' | 'Maintenance' | 'Offline';
  location: string;
}

export interface BackendAlert {
  id: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  asset: string;
  message: string;
  time: string;
  status: 'Active' | 'Acknowledged' | 'Resolved';
}

export interface BackendForecastHour {
  time: string;
  solar_mw: number;
  wind_mw: number;
  demand_mw: number;
  weather_condition: string;
  irradiance_wm2: number;
  wind_speed_ms: number;
  deficit_warning: boolean;
}

export interface BackendReportSummary {
  period: string;
  renewable_fraction_pct: number;
  total_generated_mwh: number;
  peak_demand_mw: number;
  curtailment_losses_mwh: number;
  carbon_offset_tco2: number;
  system_uptime_pct: number;
  bess_efficiency_pct: number;
}

const API_BASE = '/api';

export const api = {
  async getTelemetry(): Promise<BackendTelemetry> {
    const res = await fetch(`${API_BASE}/telemetry/live`);
    if (!res.ok) throw new Error('Failed to fetch telemetry');
    return res.json();
  },

  async getAssets(): Promise<BackendAsset[]> {
    const res = await fetch(`${API_BASE}/assets`);
    if (!res.ok) throw new Error('Failed to fetch assets');
    return res.json();
  },

  async getBatteryStatus() {
    const res = await fetch(`${API_BASE}/battery/status`);
    if (!res.ok) throw new Error('Failed to fetch battery status');
    return res.json();
  },

  async dispatchBattery(mode: 'AUTO' | 'STANDBY' | 'CHARGE' | 'DISCHARGE') {
    const res = await fetch(`${API_BASE}/battery/dispatch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode })
    });
    if (!res.ok) throw new Error('Failed to dispatch battery');
    return res.json();
  },

  async getFaults(): Promise<BackendAlert[]> {
    const res = await fetch(`${API_BASE}/faults`);
    if (!res.ok) throw new Error('Failed to fetch faults');
    return res.json();
  },

  async updateFaultStatus(id: string, status: 'Acknowledged' | 'Resolved') {
    const res = await fetch(`${API_BASE}/faults/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    if (!res.ok) throw new Error('Failed to update fault status');
    return res.json();
  },

  async getForecasts(): Promise<BackendForecastHour[]> {
    const res = await fetch(`${API_BASE}/forecasts/24h`);
    if (!res.ok) throw new Error('Failed to fetch forecasts');
    return res.json();
  },

  async getReportsSummary(period = 'daily'): Promise<BackendReportSummary> {
    const res = await fetch(`${API_BASE}/reports/summary?period=${period}`);
    if (!res.ok) throw new Error('Failed to fetch report summary');
    return res.json();
  },

  async login(username: string, password: string) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    if (!res.ok) throw new Error('Authentication failed');
    return res.json();
  }
};
