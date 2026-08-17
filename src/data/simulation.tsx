import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type AlertSeverity = 'Critical' | 'High' | 'Medium' | 'Low';
export type AlertStatus = 'Active' | 'Acknowledged' | 'Resolved';

export interface AlertItem {
  id: string;
  severity: AlertSeverity;
  asset: string;
  message: string;
  time: string;
  status: AlertStatus;
}

export type AssetType = 'Solar' | 'Wind' | 'Battery' | 'Generator' | 'Substation';
export type AssetStatus = 'Online' | 'Offline' | 'Warning' | 'Maintenance' | 'Standby' | 'Charging' | 'Discharging';

export interface AssetItem {
  id: string;
  name: string;
  type: AssetType;
  location: string;
  capacityMW: number;
  currentOutputMW: number;
  efficiency: number;
  status: AssetStatus;
  lastUpdate: string;
}

interface SimulationState {
  running: boolean;
  setRunning: (val: boolean | ((v: boolean) => boolean)) => void;
  batterySoc: number;
  batteryMode: 'AUTO' | 'CHARGE' | 'DISCHARGE' | 'STANDBY';
  setBatteryMode: (mode: 'AUTO' | 'CHARGE' | 'DISCHARGE' | 'STANDBY') => void;
  simulateBatteryCharge: () => void;
  simulateBatteryDischarge: () => void;
  alerts: AlertItem[];
  setAlerts: React.Dispatch<React.SetStateAction<AlertItem[]>>;
  assets: AssetItem[];
  metrics: { generation: number; demand: number };
}

const SimulationContext = createContext<SimulationState | undefined>(undefined);

const initialAssets: AssetItem[] = [
  { id: 'A1', name: 'Solar Farm A', type: 'Solar', location: 'North Sector', capacityMW: 5.0, currentOutputMW: 2.64, efficiency: 94, status: 'Online', lastUpdate: 'Just now' },
  { id: 'A2', name: 'Solar Farm B', type: 'Solar', location: 'East Sector', capacityMW: 3.5, currentOutputMW: 3.12, efficiency: 91, status: 'Online', lastUpdate: 'Just now' },
  { id: 'W1', name: 'Wind Farm A', type: 'Wind', location: 'Coastal Ridge', capacityMW: 8.0, currentOutputMW: 5.4, efficiency: 88, status: 'Online', lastUpdate: 'Just now' },
  { id: 'W2', name: 'Wind Farm B', type: 'Wind', location: 'Offshore', capacityMW: 12.0, currentOutputMW: 2.18, efficiency: 72, status: 'Warning', lastUpdate: '2m ago' },
  { id: 'B1', name: 'Battery Storage', type: 'Battery', location: 'Central Hub', capacityMW: 10.0, currentOutputMW: -0.8, efficiency: 98, status: 'Charging', lastUpdate: 'Just now' },
  { id: 'G1', name: 'Backup Generator', type: 'Generator', location: 'Central Hub', capacityMW: 4.0, currentOutputMW: 0, efficiency: 0, status: 'Standby', lastUpdate: '1h ago' },
  { id: 'S1', name: 'Substation 01', type: 'Substation', location: 'North Sector', capacityMW: 25.0, currentOutputMW: 0, efficiency: 99, status: 'Online', lastUpdate: 'Just now' },
  { id: 'S2', name: 'Substation 02', type: 'Substation', location: 'East Sector', capacityMW: 20.0, currentOutputMW: 0, efficiency: 99, status: 'Online', lastUpdate: 'Just now' },
  { id: 'S3', name: 'Substation 03', type: 'Substation', location: 'South Sector', capacityMW: 15.0, currentOutputMW: 0, efficiency: 99, status: 'Warning', lastUpdate: '14m ago' },
];

const initialAlerts: AlertItem[] = [
  { id: 'AL1', severity: 'High', asset: 'Wind Farm B', message: 'Temperature threshold warning on turbine 4', time: '2m', status: 'Active' },
  { id: 'AL2', severity: 'Medium', asset: 'Battery Storage', message: 'Charging rate above optimal baseline', time: '8m', status: 'Active' },
  { id: 'AL3', severity: 'Low', asset: 'Substation 03', message: 'Sensor communication delay detected', time: '14m', status: 'Active' },
  { id: 'AL4', severity: 'Critical', asset: 'Solar Farm B', message: 'Inverter failure, output dropped by 40%', time: '1h', status: 'Acknowledged' },
];

export const SimulationProvider = ({ children }: { children: ReactNode }) => {
  const [running, setRunning] = useState(true);
  const [batterySoc, setBatterySoc] = useState(78);
  const [batteryMode, setBatteryMode] = useState<'AUTO' | 'CHARGE' | 'DISCHARGE' | 'STANDBY'>('AUTO');
  const [alerts, setAlerts] = useState<AlertItem[]>(initialAlerts);
  const [assets, setAssets] = useState<AssetItem[]>(initialAssets);
  const [metrics, setMetrics] = useState({ generation: 13.34, demand: 11.2 });

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setMetrics({
        generation: Number((13.0 + Math.random() * 1.5).toFixed(2)),
        demand: Number((11.0 + Math.random() * 1.2).toFixed(2))
      });

      // Update battery if not in standby
      if (batteryMode === 'CHARGE' || batteryMode === 'AUTO') {
        setBatterySoc(b => Math.min(100, b + (Math.random() * 0.2)));
      } else if (batteryMode === 'DISCHARGE') {
        setBatterySoc(b => Math.max(0, b - (Math.random() * 0.5)));
      }

    }, 2500);
    return () => clearInterval(id);
  }, [running, batteryMode]);

  const simulateBatteryCharge = () => setBatteryMode('CHARGE');
  const simulateBatteryDischarge = () => setBatteryMode('DISCHARGE');

  const value = {
    running, setRunning,
    batterySoc, batteryMode, setBatteryMode,
    simulateBatteryCharge, simulateBatteryDischarge,
    alerts, setAlerts,
    assets,
    metrics
  };

  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>;
};

export const useSimulation = () => {
  const context = useContext(SimulationContext);
  if (context === undefined) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
};
