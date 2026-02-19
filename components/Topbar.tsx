
import React from 'react';

interface TopbarProps {
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  title: string;
}

const Topbar: React.FC<TopbarProps> = ({ selectedLocation, setSelectedLocation, title }) => {
  const locations = ['All Locations', 'Prague HQ', 'Brno Branch', 'Ostrava Warehouse'];

  return (
    <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center space-x-4">
        <h1 className="text-lg font-semibold text-slate-800">{title}</h1>
        <div className="h-4 w-[1px] bg-slate-200"></div>
        <div className="flex items-center space-x-2">
          <i className="fa-solid fa-location-dot text-slate-400 text-sm"></i>
          <select 
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="bg-transparent border-none text-sm font-medium text-slate-600 focus:ring-0 cursor-pointer hover:text-emerald-600"
          >
            {locations.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="text-slate-400 hover:text-slate-600">
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
        <button className="flex items-center space-x-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium text-slate-700 transition-colors">
          <i className="fa-solid fa-file-export text-slate-500"></i>
          <span>Export</span>
        </button>
        <div className="h-8 w-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-white shadow-sm">
          JD
        </div>
      </div>
    </header>
  );
};

export default Topbar;
