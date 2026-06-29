import React, { useState } from 'react';
import { Property, Lead, InteractionLog } from '../types';
import {
  TrendingUp,
  MapPin,
  PlusCircle,
  Megaphone,
  ChevronRight,
  Sparkles,
  Bot,
  User,
  Building,
  DollarSign,
  Layers,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminTabProps {
  properties: Property[];
  onAddProperty: (newProp: Property) => void;
  leads: Lead[];
  interactions: InteractionLog[];
  onAddInteraction: (sender: string, message: string, isAI: boolean) => void;
  onSelectProperty: (property: Property) => void;
}

export default function AdminTab({
  properties,
  onAddProperty,
  leads,
  interactions,
  onAddInteraction,
  onSelectProperty,
}: AdminTabProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);

  // Add Property Form State
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newPrice, setNewPrice] = useState('$');
  const [newCategory, setNewCategory] = useState<'Villas' | 'Penthouses' | 'Commercial' | 'Coastal'>('Villas');
  const [newBeds, setNewBeds] = useState('4');
  const [newBaths, setNewBaths] = useState('4');
  const [newSize, setNewSize] = useState('5.0k sqft');
  const [newDescription, setNewDescription] = useState('');

  // Broadcast State
  const [broadcastTopic, setBroadcastTopic] = useState('');
  const [isGeneratingBroadcast, setIsGeneratingBroadcast] = useState(false);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newLocation) return;

    const dummyImage = properties[idxForDummy()]?.image || "https://lh3.googleusercontent.com/aida-public/AB6AXuADtUO7g2Drvro3pbSbAOs814jNwcxx8uo7dljIR__tzI0frSLw9Dx4GKipkErNi488eXOxeiatXmeirWbs6DPdJcQUg_tctWnUHz14r70KSUyQZTM8D7xVac9Dp7Tdgf1T4IIHhxGT98MR9j-ctNFJ9ur-kBdn0UeRZzlgjYw4ovKtxhQcZc1XWiC4mBXmlPsNogy2Vym-rSlAyoTTGtmzpYLfofO5aI2-AJRZrWhmIOW-fGgGVi3f31z-D7d4yqXRum0MuUZx9lGB";

    const added: Property = {
      id: `prop-${Date.now()}`,
      title: newTitle,
      price: newPrice,
      priceNum: parseFloat(newPrice.replace(/[^0-9.]/g, '')) || 5000000,
      currency: "USD",
      location: newLocation,
      city: newLocation.split(',')[0].trim(),
      country: newLocation.split(',')[1]?.trim() || 'Global',
      category: newCategory,
      beds: parseInt(newBeds),
      baths: parseInt(newBaths),
      size: newSize,
      status: 'Ready',
      description: newDescription || "An elite, architectural masterpiece suited for prestigious investors.",
      image: dummyImage,
      images: [dummyImage],
      amenities: ["Infinity Pool", "Private Gym", "AI Concierge", "Smart Systems"],
      connectivity: [
        { name: "Executive Heliport", distance: "2.0 km", icon: "flight" },
        { name: "VIP Shopping Sector", distance: "1.5 km", icon: "store" }
      ]
    };

    onAddProperty(added);
    onAddInteraction("Agent Mark", `Added new property: "${newTitle}" located in ${newLocation}. Pushed to global curations list.`, false);

    // Reset Form
    setNewTitle('');
    setNewLocation('');
    setNewPrice('$');
    setNewDescription('');
    setShowAddModal(false);
  };

  const idxForDummy = () => Math.floor(Math.random() * properties.length);

  const handleBroadcastSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTopic) return;

    setIsGeneratingBroadcast(true);
    try {
      const response = await fetch('/api/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: broadcastTopic })
      });
      const data = await response.json();
      if (data.success && data.broadcastText) {
        onAddInteraction("AI Assistant", `[Broadcast Pushed] Topic: "${broadcastTopic}". Text: "${data.broadcastText}"`, true);
      } else {
        onAddInteraction("AI Assistant", `[Broadcast Pushed] Exclusive Alert: We have noticed an unprecedented interest in ${broadcastTopic}. Actively routing off-market properties.`, true);
      }
      setBroadcastTopic('');
      setShowBroadcastModal(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingBroadcast(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-4 pb-16 px-4 md:px-8 max-w-lg md:max-w-4xl mx-auto space-y-8"
    >
      {/* Welcome & Quick Actions */}
      <section className="space-y-6">
        <div className="flex flex-col gap-1">
          <p className="font-sans text-xs text-brand-gold tracking-[0.25em] uppercase font-bold">
            Admin Portal
          </p>
          <h2 className="font-headline text-3xl md:text-4xl font-extrabold text-white">
            Dashboard Overview
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setShowAddModal(true)}
            className="champagne-gradient text-black font-headline font-bold py-4 px-4 flex items-center justify-center gap-2 rounded-xl active:scale-95 transition-all duration-300 hover:shadow-[0_0_15px_rgba(212,175,55,0.35)] shrink-0"
          >
            <PlusCircle className="h-5 w-5" />
            Add Property
          </button>
          <button
            onClick={() => setShowBroadcastModal(true)}
            className="border border-brand-gold text-brand-gold bg-brand-gold/5 font-headline font-bold py-4 px-4 flex items-center justify-center gap-2 rounded-xl active:scale-95 transition-all duration-300 hover:bg-brand-gold/15"
          >
            <Megaphone className="h-5 w-5 animate-bounce" />
            Broadcast
          </button>
        </div>
      </section>

      {/* Analytics Overview */}
      <section className="space-y-4">
        <h3 className="font-sans text-xs font-bold text-white/50 tracking-[0.2em] flex items-center gap-2 uppercase">
          <Layers className="h-4.5 w-4.5 text-brand-gold" />
          ANALYTICS SUMMARY
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Leads Card */}
          <div className="glass-panel p-5 rounded-2xl space-y-3 relative overflow-hidden shadow-lg md:col-span-3 lg:col-span-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="font-sans text-xs text-white/50 uppercase tracking-widest font-bold">
                  Leads Generated
                </p>
                <p className="font-serif-accent text-3xl font-bold italic text-brand-gold tracking-wide">1,284</p>
              </div>
              <span className="text-emerald-400 font-sans text-xs font-bold flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                +12% <TrendingUp className="h-3 w-3" />
              </span>
            </div>
            <div className="h-1.5 bg-white/5 w-full rounded-full overflow-hidden">
              <div className="h-full champagne-gradient w-3/4 shadow-[0_0_10px_rgba(212,175,55,0.5)]"></div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl space-y-1 shadow-lg flex-1">
            <p className="font-sans text-xs text-white/50 uppercase tracking-widest font-bold">
              Total Sales
            </p>
            <p className="font-serif-accent text-3xl font-bold italic text-white tracking-wide">$42.8M</p>
          </div>

          <div className="glass-panel p-5 rounded-2xl space-y-1 shadow-lg flex-1">
            <p className="font-sans text-xs text-white/50 uppercase tracking-widest font-bold">
              Visitors
            </p>
            <p className="font-serif-accent text-3xl font-bold italic text-white tracking-wide">8.4k</p>
          </div>
        </div>
      </section>

      {/* AI Lead Pipeline */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-sans text-xs font-bold text-white/50 tracking-[0.2em] flex items-center gap-2 uppercase">
            <Bot className="h-4.5 w-4.5 text-brand-gold" />
            AI LEAD PIPELINE
          </h3>
          <span className="font-sans text-xs font-bold text-brand-gold cursor-pointer hover:underline uppercase tracking-wider">
            View Kanban
          </span>
        </div>

        <div className="space-y-3">
          {leads.map((lead) => (
            <div
              key={lead.id}
              className="glass-panel p-4 rounded-xl flex items-center justify-between group hover:bg-white/[0.08] transition-all duration-300 shadow-md border-white/5 hover:border-brand-gold/20"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-brand-gold/30 bg-neutral-900 flex items-center justify-center font-bold text-brand-gold text-sm font-headline">
                  {lead.initials}
                </div>
                <div>
                  <p className="font-sans text-sm font-bold text-white">{lead.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="bg-brand-blue/10 text-brand-blue text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border border-brand-blue/20">
                      {lead.matchPercent}% Match
                    </span>
                    <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold">
                      {lead.preferredType}
                    </span>
                  </div>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-white/40 group-hover:text-brand-gold group-hover:translate-x-1 transition-all" />
            </div>
          ))}
        </div>
      </section>

      {/* Property Management Inventory */}
      <section className="space-y-4">
        <h3 className="font-sans text-xs font-bold text-white/50 tracking-[0.2em] flex items-center gap-2 uppercase">
          <Building className="h-4.5 w-4.5 text-brand-gold" />
          PROPERTY INVENTORY
        </h3>

        <div className="flex overflow-x-auto gap-4 pb-4 hide-scrollbar snap-x">
          {properties.map((p) => (
            <div
              key={p.id}
              onClick={() => onSelectProperty(p)}
              className="flex-none w-72 snap-center cursor-pointer group shadow-lg"
            >
              <div className="glass-panel rounded-2xl overflow-hidden border border-white/5 group-hover:border-brand-gold/30 transition-all duration-300">
                <div
                  className="h-40 bg-cover bg-center relative border-b border-white/5"
                  style={{ backgroundImage: `url(${p.image})` }}
                >
                  <span className={`absolute top-4 left-4 ${
                    p.status.includes('Under') ? 'bg-brand-gold/20 text-brand-gold border-brand-gold/30' : 'bg-green-500/20 text-green-400 border-green-500/30'
                  } backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border`}>
                    {p.status}
                  </span>
                </div>
                <div className="p-4 space-y-1 bg-neutral-900/40">
                  <h4 className="font-sans text-sm font-bold text-white group-hover:text-brand-gold transition-colors truncate">
                    {p.title}
                  </h4>
                  <p className="text-xs text-white/40 font-semibold flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-brand-gold" /> {p.location}
                  </p>
                  <div className="pt-2 flex justify-between items-end border-t border-white/5 mt-2">
                    <p className="text-brand-gold font-serif-accent font-bold italic text-base tracking-wide">{p.price}</p>
                    <p className="text-[9px] text-white/40 uppercase font-bold tracking-widest italic">
                      {p.unitsLeft ? `${p.unitsLeft} Units Left` : p.soldPercent ? `${p.soldPercent}% Sold` : 'Verified'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Interactions Timeline */}
      <section className="space-y-4">
        <h3 className="font-sans text-xs font-bold text-white/50 tracking-[0.2em] flex items-center gap-2 uppercase">
          <Megaphone className="h-4.5 w-4.5 text-brand-gold" />
          RECENT INTERACTIONS
        </h3>

        <div className="space-y-4">
          {interactions.map((log) => (
            <div key={log.id} className="flex gap-4">
              <div className={`w-1 rounded-full ${log.isAI ? 'bg-brand-blue' : 'bg-brand-gold'}`}></div>
              <div className="flex-1 space-y-1">
                <div className="flex justify-between items-center">
                  <p className={`font-sans text-[10px] uppercase tracking-widest font-bold ${
                    log.isAI ? 'text-brand-blue' : 'text-brand-gold'
                  }`}>
                    {log.sender}
                  </p>
                  <span className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">{log.time}</span>
                </div>
                <div className={`text-xs leading-relaxed rounded-xl p-3 border ${
                  log.isAI ? 'bg-brand-blue/5 border-brand-blue/10 text-white/70 italic' : 'bg-neutral-900/80 border-white/5 text-white/80 font-medium'
                }`}>
                  {log.message}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add Property Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowAddModal(false)}></div>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-[#131315] border border-white/10 rounded-2xl overflow-hidden p-6 shadow-2xl space-y-4 z-10"
            >
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <h3 className="font-headline text-lg font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Building className="h-5 w-5 text-brand-gold" /> Add New Estate
                </h3>
                <button onClick={() => setShowAddModal(false)} className="text-white/40 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="space-y-3.5 text-xs font-sans">
                <div>
                  <label className="block text-white/50 uppercase tracking-widest font-bold mb-1">Property Title</label>
                  <input
                    required
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. The Sapphire Bay Villa"
                    className="w-full bg-black border border-white/15 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-brand-gold"
                  />
                </div>

                <div>
                  <label className="block text-white/50 uppercase tracking-widest font-bold mb-1">Location</label>
                  <input
                    required
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="e.g. Saint-Tropez, FR"
                    className="w-full bg-black border border-white/15 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-brand-gold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white/50 uppercase tracking-widest font-bold mb-1">Starting Price</label>
                    <input
                      required
                      type="text"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder="e.g. $14,200,000"
                      className="w-full bg-black border border-white/15 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-brand-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 uppercase tracking-widest font-bold mb-1">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as any)}
                      className="w-full bg-black border border-white/15 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-brand-gold"
                    >
                      <option value="Villas">Villas</option>
                      <option value="Penthouses">Penthouses</option>
                      <option value="Coastal">Coastal</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-white/50 uppercase tracking-widest font-bold mb-1">Beds</label>
                    <input
                      type="number"
                      value={newBeds}
                      onChange={(e) => setNewBeds(e.target.value)}
                      className="w-full bg-black border border-white/15 rounded-lg px-3 py-2.5 text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 uppercase tracking-widest font-bold mb-1">Baths</label>
                    <input
                      type="number"
                      value={newBaths}
                      onChange={(e) => setNewBaths(e.target.value)}
                      className="w-full bg-black border border-white/15 rounded-lg px-3 py-2.5 text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 uppercase tracking-widest font-bold mb-1">Size</label>
                    <input
                      type="text"
                      value={newSize}
                      onChange={(e) => setNewSize(e.target.value)}
                      className="w-full bg-black border border-white/15 rounded-lg px-3 py-2.5 text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/50 uppercase tracking-widest font-bold mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Provide exclusive architectural details..."
                    className="w-full bg-black border border-white/15 rounded-lg px-3.5 py-2 text-white focus:outline-none focus:border-brand-gold resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full champagne-gradient text-black font-headline font-bold py-3.5 rounded-xl uppercase tracking-wider text-sm transition-transform active:scale-95 shadow-md"
                >
                  Confirm and Allocate
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Broadcast Modal */}
      <AnimatePresence>
        {showBroadcastModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowBroadcastModal(false)}></div>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-[#131315] border border-white/10 rounded-2xl overflow-hidden p-6 shadow-2xl space-y-4 z-10"
            >
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <h3 className="font-headline text-lg font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Megaphone className="h-5 w-5 text-brand-gold animate-pulse" /> AI Broadcast Channel
                </h3>
                <button onClick={() => setShowBroadcastModal(false)} className="text-white/40 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleBroadcastSubmit} className="space-y-4 text-xs font-sans">
                <p className="text-white/60 leading-relaxed">
                  Compose a global briefing to push to our network of luxury investors. Input a trending topic, and the Gemini network will craft an authoritative announcement.
                </p>

                <div>
                  <label className="block text-white/50 uppercase tracking-widest font-bold mb-1.5">Broadcast Topic</label>
                  <input
                    required
                    type="text"
                    value={broadcastTopic}
                    onChange={(e) => setBroadcastTopic(e.target.value)}
                    placeholder="e.g. Waterfront real estate demand or Monaco market surge"
                    className="w-full bg-black border border-white/15 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isGeneratingBroadcast}
                  className="w-full champagne-gradient text-black font-headline font-bold py-3.5 rounded-xl uppercase tracking-wider text-sm flex items-center justify-center gap-2 transition-transform active:scale-95 disabled:opacity-50 shadow-md"
                >
                  <Sparkles className="h-4.5 w-4.5 shrink-0" />
                  {isGeneratingBroadcast ? "Generating and Sending..." : "Generate AI Broadcast"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
