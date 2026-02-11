
import React from 'react';
import { AppView, PetReport, PetStatus } from '../types';
import { MOCK_REPORTS } from '../constants';

interface HomeViewProps {
  onNavigate: (view: AppView, pet?: PetReport) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  return (
    <div className="pb-32">
      {/* Top Nav */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary/10 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="material-icons-round text-white text-xl">pets</span>
          </div>
          <span className="font-display font-bold text-xl tracking-tight">FindMyPet</span>
        </div>
        <button className="p-2 hover:bg-primary/10 rounded-full transition-colors">
          <span className="material-icons-round">notifications_none</span>
        </button>
      </nav>

      {/* Hero */}
      <section className="px-5 py-8">
        <h1 className="font-display text-4xl font-extrabold leading-tight mb-2">
          Bring them <span className="text-primary">home</span> faster.
        </h1>
        <p className="text-slate-500 text-lg mb-8">
          The fastest way to report and find lost pets in your neighborhood.
        </p>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => onNavigate('report')}
            className="flex flex-col items-center justify-center p-6 bg-urgent-red text-white rounded-2xl shadow-lg shadow-urgent-red/20 active:scale-95 transition-transform"
          >
            <span className="material-icons-round text-3xl mb-2">error_outline</span>
            <span className="font-bold text-sm">I Lost a Pet</span>
          </button>
          <button 
            onClick={() => onNavigate('report')}
            className="flex flex-col items-center justify-center p-6 bg-primary text-slate-900 rounded-2xl shadow-lg shadow-primary/20 active:scale-95 transition-transform"
          >
            <span className="material-icons-round text-3xl mb-2">check_circle_outline</span>
            <span className="font-bold text-sm">I Found a Pet</span>
          </button>
        </div>
      </section>

      {/* Search */}
      <section className="px-5 mb-8">
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <span className="material-icons-round text-slate-400">location_on</span>
          </div>
          <input 
            className="w-full pl-12 pr-12 py-4 bg-white border-none rounded-xl shadow-sm ring-1 ring-slate-200 focus:ring-2 focus:ring-primary transition-all" 
            placeholder="Zip code or city..." 
            type="text"
          />
          <button className="absolute inset-y-0 right-2 flex items-center px-3 text-primary">
            <span className="material-icons-round">my_location</span>
          </button>
        </div>
      </section>

      {/* Recently Reported */}
      <section className="px-5">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="font-display font-bold text-xl">Recently Reported</h2>
            <p className="text-xs text-slate-500">Helping pets near you</p>
          </div>
          <button 
            onClick={() => onNavigate('explore')}
            className="text-primary font-bold text-sm flex items-center gap-1"
          >
            See all <span className="material-icons-round text-sm">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {MOCK_REPORTS.map(pet => (
            <div 
              key={pet.id} 
              onClick={() => onNavigate('detail', pet)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 cursor-pointer active:scale-95 transition-transform"
            >
              <div className="relative h-40">
                <img alt={pet.breed} src={pet.imageUrl} className="w-full h-full object-cover" />
                <div className={`absolute top-2 left-2 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${pet.status === PetStatus.LOST ? 'bg-urgent-red' : 'bg-primary'}`}>
                  {pet.status}
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-bold text-sm">{pet.name || 'Unknown'}</h3>
                <p className="text-[10px] text-slate-500 truncate">{pet.breed} • {pet.distance}</p>
                <div className="mt-3 flex items-center gap-1 text-slate-400">
                  <span className="material-icons-round text-[14px]">location_on</span>
                  <span className="text-[10px]">{pet.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="px-5 py-12 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
          <span className="material-icons-round text-primary text-sm">favorite</span>
          <span className="text-xs font-bold text-slate-700">1,248 Pets reunited this month</span>
        </div>
        <p className="text-xs text-slate-400 px-8 leading-relaxed">
          Join thousands of pet owners and volunteers making our neighborhoods safer for every animal.
        </p>
      </section>
    </div>
  );
};

export default HomeView;
