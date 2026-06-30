import React, { useState, useRef, useEffect } from 'react';
import { Screen, Track } from '../types';
import { DEFAULT_TRACKS, TRACK_ASSETS } from '../data';
import { Sparkles, ChevronLeft, ChevronRight, Mail, CheckCircle2 } from 'lucide-react';

interface DiscoverProps {
  onScreenChange: (screen: Screen) => void;
  onTrackSelect: (track: Track) => void;
}

export default function DiscoverView({ onScreenChange, onTrackSelect }: DiscoverProps) {
  const [greeting, setGreeting] = useState("Good Evening.");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Dynamic greeting based on time of day
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good Morning.");
    } else if (hour < 18) {
      setGreeting("Good Afternoon.");
    } else {
      setGreeting("Good Evening.");
    }
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const selectTrackAndPlay = (trackId: string) => {
    const track = DEFAULT_TRACKS.find(t => t.id === trackId);
    if (track) {
      onTrackSelect(track);
      onScreenChange('player');
    }
  };

  return (
    <div className="pt-20 pb-28 md:pb-12 max-w-7xl mx-auto px-4 md:px-8 atmosphere-texture relative z-10">
      {/* Welcome Section */}
      <section className="mt-8 md:mt-16 mb-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <span className="text-xs font-sans tracking-[0.2em] font-bold text-white/40 uppercase mb-2 block">
              Curation Hub
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-white leading-tight select-none">
              {greeting}
            </h2>
            <p className="text-lg text-white/70 max-w-xl mt-4 leading-relaxed font-light">
              Explore the intersection of familiar rhythms and uncharted creative territories. Your sonic journey awaits.
            </p>
          </div>
          
          {/* Ask AI Trigger Button */}
          <button
            id="ask-diverge-ai-btn"
            onClick={() => onScreenChange('chat')}
            className="group flex items-center gap-3 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white px-6 py-4 hover:opacity-90 transition-all duration-300 active:scale-95 shadow-lg shadow-blue-500/10 rounded-2xl border border-blue-500/30 cursor-pointer select-none"
          >
            <Sparkles className="w-5 h-5 text-sky-300 group-hover:scale-110 transition-transform" />
            <span className="text-xs tracking-widest font-semibold uppercase">
              Ask Diverge AI
            </span>
          </button>
        </div>
      </section>

      {/* Recommended for You (Bento Grid) */}
      <section className="mb-20">
        <div className="flex justify-between items-baseline mb-8 border-b border-white/10 pb-4">
          <h3 className="text-2xl md:text-3xl font-serif text-white">Recommended for you</h3>
          <span className="text-xs tracking-widest font-bold text-blue-400 hover:text-blue-300 cursor-pointer transition-colors">
            View All
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
          {/* Main Feature Card - The Minimalist Suite */}
          <div 
            onClick={() => selectTrackAndPlay('suite')}
            className="md:col-span-8 group relative overflow-hidden bg-white/5 border border-white/10 rounded-3xl cursor-pointer h-[350px] md:h-full transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.02)]"
          >
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-500 z-10" />
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" 
              src={TRACK_ASSETS.cellist} 
              alt="Cellist rehearsing in a concrete hall" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 left-0 p-6 md:p-8 z-20 w-full bg-gradient-to-t from-black/90 via-black/50 to-transparent">
              <div className="flex gap-2 mb-3">
                <span className="bg-white/10 border border-white/10 backdrop-blur-md text-white px-3 py-1 text-[10px] uppercase font-bold tracking-wider rounded-md">
                  Classical
                </span>
                <span className="bg-white/10 border border-white/10 backdrop-blur-md text-white px-3 py-1 text-[10px] uppercase font-bold tracking-wider rounded-md">
                  Atmospheric
                </span>
              </div>
              <h4 className="text-white text-3xl font-serif mb-2">The Minimalist Suite</h4>
              <p className="text-white/80 text-sm font-light">Contemporary strings for evening reflection.</p>
            </div>
          </div>

          {/* Secondary Stack */}
          <div className="md:col-span-4 flex flex-col gap-6 h-auto md:h-full">
            {/* Neon Resonance */}
            <div 
              onClick={() => selectTrackAndPlay('neon')}
              className="flex-1 group relative overflow-hidden bg-white/5 border border-white/10 rounded-3xl cursor-pointer h-[180px] md:h-auto transition-all duration-300 hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.02)]"
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500 z-10" />
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108" 
                src={TRACK_ASSETS.blue_trails} 
                alt="Neon light trails" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 p-6 flex flex-col justify-end z-20">
                <h4 className="text-white text-md font-sans font-bold tracking-widest uppercase">
                  Neon Resonance
                </h4>
                <p className="text-white/70 text-xs font-light mt-1">Pulsing wave sequences and micro-textures.</p>
              </div>
            </div>

            {/* Form & Motion */}
            <div 
              className="flex-1 group relative overflow-hidden bg-white/5 border border-white/10 rounded-3xl cursor-default h-[180px] md:h-auto transition-all duration-300"
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-500 z-10" />
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108" 
                src={TRACK_ASSETS.ballet_studio} 
                alt="Ballet dancers from above" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 p-6 flex flex-col justify-end z-20">
                <h4 className="text-white text-md font-sans font-bold tracking-widest uppercase">
                  Form &amp; Motion
                </h4>
                <p className="text-white/70 text-xs font-light mt-1">Symmetrical acoustic architecture.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Try These (Asymmetric Break-the-Algorithm) */}
      <section className="mb-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div className="max-w-xl">
            <h3 className="text-3xl font-serif text-white mb-2">Try these</h3>
            <p className="text-sm text-white/60 leading-relaxed font-light">
              Break your acoustic cycle with genres that challenge the traditional, curated by our artistic directors.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex gap-3 self-end md:self-auto">
            <button 
              onClick={() => handleScroll('left')}
              className="p-3 border border-white/10 bg-white/5 rounded-full hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer text-white"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleScroll('right')}
              className="p-3 border border-white/10 bg-white/5 rounded-full hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer text-white"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Area */}
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-8 no-scrollbar pb-8 snap-x snap-mandatory"
        >
          {/* Card 1: Brass Reflections */}
          <div 
            onClick={() => selectTrackAndPlay('brass')}
            className="flex-none w-[280px] md:w-[380px] snap-start group cursor-pointer border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20 p-4 rounded-3xl transition-all duration-300"
          >
            <div className="aspect-[4/5] overflow-hidden mb-6 bg-transparent rounded-2xl">
              <img 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-103" 
                src={TRACK_ASSETS.brass_reflection} 
                alt="Vintage brass instruments" 
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs font-sans font-bold text-blue-400 uppercase tracking-widest mb-2 block">
              Experimental Soul
            </span>
            <h4 className="text-2xl font-serif text-white mb-3 group-hover:text-blue-400 transition-colors">
              Brass Reflections
            </h4>
            <button className="text-xs font-sans font-semibold tracking-wider border-b border-white/20 pb-1 group-hover:text-blue-400 group-hover:border-blue-500/50 transition-all cursor-pointer text-white/80">
              Explore Genre
            </button>
          </div>

          {/* Card 2: Fluid Structures */}
          <div 
            onClick={() => selectTrackAndPlay('structures')}
            className="flex-none w-[280px] md:w-[380px] snap-start group cursor-pointer border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20 p-4 rounded-3xl transition-all duration-300"
          >
            <div className="aspect-[4/5] overflow-hidden mb-6 bg-transparent rounded-2xl">
              <img 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-103" 
                src={TRACK_ASSETS.ink_water} 
                alt="Liquid ink dropping in water" 
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs font-sans font-bold text-purple-400 uppercase tracking-widest mb-2 block">
              Ambient Glitch
            </span>
            <h4 className="text-2xl font-serif text-white mb-3 group-hover:text-blue-400 transition-colors">
              Fluid Structures
            </h4>
            <button className="text-xs font-sans font-semibold tracking-wider border-b border-white/20 pb-1 group-hover:text-blue-400 group-hover:border-blue-500/50 transition-all cursor-pointer text-white/80">
              Explore Genre
            </button>
          </div>

          {/* Card 3: Mirror Voices */}
          <div 
            onClick={() => selectTrackAndPlay('voices')}
            className="flex-none w-[280px] md:w-[380px] snap-start group cursor-pointer border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20 p-4 rounded-3xl transition-all duration-300"
          >
            <div className="aspect-[4/5] overflow-hidden mb-6 bg-transparent rounded-2xl">
              <img 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-103" 
                src={TRACK_ASSETS.avant_garde_mask} 
                alt="Avant-garde performer with reflective mask" 
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs font-sans font-bold text-sky-400 uppercase tracking-widest mb-2 block">
              Futurist Opera
            </span>
            <h4 className="text-2xl font-serif text-white mb-3 group-hover:text-blue-400 transition-colors">
              Mirror Voices
            </h4>
            <button className="text-xs font-sans font-semibold tracking-wider border-b border-white/20 pb-1 group-hover:text-blue-400 group-hover:border-blue-500/50 transition-all cursor-pointer text-white/80">
              Explore Genre
            </button>
          </div>

          {/* Card 4: Distant Echoes */}
          <div 
            onClick={() => selectTrackAndPlay('echoes')}
            className="flex-none w-[280px] md:w-[380px] snap-start group cursor-pointer border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20 p-4 rounded-3xl transition-all duration-300"
          >
            <div className="aspect-[4/5] overflow-hidden mb-6 bg-transparent rounded-2xl">
              <img 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-103" 
                src={TRACK_ASSETS.sand_dunes} 
                alt="Desert sand dunes at dusk" 
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs font-sans font-bold text-teal-400 uppercase tracking-widest mb-2 block">
              Modern Folk
            </span>
            <h4 className="text-2xl font-serif text-white mb-3 group-hover:text-blue-400 transition-colors">
              Distant Echoes
            </h4>
            <button className="text-xs font-sans font-semibold tracking-wider border-b border-white/20 pb-1 group-hover:text-blue-400 group-hover:border-blue-500/50 transition-all cursor-pointer text-white/80">
              Explore Genre
            </button>
          </div>
        </div>
      </section>

      {/* Subscription Section: Join the Archive */}
      <section className="py-20 border border-white/10 bg-white/[0.03] backdrop-blur-sm text-center -mx-4 md:mx-0 px-4 md:px-8 rounded-3xl mt-12 mb-8">
        <h3 className="text-3xl md:text-4xl font-serif text-white mb-4">Join the Collective.</h3>
        <p className="text-sm md:text-md text-white/60 max-w-xl mx-auto mb-10 leading-relaxed font-light">
          Receive weekly curated archives of performance art, exclusive artist interviews, and invitations to private live-streamed showcases.
        </p>
        
        {subscribed ? (
          <div className="max-w-md mx-auto flex flex-col items-center gap-2 bg-green-950/20 border border-green-500/30 p-6 rounded-2xl">
            <CheckCircle2 className="w-8 h-8 text-green-400" />
            <h4 className="font-serif text-lg text-white font-semibold mt-2">Subscription Complete</h4>
            <p className="text-xs text-white/60">Welcome to the DIVERGE archive collection.</p>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col md:flex-row gap-4">
            <input 
              className="flex-1 bg-black/40 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors text-white placeholder:text-white/40 rounded-xl backdrop-blur-sm" 
              placeholder="Your Email Address" 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button 
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 text-xs tracking-widest font-semibold uppercase transition-all shadow-lg shadow-blue-500/10 active:scale-95 rounded-xl cursor-pointer select-none"
            >
              Subscribe
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
