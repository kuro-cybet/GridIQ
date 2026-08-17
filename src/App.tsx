import React, { useState } from 'react';
import { SimulationProvider } from './data/simulation';
import { Layout } from './components/Layout';
import { Overview } from './pages/Overview';
import { RenewableAssets } from './pages/RenewableAssets';
import { BatteryControl } from './pages/Battery';
import { Faults } from './pages/Faults';
import { Forecasts } from './pages/Forecasts';
import { Reports } from './pages/Reports';

const AppContent = () => {
  const [activePage, setActivePage] = useState('Overview');

  const renderPage = () => {
    switch (activePage) {
      case 'Overview': return <Overview />;
      case 'Renewable Assets': return <RenewableAssets />;
      case 'Battery': return <BatteryControl />;
      case 'Faults & Alerts': return <Faults />;
      case 'Forecasts': return <Forecasts />;
      case 'Reports': return <Reports />;
      default: return <Overview />;
    }
  };

  return (
    <Layout activePage={activePage} setActivePage={setActivePage}>
      {renderPage()}
    </Layout>
  );
};

function App() {
  return (
    <SimulationProvider>
      <AppContent />
    </SimulationProvider>
  );
}

export default App;
