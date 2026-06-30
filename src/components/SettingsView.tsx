import { useState } from 'react';
import { User, Shield, Volume2, Settings2, Sliders, Check } from 'lucide-react';

export default function SettingsView() {
  const [divergence, setDivergence] = useState(65);
  const [locationMock, setLocationMock] = useState("Tate Modern Lounge, London");
  const [visualMode, setVisualMode] = useState("Symphonic Prestige (Default)");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="pt-20 pb-28 md:pb-12 max-w-4xl mx-auto px-4 md:px-8 atmosphere-texture select-none relative z-10">
      
      {/* Settings Header */}
      <section className="mt-8 md:mt-16 mb-12">
        <span className="text-xs font-sans tracking-[0.2em] font-bold text-blue-400 uppercase mb-2 block">
          Configuration
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
          Acoustic Settings
        </h2>
        <p className="text-sm text-white/60 max-w-xl mt-3 leading-relaxed font-light">
          Calibrate your physical acoustic signature, active venue profile, and algorithmic divergence parameters.
        </p>
      </section>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left column info */}
        <div className="md:col-span-1 space-y-6">
          <div className="p-6 border border-white/10 bg-white/5 rounded-3xl backdrop-blur-sm">
            <h3 className="font-serif text-md font-bold text-white mb-4 uppercase">USER PROFILE</h3>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-lg flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-sans font-bold text-white uppercase">Active Curator</p>
                <p className="text-xs text-white/60">kojidestudio@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="p-6 border border-white/10 bg-white/5 rounded-3xl backdrop-blur-sm">
            <h3 className="font-serif text-md font-bold text-white mb-2 uppercase">SECURE SECRETS</h3>
            <p className="text-xs text-white/60 font-light leading-relaxed">
              Your Gemini AI API credentials are authenticated automatically using secure runtime environments. Modify keys safely inside the **Settings &gt; Secrets** tab in AI Studio.
            </p>
          </div>
        </div>

        {/* Right column form */}
        <div className="md:col-span-2 p-8 border border-white/10 bg-white/5 space-y-8 shadow-sm rounded-3xl backdrop-blur-sm">
          
          {/* Section 1: Divergence parameters */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <Sliders className="w-4 h-4 text-blue-400" />
              <h4 className="font-serif text-md font-bold text-white">ALGORITHMIC DIVERGENCE</h4>
            </div>
            
            <p className="text-xs text-white/60 font-light leading-relaxed">
              Calibrate how aggressively the Concierge pushes recommendations away from your listening center points.
            </p>
            
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-mono font-bold text-white/50">
                <span>CONSERVATIVE</span>
                <span>{divergence}% BREAKOUT</span>
                <span>RADICAL BREAKOUT</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="100" 
                value={divergence} 
                onChange={(e) => setDivergence(Number(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>
          </div>

          {/* Section 2: Mock context overrides */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <Volume2 className="w-4 h-4 text-blue-400" />
              <h4 className="font-serif text-md font-bold text-white">VENUE ACOUSTICS OVERRIDE</h4>
            </div>
            
            <p className="text-xs text-white/60 font-light leading-relaxed">
              Alter your simulated location coordinates to influence the AI Concierge's acoustic suggestion layers.
            </p>

            <select 
              value={locationMock}
              onChange={(e) => setLocationMock(e.target.value)}
              className="w-full bg-neutral-900 border border-white/10 text-white rounded-xl text-xs px-3 py-3 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/50 appearance-none cursor-pointer"
            >
              <option value="Tate Modern Lounge, London" className="bg-neutral-900 text-white">Tate Modern Lounge, London (High Reverberation)</option>
              <option value="Sydney Opera House, Australia" className="bg-neutral-900 text-white">Sydney Opera House, Australia (Chamber Acoustics)</option>
              <option value="Tokyo Cathedral, Japan" className="bg-neutral-900 text-white">Tokyo Cathedral, Japan (Infinite Echo / Granular)</option>
              <option value="Parisian Gallery, France" className="bg-neutral-900 text-white">Parisian Gallery, France (Architectural Stillness)</option>
            </select>
          </div>

          {/* Section 3: Visual styling themes */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-2">
              <Settings2 className="w-4 h-4 text-blue-400" />
              <h4 className="font-serif text-md font-bold text-white">AESTHETIC SCHEME</h4>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div 
                onClick={() => setVisualMode("Symphonic Prestige (Default)")}
                className={`p-4 border border-white/10 rounded-xl cursor-pointer text-center text-xs font-sans font-bold tracking-wider transition-all ${
                  visualMode.includes("Symphonic") ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20" : "hover:bg-white/10 text-white/70 bg-white/5"
                }`}
              >
                SYMPHONIC PRESTIGE
              </div>
              <div 
                onClick={() => setVisualMode("Minimalist Charcoal")}
                className={`p-4 border border-white/10 rounded-xl cursor-pointer text-center text-xs font-sans font-bold tracking-wider transition-all ${
                  visualMode.includes("Minimalist") ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20" : "hover:bg-white/10 text-white/70 bg-white/5"
                }`}
              >
                MINIMALIST CHARCOAL
              </div>
            </div>
          </div>

          {/* Submit action */}
          <div className="pt-4 border-t border-white/10 flex justify-end">
            <button 
              onClick={handleSave}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs tracking-widest font-semibold uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer select-none rounded-xl shadow-lg shadow-blue-500/20"
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4" /> CONFIGURATION SAVED
                </>
              ) : (
                "SAVE CALIBRATION"
              )}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
