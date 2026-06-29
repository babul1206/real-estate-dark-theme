import React, { useState, useEffect, useRef } from 'react';
import { Property } from '../types';
import { Sparkles, ArrowRight, CheckCircle2, ChevronRight, Activity, Percent, Compass, X, ZoomIn, ZoomOut, RotateCw, Volume2, VolumeX, Camera, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InvestTabProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  onSearch: (query: string, category: string) => Promise<void>;
  aiCommentary: string;
  isSearching: boolean;
}

export default function InvestTab({
  properties,
  onSelectProperty,
  onSearch,
  aiCommentary,
  isSearching,
}: InvestTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Estates');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Virtual Tour States
  const [activeTourProperty, setActiveTourProperty] = useState<Property | null>(null);
  const [activeRoomIndex, setActiveRoomIndex] = useState<number>(0);
  const [zoom, setZoom] = useState<number>(1.15);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [soundActive, setSoundActive] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStartX, setDragStartX] = useState<number>(0);
  const [snapshotSuccess, setSnapshotSuccess] = useState<boolean>(false);
  const [showHelp, setShowHelp] = useState<boolean>(true);

  const viewerRef = useRef<HTMLDivElement>(null);

  const rooms = [
    { name: 'Grand Foyer', index: 0, label: 'Entry Archways' },
    { name: 'Owner\'s Suite', index: 1, label: 'Master Quarters' },
    { name: 'Sunset Pool Deck', index: 2, label: 'Infinity Horizon' },
    { name: 'Private Lounge', index: 3, label: 'Cocktail Club' },
  ];

  // Auto-rotation effect
  useEffect(() => {
    if (!activeTourProperty || !autoRotate || isDragging) return;
    const interval = setInterval(() => {
      setRotationAngle((prev) => (prev + 0.18) % 360);
    }, 25);
    return () => clearInterval(interval);
  }, [activeTourProperty, autoRotate, isDragging]);

  // Handle Dragging
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStartX(e.clientX);
    setAutoRotate(false); // pause auto-rotate while dragging
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartX;
    setDragStartX(e.clientX);
    setRotationAngle((prev) => (prev - deltaX * 0.4 + 360) % 360);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStartX(e.touches[0].clientX);
      setAutoRotate(false);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - dragStartX;
    setDragStartX(e.touches[0].clientX);
    setRotationAngle((prev) => (prev - deltaX * 0.4 + 360) % 360);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Trigger Snapshot
  const triggerSnapshot = () => {
    setSnapshotSuccess(true);
    setTimeout(() => setSnapshotSuccess(false), 3000);
  };

  // Get Room Image Helper
  const getRoomImage = (p: Property, index: number) => {
    if (p.images && p.images.length > 0) {
      return p.images[index % p.images.length];
    }
    return p.image;
  };

  const categories = ['All Estates', 'Villas', 'Penthouses', 'Commercial', 'Coastal'];

  const filteredProperties = properties.filter((p) => {
    if (selectedCategory === 'All Estates') return true;
    return p.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    // Auto-search under new category if query is present
    if (searchQuery) {
      onSearch(searchQuery, cat);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery, selectedCategory);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-16"
    >
      {/* Hero Section */}
      <section className="relative h-[650px] w-full flex flex-col justify-end items-start px-4 md:px-8 overflow-hidden rounded-b-3xl">
        {/* Background Immersive Image */}
        <div className="absolute inset-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHBL6DmcjXJ8S0nx_Bc2JaJIkrv1F6OiHctEYxybG-LpUCb2jWSYLUvPXSh0EjeBl1IY7JNmpqM7Gr8ckh6iWsxV1hYhIXYvJi31P4RSQET_m14Y2Pf3x3T-CfYX6-T7f2o40BmieWtG4L4Fedi7PMZ9wMec-DNkI80MMwUqhiaENmpwTfWqDv8O2BU5rnussQOQd1Sc3M6c-pAhUY1aHdSLqIAvsj8O83Y7ZxCjHbtXx0ygJQswG4pfHNqiXFMAP0DKNN5ua4wDmp"
            alt="Hero Luxury Architecture"
            className="w-full h-full object-cover brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        </div>

        <div className="relative z-10 mb-16 w-full max-w-4xl">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
              <span className="text-white">Precision Real Estate,</span>
              <br />
              <span className="gold-text-gradient font-black">Driven by AI.</span>
            </h1>
          </motion.div>

          {/* Glassmorphic Search Bar */}
          <motion.form
            onSubmit={handleSearchSubmit}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="glass-card p-2 md:p-3 rounded-2xl flex flex-col sm:flex-row items-center gap-2 max-w-3xl border-white/20 shadow-2xl"
          >
            <div className="flex items-center gap-3 flex-1 w-full px-3">
              <Sparkles className="text-brand-gold h-5 w-5 shrink-0 animate-pulse" />
              <input
                className="bg-transparent border-none focus:outline-none text-white placeholder-white/40 flex-1 font-sans text-base w-full py-2"
                placeholder="Ask AI for your dream home (e.g. 'cliffside villa in France' or 'modern Tokyo penthouse')"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={isSearching}
              className="champagne-gradient text-black px-8 py-3 rounded-xl font-headline font-bold text-sm tracking-wider uppercase transition-all duration-300 transform active:scale-95 disabled:opacity-50 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] w-full sm:w-auto"
            >
              {isSearching ? "Searching..." : "Search"}
            </button>
          </motion.form>

          {/* Neural Commentary Output */}
          {aiCommentary && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 rounded-xl bg-brand-gold/10 border border-brand-gold/20 text-brand-gold font-sans text-sm max-w-3xl flex items-start gap-2.5"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5 shrink-0"></div>
              <p className="italic leading-relaxed">{aiCommentary}</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Property Categories horizontal scroll */}
      <section className="py-10 px-4 md:px-8 overflow-x-auto hide-scrollbar whitespace-nowrap">
        <div className="flex gap-3 max-w-7xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-8 py-3.5 rounded-full font-sans text-sm font-semibold transition-all duration-300 ${
                selectedCategory === cat
                  ? 'champagne-gradient text-black shadow-lg font-bold'
                  : 'bg-neutral-900/80 border border-white/5 text-white/70 hover:text-white hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Curations Grid */}
      <section className="py-8 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-8 border-b border-white/5 pb-4">
          <div>
            <span className="text-brand-gold tracking-[0.25em] text-xs font-bold uppercase block mb-1">
              Handpicked Portfolios
            </span>
            <h2 className="font-headline text-3xl md:text-4xl text-white uppercase font-extrabold tracking-wider">
              Featured Curations
            </h2>
          </div>
          <button className="text-brand-gold font-sans font-semibold text-xs tracking-widest flex items-center gap-1.5 hover:underline transition-all uppercase">
            View All <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProperties.slice(0, 4).map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              onClick={() => onSelectProperty(p)}
              className="group relative h-[450px] rounded-2xl overflow-hidden glass-border-light cursor-pointer shadow-xl"
            >
              <img
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src={p.image}
                alt={p.title}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

              {p.matchPercent && (
                <div className="absolute top-4 left-4 bg-brand-blue/90 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 border border-brand-blue/30 shadow-lg">
                  <Activity className="h-3.5 w-3.5" />
                  {p.matchPercent}% Match
                </div>
              )}

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveTourProperty(p);
                  setActiveRoomIndex(0);
                  setRotationAngle(0);
                  setZoom(1.15);
                  setShowHelp(true);
                }}
                className="absolute top-4 right-4 z-20 bg-black/75 hover:bg-brand-gold hover:text-black border border-brand-gold/40 hover:border-brand-gold px-4 py-1.5 rounded-full text-[11px] font-bold font-headline text-brand-gold flex items-center gap-1.5 transition-all shadow-lg active:scale-95 group/tour"
              >
                <Compass className="h-3.5 w-3.5 transition-transform duration-500 group-hover/tour:rotate-45" />
                <span>360° TOUR</span>
              </button>

              <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div className="glass-card p-4 rounded-xl border-white/10 flex-1 w-full">
                  <p className="font-sans text-xs text-brand-gold uppercase tracking-[0.2em] font-bold mb-1">
                    {p.location}
                  </p>
                  <h3 className="font-headline text-xl md:text-2xl text-white font-extrabold">
                    {p.title}
                  </h3>
                </div>
                <div className="glass-card p-4 rounded-xl border-white/10 text-left md:text-right w-full md:w-auto shrink-0">
                  <p className="font-sans text-[10px] text-white/60 tracking-[0.15em] mb-1 font-bold">
                    STARTING FROM
                  </p>
                  <p className="font-serif-accent text-2xl md:text-3xl text-brand-gold font-bold italic tracking-wide">
                    {p.price}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Recommendation Highlight Card */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="glass-card rounded-3xl p-6 md:p-10 border-white/10 relative overflow-hidden shadow-2xl">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-brand-gold/5 blur-[100px] rounded-full pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-brand-blue/5 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="bg-brand-blue/10 text-brand-blue px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 border border-brand-blue/20">
                  <Sparkles className="h-3.5 w-3.5" /> AI INSIGHT
                </span>
                <h2 className="font-headline text-2xl md:text-3xl font-extrabold text-white">Suggested for You</h2>
              </div>
              <p className="text-xs text-white/40 tracking-[0.1em] font-bold">UPDATED REAL-TIME</p>
            </div>

            <p className="font-sans text-sm md:text-base text-white/60 mb-8 max-w-xl leading-relaxed">
              Our neural network has analyzed 42 market parameters to match your portfolio preferences. These two off-market curations present immediate yield optimization opportunities.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {properties.filter(p => p.matchPercent).slice(0, 2).map((p) => (
                <div
                  key={p.id}
                  onClick={() => onSelectProperty(p)}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-brand-gold/30 transition-all cursor-pointer group shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-16 h-16 rounded-lg bg-cover bg-center shrink-0 border border-white/10"
                      style={{ backgroundImage: `url(${p.image})` }}
                    ></div>
                    <div>
                      <h4 className="font-sans text-sm md:text-base font-bold text-white group-hover:text-brand-gold transition-colors">
                        {p.title}
                      </h4>
                      <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mt-0.5">
                        {p.location}
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end justify-center gap-1.5">
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveTourProperty(p);
                          setActiveRoomIndex(0);
                          setRotationAngle(0);
                          setZoom(1.15);
                          setShowHelp(true);
                        }}
                        className="bg-neutral-900/90 hover:bg-brand-gold hover:text-black border border-white/10 hover:border-brand-gold/40 text-brand-gold px-3 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all active:scale-95 shadow-md"
                        title="360° Virtual Tour"
                      >
                        <Compass className="h-3 w-3" />
                        <span>360° Tour</span>
                      </button>
                    </div>
                    <p className="text-xs text-brand-blue font-bold tracking-wide">{p.matchPercent}% Match</p>
                    <p className="font-serif-accent text-base md:text-lg text-brand-gold font-bold italic mt-1">{p.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="p-6 md:p-8 rounded-2xl bg-neutral-900/60 border border-white/5 text-center shadow-lg">
            <p className="font-headline text-4xl md:text-5xl text-brand-gold font-extrabold mb-2">2k+</p>
            <p className="font-sans text-xs text-white/40 uppercase tracking-[0.2em] font-bold">Properties</p>
          </div>
          <div className="p-6 md:p-8 rounded-2xl bg-neutral-900/60 border border-white/5 text-center shadow-lg">
            <p className="font-headline text-4xl md:text-5xl text-brand-gold font-extrabold mb-2">150+</p>
            <p className="font-sans text-xs text-white/40 uppercase tracking-[0.2em] font-bold">Top Builders</p>
          </div>
          <div className="p-6 md:p-8 rounded-2xl bg-neutral-900/60 border border-white/5 text-center shadow-lg">
            <p className="font-headline text-4xl md:text-5xl text-brand-gold font-extrabold mb-2">24h</p>
            <p className="font-sans text-xs text-white/40 uppercase tracking-[0.2em] font-bold">AI Support</p>
          </div>
          <div className="p-6 md:p-8 rounded-2xl bg-neutral-900/60 border border-white/5 text-center shadow-lg">
            <p className="font-headline text-4xl md:text-5xl text-brand-gold font-extrabold mb-2">$4B</p>
            <p className="font-sans text-xs text-white/40 uppercase tracking-[0.2em] font-bold">Total Value</p>
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA Card */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div
          onClick={() => {
            const villa = properties.find(p => p.id === 'obsidian-horizon') || properties[0];
            onSelectProperty(villa);
          }}
          className="relative h-[320px] rounded-3xl overflow-hidden group cursor-pointer shadow-2xl"
        >
          <img
            className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5aVyg8rvuXwwmVVtcd-QT1rnCrsNkPJ6kjb8HYCjieCKpTfjiuMPultvwipO8E5Ctan0LkFnQDKVQdYXKEIjiZfZbC2maeH_LnuwTZkCNgrxdz6kaL5PK6FZGegw3_Hc8SIfp6o2cAOQ7EV4ei_wLcsPhgUfNEaWeNMB7mhfs6vyvg9T7PEcPlH_t4JapYqo0pyIIKIIw1aXTqTP4M89_F1FNauCC5tsUXkXmlxNW6m_ienQ1oMzE4Hr7sJ9i_41-AqhFJd01rLEM"
            alt="Virtual Tour Preview"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center transition-opacity group-hover:bg-black/50 p-6 text-center">
            <div className="w-16 h-16 rounded-full glass-modal flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg border-brand-gold/30">
              <span className="font-sans text-xs text-brand-gold font-bold">360°</span>
            </div>
            <h3 className="font-headline text-2xl md:text-3xl text-white font-extrabold tracking-wide">
              Experience Virtual Tour
            </h3>
            <p className="text-white/60 text-sm md:text-base font-sans mt-1 max-w-md">
              Walk through your future bespoke home from anywhere in the world.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-4 md:px-8 text-center border-t border-white/10 max-w-7xl mx-auto mt-16">
        <h2 className="font-headline text-3xl md:text-4xl text-white font-extrabold mb-4 uppercase tracking-wider">
          Elite Insider List
        </h2>
        <p className="font-sans text-white/60 mb-8 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
          Receive priority access to off-market listings, private auctions, and advanced neural AI market analytics.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            className="bg-black/80 border border-white/15 px-6 py-4 rounded-xl text-white focus:outline-none focus:border-brand-gold text-sm flex-1 font-sans shadow-inner"
            placeholder="Your executive email"
            type="email"
          />
          <button className="champagne-gradient text-black px-8 py-4 rounded-xl font-headline font-bold text-sm tracking-wide shrink-0 transition-transform active:scale-95 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            Join Access
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full pt-16 pb-8 px-4 md:px-8 bg-[#0E0E10] border-t border-white/5 mt-16 rounded-t-3xl">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/5">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-headline text-2xl tracking-tighter text-brand-gold font-black">
                LUX AI
              </span>
            </div>
            <p className="text-white/50 font-sans text-sm max-w-sm leading-relaxed">
              Redefining high-end real estate through the lens of artificial intelligence, neural matchmaking, and bespoke architectural luxury.
            </p>
          </div>
          <div>
            <h4 className="text-white font-headline font-bold text-sm mb-6 tracking-widest uppercase">
              Resources
            </h4>
            <ul className="space-y-4 text-sm font-sans text-white/55">
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors">
                  Market Analytics
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors">
                  Concierge Service
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-headline font-bold text-sm mb-6 tracking-widest uppercase">
              Legal
            </h4>
            <ul className="space-y-4 text-sm font-sans text-white/55">
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors">
                  Terms of Access
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors">
                  AI Ethics
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center text-white/40 text-xs font-sans gap-4">
          <span>© 2026 LUX AI Real Estate. All rights reserved.</span>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Global Access</span>
            <span className="hover:text-white cursor-pointer transition-colors">Encrypted Vault</span>
          </div>
        </div>
      </footer>

      {/* 360° Virtual Tour Modal */}
      <AnimatePresence>
        {activeTourProperty && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/95 backdrop-blur-md">
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="relative w-full max-w-5xl h-[85vh] max-h-[750px] bg-neutral-950 rounded-3xl border border-white/10 overflow-hidden flex flex-col shadow-2xl"
            >
              {/* Top Bar HUD */}
              <div className="absolute top-0 left-0 right-0 z-30 p-6 flex justify-between items-start pointer-events-none">
                <div className="pointer-events-auto bg-black/70 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/5 shadow-lg max-w-sm">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    <span className="text-[10px] text-red-400 tracking-[0.2em] font-bold uppercase">
                      LIVE 360° IMMERSIVE VIEW
                    </span>
                  </div>
                  <h3 className="font-headline text-lg md:text-xl font-bold text-white leading-tight">
                    {activeTourProperty.title}
                  </h3>
                  <p className="font-sans text-[11px] text-brand-gold tracking-widest uppercase font-semibold mt-1">
                    CURRENT VIEW: {rooms[activeRoomIndex].name} • {rooms[activeRoomIndex].label}
                  </p>
                </div>

                <div className="pointer-events-auto flex items-center gap-3">
                  {/* Compass HUD */}
                  <div className="bg-black/70 backdrop-blur-md p-3 rounded-2xl border border-white/5 shadow-lg flex items-center gap-2.5">
                    <div className="relative w-7 h-7 flex items-center justify-center border border-white/20 rounded-full">
                      <div
                        style={{ transform: `rotate(${rotationAngle}deg)` }}
                        className="text-brand-gold transition-transform duration-100 ease-out"
                      >
                        <Compass className="h-4 w-4" />
                      </div>
                      <span className="absolute -top-1.5 text-[8px] font-bold text-white/60">N</span>
                      <span className="absolute -bottom-1.5 text-[8px] font-bold text-white/60">S</span>
                    </div>
                    <div className="text-left font-mono">
                      <p className="text-[8px] text-white/40 leading-none uppercase">Bearing</p>
                      <p className="text-xs text-white font-bold mt-0.5">{Math.round(rotationAngle)}°</p>
                    </div>
                  </div>

                  {/* Sound ambient */}
                  <button
                    onClick={() => setSoundActive(!soundActive)}
                    className={`p-3 rounded-2xl border transition-all duration-300 shadow-lg active:scale-95 cursor-pointer ${
                      soundActive
                        ? 'bg-brand-gold text-black border-brand-gold'
                        : 'bg-black/70 backdrop-blur-md text-white/75 border-white/5 hover:border-white/25'
                    }`}
                    title={soundActive ? 'Mute Ambient Sound' : 'Play Ambient Sound'}
                  >
                    {soundActive ? <Volume2 className="h-4.5 w-4.5" /> : <VolumeX className="h-4.5 w-4.5" />}
                  </button>

                  {/* Close button */}
                  <button
                    onClick={() => {
                      setActiveTourProperty(null);
                      setAutoRotate(true);
                      setZoom(1.15);
                      setActiveRoomIndex(0);
                    }}
                    className="bg-black/70 hover:bg-red-500/80 backdrop-blur-md text-white p-3 rounded-2xl border border-white/5 hover:border-red-500/40 transition-all duration-300 shadow-lg active:scale-95 cursor-pointer"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>

              {/* Viewport & interactive drag canvas */}
              <div
                ref={viewerRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                className="flex-1 w-full relative overflow-hidden cursor-grab active:cursor-grabbing select-none bg-neutral-950"
              >
                {/* Background Panoramic Image */}
                <motion.img
                  key={`${activeTourProperty.id}-${activeRoomIndex}`}
                  initial={{ opacity: 0, scale: zoom - 0.05 }}
                  animate={{ opacity: 1, scale: zoom }}
                  transition={{ duration: 0.8 }}
                  src={getRoomImage(activeTourProperty, activeRoomIndex)}
                  alt="360 Viewport"
                  className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none origin-center"
                  style={{
                    transform: `scale(${zoom}) translateX(${Math.sin((rotationAngle * Math.PI) / 180) * 12}%)`,
                  }}
                  referrerPolicy="no-referrer"
                />

                {/* Subtle Cinematic HUD Reticle in Center */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-24 h-24 border border-white/10 rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-brand-gold/60 rounded-full"></div>
                  </div>
                </div>

                {/* Simulated Ambient Sound Equalizer Wave Overlay */}
                {soundActive && (
                  <div className="absolute bottom-6 left-6 z-30 bg-black/70 backdrop-blur-md px-4 py-2 rounded-xl border border-white/5 flex items-center gap-2 shadow-lg">
                    <span className="text-[9px] text-brand-gold uppercase tracking-widest font-bold">Ocean Breeze Ambient</span>
                    <div className="flex items-end gap-0.5 h-3">
                      <span className="w-0.5 bg-brand-gold rounded-sm animate-pulse" style={{ height: '100%' }}></span>
                      <span className="w-0.5 bg-brand-gold rounded-sm animate-pulse" style={{ height: '75%', animationDelay: '0.15s' }}></span>
                      <span className="w-0.5 bg-brand-gold rounded-sm animate-pulse" style={{ height: '50%', animationDelay: '0.3s' }}></span>
                      <span className="w-0.5 bg-brand-gold rounded-sm animate-pulse" style={{ height: '85%', animationDelay: '0.45s' }}></span>
                    </div>
                  </div>
                )}

                {/* Drag to rotate instructions overlay */}
                {showHelp && (
                  <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/40 pointer-events-none">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: 0.2 }}
                      className="bg-black/80 backdrop-blur-md p-6 rounded-2xl border border-brand-gold/20 shadow-2xl max-w-xs text-center flex flex-col items-center gap-3"
                    >
                      <Info className="h-6 w-6 text-brand-gold animate-bounce" />
                      <div>
                        <h4 className="text-white text-sm font-headline font-bold uppercase tracking-wider">Immersive VR Mode</h4>
                        <p className="text-white/60 text-xs font-sans mt-1 leading-relaxed">
                          Drag anywhere inside this window or use the controls below to pan 360° and explore every refined angle.
                        </p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowHelp(false);
                        }}
                        className="pointer-events-auto bg-brand-gold hover:bg-brand-gold/80 text-black px-4 py-1.5 rounded-lg text-[10px] font-bold tracking-widest uppercase transition-all shadow cursor-pointer"
                      >
                        Got It
                      </button>
                    </motion.div>
                  </div>
                )}

                {/* Floating zoom and orbit control stack on right */}
                <div className="absolute right-6 bottom-6 z-30 flex flex-col gap-2">
                  <button
                    onClick={() => setZoom((z) => Math.min(z + 0.15, 1.8))}
                    className="w-10 h-10 rounded-xl bg-black/75 backdrop-blur-md text-white border border-white/5 hover:border-brand-gold/30 hover:text-brand-gold flex items-center justify-center transition-all shadow-lg active:scale-95 cursor-pointer"
                    title="Zoom In"
                  >
                    <ZoomIn className="h-4.5 w-4.5" />
                  </button>
                  <button
                    onClick={() => setZoom((z) => Math.max(z - 0.15, 1.05))}
                    className="w-10 h-10 rounded-xl bg-black/75 backdrop-blur-md text-white border border-white/5 hover:border-brand-gold/30 hover:text-brand-gold flex items-center justify-center transition-all shadow-lg active:scale-95 cursor-pointer"
                    title="Zoom Out"
                  >
                    <ZoomOut className="h-4.5 w-4.5" />
                  </button>
                  <button
                    onClick={() => setAutoRotate(!autoRotate)}
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all shadow-lg active:scale-95 cursor-pointer ${
                      autoRotate
                        ? 'bg-brand-blue/30 text-brand-blue border-brand-blue/40'
                        : 'bg-black/75 backdrop-blur-md text-white/60 border-white/5 hover:border-white/20'
                    }`}
                    title={autoRotate ? 'Pause Auto-Orbit Scan' : 'Resume Auto-Orbit Scan'}
                  >
                    <RotateCw
                      className="h-4.5 w-4.5"
                      style={autoRotate ? { animation: 'spin 12s linear infinite' } : undefined}
                    />
                  </button>
                  <button
                    onClick={triggerSnapshot}
                    className="w-10 h-10 rounded-xl bg-black/75 backdrop-blur-md text-white border border-white/5 hover:border-brand-gold/30 hover:text-brand-gold flex items-center justify-center transition-all shadow-lg active:scale-95 cursor-pointer"
                    title="Capture Architectural Snapshot"
                  >
                    <Camera className="h-4.5 w-4.5" />
                  </button>
                </div>

                {/* Snapshot success notification popup */}
                <AnimatePresence>
                  {snapshotSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="absolute bottom-20 left-6 right-6 md:left-1/2 md:right-auto md:-translate-x-1/2 z-40 bg-green-950/90 border border-green-500/30 text-green-200 px-5 py-3 rounded-2xl flex items-center gap-2.5 shadow-2xl backdrop-blur-md"
                    >
                      <CheckCircle2 className="h-5 w-5 text-green-400 shrink-0" />
                      <div className="text-left">
                        <p className="text-xs font-bold uppercase tracking-wider">Snapshot Captured</p>
                        <p className="text-[10px] text-green-300 mt-0.5">High-resolution viewport render exported to client vault.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Navigation: Room Teleporters */}
              <div className="bg-neutral-900 border-t border-white/10 p-6 flex flex-col gap-3">
                <div className="flex justify-between items-center px-1">
                  <span className="text-[10px] text-white/40 tracking-[0.25em] font-bold uppercase">
                    Bespoke Teleports (Room Coordinates)
                  </span>
                  <span className="text-[10px] text-brand-gold font-bold uppercase tracking-wider">
                    SELECT HOTSPOT
                  </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {rooms.map((room, index) => {
                    const isSelected = activeRoomIndex === index;
                    const roomImg = getRoomImage(activeTourProperty, index);
                    return (
                      <button
                        key={room.name}
                        onClick={() => {
                          setActiveRoomIndex(index);
                          // slight zoom pulse on teleport for satisfying feedback
                          setZoom(1.35);
                          setTimeout(() => setZoom(1.15), 180);
                        }}
                        className={`relative h-20 rounded-xl overflow-hidden border text-left transition-all duration-300 group cursor-pointer ${
                          isSelected
                            ? 'border-brand-gold ring-1 ring-brand-gold/30 shadow-[0_0_15px_rgba(212,175,55,0.25)]'
                            : 'border-white/5 hover:border-white/20'
                        }`}
                      >
                        <img
                          src={roomImg}
                          alt={room.name}
                          className="absolute inset-0 w-full h-full object-cover brightness-[0.4] group-hover:brightness-[0.6] group-hover:scale-105 transition-all duration-300"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                        <div className="absolute bottom-2 left-3 right-3">
                          <p className={`text-[11px] font-headline font-bold truncate transition-colors ${
                            isSelected ? 'text-brand-gold' : 'text-white'
                          }`}>
                            {room.name}
                          </p>
                          <p className="text-[8px] text-white/50 tracking-wider truncate font-medium uppercase mt-0.5">
                            {room.label}
                          </p>
                        </div>
                        {isSelected && (
                          <div className="absolute top-2 right-2 bg-brand-gold text-black rounded-full p-0.5">
                            <CheckCircle2 className="h-2.5 w-2.5" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
