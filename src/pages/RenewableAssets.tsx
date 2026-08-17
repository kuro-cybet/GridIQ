import React, { useState } from 'react';
import { useSimulation, AssetItem } from '../data/simulation';
import { Activity, BatteryCharging, Filter, Zap, RadioTower, Sun, Wind, CheckCircle2, AlertTriangle, Search } from 'lucide-react';
import { ChartCard } from '../components/ui/ChartCard';

export const RenewableAssets: React.FC = () => {
  const { assets } = useSimulation();
  const [filter, setFilter] = useState('All');
  const [selectedAsset, setSelectedAsset] = useState<AssetItem | null>(null);

  const filteredAssets = assets.filter(a => filter === 'All' || a.type === filter || a.status === filter);
  
  const totalCapacity = assets.reduce((acc, a) => acc + a.capacityMW, 0);
  const currentOutput = assets.reduce((acc, a) => acc + (a.currentOutputMW > 0 ? a.currentOutputMW : 0), 0);
  const onlineCount = assets.filter(a => a.status === 'Online').length;

  return (
    <div className="page-assets">
      <div className="asset-summary-bar">
        <div className="asset-stat">
          <span className="stat-label">Total Capacity</span>
          <span className="stat-value">{totalCapacity.toFixed(1)} <small>MW</small></span>
        </div>
        <div className="asset-stat">
          <span className="stat-label">Current Output</span>
          <span className="stat-value">{currentOutput.toFixed(2)} <small>MW</small></span>
        </div>
        <div className="asset-stat">
          <span className="stat-label">Assets Online</span>
          <span className="stat-value">{onlineCount} <small>/ {assets.length}</small></span>
        </div>
        <div className="asset-stat">
          <span className="stat-label">Fleet Efficiency</span>
          <span className="stat-value">94.2 <small>%</small></span>
        </div>
      </div>

      <div className="assets-workspace">
        <ChartCard title="Asset Management" className="asset-table-card" action={
          <div className="table-filters">
            <div className="search-box">
              <Search size={14} />
              <input type="text" placeholder="Search assets..." />
            </div>
            <select value={filter} onChange={e => setFilter(e.target.value)}>
              <option value="All">All Assets</option>
              <option value="Solar">Solar</option>
              <option value="Wind">Wind</option>
              <option value="Battery">Battery</option>
              <option value="Online">Online Only</option>
              <option value="Warning">Warnings</option>
            </select>
          </div>
        }>
          <div className="data-table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Asset</th>
                  <th>Type</th>
                  <th>Location</th>
                  <th>Capacity (MW)</th>
                  <th>Output (MW)</th>
                  <th>Status</th>
                  <th>Last Update</th>
                </tr>
              </thead>
              <tbody>
                {filteredAssets.map(a => (
                  <tr key={a.id} onClick={() => setSelectedAsset(a)} className={selectedAsset?.id === a.id ? 'selected' : ''}>
                    <td className="fw-600">{a.name}</td>
                    <td>{a.type}</td>
                    <td>{a.location}</td>
                    <td>{a.capacityMW.toFixed(1)}</td>
                    <td>{a.currentOutputMW.toFixed(2)}</td>
                    <td>
                      <span className={`status-badge ${a.status.toLowerCase()}`}>
                        {a.status === 'Online' && <CheckCircle2 size={12}/>}
                        {a.status === 'Warning' && <AlertTriangle size={12}/>}
                        {a.status}
                      </span>
                    </td>
                    <td className="text-muted">{a.lastUpdate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>

        {selectedAsset && (
          <div className="asset-detail-panel">
            <div className="detail-header">
              <h3>{selectedAsset.name}</h3>
              <span className={`status-badge ${selectedAsset.status.toLowerCase()}`}>{selectedAsset.status}</span>
            </div>
            <div className="detail-body">
              <div className="detail-row"><span>Type</span> <b>{selectedAsset.type}</b></div>
              <div className="detail-row"><span>Location</span> <b>{selectedAsset.location}</b></div>
              <div className="detail-row"><span>Capacity</span> <b>{selectedAsset.capacityMW} MW</b></div>
              <div className="detail-row"><span>Current Output</span> <b>{selectedAsset.currentOutputMW} MW</b></div>
              <div className="detail-row"><span>Efficiency</span> <b>{selectedAsset.efficiency}%</b></div>
              
              <div className="detail-telemetry">
                <h4>Live Telemetry</h4>
                <div className="telemetry-grid">
                  <div className="t-box"><span>Voltage</span><b>34.2 kV</b></div>
                  <div className="t-box"><span>Current</span><b>142 A</b></div>
                  <div className="t-box"><span>Temp</span><b>42°C</b></div>
                </div>
              </div>

              <div className="detail-actions">
                <button className="btn-secondary">View History</button>
                <button className="btn-secondary">Run Diagnostics</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
