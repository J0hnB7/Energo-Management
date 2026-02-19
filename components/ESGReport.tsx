
import React from 'react';
import { ConsumptionData } from '../types';

interface ESGReportProps {
  data: ConsumptionData[];
}

const ESGReport: React.FC<ESGReportProps> = ({ data }) => {
  const totalCo2 = data.reduce((acc, curr) => acc + curr.co2, 0) / 1000;
  const greenRatio = 35; // Simulated percentage of green energy

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-8 rounded-2xl text-white shadow-xl">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold mb-2">Auditní ESG Souhrn</h2>
            <p className="text-emerald-100 opacity-90 max-w-md">
              Automaticky generovaný report dle směrnice CSRD pro aktuální fiskální období.
            </p>
          </div>
          <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg font-semibold flex items-center transition-colors">
            <i className="fa-solid fa-file-pdf mr-2"></i> Export do PDF
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
            <div className="text-emerald-200 text-sm font-medium mb-1 uppercase tracking-wider">Scope 2 Emise</div>
            <div className="text-4xl font-bold">{totalCo2.toFixed(1)} <span className="text-xl font-normal">tCO2e</span></div>
          </div>
          <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
            <div className="text-emerald-200 text-sm font-medium mb-1 uppercase tracking-wider">Podíl OZE</div>
            <div className="text-4xl font-bold">{greenRatio}% <span className="text-xl font-normal">mix</span></div>
          </div>
          <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20">
            <div className="text-emerald-200 text-sm font-medium mb-1 uppercase tracking-wider">ESG Skóre</div>
            <div className="text-4xl font-bold tracking-tight">AA- <span className="text-xl font-normal text-emerald-300">Prime</span></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center">
            <i className="fa-solid fa-list-check text-emerald-500 mr-2"></i> Legislativní checklist
          </h3>
          <ul className="space-y-4">
            {[
              { label: 'Identifikace hlavních spotřebičů', status: 'completed' },
              { label: 'Separace dat pro Scope 1 a Scope 2', status: 'completed' },
              { label: 'Validace měřidel certifikovanou autoritou', status: 'pending' },
              { label: 'Analýza dodavatelského řetězce (Scope 3)', status: 'partial' }
            ].map((item, idx) => (
              <li key={idx} className="flex items-center justify-between">
                <span className="text-slate-600">{item.label}</span>
                <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                  item.status === 'completed' ? 'bg-emerald-100 text-emerald-700' :
                  item.status === 'partial' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'
                }`}>
                  {item.status === 'completed' ? 'Splněno' : item.status === 'partial' ? 'Rozpracováno' : 'Čeká'}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center">
            <i className="fa-solid fa-wand-magic-sparkles text-indigo-500 mr-2"></i> AI Insight & Doporučení
          </h3>
          <div className="space-y-4">
            <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100">
              <p className="text-sm text-indigo-900 leading-relaxed">
                "Na základě dat z Pražské centrály doporučujeme instalaci fotovoltaiky o výkonu 50kWp. Návratnost investice se při současných cenách odhaduje na 4.2 roku při započtení státní dotace z programu NZÚ."
              </p>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-sm text-slate-700 leading-relaxed italic">
                Pro generování detailnější analýzy připojte váš Gemini API klíč v nastavení.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ESGReport;
