import { useState } from 'react';
import { Screen, MapNode, Milestone, TerritoryShift } from '../types';
import { MAP_NODES, MILESTONES, TERRITORY_SHIFTS } from '../data';
import { MapPin, Trophy, Navigation, Share2, ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface MapViewProps {
  onScreenChange: (screen: Screen) => void;
}

export default function MapView({ onScreenChange }: MapViewProps) {
  const [nodes, setNodes] = useState<MapNode[]>(MAP_NODES);
  const [activeNode, setActiveNode] = useState<MapNode | null>(null);
  const [milestones, setMilestones] = useState<Milestone[]>(MILESTONES);
  const [shifts, setShifts] = useState<TerritoryShift[]>(TERRITORY_SHIFTS);
  const [viewing3D, setViewing3D] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [redeemed, setRedeemed] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleShare = () => {
    setSharing(true);
    setTimeout(() => {
      setSharing(false);
      triggerToast("Journey shared! Link copied to clipboard.");
    }, 1200);
  };

  const handleRedeem = (id: string) => {
    if (id === 'chaos') {
      setRedeemed(true);
      setMilestones(prev => prev.map(m => {
        if (m.id === 'chaos') {
          return { ...m, status: 'UNLOCKED' };
        }
        return m;
      }));
      triggerToast("Chaos Theory badge successfully redeemed!");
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

      {/* Hero Section: The Algorithm Breakout */}
      <section className="mt-8 md:mt-16 mb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7">
          <span className="text-xs font-sans tracking-[0.2em] font-bold text-blue-400 uppercase mb-4 block">
            Personal Narrative
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight mb-8 select-none">
            Your Sonic <br />Territories.
          </h1>
          <p className="text-lg text-white/70 max-w-xl mb-12 leading-relaxed font-light">
            In the last 30 days, you successfully migrated 42% of your listening time away from familiar patterns. You are currently venturing into <span className="font-bold text-blue-400 italic">Neo-Classical Ambient</span> and <span className="font-bold text-teal-400 italic">Desert Psych</span>.
          </p>
          
          <div className="flex items-baseline gap-4">
            <div className="text-[80px] font-serif leading-none text-white select-none">42%</div>
            <div className="text-xs tracking-widest font-sans font-bold text-white/40 uppercase leading-snug">
              Breakout<br />Rate
            </div>
          </div>
        </div>

        {/* Algorithm Breakout Art Card */}
        <div className="lg:col-span-5 relative h-[350px] bg-white/5 border border-white/10 rounded-3xl overflow-hidden flex flex-col justify-end p-8">
          {/* Abstract SVG waves illustrating algorithmic clusters */}
          <div className="absolute inset-0 z-0">
            <svg className="w-full h-full opacity-30" viewBox="0 0 400 350">
              <path d="M 0 180 C 100 120, 150 250, 250 160 C 320 100, 360 210, 400 120 L 400 350 L 0 350 Z" fill="rgba(255,255,255,0.04)" />
              <path d="M 0 220 C 80 160, 120 280, 220 190 C 290 120, 340 240, 400 150 L 400 350 L 0 350 Z" fill="rgba(255,255,255,0.02)" />
              <circle cx="250" cy="160" r="4" fill="#ffffff" />
              <circle cx="120" cy="220" r="5" fill="#3b82f6" />
              <path d="M 120 220 L 250 160" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="4 4" />
            </svg>
          </div>

          <div className="relative z-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-12">
            <h3 className="text-2xl font-serif text-white mb-2">Algorithm Breakout</h3>
            <p className="text-xs text-white/60 leading-relaxed font-light">
              Visualizing the divergence from your core genre clusters over time.
            </p>
          </div>
        </div>
      </section>

      {/* The Map: Journey Visualization */}
      <section className="mb-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">Exploration Map</h2>
            <p className="text-xs tracking-widest font-sans font-bold text-white/40 uppercase">
              Topological view of your musical discovery zones.
            </p>
          </div>
          
          <div className="flex gap-4 self-stretch md:self-auto">
            <button 
              onClick={() => {
                setViewing3D(true);
                setTimeout(() => {
                  setViewing3D(false);
                  triggerToast("3D Acoustic model loaded successfully.");
                }, 2000);
              }}
              className="flex-1 md:flex-initial px-6 py-3 border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-sans tracking-widest font-semibold text-white transition-all duration-300 rounded-xl cursor-pointer"
            >
              {viewing3D ? "INITIALIZING..." : "VIEW 3D MODEL"}
            </button>
            <button 
              onClick={handleShare}
              className="flex-1 md:flex-initial px-6 py-3 bg-blue-600 text-white text-xs font-sans tracking-widest font-semibold hover:bg-blue-500 shadow-lg shadow-blue-500/10 transition-all duration-300 rounded-xl cursor-pointer"
            >
              {sharing ? "SHARING..." : "SHARE JOURNEY"}
            </button>
          </div>
        </div>

        {/* Topological Map Grid */}
        <div className="relative w-full aspect-video md:aspect-[21/9] bg-black/40 border border-white/10 p-8 overflow-hidden group cursor-crosshair shadow-sm rounded-3xl">
          {/* Abstract Map Grid overlay */}
          <div 
            className="absolute inset-0 opacity-[0.05]" 
            style={{ 
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)', 
              backgroundSize: '40px 40px' 
            }} 
          />

          {/* Connection Lines (Simulated with SVGs) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            <path d="M 120 70 C 350 100, 450 40, 680 150 S 980 90, 1150 200" fill="transparent" stroke="#3b82f6" strokeWidth="1.5" />
            <path d="M 180 320 C 420 250, 580 420, 800 280 S 1020 380, 1220 90" fill="transparent" stroke="#8b5cf6" strokeDasharray="4 4" strokeWidth="1.5" />
          </svg>

          {/* Zone Nodes */}
          {nodes.map(node => (
            <div 
              key={node.id} 
              className="absolute"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              onMouseEnter={() => setActiveNode(node)}
              onMouseLeave={() => setActiveNode(null)}
            >
              <div className="relative flex items-center justify-center">
                <div className={`w-3.5 h-3.5 rounded-full ${node.color} dot-pulse cursor-pointer`} />
                
                {/* Always-on genre tag */}
                <span className="absolute left-6 text-[10px] font-sans font-bold tracking-widest text-white whitespace-nowrap bg-black/80 border border-white/10 px-2 py-0.5 rounded-md backdrop-blur-sm shadow-md">
                  {node.genre}
                </span>

                {/* Interactive Tooltip Card */}
                {activeNode?.id === node.id && (
                  <div className="absolute top-6 left-0 z-30 bg-neutral-900 border border-white/10 p-3 w-56 shadow-xl rounded-xl transition-opacity duration-300 animate-fade-in text-white">
                    <p className="text-[10px] font-sans font-bold tracking-wider text-white/40 uppercase">ZONE INTEL</p>
                    <h4 className="font-serif text-sm font-bold text-white mt-1">{node.genre}</h4>
                    <p className="text-[11px] text-white/70 italic mt-1 font-light">{node.note}</p>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Bottom Right coordinates metrics */}
          <div className="absolute bottom-6 right-6 text-right">
            <p className="text-[10px] font-mono tracking-widest text-white/40">COORDINATES: 40.7128° N, 74.0060° W</p>
            <p className="text-[10px] font-sans tracking-widest font-bold text-white/60 uppercase mt-1">STATUS: EXPANDING</p>
          </div>
        </div>
      </section>

      {/* Discovery Milestones: Bento Grid */}
      <section className="mb-20">
        <h2 className="text-3xl font-serif text-white mb-12">Discovery Milestones</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Milestone 1: The Polyglot */}
          <div className="p-8 border border-white/10 bg-white/5 rounded-3xl flex flex-col justify-between hover:bg-white/10 hover:border-white/20 transition-all duration-300">
            <div>
              <div className="flex justify-between items-start mb-6">
                <Trophy className="w-10 h-10 text-white stroke-[1.2]" />
                <span className="text-[10px] tracking-widest font-sans font-bold px-3 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase rounded-md">
                  UNLOCKED
                </span>
              </div>
              <h4 className="text-2xl font-serif text-white mb-2">{milestones[0].title}</h4>
              <p className="text-sm text-white/70 font-light leading-relaxed">{milestones[0].description}</p>
            </div>
            <div className="pt-6 mt-8 border-t border-white/10 flex justify-between items-center">
              <span className="text-xs font-sans tracking-wider text-white/40 italic">
                {milestones[0].pointsText}
              </span>
              <ChevronRight className="w-4 h-4 text-white/60" />
            </div>
          </div>

          {/* Milestone 2: Sonic Deep Sea */}
          <div className="p-8 border border-white/10 bg-white/5 rounded-3xl flex flex-col justify-between relative overflow-hidden group">
            {/* Iridescent vinyl record asset background */}
            <div 
              className="absolute inset-0 opacity-10 group-hover:scale-105 transition-transform duration-700 bg-cover bg-center z-0"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB4hB_o9_jNwKi58wI52_PietgMRlnQ3DGVJVu3j3bROPax1dyGLH5Hfc9S69ITq_jmMaRfLGX9I-W4sg72Zqke4VqQQwl7HwJb_RfxVMI7UvRO6KzTYqf8DMxyCn77odM5gGAR6r0qFgNWm9imwR-Y0eDD_FYxCUlOI3Cy6TqkPrww4wuLaFAp42o-B4scVVmy6WFC3tnYpeVjfuEbxaYi9Z1zYnl9AzgJc_a1a7mBkomCnfLA1iAtnK4ISMH9efnQug3_cAmbIS5N')" }}
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10">
              <Trophy className="w-10 h-10 text-white stroke-[1.2] mb-6" />
              <h4 className="text-xl font-serif text-white mb-2">
                {milestones[1].title}
              </h4>
              <p className="text-sm text-white/70 leading-relaxed font-light">{milestones[1].description}</p>
            </div>
            
            <div className="relative z-10 mt-8">
              <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mb-3">
                <div className="bg-blue-500 h-full w-3/4 transition-all duration-1000 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
              </div>
              <span className="text-xs font-sans font-bold text-white">75% Complete</span>
            </div>
          </div>

          {/* Milestone 3: Chaos Theory */}
          <div className="p-8 border border-red-500/20 bg-red-950/20 rounded-3xl flex flex-col justify-between text-white shadow-lg shadow-red-950/10">
            <div>
              <Trophy className="w-10 h-10 text-red-400 stroke-[1.2] mb-6" />
              <h4 className="text-2xl font-serif text-white mb-2">
                {milestones[2].title}
              </h4>
              <p className="text-sm text-red-100/70 leading-relaxed font-light">{milestones[2].description}</p>
            </div>
            
            <div className="mt-8">
              {redeemed ? (
                <div className="w-full py-3 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 flex items-center justify-center gap-2 text-xs font-sans font-bold tracking-widest">
                  <Check className="w-4 h-4" /> BADGE REDEEMED
                </div>
              ) : (
                <button 
                  onClick={() => handleRedeem('chaos')}
                  className="w-full py-3 border border-white/20 bg-white/5 rounded-xl text-xs font-sans tracking-widest font-bold uppercase hover:bg-white hover:text-black transition-all duration-300 cursor-pointer text-white"
                >
                  REDEEM BADGE
                </button>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Genre Transition Table */}
      <section className="mb-20">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-serif text-white">Territory Shifts</h2>
          <div className="flex gap-2">
            <span className="p-3 border border-white/10 bg-white/5 rounded-full cursor-pointer hover:bg-white/10 text-white transition-all">
              <ChevronLeft className="w-5 h-5" />
            </span>
            <span className="p-3 border border-white/10 bg-white/5 rounded-full cursor-pointer hover:bg-white/10 text-white transition-all">
              <ChevronRight className="w-5 h-5" />
            </span>
          </div>
        </div>

        <div className="overflow-x-auto no-scrollbar border-t border-white/10">
          <table className="w-full border-collapse">
            <thead>
              <tr className="text-left border-b border-white/10">
                <th className="py-4 text-xs font-sans tracking-widest font-bold text-white/40 uppercase">Origin Genre</th>
                <th className="py-4 text-xs font-sans tracking-widest font-bold text-white/40 uppercase">New Frontier</th>
                <th className="py-4 text-xs font-sans tracking-widest font-bold text-white/40 uppercase">Divergence Level</th>
                <th className="py-4 text-xs font-sans tracking-widest font-bold text-white/40 uppercase text-right">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {shifts.map((shift, idx) => (
                <tr 
                  key={idx} 
                  className="border-b border-white/5 group hover:bg-white/[0.02] transition-all duration-300 cursor-default"
                >
                  <td className="py-6 text-white/70 transition-transform group-hover:translate-x-1 duration-300">
                    {shift.originGenre}
                  </td>
                  <td className="py-6 font-bold text-white transition-transform group-hover:translate-x-1 duration-300">
                    {shift.newFrontier}
                  </td>
                  <td className="py-6 transition-transform group-hover:translate-x-1 duration-300">
                    <div className="flex gap-1" aria-label={`Divergence Level ${shift.divergenceLevel} out of 5`}>
                      {[...Array(5)].map((_, i) => (
                        <span 
                          key={i} 
                          className={`w-4 h-1.5 rounded-sm ${
                            i < shift.divergenceLevel ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'bg-white/10'
                          }`} 
                        />
                      ))}
                    </div>
                  </td>
                  <td className="py-6 text-right transition-transform group-hover:-translate-x-1 duration-300">
                    <span className={`text-[10px] tracking-widest font-sans font-bold ${
                      shift.status === 'SETTLED' ? 'text-blue-400' :
                      shift.status === 'EXTREME BREAKOUT' ? 'text-red-400 font-extrabold' : 'text-white/40'
                    }`}>
                      {shift.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Floating Action Button: Contextual Add Pin */}
      <div className="fixed bottom-24 right-6 md:bottom-12 md:right-12 z-[55]">
        <button 
          onClick={() => {
            triggerToast("Acoustic fingerprint logged at London, UK!");
          }}
          className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/30 hover:bg-blue-500 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
          aria-label="Add location tag"
        >
          <MapPin className="w-7 h-7" />
        </button>
      </div>

    </div>
  );
}
