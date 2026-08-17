import React, { useState } from 'react';
import { useSimulation, AlertItem } from '../data/simulation';
import { ChartCard } from '../components/ui/ChartCard';
import { AlertCircle, Filter, Clock, MapPin, Search } from 'lucide-react';

interface FaultsProps {
  userRole?: 'operator' | 'viewer' | null;
}

export const Faults: React.FC<FaultsProps> = ({ userRole = 'operator' }) => {
  const { alerts, setAlerts } = useSimulation();
  const [selectedAlert, setSelectedAlert] = useState<AlertItem | null>(null);
  
  const isViewer = userRole === 'viewer';
  
  const criticalCount = alerts.filter(a => a.severity === 'Critical' && a.status === 'Active').length;
  const highCount = alerts.filter(a => a.severity === 'High' && a.status === 'Active').length;
  const mediumCount = alerts.filter(a => a.severity === 'Medium' && a.status === 'Active').length;
  const resolvedCount = alerts.filter(a => a.status === 'Resolved').length;

  const handleAction = (id: string, newStatus: 'Acknowledged' | 'Resolved') => {
    if (isViewer) return;
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
    if (selectedAlert?.id === id) {
      setSelectedAlert(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  return (
    <div className="page-faults">
      <div className="severity-summary">
        <div className="severity-box critical">
          <strong>{criticalCount}</strong>
          <span>Critical</span>
        </div>
        <div className="severity-box high">
          <strong>{highCount}</strong>
          <span>High</span>
        </div>
        <div className="severity-box medium">
          <strong>{mediumCount}</strong>
          <span>Medium</span>
        </div>
        <div className="severity-box resolved">
          <strong>{resolvedCount}</strong>
          <span>Resolved</span>
        </div>
      </div>

      <div className="faults-workspace">
        <ChartCard title="Incident Management" className="faults-table-card">
          <div className="table-filters">
            <div className="search-box">
              <Search size={14} />
              <input type="text" placeholder="Search incidents..." />
            </div>
            <select>
              <option>All Statuses</option>
              <option>Active</option>
              <option>Acknowledged</option>
              <option>Resolved</option>
            </select>
          </div>
          <div className="data-table-wrapper">
            <table className="data-table incident-table">
              <thead>
                <tr>
                  <th>Severity</th>
                  <th>Asset</th>
                  <th>Issue</th>
                  <th>Detected</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {alerts.map(a => (
                  <tr key={a.id} onClick={() => setSelectedAlert(a)} className={selectedAlert?.id === a.id ? 'selected' : ''}>
                    <td><span className={`severity-indicator ${a.severity.toLowerCase()}`}>{a.severity}</span></td>
                    <td className="fw-600">{a.asset}</td>
                    <td>{a.message}</td>
                    <td>{a.time}</td>
                    <td><span className={`alert-status ${a.status.toLowerCase()}`}>{a.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ChartCard>

        {selectedAlert && (
          <div className="incident-detail-panel">
            <div className="detail-header">
              <h3>Incident {selectedAlert.id}</h3>
              <span className={`severity-indicator ${selectedAlert.severity.toLowerCase()}`}>{selectedAlert.severity}</span>
            </div>
            <div className="detail-body">
              <p className="incident-desc">{selectedAlert.message}</p>
              
              <div className="detail-row"><span><MapPin size={14}/> Asset</span> <b>{selectedAlert.asset}</b></div>
              <div className="detail-row"><span><Clock size={14}/> Detected</span> <b>{selectedAlert.time} ago</b></div>
              <div className="detail-row"><span><AlertCircle size={14}/> Status</span> <b>{selectedAlert.status}</b></div>
              
              <div className="incident-actions">
                {selectedAlert.status === 'Active' && (
                  <button 
                    className="btn-action primary" 
                    onClick={() => handleAction(selectedAlert.id, 'Acknowledged')}
                    disabled={isViewer}
                    style={{ opacity: isViewer ? 0.5 : 1, cursor: isViewer ? 'not-allowed' : 'pointer' }}
                  >
                    Acknowledge
                  </button>
                )}
                {selectedAlert.status !== 'Resolved' && (
                  <button 
                    className="btn-action resolve" 
                    onClick={() => handleAction(selectedAlert.id, 'Resolved')}
                    disabled={isViewer}
                    style={{ opacity: isViewer ? 0.5 : 1, cursor: isViewer ? 'not-allowed' : 'pointer' }}
                  >
                    Mark Resolved
                  </button>
                )}
                <button className="btn-secondary">Assign Ticket</button>
              </div>

              <div className="incident-history">
                <h4>Event History</h4>
                <div className="history-item">
                  <small>System</small>
                  <p>Anomaly detected via SCADA sensor feed.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
