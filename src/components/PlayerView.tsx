import React, { useState, useEffect, useRef } from 'react';
import { Screen, Track } from '../types';
import { DEFAULT_TRACKS, TRACK_ASSETS } from '../data';
import { 
  Sparkles, Heart, Shuffle, SkipBack, SkipForward, Play, Pause, 
  RotateCcw, Volume2, ListMusic, Share2, PlayIcon, ArrowRight 
} from 'lucide-react';

interface PlayerProps {
  activeTrack: Track;
  onTrackSelect: (track: Track) => void;
  onScreenChange: (screen: Screen) => void;
}

export default function PlayerView({ activeTrack, onTrackSelect, onScreenChange }: PlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(252); // default: 4m12s
  const [isFavorited, setIsFavorited] = useState(false);
  const [volume, setVolume] = useState(75);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Playback timer simulation
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= activeTrack.durationSeconds) {
            // handle loop or next track
            if (isRepeat) return 0;
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, activeTrack, isRepeat]);

  // Format seconds to MM:SS
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    const currentIndex = DEFAULT_TRACKS.findIndex(t => t.id === activeTrack.id);
    const nextIndex = (currentIndex + 1) % DEFAULT_TRACKS.length;
    onTrackSelect(DEFAULT_TRACKS[nextIndex]);
    setCurrentTime(0);
  };

  const handlePrev = () => {
    const currentIndex = DEFAULT_TRACKS.findIndex(t => t.id === activeTrack.id);
    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) prevIndex = DEFAULT_TRACKS.length - 1;
    onTrackSelect(DEFAULT_TRACKS[prevIndex]);
    setCurrentTime(0);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    const newTime = Math.floor(percentage * activeTrack.durationSeconds);
    setCurrentTime(newTime);
  };

  const handleDiverge = () => {
    // Find "Brass Reflections" or some other track to diverge to
    const brassTrack = DEFAULT_TRACKS.find(t => t.id === "brass");
    if (brassTrack) {
      onTrackSelect(brassTrack);
      setCurrentTime(0);
      setIsPlaying(true);
      triggerToast("Diverging session to: AMBIENT JAZZ & BRASS");
    }
  };

  return (
    <div className="pt-20 pb-28 md:pb-12 max-w-7xl mx-auto px-4 md:px-8 atmosphere-texture select-none relative z-10">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-blue-600 text-white px-6 py-3 rounded-xl shadow-xl font-sans text-xs tracking-wider uppercase border border-blue-400/30 animate-fade-in flex items-center gap-2">
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[calc(100vh-160px)]">
        
        {/* Album Art Section (Left Column) */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="relative group aspect-square w-full shadow-2xl overflow-hidden bg-white/5 border border-white/10 rounded-3xl">
            <img 
              className={`w-full h-full object-cover transition-transform duration-700 ${isPlaying ? 'scale-105' : 'scale-100'} group-hover:scale-108`} 
              src={activeTrack.imageUrl} 
              alt={activeTrack.title} 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 border border-white/5 opacity-10 pointer-events-none" />
          </div>

          {/* Track Metadata */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-4xl md:text-5xl font-serif leading-tight text-white">{activeTrack.title}</h1>
                <p className="text-md font-sans text-white/60 mt-1">
                  {activeTrack.artist} • {activeTrack.album}
                </p>
              </div>
              <button 
                onClick={() => setIsFavorited(!isFavorited)}
                className={`transition-all duration-200 cursor-pointer p-2 rounded-full hover:bg-white/10 ${
                  isFavorited ? 'text-red-500' : 'text-white/40 hover:text-white'
                }`}
                aria-label="Add to favorites"
              >
                <Heart className="w-6 h-6" fill={isFavorited ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Genre Chips */}
            <div className="flex flex-wrap gap-2 mt-4">
              {activeTrack.genres.map((genre, i) => (
                <span 
                  key={i} 
                  className="px-3 py-1 bg-white/10 border border-white/10 text-[10px] font-sans font-bold tracking-widest text-blue-400 uppercase rounded-md"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Playback Controls Section (Right Column) */}
        <div className="lg:col-span-7 flex flex-col gap-12">
          
          {/* Curated Divergence Feature Card */}
          <div className="p-8 border border-white/10 bg-white/5 rounded-3xl flex flex-col gap-6 backdrop-blur-sm">
            <div className="flex justify-between items-center">
              <span className="text-xs font-sans tracking-[0.2em] font-bold text-white uppercase">
                Curated Divergence
              </span>
              <Sparkles className="w-5 h-5 text-blue-400" />
            </div>
            
            <p className="text-sm font-light leading-relaxed text-white/70 max-w-md">
              Challenge your acoustic palette. Pivot this session into a contrasting rhythmic or tonal landscape.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={handleDiverge}
                className="reflection-effect flex-1 bg-gradient-to-tr from-blue-600 to-indigo-600 border border-blue-500/20 text-white py-4 px-6 flex items-center justify-between group cursor-pointer transition-all duration-300 shadow-lg shadow-blue-500/10 rounded-2xl"
              >
                <span className="text-[11px] font-sans font-bold tracking-widest uppercase">
                  Diverge to Ambient Jazz
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
              </button>
              
              <button 
                onClick={() => onScreenChange('discover')}
                className="flex-1 border border-white/20 text-white py-4 px-6 text-[11px] font-sans font-bold tracking-widest uppercase hover:bg-white/10 bg-white/5 rounded-2xl transition-all cursor-pointer"
              >
                Explore All Styles
              </button>
            </div>
          </div>

          {/* Playback Interface */}
          <div className="flex flex-col gap-8">
            
            {/* Progress Bar */}
            <div className="flex flex-col gap-2">
              <div 
                onClick={handleSeek}
                className="relative w-full h-[6px] bg-white/10 cursor-pointer group rounded-full overflow-visible"
              >
                {/* Active progress bar filling */}
                <div 
                  className="absolute top-0 left-0 h-full bg-blue-500 rounded-full transition-all duration-150 shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                  style={{ width: `${(currentTime / activeTrack.durationSeconds) * 100}%` }}
                />
                
                {/* Scrubber knob appearing on hover */}
                <div 
                  className="absolute top-[-3px] w-[12px] h-[12px] bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                  style={{ left: `calc(${(currentTime / activeTrack.durationSeconds) * 100}% - 6px)` }}
                />
              </div>

              <div className="flex justify-between text-xs font-mono text-white/40">
                <span>{formatTime(currentTime)}</span>
                <span>{activeTrack.duration}</span>
              </div>
            </div>

            {/* Main Controls */}
            <div className="flex items-center justify-between">
              <button 
                onClick={() => setIsShuffle(!isShuffle)}
                className={`transition-colors p-2 rounded-full cursor-pointer hover:bg-white/5 ${
                  isShuffle ? 'text-blue-400' : 'text-white/40 hover:text-white'
                }`}
                aria-label="Toggle shuffle"
              >
                <Shuffle className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-10">
                <button 
                  onClick={handlePrev}
                  className="text-white hover:text-blue-400 hover:scale-110 transition-all cursor-pointer p-2 rounded-full"
                  aria-label="Previous track"
                >
                  <SkipBack className="w-8 h-8 stroke-[1.2]" />
                </button>

                <button 
                  onClick={togglePlay}
                  className="w-20 h-20 bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl shadow-blue-500/20 rounded-full cursor-pointer"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <Pause className="w-10 h-10 fill-current" />
                  ) : (
                    <Play className="w-10 h-10 fill-current ml-1" />
                  )}
                </button>

                <button 
                  onClick={handleNext}
                  className="text-white hover:text-blue-400 hover:scale-110 transition-all cursor-pointer p-2 rounded-full"
                  aria-label="Next track"
                >
                  <SkipForward className="w-8 h-8 stroke-[1.2]" />
                </button>
              </div>

              <button 
                onClick={() => setIsRepeat(!isRepeat)}
                className={`transition-colors p-2 rounded-full cursor-pointer hover:bg-white/5 ${
                  isRepeat ? 'text-blue-400' : 'text-white/40 hover:text-white'
                }`}
                aria-label="Toggle repeat"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>

            {/* Volume & Extras */}
            <div className="flex items-center gap-6 mt-4">
              <Volume2 className="w-5 h-5 text-white/40" />
              
              <div className="flex-grow h-[3px] bg-white/10 relative rounded-full">
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="absolute w-full top-[-5px] h-[12px] accent-blue-500 opacity-60 hover:opacity-100 cursor-pointer"
                />
              </div>

              <button 
                onClick={() => onScreenChange('discover')}
                className="text-white/40 hover:text-white hover:bg-white/5 p-2 rounded-full transition-all cursor-pointer"
                aria-label="Playlist options"
              >
                <ListMusic className="w-5 h-5" />
              </button>

              <button 
                onClick={() => triggerToast("Track link copied to clipboard.")}
                className="text-white/40 hover:text-white hover:bg-white/5 p-2 rounded-full transition-all cursor-pointer"
                aria-label="Share track"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
