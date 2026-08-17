import React from 'react';
import { useSimulation } from '../data/simulation';
import { ChartCard } from '../components/ui/ChartCard';
import { Battery, Zap, Thermometer, Activity, Power, Settings2 } from 'lucide-react';

interface BatteryControlProps {
  userRole?: 'operator' | 'viewer' | null;
}

export const BatteryControl: React.FC<BatteryControlProps> = ({ userRole = 'operator' }) => {
  const { batterySoc, batteryMode, setBatteryMode, simulateBatteryCharge, simulateBatteryDischarge } = useSimulation();

  const isViewer = userRole === 'viewer';

  return (
    <div className="page-battery">
      <div className="battery-workspace">
        <div className="battery-main-viz">
          <ChartCard title="Energy Storage State" subtitle="Central Hub Battery Farm">
            <div className="battery-graphic-container">
              <div className="large-battery">
                <div className="battery-fill" style={{ height: `${batterySoc}%`, background: batterySoc > 20 ? '#2b7650' : '#d45a5a' }}>
                  <div className="battery-percentage">{batterySoc.toFixed(1)}%</div>
                </div>
              </div>
              <div className="battery-stats">
                <div className="b-stat">
                  <Zap className="text-amber" size={20} />
                  <div>
                    <span>Current Power</span>
                    <b>{batteryMode === 'CHARGE' ? '+4.2' : batteryMode === 'DISCHARGE' ? '-3.8' : '0.0'} MW</b>
                  </div>
                </div>
                <div className="b-stat">
                  <Battery className="text-blue" size={20} />
                  <div>
                    <span>Remaining Capacity</span>
                    <b>{((batterySoc / 100) * 10).toFixed(1)} MWh</b>
                  </div>
                </div>
                <div className="b-stat">
                  <Thermometer className={batteryMode === 'CHARGE' || batteryMode === 'DISCHARGE' ? 'text-amber' : 'text-green'} size={20} />
                  <div>
                    <span>Core Temperature</span>
                    <b>{batteryMode === 'STANDBY' ? '28' : '34'}°C</b>
                  </div>
                </div>
                <div className="b-stat">
                  <Activity className="text-green" size={20} />
                  <div>
                    <span>Cycle Count</span>
                    <b>1,248</b>
                  </div>
                </div>
              </div>
            </div>
          </ChartCard>
        </div>

        <div className="battery-controls-sidebar">
          <ChartCard title="Simulation Controls" subtitle="Frontend mock actions">
            <div className="control-group">
              <h4>Operating Mode</h4>
              <div className="mode-selector">
                <button 
                  className={batteryMode === 'AUTO' ? 'active' : ''} 
                  onClick={() => setBatteryMode('AUTO')}
                  disabled={isViewer}
                  style={{ opacity: isViewer ? 0.5 : 1, cursor: isViewer ? 'not-allowed' : 'pointer' }}
                >
                  <Settings2 size={16}/> Auto
                </button>
                <button 
                  className={batteryMode === 'STANDBY' ? 'active' : ''} 
                  onClick={() => setBatteryMode('STANDBY')}
                  disabled={isViewer}
                  style={{ opacity: isViewer ? 0.5 : 1, cursor: isViewer ? 'not-allowed' : 'pointer' }}
                >
                  <Power size={16}/> Standby
                </button>
              </div>
            </div>
            
            <div className="control-group mt-lg">
              <h4>Manual Override</h4>
              <div className="action-buttons">
                <button 
                  className={`btn-action charge ${batteryMode === 'CHARGE' ? 'active-pulse' : ''}`}
                  onClick={simulateBatteryCharge}
                  disabled={isViewer}
                  style={{ opacity: isViewer ? 0.5 : 1, cursor: isViewer ? 'not-allowed' : 'pointer' }}
                >
                  Start Charging
                </button>
                <button 
                  className={`btn-action discharge ${batteryMode === 'DISCHARGE' ? 'active-pulse' : ''}`}
                  onClick={simulateBatteryDischarge}
                  disabled={isViewer}
                  style={{ opacity: isViewer ? 0.5 : 1, cursor: isViewer ? 'not-allowed' : 'pointer' }}
                >
                  Start Discharging
                </button>
              </div>
              <p className="control-hint">
                {isViewer ? 'Read-only mode. Controls are disabled for viewers.' : 'Note: Controls operate only on the local frontend simulation state.'}
              </p>
            </div>
          </ChartCard>

          <ChartCard title="Health Diagnostics" className="mt-md">
            <div className="health-bars">
              <div className="h-bar">
                <span>Cell Balance</span>
                <div className="bar-track"><div className="bar-fill" style={{width: '98%', background: '#2b7650'}}></div></div>
              </div>
              <div className="h-bar">
                <span>Inverter Efficiency</span>
                <div className="bar-track"><div className="bar-fill" style={{width: '95%', background: '#2b7650'}}></div></div>
              </div>
              <div className="h-bar">
                <span>Cooling System</span>
                <div className="bar-track"><div className="bar-fill" style={{width: '100%', background: '#2b7650'}}></div></div>
              </div>
            </div>
          </ChartCard>
        </div>
      </div>
    </div>
  );
};
