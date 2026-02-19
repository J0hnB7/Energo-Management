
import React, { useState, useEffect, useCallback } from 'react';
import { View, EnergyMedium, ConsumptionData } from './types';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import Analytics from './components/Analytics';
import ESGReport from './components/ESGReport';
import AlertsList from './components/AlertsList';
import { generateMockData } from './mockData';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [data, setData] = useState<ConsumptionData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState<string>('All Locations');

  // Simulated Google Apps Script fetch function
  const fetchDataFromGAS = useCallback(() => {
    setIsLoading(true);
    // In a real Google Apps Script environment, you'd use:
    // google.script.run.withSuccessHandler(setData).getEnergyData();
    
    // Simulating delay for realistic UI
    setTimeout(() => {
      const mockData = generateMockData();
      setData(mockData);
      setIsLoading(false);
    }, 800);
  }, []);

  useEffect(() => {
    fetchDataFromGAS();
  }, [fetchDataFromGAS]);

  const renderView = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full space-y-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium">Načítám energetická data...</p>
        </div>
      );
    }

    const filteredData = selectedLocation === 'All Locations' 
      ? data 
      : data.filter(d => d.location === selectedLocation);

    switch (currentView) {
      case 'dashboard':
        return <Dashboard data={filteredData} />;
      case 'analytics':
        return <Analytics data={filteredData} />;
      case 'esg':
        return <ESGReport data={filteredData} />;
      case 'alerts':
        return <AlertsList />;
      default:
        return <Dashboard data={filteredData} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50 overflow-y-auto">
        <Topbar 
          selectedLocation={selectedLocation} 
          setSelectedLocation={setSelectedLocation}
          title={currentView.charAt(0).toUpperCase() + currentView.slice(1)}
        />
        
        <div className="p-6">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
