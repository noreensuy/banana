/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Screen, Track } from './types';
import { DEFAULT_TRACKS } from './data';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import DiscoverView from './components/DiscoverView';
import MapView from './components/MapView';
import PlayerView from './components/PlayerView';
import ChatView from './components/ChatView';
import SettingsView from './components/SettingsView';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('discover');
  const [activeTrack, setActiveTrack] = useState<Track>(DEFAULT_TRACKS[0]);

  const renderActiveScreen = () => {
    switch (currentScreen) {
      case 'discover':
        return (
          <DiscoverView 
            onScreenChange={setCurrentScreen} 
            onTrackSelect={setActiveTrack} 
          />
        );
      case 'map':
        return <MapView onScreenChange={setCurrentScreen} />;
      case 'player':
        return (
          <PlayerView 
            activeTrack={activeTrack} 
            onTrackSelect={setActiveTrack} 
            onScreenChange={setCurrentScreen}
          />
        );
      case 'chat':
        return (
          <ChatView 
            onScreenChange={setCurrentScreen} 
            onTrackSelect={setActiveTrack} 
          />
        );
      case 'settings':
        return <SettingsView />;
      default:
        return (
          <DiscoverView 
            onScreenChange={setCurrentScreen} 
            onTrackSelect={setActiveTrack} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#030407] text-white flex flex-col font-sans select-none relative overflow-x-hidden">
      {/* Background Atmosphere */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-purple-900/15 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* Shared top navigation app bar */}
      <Header currentScreen={currentScreen} onScreenChange={setCurrentScreen} />

      {/* Main viewport with screen rendering */}
      <main className="flex-grow z-10 relative">
        {renderActiveScreen()}
      </main>

      {/* Shared bottom navigation bar for mobile layout */}
      <BottomNav currentScreen={currentScreen} onScreenChange={setCurrentScreen} />
    </div>
  );
}
