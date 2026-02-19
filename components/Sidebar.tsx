
import React from 'react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-pie' },
    { id: 'analytics', label: 'Analytika', icon: 'fa-chart-line' },
    { id: 'esg', label: 'ESG & Audit', icon: 'fa-leaf' },
    { id: 'alerts', label: 'Alerting', icon: 'fa-bell' },
  ];

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
          <i className="fa-solid fa-bolt text-white"></i>
        </div>
        <span className="text-xl font-bold text-white tracking-tight">ENERVIsion</span>
      </div>
      
      <nav className="flex-1 px-4 mt-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as View)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              currentView === item.id 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <i className={`fa-solid ${item.icon} w-5`}></i>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 bg-slate-800/50 m-4 rounded-xl">
        <div className="text-xs text-slate-400 uppercase font-semibold mb-2">Stav systému</div>
        <div className="flex items-center space-x-2 text-sm">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span>Všechny senzory aktivní</span>
        </div>
      </div>
      
      <div className="p-4 border-t border-slate-800 mt-auto">
        <button className="flex items-center space-x-3 text-sm hover:text-white transition-colors">
          <i className="fa-solid fa-gear"></i>
          <span>Nastavení</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
