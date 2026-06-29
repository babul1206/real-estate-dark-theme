import React, { useState, useRef, useEffect } from 'react';
import { Property, InteractionLog } from '../types';
import {
  ArrowLeft,
  Share2,
  Heart,
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Activity,
  Award,
  Compass,
  Play,
  School,
  Train,
  Plane,
  X,
  Bot,
  Send,
  Sparkles,
  Phone,
  MessageCircle,
  HelpCircle,
  Globe,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PropertyDetailModalProps {
  property: Property;
  onClose: () => void;
  onBookVisit: (propertyName: string) => void;
}

export default function PropertyDetailModal({
  property,
  onClose,
  onBookVisit,
}: PropertyDetailModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [readMore, setReadMore] = useState(false);
  const [activeTab, setActiveTab] = useState<'virtual' | 'floor'>('virtual');

  // AI Assistant Chat state
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ id: string; sender: 'User' | 'AI Assistant'; message: string; timestamp: string }[]>([
    {
      id: 'init-1',
      sender: 'AI Assistant',
      message: `Greetings. I am your bespoke concierge for ${property.title}. How may I assist your investment research regarding this estate?`,
      timestamp: 'Just now'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg = chatMessage.trim();
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setChatHistory(prev => [
      ...prev,
      { id: `user-${Date.now()}`, sender: 'User', message: userMsg, timestamp }
    ]);
    setChatMessage('');
    setIsTyping(true);

    try {
      // Map history to server format
      const formattedHistory = chatHistory.map(h => ({
        sender: h.sender,
        message: h.message
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: formattedHistory,
          propertyId: property.id
        })
      });
      const data = await res.json();
      
      setIsTyping(false);
      const aiReply = data.reply || "I am currently acquiring more data from our portfolio registry.";
      setChatHistory(prev => [
        ...prev,
        { id: `ai-${Date.now()}`, sender: 'AI Assistant', message: aiReply, timestamp: 'Just now' }
      ]);
    } catch (err) {
      console.error(err);
      setIsTyping(false);
      setChatHistory(prev => [
        ...prev,
        {
          id: `ai-err`,
          sender: 'AI Assistant',
          message: "A transient cloud error has deferred neural responses. Rest assured, your inquiry has been marked for prioritized broker follow-up.",
          timestamp: 'Just now'
        }
      ]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#0A0A0A] overflow-y-auto"
    >
      {/* Top Bar Navigation */}
      <header className="fixed top-0 w-full z-40 bg-black/40 backdrop-blur-md border-b border-white/5 px-4 py-4 flex justify-between items-center">
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center hover:bg-neutral-800 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-white" />
        </button>
        <span className="font-headline text-lg tracking-widest text-brand-gold font-extrabold uppercase">
          LUX AI
        </span>
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center hover:bg-neutral-800 transition-colors">
            <Share2 className="h-5 w-5 text-white" />
          </button>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="w-10 h-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center hover:bg-neutral-800 transition-colors"
          >
            <Heart className={`h-5 w-5 ${isFavorite ? 'text-red-500 fill-red-500' : 'text-white'}`} />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pt-20 pb-32">
        {/* Horizontal Immersive Image Swipe */}
        <section className="relative w-full h-[380px] md:h-[500px] overflow-hidden">
          <div className="w-full h-full relative">
            <img
              className="w-full h-full object-cover"
              src={property.images[activeImageIndex] || property.image}
              alt={property.title}
              referrerPolicy="no-referrer"
            />
            {/* Dark Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"></div>
          </div>

          {/* Swipe Selectors Dots */}
          {property.images.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {property.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    activeImageIndex === idx ? 'bg-brand-gold w-6' : 'bg-white/30 hover:bg-white/50'
                  }`}
                ></button>
              ))}
            </div>
          )}

          {/* Luxury Badge */}
          <div className="absolute top-6 left-6 z-20 bg-brand-gold/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-brand-gold/30 shadow-lg">
            <span className="text-brand-gold font-sans text-[10px] uppercase tracking-[0.2em] font-black flex items-center gap-1">
              <Award className="h-3 w-3" /> Verified Luxury
            </span>
          </div>
        </section>

        {/* Content Container Grid */}
        <div className="max-w-4xl mx-auto px-4 md:px-6 relative z-20 -mt-10">
          {/* Quick Stats Floating bar */}
          <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-2xl border-white/10 mb-8 bg-neutral-900/80">
            <div className="flex flex-col">
              <span className="text-white/50 font-sans text-xs uppercase tracking-widest font-bold">
                Bespoke Valuation
              </span>
              <span className="text-brand-gold font-serif-accent text-3xl md:text-4xl font-bold italic tracking-wide mt-1">
                {property.price}
              </span>
            </div>
            <div className="hidden sm:block h-10 w-px bg-white/10"></div>
            <div className="flex gap-6 w-full sm:w-auto justify-between sm:justify-start">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center">
                  <Bed className="h-4.5 w-4.5 text-brand-gold" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Beds</p>
                  <p className="font-headline font-bold text-sm text-white">{property.beds}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center">
                  <Bath className="h-4.5 w-4.5 text-brand-gold" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Baths</p>
                  <p className="font-headline font-bold text-sm text-white">{property.baths}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center">
                  <Maximize2 className="h-4.5 w-4.5 text-brand-gold" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Area</p>
                  <p className="font-headline font-bold text-sm text-white">{property.size}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Property Titles & Location */}
          <section className="mb-10 space-y-4">
            <h2 className="font-headline text-3xl md:text-5xl font-extrabold text-white leading-tight">
              {property.title}
            </h2>
            <div className="flex items-center gap-2 text-white/60">
              <MapPin className="h-5 w-5 text-brand-gold shrink-0" />
              <span className="font-sans text-sm md:text-base font-semibold">{property.location}</span>
            </div>
            
            {/* Description block */}
            <div className="relative pt-2">
              <p className={`text-white/60 font-sans text-sm leading-relaxed transition-all duration-300 ${
                readMore ? '' : 'line-clamp-3'
              }`}>
                {property.description}
              </p>
              <button
                onClick={() => setReadMore(!readMore)}
                className="mt-2 text-brand-gold font-sans font-bold text-xs tracking-wider uppercase hover:underline"
              >
                {readMore ? 'Read Less' : 'Read More'}
              </button>
            </div>
          </section>

          {/* World-Class Amenities */}
          <section className="mb-10 border-t border-white/5 pt-8">
            <h3 className="font-headline text-xl md:text-2xl font-bold text-white mb-6 uppercase tracking-wider">
              World-Class Amenities
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {property.amenities.map((amenity, index) => (
                <div key={index} className="glass-card p-4 rounded-xl flex items-center gap-4 border-white/5 bg-neutral-900/40">
                  <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center shrink-0">
                    <Sparkles className="h-5 w-5 text-brand-gold" />
                  </div>
                  <span className="font-sans text-xs md:text-sm font-semibold text-white/80">{amenity}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Virtual Tour & Floor plans Segment tabs */}
          <section className="mb-10 border-t border-white/5 pt-8">
            <div className="flex gap-6 border-b border-white/5 mb-6">
              <button
                onClick={() => setActiveTab('virtual')}
                className={`pb-4 font-headline text-sm font-bold uppercase tracking-widest transition-all ${
                  activeTab === 'virtual' ? 'text-brand-gold border-b-2 border-brand-gold' : 'text-white/40'
                }`}
              >
                Virtual Tour
              </button>
              <button
                onClick={() => setActiveTab('floor')}
                className={`pb-4 font-headline text-sm font-bold uppercase tracking-widest transition-all ${
                  activeTab === 'floor' ? 'text-brand-gold border-b-2 border-brand-gold' : 'text-white/40'
                }`}
              >
                Floor Plans
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden aspect-video group cursor-pointer shadow-xl border border-white/5">
              <img
                className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfbWhxMuYWcpGxtJkM_ZFvKFnNPjvPx8Gk_7QVagV_WdrHL3_HWccz6dgnvI7CXKuC3IyWk4sKn0KRjI2gPUgQYQEvANqtufDDjFqH9q6fFykCdfS6eF-_HhFgLBiZcFDAlsIB1_5GG8RX_cuhe8oul98JPikqZ4JsRoHrcoxkuM_X-j_WbDBcIApK0CD8cwZvS7CY_x8wJekvwD1COpab5tq1TCx7O6BarrcdWjCG2bmjJMmhw303-JJBA_7cBhcbHUf9ZNKTLsKq"
                alt="Floor Plan Render"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity group-hover:bg-black/20">
                <div className="w-16 h-16 rounded-full bg-brand-gold flex items-center justify-center shadow-lg transform group-active:scale-95 transition-transform text-black border border-brand-gold/20 animate-pulse-glow">
                  <Play className="h-7 w-7 fill-black translate-x-0.5" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[9px] font-sans font-bold uppercase tracking-widest text-brand-gold border border-brand-gold/20">
                {activeTab === 'virtual' ? '4K 360° Interaction' : 'Bespoke Blueprint'}
              </div>
            </div>
          </section>

          {/* Connectivity Landmarks */}
          <section className="mb-10 border-t border-white/5 pt-8">
            <h3 className="font-headline text-xl md:text-2xl font-bold text-white mb-6 uppercase tracking-wider">
              Connectivity
            </h3>
            <div className="space-y-4">
              {property.connectivity.map((conn, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 glass-card rounded-xl border-white/5 bg-neutral-900/30">
                  <div className="flex items-center gap-4">
                    <div className="text-brand-gold shrink-0">
                      {conn.name.includes('Academy') || conn.name.includes('School') ? <School className="h-5 w-5" /> : conn.name.includes('Airport') || conn.name.includes('Heli') ? <Plane className="h-5 w-5" /> : <Train className="h-5 w-5" />}
                    </div>
                    <span className="font-sans text-xs md:text-sm font-semibold text-white/80">{conn.name}</span>
                  </div>
                  <span className="text-brand-gold font-sans text-xs font-bold bg-brand-gold/10 px-3 py-1 rounded-full border border-brand-gold/20">{conn.distance}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Dark map segment */}
          <section className="mb-10 border-t border-white/5 pt-8">
            <div className="h-48 w-full rounded-2xl overflow-hidden grayscale contrast-125 brightness-50 border border-white/10 relative">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDRWzFht3r6nCIHUbSxYaNB6oBc0rGA7rS_H3ABD7aKbxOsXgnvFjveIPvvCkvZk760eyL-OIxYwKnsv60WWPqQeqIz2HZojFCjZTsHwPvLxXDTLxtkaM5wIsPnUNUW7WONTfB7zAFochEgsIib4kppn8EVqHeHzA-SUosY69YAI-TKCoGEzwiWUFD1qMm6NTQhFpqGkSnbJh_IjALzXcl8sVtaUAIzT1GjhF6aJlPxjmvAZWQGoVe9361JLYMU9ox-yd6Y-svH1tza')` }}
              ></div>
              <div className="absolute inset-0 bg-brand-gold/5 pointer-events-none"></div>
            </div>
          </section>
        </div>
      </main>

      {/* AI Assistant Chat Bubble & Drawer */}
      <div className="fixed bottom-24 right-4 z-40">
        <button
          onClick={() => setShowChat(!showChat)}
          className="flex items-center gap-3 bg-[#131315] border border-brand-gold/30 p-3 pl-4 rounded-full shadow-2xl hover:border-brand-gold/60 transition-all active:scale-95 group"
        >
          <span className="text-xs font-sans font-bold text-brand-gold tracking-wider uppercase">
            Ask about this property
          </span>
          <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center text-black shadow-lg">
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
        </button>

        {/* Floating Mini Chat window */}
        <AnimatePresence>
          {showChat && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              className="absolute bottom-16 right-0 w-80 md:w-96 bg-[#131315] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50 flex flex-col h-[400px]"
            >
              {/* Header */}
              <div className="p-4 border-b border-white/5 bg-brand-gold/5 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-brand-gold" />
                  <span className="font-headline text-sm font-bold text-white uppercase tracking-wider">
                    LUX AI Assistant
                  </span>
                </div>
                <button
                  onClick={() => setShowChat(false)}
                  className="text-white/40 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Chat Messages Log */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3.5 hide-scrollbar text-xs">
                {chatHistory.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col max-w-[80%] ${
                      msg.sender === 'User' ? 'self-end items-end ml-auto' : 'self-start items-start mr-auto'
                    }`}
                  >
                    <span className="text-[9px] uppercase tracking-widest font-bold text-white/30 mb-1">
                      {msg.sender}
                    </span>
                    <div
                      className={`p-3 rounded-xl leading-relaxed ${
                        msg.sender === 'User'
                          ? 'bg-brand-gold text-black font-semibold'
                          : 'bg-white/5 border border-white/5 text-white/85'
                      }`}
                    >
                      {msg.message}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-center gap-1.5 text-white/30 italic font-semibold tracking-wider text-[10px] pl-1 uppercase animate-pulse">
                    <Sparkles className="h-3.5 w-3.5 text-brand-gold animate-spin" />
                    Bespoke Concierge is searching...
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Input section */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-white/5 bg-black/40 flex gap-2 shrink-0">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Inquire about rental yield, amenities, price..."
                  className="flex-1 bg-black/80 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 text-xs focus:outline-none focus:border-brand-gold"
                />
                <button
                  type="submit"
                  className="w-10 h-10 rounded-xl bg-brand-gold text-black flex items-center justify-center shadow-md active:scale-90 transition-transform shrink-0"
                >
                  <Send className="h-4.5 w-4.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sticky Bottom Action CTA bar */}
      <footer className="fixed bottom-0 left-0 w-full z-40 bg-black/80 backdrop-blur-2xl border-t border-white/10 px-4 py-4">
        <div className="max-w-4xl mx-auto flex gap-4">
          <div className="flex gap-2">
            <button className="w-12 h-12 rounded-xl bg-neutral-900 border border-white/10 flex items-center justify-center hover:bg-neutral-800 active:scale-90 transition-all text-white shrink-0">
              <Phone className="h-5 w-5" />
            </button>
            <button className="w-12 h-12 rounded-xl bg-neutral-900 border border-white/10 flex items-center justify-center hover:bg-neutral-800 active:scale-90 transition-all text-green-500 shrink-0">
              <MessageCircle className="h-5 w-5" />
            </button>
          </div>
          <button
            onClick={() => onBookVisit(property.title)}
            className="flex-1 champagne-gradient text-black font-headline font-black text-sm uppercase tracking-wider rounded-xl py-3 shadow-[0_0_20px_rgba(212,175,55,0.3)] active:scale-[0.98] transition-all hover:shadow-[0_0_25px_rgba(212,175,55,0.45)]"
          >
            Book Site Visit
          </button>
        </div>
      </footer>
    </motion.div>
  );
}
