
import React from 'react';
import { MOCK_ALERTS } from '../mockData';

const AlertsList: React.FC = () => {
  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-slate-800">Upozornění a anomaly detection</h2>
        <div className="flex space-x-2">
          <button className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
            Označit vše jako přečtené
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {MOCK_ALERTS.map(alert => (
          <div 
            key={alert.id} 
            className={`p-5 rounded-2xl border transition-all ${
              alert.severity === 'high' ? 'bg-rose-50 border-rose-100' :
              alert.severity === 'medium' ? 'bg-amber-50 border-amber-100' :
              'bg-white border-slate-100 opacity-60'
            } ${alert.resolved ? 'grayscale' : ''}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex space-x-4">
                <div className={`mt-1 w-10 h-10 rounded-full flex items-center justify-center ${
                  alert.severity === 'high' ? 'bg-rose-500 text-white shadow-lg shadow-rose-200' :
                  alert.severity === 'medium' ? 'bg-amber-500 text-white' :
                  'bg-slate-200 text-slate-500'
                }`}>
                  <i className={`fa-solid ${
                    alert.severity === 'high' ? 'fa-triangle-exclamation' :
                    alert.severity === 'medium' ? 'fa-circle-exclamation' : 'fa-info'
                  }`}></i>
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-800">{alert.location}</span>
                    <span className="text-xs text-slate-400">• {alert.timestamp}</span>
                  </div>
                  <p className={`mt-1 text-sm ${alert.severity === 'high' ? 'text-rose-900 font-medium' : 'text-slate-600'}`}>
                    {alert.message}
                  </p>
                  <div className="mt-3 flex space-x-2">
                    {!alert.resolved && (
                      <button className="px-3 py-1 text-xs font-bold bg-white border border-slate-200 rounded shadow-sm hover:border-slate-300 transition-all text-slate-700">
                        Vyřešit
                      </button>
                    )}
                    <button className="px-3 py-1 text-xs font-bold text-slate-500 hover:text-slate-700">
                      Zobrazit detail
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                  alert.severity === 'high' ? 'bg-rose-100 text-rose-700' :
                  alert.severity === 'medium' ? 'bg-amber-100 text-amber-700' :
                  'bg-slate-100 text-slate-500'
                }`}>
                  {alert.severity}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-6 bg-slate-100 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-400 mb-3 shadow-sm">
          <i className="fa-solid fa-plus"></i>
        </div>
        <h4 className="font-bold text-slate-700">Přidat vlastní limit</h4>
        <p className="text-xs text-slate-500 max-w-xs mt-1">
          Nastavte si automatické notifikace pro specifická odběrná místa při překročení KPI o X procent.
        </p>
        <button className="mt-4 px-4 py-2 bg-slate-800 text-white rounded-xl text-sm font-semibold hover:bg-slate-700 transition-colors">
          Konfigurovat alarm
        </button>
      </div>
    </div>
  );
};

export default AlertsList;
