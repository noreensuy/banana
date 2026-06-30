import { Screen } from '../types';
import { Compass, Map, Sparkles, Music, Settings } from 'lucide-react';

interface BottomNavProps {
  currentScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

export default function BottomNav({ currentScreen, onScreenChange }: BottomNavProps) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 bg-black/60 backdrop-blur-md border-t border-white/5 flex justify-around items-center pt-2 pb-5 px-4 h-16 shadow-lg">
      <button
        id="nav-btn-discover"
        onClick={() => onScreenChange('discover')}
        className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer ${
          currentScreen === 'discover' ? 'text-blue-400 font-bold' : 'text-white/40 hover:text-white'
        }`}
      >
        <Compass className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] font-sans tracking-tight">Discover</span>
      </button>

      <button
        id="nav-btn-map"
        onClick={() => onScreenChange('map')}
        className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer ${
          currentScreen === 'map' ? 'text-blue-400 font-bold' : 'text-white/40 hover:text-white'
        }`}
      >
        <Map className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] font-sans tracking-tight">Map</span>
      </button>

      <button
        id="nav-btn-chat"
        onClick={() => onScreenChange('chat')}
        className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer ${
          currentScreen === 'chat' ? 'text-blue-400 font-bold' : 'text-white/40 hover:text-white'
        }`}
      >
        <Sparkles className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] font-sans tracking-tight">AI Chat</span>
      </button>

      <button
        id="nav-btn-player"
        onClick={() => onScreenChange('player')}
        className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer ${
          currentScreen === 'player' ? 'text-blue-400 font-bold' : 'text-white/40 hover:text-white'
        }`}
      >
        <Music className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] font-sans tracking-tight">Player</span>
      </button>

      <button
        id="nav-btn-settings"
        onClick={() => onScreenChange('settings')}
        className={`flex flex-col items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer ${
          currentScreen === 'settings' ? 'text-blue-400 font-bold' : 'text-white/40 hover:text-white'
        }`}
      >
        <Settings className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] font-sans tracking-tight">Settings</span>
      </button>
    </nav>
  );
}
