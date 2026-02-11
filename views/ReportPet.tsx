
import React, { useState } from 'react';
import { AppView, PetReport, PetStatus } from '../types';

interface ReportPetViewProps {
  onNavigate: (view: AppView) => void;
}

const ReportPetView: React.FC<ReportPetViewProps> = ({ onNavigate }) => {
  const [step, setStep] = useState(2);
  const [species, setSpecies] = useState('Dog');
  const [selectedColors, setSelectedColors] = useState<string[]>(['White', 'Brown']);

  const toggleColor = (color: string) => {
    if (selectedColors.includes(color)) {
      setSelectedColors(prev => prev.filter(c => c !== color));
    } else if (selectedColors.length < 2) {
      setSelectedColors(prev => [...prev, color]);
    }
  };

  return (
    <div className="bg-white min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 py-4 flex items-center justify-between">
        <button onClick={() => onNavigate('home')} className="p-2 -ml-2 text-slate-500">
          <span className="material-icons-round">close</span>
        </button>
        <h1 className="text-lg font-bold">Report Pet</h1>
        <button className="text-primary font-semibold text-sm">Save Draft</button>
      </header>

      {/* Progress */}
      <div className="px-6 py-4 bg-white">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">Step {step} of 4</span>
          <span className="text-xs font-medium text-slate-400">Pet Details</span>
        </div>
        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-primary transition-all duration-500 ease-out" style={{ width: `${(step / 4) * 100}%` }}></div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow px-6 py-6 pb-32 space-y-8 overflow-y-auto">
        <section className="space-y-6">
          {/* Species */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-600">What kind of pet is it?</label>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {['Dog', 'Cat', 'Bird', 'Other'].map(type => (
                <button
                  key={type}
                  onClick={() => setSpecies(type)}
                  className={`flex-shrink-0 px-6 py-3 rounded-xl border-2 transition-all font-bold ${species === type ? 'bg-primary border-primary text-slate-900' : 'bg-white border-slate-200 text-slate-500 font-medium'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Breed */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600">Breed</label>
            <div className="relative">
              <input 
                className="w-full px-4 py-4 rounded-xl border-slate-200 focus:ring-primary focus:border-primary" 
                placeholder="Search breeds (e.g. Golden Retriever)" 
                type="text"
              />
              <span className="material-icons-round absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            </div>
          </div>

          {/* Colors */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-slate-600">Primary Colors (Select up to 2)</label>
            <div className="flex flex-wrap gap-2">
              {['Black', 'White', 'Brown', 'Grey', 'Golden', 'Cream'].map(color => (
                <button
                  key={color}
                  onClick={() => toggleColor(color)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${selectedColors.includes(color) ? 'bg-primary/20 border-primary text-slate-900 font-bold' : 'bg-slate-100 border-transparent text-slate-500'}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Markings */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-600">Distinctive Markings</label>
            <textarea 
              className="w-full px-4 py-4 rounded-xl border-slate-200 focus:ring-primary focus:border-primary" 
              placeholder="E.g. Has a blue collar, white patch on chest, or limps slightly..." 
              rows={3}
            />
          </div>

          {/* Location Preview */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-600">Last Seen Location</label>
              <button className="text-xs font-bold text-primary flex items-center">
                <span className="material-icons-round text-sm mr-1">my_location</span>
                Current Location
              </button>
            </div>
            <div className="relative h-48 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="flex flex-col items-center">
                  <span className="material-icons-round text-primary text-4xl drop-shadow-lg">location_on</span>
                  <div className="bg-white px-3 py-1 rounded-full shadow-lg text-[10px] font-bold mt-1 uppercase">Drag to Pin</div>
                </div>
              </div>
            </div>
            <div className="p-4 bg-primary/10 rounded-xl border border-primary/20 flex items-start gap-3">
              <span className="material-icons-round text-primary">info</span>
              <p className="text-xs leading-relaxed text-slate-600">
                Drop a pin exactly where you last saw the pet. This will notify volunteers within a 5-mile radius.
              </p>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4 pt-4">
            <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-widest">Contact Details</h2>
            <div className="grid grid-cols-1 gap-4">
              <input className="w-full px-4 py-4 rounded-xl border-slate-200" placeholder="Full Name" type="text" />
              <input className="w-full px-4 py-4 rounded-xl border-slate-200" placeholder="Phone Number" type="tel" />
              <label className="flex items-center gap-3 p-2">
                <div className="relative inline-flex items-center cursor-pointer">
                  <input defaultChecked className="sr-only peer" type="checkbox" />
                  <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                </div>
                <span className="text-xs font-medium text-slate-500">Hide my number from public listing</span>
              </label>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-xl border-t border-slate-200 p-6 flex items-center gap-4">
        <button onClick={() => onNavigate('home')} className="flex-1 py-4 rounded-xl font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 transition-colors">
          Back
        </button>
        <button onClick={() => onNavigate('home')} className="flex-[2] py-4 rounded-xl font-bold bg-primary text-slate-900 shadow-lg shadow-primary/20 hover:brightness-95 transition-all">
          Next Step
        </button>
      </footer>
    </div>
  );
};

export default ReportPetView;
