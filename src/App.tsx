import React, { useState } from 'react';
import { SimulationProvider } from './data/simulation';
import { Layout } from './components/Layout';
import { Overview } from './pages/Overview';
import { RenewableAssets } from './pages/RenewableAssets';
import { BatteryControl } from './pages/Battery';
import { Faults } from './pages/Faults';
import { Forecasts } from './pages/Forecasts';
import { Reports } from './pages/Reports';
import { Login } from './pages/Login';

type UserRole = 'operator' | 'viewer' | null;

const AppContent = ({ userRole, onLogout }: { userRole: UserRole, onLogout: () => void }) => {
  const [activePage, setActivePage] = useState('Overview');

  const renderPage = () => {
    switch (activePage) {
      case 'Overview': return <Overview />;
      case 'Renewable Assets': return <RenewableAssets />;
      case 'Battery': return <BatteryControl userRole={userRole} />;
      case 'Faults & Alerts': return <Faults userRole={userRole} />;
      case 'Forecasts': return <Forecasts />;
      case 'Reports': return <Reports />;
      default: return <Overview />;
    }
  };

  return (
    <Layout activePage={activePage} setActivePage={setActivePage} userRole={userRole} onLogout={onLogout}>
      {renderPage()}
    </Layout>
  );
};

function App() {
  const [userRole, setUserRole] = useState<UserRole>(null);

  if (!userRole) {
    return <Login onLogin={setUserRole} />;
  }

  return (
    <SimulationProvider>
      <AppContent userRole={userRole} onLogout={() => setUserRole(null)} />
    </SimulationProvider>
  );
}

export default App;
