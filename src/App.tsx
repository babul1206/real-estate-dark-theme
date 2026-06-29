import React, { useState } from 'react';
import { Property, Lead, ScheduledVisit, InteractionLog } from './types';
import {
  INITIAL_PROPERTIES,
  INITIAL_VISITS,
  INITIAL_LEADS,
  INITIAL_INTERACTIONS
} from './data';
import InvestTab from './components/InvestTab';
import AdminTab from './components/AdminTab';
import PortfolioTab from './components/PortfolioTab';
import PropertyDetailModal from './components/PropertyDetailModal';
import {
  Sparkles,
  Compass,
  Activity,
  Layers,
  Calendar,
  X,
  User,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'invest' | 'aura' | 'admin'>('invest');
  
  // App States
  const [properties, setProperties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [visits, setVisits] = useState<ScheduledVisit[]>(INITIAL_VISITS);
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [interactions, setInteractions] = useState<InteractionLog[]>(INITIAL_INTERACTIONS);
  
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  
  // AI search states
  const [aiCommentary, setAiCommentary] = useState<string>('');
  const [isSearching, setIsSearching] = useState<boolean>(false);

  // Booking Modal States
  const [showBookingModal, setShowBookingModal] = useState<boolean>(false);
  const [bookingPropertyName, setBookingPropertyName] = useState<string>('');
  const [bookingDate, setBookingDate] = useState<string>('2026-10-15');
  const [bookingTime, setBookingTime] = useState<string>('14:00');
  const [bookingAgent, setBookingAgent] = useState<string>('Elena Rossi');

  // Add Custom Interaction log helper
  const handleAddInteraction = (sender: string, message: string, isAI: boolean) => {
    const newLog: InteractionLog = {
      id: `log-${Date.now()}`,
      sender,
      message,
      time: 'Just now',
      isAI
    };
    setInteractions(prev => [newLog, ...prev]);
  };

  // Add Property helper
  const handleAddProperty = (newProp: Property) => {
    setProperties(prev => [newProp, ...prev]);
  };

  // AI search proxy
  const handleAISearch = async (query: string, category: string) => {
    setIsSearching(true);
    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, category })
      });
      const data = await response.json();
      if (data.success) {
        setAiCommentary(data.commentary);
        // Map matches to retain local images or newly added properties
        setProperties(prev => {
          // Keep newly added properties at the top if they match
          const matches = data.matches || [];
          return prev.map(p => {
            const matchItem = matches.find((m: any) => m.id === p.id);
            if (matchItem) {
              return { ...p, matchPercent: matchItem.matchPercent };
            } else {
              // Clear matchPercent for non-matching properties to filter
              const { matchPercent, ...rest } = p;
              return rest;
            }
          });
        });
      }
    } catch (err) {
      console.error("AI Search Failure:", err);
    } finally {
      setIsSearching(false);
    }
  };

  // Book visit action handler
  const triggerBookingModal = (propertyName: string) => {
    setBookingPropertyName(propertyName);
    setShowBookingModal(true);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingPropertyName) return;

    const agentImages: Record<string, string> = {
      'Elena Rossi': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnLwN_6gEovm6D1R6X-9u7nshvOsh19mY8MshLp6vM_TlhvM_Ssh8tovYh_t4_F38hvhLp7ntov8hsh9hsp_Sh_f_t7f2o40BmieWtG4L4Fedi7PMZ9wMec-DNkI80MMwUqhiaENmpwTfWqDv8O2BU5rnussQOQd1Sc3M6c-pAhUY1aHdSLqIAvsj8O83Y7ZxCjHbtXx0ygJQswG4pfHNqiXFMAP0DKNN5ua4wDmp',
      'Marcus Thorne': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn-M9Lph_K8sh6L-Yst5shMstov-sh8tov8Msh9vM_pohvOshYh9f4vM_t4h9fO7NtovOshv_sp7f_sh8_Pfv_t2o89h_t4B_67Ksh7t8f2ohY_t1M_LpD-6ovWfHwN89hY7K7h_Tfv_p_h9F_Tfv8p-TfvhVhp_pohvOQd1Sc3M6c-pAhUY1aHdSLqIAvsj8O83Y7ZxCjHbtXx0ygJQswG4pfHNqiXFMAP0DKNN5ua4wDmp',
      'Mark Sterling': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn-M9Lph_K8sh6L-Yst5shMstov-sh8tov8Msh9vM_pohvOshYh9f4vM_t4h9fO7NtovOshv_sp7f_sh8_Pfv_t2o89h_t4B_67Ksh7t8f2ohY_t1M_LpD-6ovWfHwN89hY7K7h_Tfv_p_h9F_Tfv8p-TfvhVhp_pohvOQd1Sc3M6c-pAhUY1aHdSLqIAvsj8O83Y7ZxCjHbtXx0ygJQswG4pfHNqiXFMAP0DKNN5ua4wDmp'
    };

    const newVisit: ScheduledVisit = {
      id: `visit-${Date.now()}`,
      propertyName: bookingPropertyName,
      date: new Date(bookingDate).toLocaleDateString([], { month: 'short', day: 'numeric' }),
      time: bookingTime,
      type: 'Exclusive Site Tour',
      agentName: bookingAgent,
      agentImage: agentImages[bookingAgent] || agentImages['Elena Rossi']
    };

    setVisits(prev => [newVisit, ...prev]);
    handleAddInteraction("Concierge Queue", `Confirmed VIP viewing for Alexander: "${bookingPropertyName}" scheduled on ${newVisit.date} at ${bookingTime} with ${bookingAgent}.`, false);
    
    setShowBookingModal(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#E4E2E4] font-sans overflow-x-hidden selection:bg-brand-gold/30 selection:text-brand-gold">
      
      {/* Luxury Nav Header */}
      <nav className="sticky top-0 z-30 w-full bg-[#0A0A0A]/85 backdrop-blur-md border-b border-white/5 py-4 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-brand-gold animate-pulse shrink-0" />
            <span className="font-headline text-2xl tracking-tighter text-brand-gold font-black">
              LUX AI
            </span>
          </div>

          {/* Core Menu Switcher */}
          <div className="flex bg-neutral-900/60 border border-white/5 p-1 rounded-xl shadow-inner shrink-0">
            <button
              onClick={() => setActiveTab('invest')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-headline text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'invest'
                  ? 'bg-neutral-800 text-brand-gold shadow-md'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              <Compass className="h-4 w-4 shrink-0" />
              <span>Invest</span>
            </button>
            <button
              onClick={() => setActiveTab('aura')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-headline text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'aura'
                  ? 'bg-neutral-800 text-brand-gold shadow-md'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              <Activity className="h-4 w-4 shrink-0" />
              <span>Aura</span>
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-headline text-xs font-bold uppercase tracking-wider transition-all ${
                activeTab === 'admin'
                  ? 'bg-neutral-800 text-brand-gold shadow-md'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              <Layers className="h-4 w-4 shrink-0" />
              <span>Admin</span>
            </button>
          </div>

          {/* Secure vault / Access Token tag */}
          <div className="hidden lg:flex items-center gap-2 bg-[#131315] border border-white/5 p-2 rounded-xl text-[10px] uppercase font-sans font-black tracking-widest text-brand-gold/60">
            <Lock className="h-3 w-3 shrink-0" />
            <span>VIP Client</span>
          </div>
        </div>
      </nav>

      {/* Main Tab Render Panel */}
      <div className="w-full relative min-h-[calc(100vh-80px)]">
        <AnimatePresence mode="wait">
          {activeTab === 'invest' && (
            <motion.div
              key="invest"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <InvestTab
                properties={properties}
                onSelectProperty={setSelectedProperty}
                onSearch={handleAISearch}
                aiCommentary={aiCommentary}
                isSearching={isSearching}
              />
            </motion.div>
          )}

          {activeTab === 'aura' && (
            <motion.div
              key="aura"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <PortfolioTab
                properties={properties}
                visits={visits}
                onSelectProperty={setSelectedProperty}
                onScheduleViewing={() => triggerBookingModal(properties[0]?.title || 'Bespoke Waterfront Penthouse')}
              />
            </motion.div>
          )}

          {activeTab === 'admin' && (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AdminTab
                properties={properties}
                onAddProperty={handleAddProperty}
                leads={leads}
                interactions={interactions}
                onAddInteraction={handleAddInteraction}
                onSelectProperty={setSelectedProperty}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Property Details Immersive overlay */}
      <AnimatePresence>
        {selectedProperty && (
          <PropertyDetailModal
            property={selectedProperty}
            onClose={() => setSelectedProperty(null)}
            onBookVisit={triggerBookingModal}
          />
        )}
      </AnimatePresence>

      {/* Booking Site Visit Modal */}
      <AnimatePresence>
        {showBookingModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setShowBookingModal(false)}></div>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-[#131315] border border-white/10 rounded-2xl overflow-hidden p-6 shadow-2xl space-y-4 z-50"
            >
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <h3 className="font-headline text-lg font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="h-5 w-5 text-brand-gold" /> Schedule Site Tour
                </h3>
                <button onClick={() => setShowBookingModal(false)} className="text-white/40 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleConfirmBooking} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="block text-white/50 uppercase tracking-widest font-bold mb-1">Target Estate</label>
                  <select
                    value={bookingPropertyName}
                    onChange={(e) => setBookingPropertyName(e.target.value)}
                    className="w-full bg-black border border-white/15 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-brand-gold text-xs"
                  >
                    {properties.map(p => (
                      <option key={p.id} value={p.title}>{p.title}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white/50 uppercase tracking-widest font-bold mb-1">Date</label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-black border border-white/15 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-brand-gold text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-white/50 uppercase tracking-widest font-bold mb-1">Preferred Time</label>
                    <input
                      type="time"
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full bg-black border border-white/15 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-brand-gold text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/50 uppercase tracking-widest font-bold mb-1">Assigned Concierge</label>
                  <select
                    value={bookingAgent}
                    onChange={(e) => setBookingAgent(e.target.value)}
                    className="w-full bg-black border border-white/15 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-brand-gold text-xs"
                  >
                    <option value="Elena Rossi">Elena Rossi (Waterfront Expert)</option>
                    <option value="Marcus Thorne (Asset Optimization)">Marcus Thorne</option>
                    <option value="Mark Sterling (Off-Market Advisory)">Mark Sterling</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full champagne-gradient text-black font-headline font-bold py-3.5 rounded-xl uppercase tracking-wider text-sm transition-transform active:scale-95 shadow-md mt-2"
                >
                  Request Verification Token
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
