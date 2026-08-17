import React from 'react';
import { Menu, Bell, LogOut } from 'lucide-react';
import { useSimulation } from '../data/simulation';

interface TopBarProps {
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  userRole: 'operator' | 'viewer' | null;
  onLogout: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ setMenuOpen, userRole, onLogout }) => {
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
        <div className="user-role-display" style={{display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '12px', paddingLeft: '12px', borderLeft: '1px solid var(--border-color)'}}>
          <div style={{textAlign: 'right'}}>
            <span style={{display: 'block', fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase'}}>{userRole === 'operator' ? 'Operator' : 'Viewer'}</span>
            <strong style={{fontSize: '12px', color: 'var(--text-primary)'}}>Session Active</strong>
          </div>
          <button onClick={onLogout} title="Logout" style={{background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)'}}>
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};
