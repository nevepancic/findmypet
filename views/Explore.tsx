
import React from 'react';
import { AppView, PetReport, PetStatus } from '../types';
import { MOCK_REPORTS } from '../constants';

interface ExploreViewProps {
  onNavigate: (view: AppView, pet?: PetReport) => void;
}

const ExploreView: React.FC<ExploreViewProps> = ({ onNavigate }) => {
  return (
    <div className="h-screen bg-background-light overflow-hidden flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-primary/10 px-4 pt-4 pb-2">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="relative flex-1">
            <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
            <input 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary shadow-sm" 
              placeholder="Search breeds, colors..." 
              type="text" 
            />
          </div>
          <button className="bg-primary text-slate-900 p-2.5 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center">
            <span className="material-icons-round text-xl">tune</span>
          </button>
        </div>
        
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {['All Pets', 'Dogs', 'Cats', 'Birds', 'Nearby'].map((tag, idx) => (
            <button 
              key={tag} 
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${idx === 0 ? 'bg-primary text-slate-900' : 'bg-white border border-slate-200 text-slate-600'}`}
            >
              {tag}
            </button>
          ))}
        </div>
      </header>

      {/* Map Area */}
      <main className="relative flex-grow bg-slate-200 overflow-hidden">
        {/* Mock Map Background */}
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#2bee8c_1px,transparent_1px)] [background-size:20px_20px]"></div>
        
        {/* Floating Pins */}
        <div className="absolute top-[30%] left-[25%] animate-bounce">
          <div className="w-12 h-12 rounded-full border-4 border-primary overflow-hidden shadow-2xl bg-white">
            <img src={MOCK_REPORTS[0].imageUrl} className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="absolute top-[50%] right-[30%]">
          <div className="w-10 h-10 rounded-full border-4 border-urgent-red overflow-hidden shadow-2xl bg-white">
            <img src={MOCK_REPORTS[1].imageUrl} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Save Search Button */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-primary/20 shadow-xl backdrop-blur-sm active:scale-95 transition-all">
            <span className="material-icons-round text-primary text-sm">notifications</span>
            <span className="text-xs font-semibold text-slate-600">Save this search</span>
          </button>
        </div>

        {/* Bottom Sheet Toggle */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40">
          <div className="flex bg-slate-900/90 backdrop-blur-md rounded-full p-1 shadow-2xl">
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-slate-900">
              <span className="material-icons-round text-sm">grid_view</span>
              <span className="text-xs font-bold">List</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full text-slate-400">
              <span className="material-icons-round text-sm">map</span>
              <span className="text-xs font-bold">Map</span>
            </button>
          </div>
        </div>
      </main>

      {/* Results Bottom Sheet */}
      <div className="bg-white rounded-t-[2.5rem] shadow-[0_-10px_25px_-5px_rgba(0,0,0,0.1)] h-[40%] overflow-hidden flex flex-col z-30">
        <div className="flex flex-col items-center py-4 shrink-0">
          <div className="w-12 h-1 bg-slate-300 rounded-full mb-1"></div>
          <h2 className="text-sm font-bold text-slate-400">12 Pets nearby</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto px-4 pb-20">
          <div className="grid grid-cols-2 gap-4">
            {MOCK_REPORTS.map(pet => (
              <div 
                key={pet.id} 
                onClick={() => onNavigate('detail', pet)}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100"
              >
                <div className="relative h-32">
                  <img src={pet.imageUrl} className="w-full h-full object-cover" />
                  <span className={`absolute top-2 left-2 px-2 py-0.5 text-white text-[9px] font-bold rounded-full uppercase tracking-wider ${pet.status === PetStatus.LOST ? 'bg-urgent-red' : 'bg-primary'}`}>
                    {pet.status}
                  </span>
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-xs">{pet.name || 'Unknown'}</h3>
                  <p className="text-[10px] text-slate-500 mb-2 truncate">{pet.breed}</p>
                  <div className="flex justify-between items-center text-[9px] text-slate-400">
                    <span className="flex items-center text-primary"><span className="material-icons-round text-[10px] mr-0.5">location_on</span>{pet.distance}</span>
                    <span>{pet.timeAgo}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreView;
