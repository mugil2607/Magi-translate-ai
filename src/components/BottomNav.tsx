import { MouseEvent, ReactNode } from 'react';
import { Home, Files, Mic, History } from 'lucide-react';
import { ViewType } from '../types';

interface BottomNavProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

export default function BottomNav({ currentView, setView }: BottomNavProps) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center h-20 px-4 pb-4 bg-surface-container-lowest/90 backdrop-blur-2xl border-t border-white/10 z-50 rounded-t-xl shadow-xl">
      <NavTab 
        active={currentView === 'home'} 
        icon={<Home className="w-6 h-6" />} 
        label="Home" 
        onClick={() => setView('home')} 
      />
      <NavTab 
        active={currentView === 'files'} 
        icon={<Files className="w-6 h-6" />} 
        label="Files" 
        onClick={() => setView('files')} 
      />
      <NavTab 
        active={currentView === 'media'} 
        icon={<Mic className="w-6 h-6" />} 
        label="Media" 
        onClick={() => setView('media')} 
      />
      <NavTab 
        active={currentView === 'history'} 
        icon={<History className="w-6 h-6" />} 
        label="History" 
        onClick={() => setView('history')} 
      />
    </nav>
  );
}

function NavTab({ active, icon, label, onClick }: { active: boolean; icon: ReactNode; label: string; onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`flex flex-col items-center justify-center cursor-pointer px-4 py-1 transition-all rounded-full ${active ? 'text-primary bg-primary/10' : 'text-on-surface-variant'}`}
    >
      {icon}
      <span className="text-xs font-semibold mt-1">{label}</span>
    </div>
  );
}
