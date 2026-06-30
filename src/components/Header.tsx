import { Screen } from '../types';
import { Menu, User } from 'lucide-react';

interface HeaderProps {
  currentScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

export default function Header({ currentScreen, onScreenChange }: HeaderProps) {
  return (
    <header className="fixed top-0 z-[60] w-full bg-black/40 backdrop-blur-md border-b border-white/5 h-16 flex justify-between items-center px-4 md:px-8">
      <div className="flex items-center gap-4">
        <button 
          id="menu-toggle-btn"
          className="p-1 hover:text-blue-400 transition-colors focus:outline-none cursor-pointer text-white"
          aria-label="Toggle menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <span 
          onClick={() => onScreenChange('discover')}
          className="text-2xl font-serif tracking-widest text-white hover:text-blue-400 transition-colors uppercase cursor-pointer select-none"
        >
          DIVERGE
        </span>
      </div>

      <div className="flex items-center gap-6">
        <nav className="hidden md:flex gap-8 items-center" aria-label="Main navigation">
          <button
            onClick={() => onScreenChange('discover')}
            className={`text-sm tracking-widest font-semibold font-sans uppercase transition-colors duration-200 cursor-pointer ${
              currentScreen === 'discover' ? 'text-blue-400 font-bold border-b border-blue-500 pb-1' : 'text-white/40 hover:text-white'
            }`}
          >
            Discover
          </button>
          <button
            onClick={() => onScreenChange('map')}
            className={`text-sm tracking-widest font-semibold font-sans uppercase transition-colors duration-200 cursor-pointer ${
              currentScreen === 'map' ? 'text-blue-400 font-bold border-b border-blue-500 pb-1' : 'text-white/40 hover:text-white'
            }`}
          >
            Map
          </button>
          <button
            onClick={() => onScreenChange('chat')}
            className={`text-sm tracking-widest font-semibold font-sans uppercase transition-colors duration-200 cursor-pointer ${
              currentScreen === 'chat' ? 'text-blue-400 font-bold border-b border-blue-500 pb-1' : 'text-white/40 hover:text-white'
            }`}
          >
            AI Concierge
          </button>
          <button
            onClick={() => onScreenChange('player')}
            className={`text-sm tracking-widest font-semibold font-sans uppercase transition-colors duration-200 cursor-pointer ${
              currentScreen === 'player' ? 'text-blue-400 font-bold border-b border-blue-500 pb-1' : 'text-white/40 hover:text-white'
            }`}
          >
            Player
          </button>
        </nav>

        <button 
          onClick={() => onScreenChange('settings')}
          className="p-1 hover:text-blue-400 transition-colors focus:outline-none cursor-pointer text-white"
          aria-label="User profile"
        >
          <User className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}
