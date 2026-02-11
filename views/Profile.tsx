
import React from 'react';
import { AppView, PetReport, PetStatus } from '../types';
import { MY_REPORTS } from '../constants';

interface ProfileViewProps {
  onNavigate: (view: AppView, pet?: PetReport) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ onNavigate }) => {
  return (
    <div className="pb-32 min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background-light/80 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-primary/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="material-icons-round text-primary">person</span>
          </div>
          <div>
            <h1 className="text-xs text-slate-500 font-medium uppercase tracking-wider">Welcome back</h1>
            <p className="text-base font-bold">Alex Johnson</p>
          </div>
        </div>
        <button className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center border border-slate-100">
          <span className="material-icons-round">menu</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="px-6 py-6 space-y-8">
        {/* My Reports */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">My Reports</h2>
            <button className="text-primary text-sm font-semibold">View all</button>
          </div>
          <div className="space-y-4">
            {MY_REPORTS.map(pet => (
              <div 
                key={pet.id} 
                onClick={() => onNavigate('detail', pet)}
                className={`bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex gap-4 cursor-pointer active:scale-95 transition-transform ${pet.status === PetStatus.REUNITED ? 'opacity-70' : ''}`}
              >
                <div className="relative shrink-0">
                  <img src={pet.imageUrl} className={`w-20 h-20 rounded-xl object-cover ${pet.status === PetStatus.REUNITED ? 'grayscale' : ''}`} />
                  {pet.status === PetStatus.LOST && (
                    <span className="absolute -top-1 -left-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-base">{pet.name}</h3>
                      <p className="text-xs text-slate-500">{pet.breed}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tight border ${pet.status === PetStatus.LOST ? 'bg-primary/10 text-primary border-primary/20' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                      {pet.status === PetStatus.LOST ? 'Active' : 'Reunited'}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center text-xs text-slate-400">
                    <span className="material-icons-round text-sm mr-1">{pet.status === PetStatus.LOST ? 'location_on' : 'history'}</span>
                    {pet.timeAgo === 'Active' ? pet.location : pet.timeAgo}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Inbox */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Recent Messages</h2>
            <span className="bg-primary px-2 py-0.5 rounded-full text-[10px] font-bold text-slate-900">2 New</span>
          </div>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
            <div className="p-4 flex gap-4 border-b border-slate-50">
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
                  <img src="https://picsum.photos/100" />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary border-2 border-white rounded-full"></div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between">
                  <h4 className="font-bold text-sm truncate">John Doe</h4>
                  <span className="text-[10px] text-slate-400">14:30</span>
                </div>
                <p className="text-xs text-slate-500 truncate mt-1">"I think I saw your dog near the park..."</p>
              </div>
            </div>
            <div className="p-4 flex gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <span className="material-icons-round text-primary">apartment</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between">
                  <h4 className="font-bold text-sm truncate">Riverside Shelter</h4>
                  <span className="text-[10px] text-slate-400">Yesterday</span>
                </div>
                <p className="text-xs text-slate-500 truncate mt-1">"A match was found in our database for Max..."</p>
              </div>
            </div>
          </div>
        </section>

        {/* Resources Grid */}
        <section>
          <h2 className="text-lg font-bold mb-4">Helpful Resources</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center justify-center p-5 bg-primary/5 border border-primary/20 rounded-2xl group active:scale-95 transition-all">
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-3">
                <span className="material-icons-round text-primary">map</span>
              </div>
              <span className="text-xs font-bold text-slate-700">Local Shelters</span>
            </button>
            <button className="flex flex-col items-center justify-center p-5 bg-primary/5 border border-primary/20 rounded-2xl group active:scale-95 transition-all">
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center mb-3">
                <span className="material-icons-round text-primary">print</span>
              </div>
              <span className="text-xs font-bold text-slate-700">Poster Maker</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProfileView;
