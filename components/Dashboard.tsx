
import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { ConsumptionData, KPI, EnergyMedium } from '../types';

interface DashboardProps {
  data: ConsumptionData[];
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const stats = useMemo(() => {
    const totalConsumption = data.reduce((acc, curr) => acc + curr.value, 0);
    const totalCost = data.reduce((acc, curr) => acc + curr.cost, 0);
    const totalCo2 = data.reduce((acc, curr) => acc + curr.co2, 0);
    
    return {
      consumption: totalConsumption.toLocaleString('cs-CZ', { maximumFractionDigits: 0 }),
      cost: (totalCost / 1000).toLocaleString('cs-CZ', { maximumFractionDigits: 1 }),
      co2: (totalCo2 / 1000).toLocaleString('cs-CZ', { maximumFractionDigits: 1 })
    };
  }, [data]);

  const kpis: KPI[] = [
    { title: 'Celková spotřeba', value: stats.consumption, unit: 'kWh', trend: -4.2, trendLabel: 'vs min. měsíc', icon: 'fa-bolt', color: 'bg-blue-500' },
    { title: 'Celkové náklady', value: stats.cost, unit: 'tis. CZK', trend: 2.1, trendLabel: 'vs rozpočet', icon: 'fa-sack-dollar', color: 'bg-emerald-500' },
    { title: 'Uhlíková stopa', value: stats.co2, unit: 'tCO2e', trend: -8.5, trendLabel: 'úspora vs 2023', icon: 'fa-leaf', color: 'bg-indigo-500' },
    { title: 'Efektivita budov', value: '92', unit: '%', trend: 1.0, trendLabel: 'stálý trend', icon: 'fa-building', color: 'bg-amber-500' }
  ];

  // Aggregated data for the chart (grouped by date)
  const chartData = useMemo(() => {
    const grouped = data.reduce((acc: any, curr) => {
      if (!acc[curr.timestamp]) {
        acc[curr.timestamp] = { timestamp: curr.timestamp, value: 0 };
      }
      acc[curr.timestamp].value += curr.value;
      return acc;
    }, {});
    return Object.values(grouped).sort((a: any, b: any) => a.timestamp.localeCompare(b.timestamp));
  }, [data]);

  // Medium breakdown for bar chart
  const mediumData = useMemo(() => {
    const mediums = [EnergyMedium.ELECTRICITY, EnergyMedium.GAS, EnergyMedium.WATER, EnergyMedium.HEAT];
    return mediums.map(m => ({
      name: m,
      value: data.filter(d => d.medium === m).reduce((acc, curr) => acc + curr.value, 0)
    }));
  }, [data]);

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#6366f1'];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-10 h-10 ${kpi.color} rounded-xl flex items-center justify-center text-white`}>
                <i className={`fa-solid ${kpi.icon}`}></i>
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${kpi.trend < 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                {kpi.trend > 0 ? '+' : ''}{kpi.trend}%
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{kpi.title}</p>
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl font-bold text-slate-800">{kpi.value}</span>
                <span className="text-sm text-slate-400">{kpi.unit}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{kpi.trendLabel}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">Průběh spotřeby (30 dní)</h3>
            <div className="flex bg-slate-100 p-1 rounded-lg">
              <button className="px-3 py-1 text-xs font-semibold bg-white shadow-sm rounded-md text-slate-800">Dny</button>
              <button className="px-3 py-1 text-xs font-semibold text-slate-500">Měsíce</button>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="timestamp" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  labelClassName="text-slate-500 text-xs font-medium"
                />
                <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6">Rozdělení dle médií</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mediumData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} width={80} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                  {mediumData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {mediumData.map((m, idx) => (
               <div key={idx} className="flex items-center justify-between text-sm">
                 <div className="flex items-center space-x-2">
                   <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[idx]}}></div>
                   <span className="text-slate-600">{m.name}</span>
                 </div>
                 <span className="font-bold text-slate-800">{Math.round(m.value).toLocaleString()} kWh</span>
               </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
