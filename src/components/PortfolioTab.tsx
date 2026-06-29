import React, { useState } from 'react';
import { Property, ScheduledVisit } from '../types';
import {
  Calendar,
  Building,
  TrendingUp,
  Award,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Phone,
  User,
  CheckCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { motion } from 'motion/react';

interface PortfolioTabProps {
  properties: Property[];
  visits: ScheduledVisit[];
  onSelectProperty: (property: Property) => void;
  onScheduleViewing: () => void;
}

export default function PortfolioTab({
  properties,
  visits,
  onSelectProperty,
  onScheduleViewing,
}: PortfolioTabProps) {
  const [appraisalRequested, setAppraisalRequested] = useState(false);
  const [conciergeAlert, setConciergeAlert] = useState(false);

  // Filter properties for Alexander's saved list
  const savedEstates = properties.filter(p => p.id === 'villa-mariposa' || p.id === 'heights-estate');

  const handleRequestAppraisal = () => {
    setAppraisalRequested(true);
    setTimeout(() => setAppraisalRequested(false), 3500);
  };

  const handleContactConcierge = () => {
    setConciergeAlert(true);
    setTimeout(() => setConciergeAlert(false), 3500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-7xl mx-auto px-4 md:px-8 py-8 pb-20 space-y-12"
    >
      {/* Welcome & Portfolio Summary Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/5">
        <div>
          <span className="text-brand-gold uppercase tracking-[0.3em] font-sans text-xs font-bold mb-2 block">
            Executive Dashboard
          </span>
          <h2 className="font-headline text-3xl md:text-5xl font-extrabold text-white">
            Welcome back, Alexander
          </h2>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <button
            onClick={handleRequestAppraisal}
            className="flex-1 md:flex-none champagne-gradient text-black px-6 py-3.5 rounded-xl font-headline font-bold text-xs tracking-wider uppercase transition-all duration-300 transform active:scale-95 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]"
          >
            {appraisalRequested ? "Appraisal Requested" : "Request Appraisal"}
          </button>
          <button
            onClick={handleContactConcierge}
            className="flex-1 md:flex-none border border-brand-gold text-brand-gold px-6 py-3.5 rounded-xl font-headline font-bold text-xs tracking-wider uppercase hover:bg-brand-gold/10 transition-all duration-300 transform active:scale-95"
          >
            {conciergeAlert ? "Line Established" : "Contact Concierge"}
          </button>
        </div>
      </section>

      {/* Stats Cards Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Portfolio Value Card */}
        <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 blur-2xl -mr-16 -mt-16 pointer-events-none"></div>
          <p className="text-white/50 font-sans text-xs uppercase tracking-widest font-bold mb-2">
            Total Portfolio Value
          </p>
          <h3 className="text-brand-gold font-serif-accent text-4xl md:text-5xl font-bold italic mb-3 tracking-wide">
            $42.5M
          </h3>
          <div className="flex items-center gap-1.5 text-emerald-400 font-sans text-xs font-bold">
            <TrendingUp className="h-4 w-4 shrink-0" />
            <span>+4.2% This Quarter</span>
          </div>
        </div>

        {/* Market Sentiment Card */}
        <div className="glass-card p-6 md:p-8 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <p className="text-white/50 font-sans text-xs uppercase tracking-widest font-bold mb-2">
              Market Sentiment
            </p>
            <h3 className="text-white font-headline text-xl md:text-2xl font-bold mb-4">
              Bullish: Prime Luxury
            </h3>
            <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mb-4">
              <div className="bg-brand-gold h-full w-[85%]"></div>
            </div>
          </div>
          <p className="text-white/50 font-sans text-xs leading-relaxed">
            Demand for waterfront properties in your portfolio areas has increased by 12%.
          </p>
        </div>

        {/* Viewings Card */}
        <div className="glass-card p-6 md:p-8 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <p className="text-white/50 font-sans text-xs uppercase tracking-widest font-bold mb-2">
              Upcoming Viewings
            </p>
            <h3 className="text-white font-headline text-xl md:text-2xl font-bold">
              3 Scheduled
            </h3>
          </div>
          <div className="mt-6 flex -space-x-3.5">
            <div className="w-10 h-10 rounded-full border-2 border-[#131315] bg-neutral-800 flex items-center justify-center shadow-md">
              <Calendar className="h-4 w-4 text-brand-gold" />
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-[#131315] bg-neutral-800 flex items-center justify-center shadow-md">
              <Building className="h-4 w-4 text-brand-blue" />
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-[#131315] bg-brand-gold flex items-center justify-center text-black font-headline font-black text-xs shadow-md">
              +1
            </div>
          </div>
        </div>
      </section>

      {/* AI Insights lists */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-brand-blue animate-pulse" />
            <h2 className="font-headline text-2xl md:text-3xl font-extrabold text-white">
              AI Insights for You
            </h2>
          </div>
          <button className="text-white/50 hover:text-brand-gold font-sans font-semibold text-xs uppercase tracking-wider underline decoration-brand-gold/20">
            Refresh Analytics
          </button>
        </div>

        <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4 snap-x">
          {/* Insight 1: Off market candidate */}
          <div className="min-w-[310px] md:min-w-[420px] glass-card rounded-2xl p-6 snap-start border-l-4 border-brand-blue flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-brand-blue/10 text-brand-blue px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border border-brand-blue/20">
                  98% Match
                </span>
                <Award className="h-5 w-5 text-brand-blue/50" />
              </div>
              <h4 className="text-white font-headline text-xl font-bold mb-2">
                Azure Bay Penthouse
              </h4>
              <p className="text-white/60 font-sans text-xs md:text-sm leading-relaxed mb-6">
                Based on your preference for open floor plans and morning light, this off-market listing in Miami Beach is a prime portfolio additions candidate.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <span className="text-brand-gold font-serif-accent font-bold italic text-base md:text-lg tracking-wide">$18,400,000</span>
              <button
                onClick={() => {
                  const p = properties.find(x => x.id === 'azure-bay-penthouse');
                  if (p) onSelectProperty(p);
                }}
                className="text-white hover:text-brand-gold font-headline text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:translate-x-1 transition-transform"
              >
                View Analysis <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Insight 2: Yield alert */}
          <div className="min-w-[310px] md:min-w-[420px] glass-card rounded-2xl p-6 snap-start border-l-4 border-brand-gold flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-brand-gold/10 text-brand-gold px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border border-brand-gold/20">
                  Portfolio Alert
                </span>
                <TrendingUp className="h-5 w-5 text-brand-gold/50" />
              </div>
              <h4 className="text-white font-headline text-xl font-bold mb-2">
                Yield Optimization
              </h4>
              <p className="text-white/60 font-sans text-xs md:text-sm leading-relaxed mb-6">
                Current luxury real estate capital movements suggest a potential 15% exit premium for your London holdings if traded within 45 days.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <span className="text-brand-gold font-serif-accent font-bold italic text-base md:text-lg tracking-wide">+15.2% Est. ROI</span>
              <button className="text-white hover:text-brand-gold font-headline text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:translate-x-1 transition-transform">
                Full Report <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Insight 3: Green luxury match */}
          <div className="min-w-[310px] md:min-w-[420px] glass-card rounded-2xl p-6 snap-start border-l-4 border-brand-blue flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-brand-blue/10 text-brand-blue px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border border-brand-blue/20">
                  92% Match
                </span>
                <Award className="h-5 w-5 text-brand-blue/50" />
              </div>
              <h4 className="text-white font-headline text-xl font-bold mb-2">
                The Obsidian Horizon
              </h4>
              <p className="text-white/60 font-sans text-xs md:text-sm leading-relaxed mb-6">
                Perfect alignment with your sustainable luxury requirements. Boasts state-of-the-art climate control systems and beautiful sunset vistas.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <span className="text-brand-gold font-serif-accent font-bold italic text-base md:text-lg tracking-wide">$12,450,000</span>
              <button
                onClick={() => {
                  const p = properties.find(x => x.id === 'obsidian-horizon');
                  if (p) onSelectProperty(p);
                }}
                className="text-white hover:text-brand-gold font-headline text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:translate-x-1 transition-transform"
              >
                View Analysis <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Saved Properties & Site Visits split layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Saved Properties column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center pb-2 border-b border-white/5">
            <h2 className="font-headline text-xl md:text-2xl font-bold text-white uppercase tracking-wider">
              Saved Properties
            </h2>
            <span className="text-white/40 font-sans text-xs font-bold tracking-wider">
              12 Properties
            </span>
          </div>

          <div className="space-y-6">
            {savedEstates.map((p) => (
              <div
                key={p.id}
                className="glass-card rounded-2xl overflow-hidden flex flex-col md:flex-row group shadow-xl border-white/5 hover:border-brand-gold/35"
              >
                <div className="md:w-56 h-44 md:h-auto relative shrink-0">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={p.image}
                    alt={p.title}
                  />
                  <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md text-white px-3 py-1 rounded text-[9px] font-bold uppercase tracking-widest">
                    Saved List
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between bg-neutral-900/10">
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <h3 className="text-white font-headline text-lg md:text-xl font-extrabold mb-1">
                        {p.title}
                      </h3>
                      <p className="text-white/40 font-sans text-xs font-semibold">
                        {p.location}
                      </p>
                    </div>
                    <span className="text-brand-gold font-serif-accent text-xl font-bold italic tracking-wide shrink-0">
                      {p.price}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/5">
                    <div className="flex gap-4 text-white/40 font-sans text-[11px] uppercase tracking-wider font-bold">
                      <span>{p.beds} Beds</span>
                      <span>{p.baths} Baths</span>
                      <span>{p.size}</span>
                    </div>
                    <button
                      onClick={() => onSelectProperty(p)}
                      className="text-white hover:text-brand-gold font-headline text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 transition-colors self-end"
                    >
                      Details <ExternalLink className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Site visits visits timeline */}
        <div className="space-y-6">
          <div className="pb-2 border-b border-white/5">
            <h2 className="font-headline text-xl md:text-2xl font-bold text-white uppercase tracking-wider">
              Upcoming Visits
            </h2>
          </div>

          <div className="relative pl-6 border-l border-white/10 space-y-6 py-2">
            {visits.map((visit, idx) => (
              <div key={visit.id} className="relative">
                {/* Custom dot bullet */}
                <div className={`absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full shadow-lg border border-neutral-900 ${
                  idx === 0 ? 'bg-brand-gold animate-pulse' : 'bg-neutral-800'
                }`}></div>

                <div className="glass-card p-5 rounded-2xl shadow-md border-white/5 space-y-3 bg-neutral-900/30">
                  <div className="flex items-center gap-1.5 text-brand-gold font-sans text-[10px] uppercase tracking-wider font-bold">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>{visit.date} • {visit.time}</span>
                  </div>
                  <h4 className="text-white font-headline text-base font-bold">
                    {visit.propertyName}
                  </h4>
                  <p className="text-white/50 font-sans text-xs font-semibold">
                    {visit.type}
                  </p>

                  {visit.agentName && (
                    <div className="flex items-center gap-2.5 pt-2 border-t border-white/5 mt-2">
                      <img
                        className="w-7 h-7 rounded-full object-cover border border-brand-gold/30"
                        src={visit.agentImage}
                        alt={visit.agentName}
                      />
                      <span className="text-white/60 font-sans text-xs font-semibold">
                        Agent: {visit.agentName}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={onScheduleViewing}
            className="w-full py-4 bg-neutral-950 border border-white/10 rounded-xl font-headline font-bold text-xs uppercase tracking-widest text-white/60 hover:text-white hover:border-brand-gold/50 hover:bg-brand-gold/5 transition-all duration-300"
          >
            Schedule New Viewing
          </button>
        </div>
      </div>
    </motion.div>
  );
}
