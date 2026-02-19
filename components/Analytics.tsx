
import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';
import { ConsumptionData, EnergyMedium } from '../types';

interface AnalyticsProps {
  data: ConsumptionData[];
}

const Analytics: React.FC<AnalyticsProps> = ({ data }) => {
  const [activeMedium, setActiveMedium] = useState<EnergyMedium>(EnergyMedium.ELECTRICITY);

  const filteredData = useMemo(() => {
    return data.filter(d => d.medium === activeMedium);
  }, [data, activeMedium]);

  const locationComparison = useMemo(() => {
    const locations = Array.from(new Set(data.map(d => d.location)));
    return locations.map(loc => ({
      name: loc,
      consumption: data.filter(d => d.location === loc && d.medium === activeMedium).reduce((acc, curr) => acc + curr.value, 0),
      cost: data.filter(d => d.location === loc && d.medium === activeMedium).reduce((acc, curr) => acc + curr.cost, 0)
    }));
  }, [data, activeMedium]);

  const mediumTabs = [
    { type: EnergyMedium.ELECTRICITY, icon: 'fa-bolt', color: 'text-blue-500' },
    { type: EnergyMedium.GAS, icon: 'fa-fire', color: 'text-amber-500' },
    { type: EnergyMedium.WATER, icon: 'fa-droplet', color: 'text-cyan-500' },
    { type: EnergyMedium.HEAT, icon: 'fa-temperature-high', color: 'text-rose-500' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {mediumTabs.map(tab => (
          <button
            key={tab.type}
            onClick={() => setActiveMedium(tab.type)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl border transition-all ${
              activeMedium === tab.type 
                ? 'bg-white border-emerald-500 text-emerald-700 ring-2 ring-emerald-500/10' 
                : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300'
            }`}
          >
            <i className={`fa-solid ${tab.icon} ${activeMedium === tab.type ? 'text-emerald-500' : tab.color}`}></i>
            <span className="font-semibold">{tab.type}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6">Detailní spotřeba: {activeMedium}</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filteredData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="timestamp" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6">Benchmarking lokalit</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={locationComparison}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Bar name="Spotřeba (kWh)" dataKey="consumption" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar name="Náklady (CZK)" dataKey="cost" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Historické záznamy</h3>
          <button className="text-emerald-600 text-sm font-semibold flex items-center hover:underline">
            <i className="fa-solid fa-file-csv mr-2"></i> Stáhnout CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-3">Datum</th>
                <th className="px-6 py-3">Lokalita</th>
                <th className="px-6 py-3">Spotřeba (kWh)</th>
                <th className="px-6 py-3">Náklady (CZK)</th>
                <th className="px-6 py-3">CO2 (kg)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.slice(-10).reverse().map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-3 font-medium text-slate-700">{item.timestamp}</td>
                  <td className="px-6 py-3 text-slate-600">{item.location}</td>
                  <td className="px-6 py-3 font-bold text-slate-800">{item.value.toLocaleString()}</td>
                  <td className="px-6 py-3 text-slate-800">{item.cost.toLocaleString()}</td>
                  <td className="px-6 py-3 text-slate-500">{item.co2.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
