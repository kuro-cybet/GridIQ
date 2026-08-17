import React from 'react';
import { Zap, LayoutDashboard, Sun, BatteryCharging, AlertTriangle, BrainCircuit, BarChart3, ChevronRight } from 'lucide-react';

interface SidebarProps {
  menuOpen: boolean;
  setMenuOpen: (val: boolean) => void;
  activePage: string;
  setActivePage: (page: string) => void;
}

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Renewable Assets', icon: Sun },
  { label: 'Battery', icon: BatteryCharging },
  { label: 'Faults & Alerts', icon: AlertTriangle },
  { label: 'Forecasts', icon: BrainCircuit },
  { label: 'Reports', icon: BarChart3 }
];

export const Sidebar: React.FC<SidebarProps> = ({ menuOpen, setMenuOpen, activePage, setActivePage }) => {
  return (
    <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
      <div className="brand">
        <div className="brandMark"><Zap size={20} /></div>
        <div>
          <b>GridIQ</b>
          <small>Renewable Control</small>
        </div>
      </div>
      <nav>
        {navItems.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className={activePage === label ? 'active' : ''}
            onClick={() => {
              setActivePage(label);
              setMenuOpen(false);
            }}
          >
            <Icon size={18} />
            <span>{label}</span>
            {activePage === label && <ChevronRight size={16} />}
          </button>
        ))}
      </nav>
      <div className="sideBottom">
        <div className="simStatus">
          <span className="sim-dot" /> Simulation Online
        </div>
        <div className="operator">
          ◉ Grid Operator
        </div>
      </div>
    </aside>
  );
};
