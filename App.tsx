
import React, { useState } from 'react';
import { AppView, PetReport } from './types';
import HomeView from './views/Home';
import ExploreView from './views/Explore';
import ReportPetView from './views/ReportPet';
import ProfileView from './views/Profile';
import PetDetailView from './views/PetDetail';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedPet, setSelectedPet] = useState<PetReport | null>(null);

  const navigateTo = (view: AppView, pet?: PetReport) => {
    if (pet) setSelectedPet(pet);
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomeView onNavigate={navigateTo} />;
      case 'explore':
        return <ExploreView onNavigate={navigateTo} />;
      case 'report':
        return <ReportPetView onNavigate={navigateTo} />;
      case 'profile':
        return <ProfileView onNavigate={navigateTo} />;
      case 'detail':
        return selectedPet ? <PetDetailView pet={selectedPet} onNavigate={navigateTo} /> : <HomeView onNavigate={navigateTo} />;
      default:
        return <HomeView onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background-light flex flex-col relative overflow-hidden">
      {renderView()}
      
      {/* Bottom Nav Bar - Sticky for Home and Explore */}
      {(['home', 'explore', 'profile'].includes(currentView)) && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50 px-6 pb-8 pt-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-t border-slate-100 flex justify-between items-center">
          <button 
            onClick={() => navigateTo('home')}
            className={`flex flex-col items-center gap-1 ${currentView === 'home' ? 'text-primary' : 'text-slate-400'}`}
          >
            <span className="material-icons-round">dashboard</span>
            <span className="text-[10px] font-bold">Home</span>
          </button>
          <button 
            onClick={() => navigateTo('explore')}
            className={`flex flex-col items-center gap-1 ${currentView === 'explore' ? 'text-primary' : 'text-slate-400'}`}
          >
            <span className="material-icons-round">search</span>
            <span className="text-[10px] font-bold">Explore</span>
          </button>
          
          <div className="relative -top-6">
            <button 
              onClick={() => navigateTo('report')}
              className="w-14 h-14 rounded-full bg-primary shadow-lg shadow-primary/40 flex items-center justify-center text-slate-900 border-4 border-background-light"
            >
              <span className="material-icons-round text-3xl">add</span>
            </button>
          </div>

          <button className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">notifications</span>
            <span className="text-[10px] font-bold">Alerts</span>
          </button>
          <button 
            onClick={() => navigateTo('profile')}
            className={`flex flex-col items-center gap-1 ${currentView === 'profile' ? 'text-primary' : 'text-slate-400'}`}
          >
            <span className="material-icons-round">person</span>
            <span className="text-[10px] font-bold">Settings</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
