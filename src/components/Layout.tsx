import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  setActivePage: (page: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activePage, setActivePage }) => {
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
        <TopBar setMenuOpen={setMenuOpen} />
        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
};
