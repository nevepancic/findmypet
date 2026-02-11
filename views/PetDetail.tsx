
import React from 'react';
import { AppView, PetReport, PetStatus } from '../types';

interface PetDetailViewProps {
  pet: PetReport;
  onNavigate: (view: AppView) => void;
}

const PetDetailView: React.FC<PetDetailViewProps> = ({ pet, onNavigate }) => {
  return (
    <div className="bg-white min-h-screen pb-32">
      {/* Header Sticky */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md px-4 py-4 flex items-center justify-between">
        <button onClick={() => onNavigate('home')} className="p-2 -ml-2 text-slate-900">
          <span className="material-icons-round">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold">Pet Profile</h1>
        <button className="p-2 text-slate-900">
          <span className="material-icons-round">more_horiz</span>
        </button>
      </header>

      {/* Main Content */}
      <main>
        {/* Image Slider Mock */}
        <div className="relative h-[400px] w-full">
          <img src={pet.imageUrl} className="w-full h-full object-cover" />
          <div className={`absolute top-6 left-6 px-4 py-1.5 rounded-full text-white font-bold text-xs uppercase tracking-widest ${pet.status === PetStatus.LOST ? 'bg-urgent-red' : 'bg-primary text-slate-900'}`}>
            {pet.status}
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            <div className="w-2 h-2 rounded-full bg-white"></div>
            <div className="w-2 h-2 rounded-full bg-white/40"></div>
            <div className="w-2 h-2 rounded-full bg-white/40"></div>
          </div>
        </div>

        <div className="px-6 py-8 space-y-8">
          {/* Info Block */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-extrabold">{pet.name || 'Unknown'}</h2>
              <p className="text-slate-500 font-medium flex items-center gap-1.5 mt-1">
                <span className="material-icons-round text-sm">pets</span>
                {pet.breed} • Male • 3 Years
              </p>
            </div>
            <button className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary active:scale-90 transition-transform">
              <span className="material-icons-round">favorite_border</span>
            </button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'COLOR', value: pet.colors[0] },
              { label: 'WEIGHT', value: '28 kg' },
              { label: 'SIZE', value: 'Large' }
            ].map(item => (
              <div key={item.label} className="bg-slate-50 rounded-2xl p-4 flex flex-col items-center justify-center border border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 mb-1">{item.label}</span>
                <span className="font-bold text-sm">{item.value}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold border-l-4 border-primary pl-3">Description</h3>
            <p className="text-slate-600 leading-relaxed">
              {pet.name || 'This pet'} went missing from our backyard on Tuesday afternoon. Wearing a bright blue collar with a silver bone-shaped tag. Is microchipped and has a very distinctive small white patch on chest.
            </p>
          </section>

          {/* Personality Tags */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold border-l-4 border-primary pl-3">Personality</h3>
            <div className="flex flex-wrap gap-2">
              {['Friendly', 'Loves Treats', 'Shy with Dogs'].map(tag => (
                <span key={tag} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-slate-500 italic text-sm mt-3">
              "{pet.name} is very food-motivated. If you see him, try offering a treat while calling his name softly. Please don't chase him."
            </p>
          </section>

          {/* Last Seen Map */}
          <section className="space-y-3">
            <h3 className="text-lg font-bold border-l-4 border-primary pl-3">Last Seen</h3>
            <div className="flex items-center gap-2 text-slate-700">
              <span className="material-icons-round text-primary">location_on</span>
              <div>
                <p className="font-bold text-sm">{pet.location}</p>
                <p className="text-xs text-slate-400">October 24, 2023 at 4:30 PM</p>
              </div>
            </div>
            <div className="h-48 bg-slate-100 rounded-3xl overflow-hidden relative">
              <img src="https://picsum.photos/400/200?blur=1" className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="material-icons-round text-primary text-4xl">location_on</span>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="bg-slate-50 rounded-3xl p-6 text-center space-y-4">
            <p className="font-bold text-slate-700">Help us find {pet.name || 'this pet'}</p>
            <div className="flex justify-center gap-6">
              {[
                { icon: 'facebook', label: 'Facebook', color: 'bg-blue-600' },
                { icon: 'whatsapp', label: 'WhatsApp', color: 'bg-green-500' },
                { icon: 'share', label: 'Share link', color: 'bg-slate-800' }
              ].map(social => (
                <div key={social.label} className="flex flex-col items-center gap-2">
                  <div className={`w-12 h-12 rounded-full ${social.color} flex items-center justify-center text-white shadow-lg`}>
                    <span className="material-icons-round">{social.icon === 'whatsapp' ? 'chat' : social.icon}</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase">{social.label}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Persistent Sticky Bottom Action */}
      <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-xl border-t border-slate-100 px-6 py-6 flex items-center gap-4 z-50">
        <button className="p-4 bg-slate-100 rounded-2xl text-slate-600">
          <span className="material-icons-round">bookmark_border</span>
        </button>
        <button className="flex-1 py-4 bg-primary text-slate-900 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/30 active:scale-95 transition-all">
          <span className="material-icons-round">call</span>
          Contact Owner
        </button>
      </footer>
    </div>
  );
};

export default PetDetailView;
