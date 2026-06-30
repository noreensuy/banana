import { useState, useEffect, useRef } from 'react';
import { Screen, Message, Track, TrackRecommendation } from '../types';
import { DEFAULT_TRACKS, DEFAULT_CHAT_HISTORY, TRACK_ASSETS } from '../data';
import { Sparkles, Send, Mic, MapPin, Radio, Library, Compass, ArrowRight, PersonStanding, Music, Loader2 } from 'lucide-react';

interface ChatProps {
  onScreenChange: (screen: Screen) => void;
  onTrackSelect: (track: Track) => void;
}

export default function ChatView({ onScreenChange, onTrackSelect }: ChatProps) {
  const [messages, setMessages] = useState<Message[]>(DEFAULT_CHAT_HISTORY);
  const [inputValue, setInputValue] = useState("");
  const [isCurationLoading, setIsCurationLoading] = useState(false);
  const [isMicListening, setIsMicListening] = useState(false);
  const [micStatusText, setMicStatusText] = useState("IDENTIFY AUDIO");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Auto-scroll to bottom of chat history on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isCurationLoading]);

  // Adjust textarea height automatically
  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [inputValue]);

  // Send message to Express backend Gemini endpoint
  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Append user message
    const userMsg: Message = {
      id: Math.random().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputValue("");
    setIsCurationLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: updatedMessages,
          userContext: {
            location: "Tate Modern Lounge, London",
            acousticSignature: "Open-plan / High Reverberation"
          }
        })
      });

      if (!response.ok) {
        throw new Error("Failed to get concierge response.");
      }

      const data = await response.json();
      
      const aiMsg: Message = {
        id: Math.random().toString(),
        sender: 'ai',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        trackRecommendation: data.trackRecommendation,
        suggestions: data.suggestions
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: Message = {
        id: Math.random().toString(),
        sender: 'system',
        text: "The music archive is currently offline. Please try again shortly or explore our pre-loaded library.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsCurationLoading(false);
    }
  };

  // Quick Action Buttons clicks
  const handleChipClick = (suggestionText: string) => {
    handleSendMessage(suggestionText);
  };

  // Simulated song identification using the mic button
  const handleMicClick = async () => {
    if (isMicListening) return;

    setIsMicListening(true);
    setMicStatusText("IDENTIFYING...");

    try {
      // Simulate listening for 3 seconds
      await new Promise(resolve => setTimeout(resolve, 3000));

      const response = await fetch("/api/identify", {
        method: "POST"
      });
      const data = await response.json();

      if (data && data.match) {
        const idMsg: Message = {
          id: Math.random().toString(),
          sender: 'ai',
          text: `A match was found. This piece resonates strongly with your previous requests for 'architectural stillness'. Shall I find similar re-interpretations?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          trackRecommendation: {
            title: data.match.title,
            artist: data.match.artist,
            duration: data.match.duration,
            genre: data.match.genre,
            description: data.match.description,
            imageUrl: data.match.imageUrl
          },
          suggestions: ["EXPLORE REINTERPRETATIONS", "RETURN TO PLAYBACK"]
        };
        setMessages(prev => [...prev, idMsg]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsMicListening(false);
      setMicStatusText("IDENTIFY AUDIO");
    }
  };

  // Select recommended track and route to player
  const playRecommendedTrack = (rec: TrackRecommendation) => {
    // Construct a temporary track
    const track: Track = {
      id: Math.random().toString(),
      title: rec.title,
      artist: rec.artist,
      album: "Bespoke Curation",
      duration: rec.duration,
      durationSeconds: 300, // standard 5 mins
      imageUrl: rec.imageUrl,
      genres: [rec.genre]
    };
    onTrackSelect(track);
    onScreenChange('player');
  };

  const loadRandomDailyDigest = () => {
    const randomIndex = Math.floor(Math.random() * DEFAULT_TRACKS.length);
    onTrackSelect(DEFAULT_TRACKS[randomIndex]);
    onScreenChange('player');
    triggerToast(`Loaded from Daily Digest: ${DEFAULT_TRACKS[randomIndex].title}`);
  };

  return (
    <div className="pt-20 pb-28 md:pb-12 max-w-7xl mx-auto px-4 md:px-8 atmosphere-texture select-none relative z-10">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-blue-600 text-white px-6 py-3 rounded-xl shadow-xl font-sans text-xs tracking-wider uppercase border border-blue-400/30 animate-fade-in flex items-center gap-2">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Hero Header Context */}
      <section className="py-10 text-left">
        <h2 className="font-serif text-4xl md:text-5xl text-white max-w-2xl leading-tight">
          Good evening. How shall we soundtrack your performance tonight?
        </h2>
        <p className="mt-4 text-md text-white/60 max-w-xl font-light leading-relaxed">
          Speak to our concierge about your current mood, setting, or intent. We will curate a bespoke selection for your unique rhythm.
        </p>
      </section>

      {/* Main Interaction Layout */}
      <section className="flex flex-col md:flex-row gap-8 mb-12">
        
        {/* Main Interaction Area (Chat Canvas) */}
        <div className="flex-grow flex flex-col h-[550px] md:h-[620px] bg-black/40 border border-white/10 relative overflow-hidden shadow-sm rounded-3xl backdrop-blur-md">
          
          {/* Chat History Container */}
          <div className="flex-grow overflow-y-auto p-6 space-y-8 flex flex-col no-scrollbar">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex items-start gap-4 max-w-3xl message-fade-in ${
                  msg.sender === 'user' ? 'self-end flex-row-reverse max-w-2xl' : ''
                }`}
              >
                {/* Sender Avatar Icon */}
                <div className={`w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-lg ${
                  msg.sender === 'user' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' : 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                }`}>
                  {msg.sender === 'user' ? (
                    <PersonStanding className="w-4 h-4" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-sky-400" />
                  )}
                </div>

                {/* Sender Message Content */}
                <div className="space-y-4 flex-grow">
                  {msg.sender === 'ai' && msg.id === "welcome" && (
                    <p className="font-serif text-lg italic text-white font-semibold">Concierge Selection 001</p>
                  )}

                  <div className={`${msg.sender === 'user' ? 'bg-blue-600/15 border border-blue-500/20 rounded-2xl p-4 text-white' : 'text-white/80 font-light leading-relaxed'}`}>
                    <p className="text-sm">{msg.text}</p>
                  </div>

                  {/* Curated Track Recommendation Card */}
                  {msg.trackRecommendation && (
                    <div className="border border-white/10 group overflow-hidden max-w-xl shadow-lg bg-white/5 rounded-2xl transition-all hover:border-white/20">
                      <div className="aspect-video w-full overflow-hidden bg-transparent relative">
                        <img 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                          src={msg.trackRecommendation.imageUrl} 
                          alt={msg.trackRecommendation.title} 
                          referrerPolicy="no-referrer"
                        />
                        <button 
                          onClick={() => playRecommendedTrack(msg.trackRecommendation!)}
                          className="absolute bottom-4 right-4 bg-blue-600 hover:bg-blue-500 text-white p-3 shadow-md flex items-center justify-center group/play rounded-xl cursor-pointer transition-all active:scale-95"
                          aria-label="Load track"
                        >
                          <Music className="w-4 h-4 group-hover/play:scale-110 transition-transform" />
                        </button>
                      </div>
                      <div className="p-4 bg-neutral-950/60">
                        <p className="text-[10px] font-sans font-bold text-white/40 tracking-wider mb-1">
                          {msg.trackRecommendation.genre} / {msg.trackRecommendation.duration}
                        </p>
                        <h4 className="font-serif text-md font-bold text-white group-hover:text-blue-400 transition-colors">
                          {msg.trackRecommendation.title}
                        </h4>
                        <p className="text-xs text-white/60 italic mt-2 font-light">
                          {msg.trackRecommendation.description}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Auto suggestion Chips */}
                  {msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {msg.suggestions.map((sug, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => handleChipClick(sug)}
                          className="px-4 py-2 border border-white/10 bg-white/5 rounded-xl text-[10px] font-sans font-bold tracking-widest text-white/80 hover:bg-white/10 hover:border-white/20 hover:text-white transition-all duration-200 cursor-pointer uppercase"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Thinking / Loading indicator from Concierge */}
            {isCurationLoading && (
              <div className="flex items-start gap-4 max-w-3xl message-fade-in">
                <div className="w-8 h-8 bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-sky-400" />
                </div>
                <div className="flex items-center gap-2 py-2">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-400/80" />
                  <span className="text-xs italic text-white/40 font-light">AI Concierge is curating soundscapes...</span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Input Zone */}
          <div className="border-t border-white/5 p-4 md:p-6 bg-neutral-950/60 backdrop-blur-md">
            <div className="flex items-end gap-4 max-w-4xl mx-auto">
              {/* Text Input area */}
              <div className="flex-grow relative">
                <textarea 
                  ref={textareaRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage(inputValue);
                    }
                  }}
                  className="w-full bg-transparent border-b border-white/10 focus:border-blue-500 focus:ring-0 resize-none py-3 px-0 font-sans text-sm text-white placeholder:text-white/40 transition-all focus:outline-none" 
                  placeholder="Describe a mood or setting..." 
                  rows={1}
                />
              </div>

              {/* Recognition FAB (The Prominent Microphone with anims) */}
              <div className="relative group">
                <div 
                  className={`absolute -inset-2 bg-blue-500/10 rounded-full scale-0 transition-transform duration-300 ${
                    isMicListening ? 'scale-120 mic-active bg-red-500/20' : ''
                  }`} 
                  id="mic-pulse" 
                />
                
                <button 
                  onClick={handleMicClick}
                  className={`w-14 h-14 text-white flex items-center justify-center transition-all active:scale-95 z-10 relative cursor-pointer rounded-xl border border-white/10 ${
                    isMicListening ? 'bg-red-600' : 'bg-white/5 hover:bg-white/10'
                  }`} 
                  id="mic-button"
                  aria-label="Identify current playing audio"
                >
                  <Mic className="w-6 h-6" />
                </button>

                {/* Label Tooltip */}
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-neutral-900 border border-white/10 text-white text-[9px] font-sans font-bold tracking-widest px-2.5 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap rounded-lg">
                  {micStatusText}
                </span>
              </div>

              {/* Standard send message action */}
              <button 
                onClick={() => handleSendMessage(inputValue)}
                className="w-14 h-14 bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center rounded-xl border-none shadow-lg shadow-blue-500/10 transition-colors active:scale-95 cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-[9px] font-sans font-bold text-center text-white/20 mt-4 tracking-widest">
              AI CONCIERGE MODEL V.4.1 | DIVERGE CORE
            </p>
          </div>

        </div>

        {/* Contextual Sidebar (Desktop only) */}
        <aside className="hidden md:flex w-80 flex-col gap-6 flex-shrink-0">
          {/* Card 1: ARCHIVE INTEL */}
          <div className="p-6 border border-white/10 bg-white/5 rounded-3xl shadow-sm backdrop-blur-sm">
            <h3 className="font-serif text-lg font-bold mb-4 tracking-wider text-white">ARCHIVE INTEL</h3>
            <div className="space-y-4">
              <div className="border-b border-white/10 pb-4">
                <p className="text-[10px] font-sans font-bold text-white/40 tracking-wider mb-1">CURRENT LOCATION</p>
                <p className="text-sm font-sans font-medium text-white">Tate Modern Lounge, London</p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="text-[10px] font-sans font-bold text-white/40 tracking-wider mb-1">ACOUSTIC SIGNATURE</p>
                <p className="text-sm font-sans font-medium text-white">Open-plan / High Reverberation</p>
              </div>
              <div>
                <p className="text-[10px] font-sans font-bold text-white/40 tracking-wider mb-1">SUGGESTED GENRE</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-2.5 py-1 bg-white/10 border border-white/10 text-[9px] font-sans font-bold tracking-widest text-blue-400 uppercase rounded-md">
                    NEOCLASSICAL
                  </span>
                  <span className="px-2.5 py-1 bg-white/10 border border-white/10 text-[9px] font-sans font-bold tracking-widest text-blue-400 uppercase rounded-md">
                    POST-ROCK
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: The Daily Digest */}
          <div className="flex-grow border border-white/10 bg-white/5 rounded-3xl overflow-hidden relative min-h-[220px] flex flex-col justify-between backdrop-blur-sm">
            <div 
              className="absolute inset-0 opacity-15 grayscale pointer-events-none z-0"
              style={{ backgroundImage: `url('${TRACK_ASSETS.grooves_tape}')` }}
              referrerPolicy="no-referrer"
            />
            
            <div className="relative p-6 z-10 space-y-2">
              <h3 className="font-serif text-xl text-white">The Daily Digest</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                A rotation of 50 curated tracks synchronized to your local time and weather conditions.
              </p>
            </div>
            
            <div className="relative p-6 z-10">
              <button 
                onClick={loadRandomDailyDigest}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-sans font-bold text-[10px] tracking-widest uppercase transition-colors shadow-lg shadow-blue-500/10 cursor-pointer"
              >
                OPEN REPOSITORY
              </button>
            </div>
          </div>
        </aside>

      </section>

    </div>
  );
}
