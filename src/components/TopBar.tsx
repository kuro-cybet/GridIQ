import React from 'react';
import { Menu, Bell } from 'lucide-react';
import { useSimulation } from '../data/simulation';

interface TopBarProps {
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const TopBar: React.FC<TopBarProps> = ({ setMenuOpen }) => {
  const { running, setRunning, alerts } = useSimulation();

  const activeAlertCount = alerts.filter(a => a.status === 'Active').length;

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobileMenu" onClick={() => setMenuOpen(v => !v)}>
          <Menu />
        </button>
        <div className="page-context">
          <div className="eyebrow">SMART RENEWABLE ENERGY GRID</div>
          <h1>Operations Dashboard</h1>
        </div>
      </div>
      <div className="topbar-right">
        <button 
          className={`live-toggle ${running ? 'active' : 'paused'}`} 
          onClick={() => setRunning(v => !v)}
        >
          <span className="live-dot" /> 
          {running ? 'LIVE SIMULATION' : 'PAUSED'}
        </button>
        <button className="notification-btn">
          <Bell size={18} />
          {activeAlertCount > 0 && <b className="badge">{activeAlertCount}</b>}
        </button>
        <div className="avatar">GO</div>
      </div>
    </header>
  );
};
