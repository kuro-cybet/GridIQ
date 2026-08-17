import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  setActivePage: (page: string) => void;
  userRole: 'operator' | 'viewer' | null;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activePage, setActivePage, userRole, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-layout">
      <Sidebar 
        menuOpen={menuOpen} 
        setMenuOpen={setMenuOpen} 
        activePage={activePage} 
        setActivePage={setActivePage} 
      />
      <div className="main-content">
        <TopBar setMenuOpen={setMenuOpen} userRole={userRole} onLogout={onLogout} />
        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
};
