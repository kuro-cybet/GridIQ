import React, { useState } from 'react';
import { ChartCard } from '../components/ui/ChartCard';
import { FileText, Download, Calendar } from 'lucide-react';

export const Reports: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState('Daily Energy Report');
  const [generating, setGenerating] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 800);
  };

  const reports = [
    'Daily Energy Report',
    'Renewable Generation Report',
    'Battery Performance Report',
    'Fault & Incident Report',
    'Grid Health Report'
  ];

  return (
    <div className="page-reports">
      <div className="reports-layout">
        <div className="reports-sidebar">
          <ChartCard title="Report Configuration">
            <div className="config-group">
              <label>Report Type</label>
              <div className="report-list">
                {reports.map(r => (
                  <button 
                    key={r} 
                    className={`report-item ${selectedReport === r ? 'active' : ''}`}
                    onClick={() => setSelectedReport(r)}
                  >
                    <FileText size={14}/> {r}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="config-group mt-md">
              <label>Date Range</label>
              <div className="date-selector">
                <Calendar size={14}/>
                <select>
                  <option>Last 24 Hours</option>
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                  <option>Custom Range...</option>
                </select>
              </div>
            </div>

            <button className="btn-primary full-width mt-lg" onClick={handleGenerate}>
              {generating ? 'Generating...' : 'Generate Report'}
            </button>
          </ChartCard>
        </div>

        <div className="reports-preview">
          <ChartCard 
            title="Report Preview" 
            subtitle={selectedReport}
            action={
              <div className="export-actions">
                <button className="btn-secondary"><Download size={14}/> PDF</button>
                <button className="btn-secondary"><Download size={14}/> CSV</button>
              </div>
            }
          >
            {generating ? (
              <div className="preview-loading">
                <div className="spinner"></div>
                <p>Compiling simulated data...</p>
              </div>
            ) : (
              <div className="preview-document">
                <div className="doc-header">
                  <h2>{selectedReport}</h2>
                  <span>Generated: {new Date().toLocaleDateString()}</span>
                </div>
                <div className="doc-body">
                  <div className="doc-section">
                    <h3>Executive Summary</h3>
                    <p>Total renewable generation for the selected period was 342.5 MWh, meeting 84% of total grid demand. System health remained above 98% with 3 minor incidents resolved automatically.</p>
                  </div>
                  <div className="doc-section">
                    <h3>Key Metrics</h3>
                    <table className="doc-table">
                      <tbody>
                        <tr><td>Peak Generation</td><td>18.4 MW</td></tr>
                        <tr><td>Peak Demand</td><td>14.2 MW</td></tr>
                        <tr><td>Battery Cycles</td><td>42</td></tr>
                        <tr><td>Grid Uptime</td><td>100%</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="doc-section">
                    <h3>Notes</h3>
                    <p>Simulation data mock. PDF/CSV export functionality is simulated and will not download physical files in this prototype.</p>
                  </div>
                </div>
              </div>
            )}
          </ChartCard>
        </div>
      </div>
    </div>
  );
};
