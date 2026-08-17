import React from 'react';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const ChartCard: React.FC<ChartCardProps> = ({ title, subtitle, action, children, className = '' }) => {
  return (
    <article className={`chart-card ${className}`}>
      <div className="chart-card-header">
        <div>
          <h2 className="chart-card-title">{title}</h2>
          {subtitle && <span className="chart-card-subtitle">{subtitle}</span>}
        </div>
        {action && <div className="chart-card-action">{action}</div>}
      </div>
      <div className="chart-card-content">
        {children}
      </div>
    </article>
  );
};
