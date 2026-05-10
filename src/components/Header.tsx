import { MouseEvent } from 'react';
import { ViewType } from '../types';
import { Sparkles, LogOut } from 'lucide-react';
import { auth } from '../lib/firebase';

interface HeaderProps {
  currentView: ViewType;
}

export default function Header({ currentView }: HeaderProps) {
  const handleLogout = () => auth.signOut();

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-white/10 shadow-sm">
      <div className="flex justify-between items-center px-6 py-4 w-full max-w-[1200px] mx-auto">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          <span className="font-bold text-2xl text-primary tracking-tighter">Magi</span>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex gap-8">
            <NavItem active={currentView === 'home'} label="Home" />
            {/* These items are clickable in the real app, but here they are just labels */}
            <NavItem active={currentView === 'files'} label="Files" />
            <NavItem active={currentView === 'media'} label="Media" />
            <NavItem active={currentView === 'history'} label="History" />
          </nav>
          <div className="flex items-center gap-4">
            <button 
              onClick={handleLogout}
              className="p-2 text-on-surface-variant hover:text-error transition-colors rounded-full hover:bg-white/5"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/20">
              <img 
                alt="User" 
                src={auth.currentUser?.photoURL || "https://lh3.googleusercontent.com/aida-public/AB6AXuCwQ5ZTgGpiXGVnvDU6ekAUmkgzDUynIgeaLiKNpVcDydmqyr5hgDyt437VUVVgnCiU6YzAq6T3ZO7XfXD1qnWTMVSPEXSjjrAMj8m-9z-QT4zzpC8tar5lwxFXgPlilt55SA0KZZAKiOq3I9FP766WyaGMNkM3v-xQe8rZSDzOT02dERRwOocIlfouIL_pt-Duw3ybwsl0em8Lq6v59dDmcuxETv8xsqNAzywGVQM1XVl8LmrC8Y75yRYKp5lbKO8rCYKL6WT98vQ"}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavItem({ active, label }: { active: boolean; label: string }) {
  return (
    <a 
      href="#" 
      className={`font-semibold transition-colors ${active ? 'text-primary' : 'text-on-surface-variant hover:text-secondary'}`}
    >
      {label}
    </a>
  );
}
