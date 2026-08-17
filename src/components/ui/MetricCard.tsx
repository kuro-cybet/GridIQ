import React from 'react';

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  note?: string;
  status?: 'good' | 'warning' | 'critical' | 'neutral';
}

export const MetricCard: React.FC<MetricCardProps> = ({ icon, label, value, note, status = 'neutral' }) => {
  return (
    <article className="metric-card">
      <div className="metric-header">
        <div className="metric-icon">{icon}</div>
        <span className="metric-label">{label}</span>
      </div>
      <div className="metric-value">{value}</div>
      {note && <div className={`metric-note status-${status}`}>{note}</div>}
    </article>
  );
};
