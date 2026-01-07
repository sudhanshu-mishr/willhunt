
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import ScrollExpandMedia from './components/ui/scroll-expansion-hero';
import QuoteCard from './components/QuoteCard';
import CategoryFilter from './components/CategoryFilter';
import TubesCursor from './components/ui/tubes-cursor';
import { INITIAL_QUOTES, HERO_ASSETS, WISDOM_FRAGMENTS } from './constants';
import { Quote, QuoteCategory, UserState } from './types';
import { Sparkles, Bell, Heart, Leaf, LayoutGrid, Star, Wand2, X, Loader2, Zap, CloudMoon, Sun, Wind, Mountain, Search, RefreshCw, Infinity as ZenIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from './lib/utils';

const STORAGE_KEY = 'aura_user_state';
const ARCHIVE_KEY = 'aura_discovered_archive';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<QuoteCategory>(QuoteCategory.ALL);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isZenMode, setIsZenMode] = useState(false);

  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiQuote, setAiQuote] = useState<Quote | null>(null);

  const [isArchiveLoading, setIsArchiveLoading] = useState(false);
  const [discoveredQuotes, setDiscoveredQuotes] = useState<Quote[]>(() => {
    const stored = localStorage.getItem(ARCHIVE_KEY);
    return stored ? JSON.parse(stored) : [];
  });

  const [userState, setUserState] = useState<UserState>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : { favorites: [], lastDailyQuoteId: null, lastDailyDate: null };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
  }, [userState]);

  useEffect(() => {
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(discoveredQuotes));
  }, [discoveredQuotes]);

  // Enhanced Wisdom Engine
  const generateLocalQuote = useCallback((category: QuoteCategory): Quote => {
    const pick = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

    // Choose a structural pattern for the quote
    const pattern = Math.floor(Math.random() * 3);
    let text = "";

    switch(pattern) {
      case 0: // Subject + Action + Insight
        text = `${pick(WISDOM_FRAGMENTS.subjects)} ${pick(WISDOM_FRAGMENTS.actions)} ${pick(WISDOM_FRAGMENTS.insights)}.`;
        break;
      case 1: // Observation style
        text = `When ${pick(WISDOM_FRAGMENTS.subjects).toLowerCase()} ${pick(WISDOM_FRAGMENTS.actions)}, you find ${pick(WISDOM_FRAGMENTS.insights)}.`;
        break;
      case 2: // Direct Wisdom
        text = `${pick(WISDOM_FRAGMENTS.insights).charAt(0).toUpperCase() + pick(WISDOM_FRAGMENTS.insights).slice(1)} is how ${pick(WISDOM_FRAGMENTS.subjects).toLowerCase()} ${pick(WISDOM_FRAGMENTS.actions)} greatness.`;
        break;
    }

    // Add closure
    text += ` ${pick(WISDOM_FRAGMENTS.closures)}`;

    return {
      id: `gen-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text,
      author: pick(WISDOM_FRAGMENTS.archetypes),
      category: category === QuoteCategory.ALL ? QuoteCategory.MINDFULNESS : category
    };
  }, []);

  // Zen mode auto-change effect
  useEffect(() => {
    let interval: any;
    if (isZenMode) {
      interval = setInterval(() => {
        setAiQuote(generateLocalQuote(QuoteCategory.ALL));
      }, 15000);
    }
    return () => clearInterval(interval);
  }, [isZenMode, generateLocalQuote]);

  const allQuotes = useMemo(() => {
    const combined = [...INITIAL_QUOTES, ...discoveredQuotes];
    const uniqueMap = new Map();
    combined.forEach(q => uniqueMap.set(q.text.toLowerCase().trim(), q));
    return Array.from(uniqueMap.values());
  }, [discoveredQuotes]);

  const dailyQuote = useMemo(() => {
    const today = new Date().toDateString();
    if (userState.lastDailyDate === today && userState.lastDailyQuoteId) {
      return allQuotes.find(q => q.id === userState.lastDailyQuoteId) || allQuotes[0];
    }
    const randomIndex = Math.floor(Math.random() * allQuotes.length);
    const quote = allQuotes[randomIndex];

    setTimeout(() => {
      setUserState(prev => ({
        ...prev,
        lastDailyQuoteId: quote.id,
        lastDailyDate: today
      }));
    }, 0);

    return quote;
  }, [userState.lastDailyDate, userState.lastDailyQuoteId, allQuotes]);

  const toggleFavorite = useCallback((id: string) => {
    setUserState(prev => {
      const isFav = prev.favorites.includes(id);
      return {
        ...prev,
        favorites: isFav
          ? prev.favorites.filter(favId => favId !== id)
          : [...prev.favorites, id]
      };
    });
  }, []);

  const discoverArchiveBatch = () => {
    if (isArchiveLoading) return;
    setIsArchiveLoading(true);
    setTimeout(() => {
      const newItems = Array.from({ length: 6 }, () => generateLocalQuote(activeCategory));
      setDiscoveredQuotes(prev => [...prev, ...newItems]);
      setIsArchiveLoading(false);
    }, 1200);
  };

  const syncMoodQuote = (moodName: string) => {
    setAiLoading(true);
    setIsAiModalOpen(true);
    setTimeout(() => {
      let targetCat = QuoteCategory.MINDFULNESS;
      if (moodName === 'Driven') targetCat = QuoteCategory.SUCCESS;
      if (moodName === 'Tired') targetCat = QuoteCategory.SELF_LOVE;
      if (moodName === 'Joyful') targetCat = QuoteCategory.GRATITUDE;
      setAiQuote(generateLocalQuote(targetCat));
      setAiLoading(false);
    }, 1000);
  };

  const filteredQuotes = useMemo(() => {
    let list = allQuotes;
    if (showFavoritesOnly) {
      list = list.filter(q => userState.favorites.includes(q.id));
    } else if (activeCategory !== QuoteCategory.ALL) {
      list = list.filter(q => q.category === activeCategory);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(item =>
        item.text.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q)
      );
    }
    return list;
  }, [allQuotes, activeCategory, showFavoritesOnly, userState.favorites, searchQuery]);

  const moods = [
    { name: 'Tired', icon: CloudMoon, color: 'text-blue-400' },
    { name: 'Anxious', icon: Wind, color: 'text-teal-400' },
    { name: 'Driven', icon: Zap, color: 'text-amber-400' },
    { name: 'Joyful', icon: Sun, color: 'text-orange-400' },
    { name: 'Lost', icon: Mountain, color: 'text-indigo-400' },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 pb-28 md:pb-0 selection:bg-indigo-100 selection:text-indigo-700">
      <AnimatePresence>
        {isZenMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="z-[100] relative"
          >
            <TubesCursor onColorChange={() => setAiQuote(generateLocalQuote(QuoteCategory.ALL))}>
              <div className="max-w-4xl px-12 text-center space-y-12 select-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={aiQuote?.text || 'zen-start'}
                    initial={{ opacity: 0, scale: 0.96, filter: 'blur(20px)' }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      filter: 'blur(0px)',
                      transition: { duration: 2, ease: "easeOut" }
                    }}
                    exit={{ opacity: 0, scale: 1.04, filter: 'blur(20px)', transition: { duration: 1 } }}
                    className="space-y-8"
                  >
                    <p className="text-4xl md:text-8xl font-light text-white leading-[1.1] italic [text-shadow:0_0_50px_rgba(0,0,0,0.9)]">
                      "{aiQuote?.text || "Find your rhythm in the silence."}"
                    </p>
                    <motion.div
                      animate={{ opacity: [0.2, 0.5, 0.2] }}
                      transition={{ duration: 6, repeat: Infinity }}
                      className="text-white/10 text-[10px] font-black uppercase tracking-[0.6em]"
                    >
                      Hold the space • Flow with time
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); setIsZenMode(false); }}
                className="fixed top-12 right-12 p-5 bg-white/5 backdrop-blur-3xl rounded-full text-white/30 hover:text-white hover:bg-white/20 transition-all pointer-events-auto border border-white/10 group"
              >
                <X className="w-7 h-7 group-hover:rotate-90 transition-transform" />
              </button>
            </TubesCursor>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollExpandMedia
        mediaType="video"
        mediaSrc={HERO_ASSETS.video}
        posterSrc={HERO_ASSETS.poster}
        bgImageSrc={HERO_ASSETS.bg}
        title="Breathe Deeply Aura"
        date="Infinite Wisdom"
        scrollToExpand="Swipe up for Peace"
        textBlend
      >
        <div className="max-w-6xl mx-auto space-y-12 md:space-y-28 pb-20 px-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-16 pt-8">
            <div className="space-y-6">
                <div className="flex items-center gap-3 text-indigo-500 font-bold tracking-[0.3em] text-[10px] uppercase">
                    <Leaf className="w-4 h-4" />
                    Wisdom Core Active
                </div>
                <h1 className="text-6xl md:text-9xl font-bold text-slate-900 tracking-tighter leading-[0.95]">
                    Hello, <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-rose-400">Peaceful Soul</span>
                </h1>
                <p className="text-slate-500 max-w-lg text-xl font-light leading-relaxed">
                    Our wisdom engine constructs unique insights for your path. Millions of combinations, endless peace.
                </p>
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setIsZenMode(true)}
                    className="flex items-center gap-3 px-10 py-5 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] hover:bg-indigo-700 shadow-2xl shadow-indigo-100 transition-all active:scale-95"
                  >
                    <ZenIcon className="w-5 h-5" /> Enter Zen Focus
                  </button>
                </div>
            </div>

            <AnimatePresence>
                {dailyQuote && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-[4rem] p-12 text-slate-900 max-w-md shadow-2xl shadow-slate-100 flex flex-col gap-8 relative overflow-hidden border border-slate-100 group hover:shadow-indigo-50 transition-shadow duration-700"
                    >
                        <div className="flex items-center gap-3 relative z-10">
                            <div className="bg-indigo-50 p-3 rounded-2xl group-hover:rotate-12 transition-transform">
                                <Bell className="w-5 h-5 text-indigo-600" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Daily Reflection</span>
                        </div>
                        <p className="text-3xl font-light leading-snug italic relative z-10 text-slate-800 tracking-tight">"{dailyQuote.text}"</p>
                        <div className="flex items-center justify-between relative z-10 pt-6 border-t border-slate-100">
                          <p className="text-sm font-bold text-indigo-600 tracking-widest uppercase">— {dailyQuote.author}</p>
                          <div className="flex gap-1">
                             <Star className="w-4 h-4 text-amber-400 fill-current" />
                             <Star className="w-4 h-4 text-amber-400 fill-current opacity-50" />
                          </div>
                        </div>
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mb-16 -mr-16 blur-3xl opacity-50 group-hover:scale-150 transition-transform duration-1000" />
                    </motion.div>
                )}
            </AnimatePresence>
          </div>

          <div className="space-y-10">
            <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-300 flex items-center justify-center gap-6">
              <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-slate-200" />
              Tune your Vibe
              <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-slate-200" />
            </h2>
            <div className="flex gap-6 overflow-x-auto no-scrollbar pb-6 pt-2 justify-center lg:justify-center">
              {moods.map((m) => (
                <motion.button
                  key={m.name}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => syncMoodQuote(m.name)}
                  className="flex flex-col items-center gap-5 min-w-[120px] p-8 bg-white rounded-[3rem] border border-slate-50 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all active:bg-indigo-50 group"
                >
                  <div className={cn("p-5 rounded-[2rem] transition-all group-hover:rotate-12 group-hover:scale-110", m.color.replace('text-', 'bg-').replace('400', '100'))}>
                    <m.icon className={cn("w-8 h-8", m.color)} />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] group-hover:text-indigo-600 transition-colors">{m.name}</span>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            <div className="relative group max-w-4xl mx-auto">
              <Search className="absolute left-10 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
              <input
                type="text"
                placeholder="Search authors or insights..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-100 rounded-full py-8 pl-20 pr-12 text-slate-600 placeholder:text-slate-300 focus:outline-none focus:ring-8 focus:ring-indigo-50 transition-all shadow-sm text-xl font-light"
              />
            </div>

            <CategoryFilter
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                showFavoritesOnly={showFavoritesOnly}
                onToggleFavoritesOnly={() => setShowFavoritesOnly(!showFavoritesOnly)}
            />

            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-4 tracking-tighter">
                    {showFavoritesOnly ? "Sanctuary" : "Wisdom Stream"}
                    <span className="text-[11px] font-black text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-full uppercase tracking-tighter">
                      {filteredQuotes.length} active
                    </span>
                </h2>
                {!showFavoritesOnly && (
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-200">Archive Diversity: High</span>
                )}
            </div>

            {filteredQuotes.length > 0 ? (
                <div className="space-y-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        <AnimatePresence mode="popLayout">
                            {filteredQuotes.map((quote) => (
                            <QuoteCard
                                key={quote.id}
                                quote={quote}
                                isFavorite={userState.favorites.includes(quote.id)}
                                onToggleFavorite={toggleFavorite}
                            />
                            ))}
                        </AnimatePresence>
                    </div>

                    {!showFavoritesOnly && (
                        <div className="flex flex-col items-center justify-center py-20">
                            <button
                                onClick={discoverArchiveBatch}
                                disabled={isArchiveLoading}
                                className="group flex items-center gap-5 px-16 py-8 bg-slate-900 text-white rounded-full shadow-3xl hover:bg-black transition-all disabled:opacity-50 active:scale-95"
                            >
                                {isArchiveLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <RefreshCw className="w-6 h-6 group-hover:rotate-180 transition-transform duration-1000" />}
                                <span className="text-[11px] font-black uppercase tracking-[0.3em]">{isArchiveLoading ? 'Synthesizing...' : 'Expand Collective'}</span>
                            </button>
                            <p className="mt-8 text-[10px] text-slate-300 uppercase font-black tracking-[0.5em]">Aura Engine v3.0 • Procedural Discovery</p>
                        </div>
                    )}
                </div>
            ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-52 text-center space-y-10">
                    <div className="w-40 h-40 bg-slate-50 rounded-[4rem] flex items-center justify-center text-slate-100 border border-slate-100/50 shadow-inner">
                        <Search className="w-16 h-16" />
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-3xl font-bold text-slate-900 tracking-tight">The archive is quiet</h3>
                        <p className="text-slate-400 max-w-sm mx-auto text-lg font-light leading-relaxed">No matching wisdom found. Expand the collective to generate new insights for this search.</p>
                    </div>
                    <button onClick={() => { setActiveCategory(QuoteCategory.ALL); setSearchQuery(''); setShowFavoritesOnly(false); }} className="text-indigo-600 font-black text-xs uppercase tracking-[0.3em] hover:text-indigo-800 transition-colors border-b-2 border-indigo-100 pb-1">Reset Explorer</button>
                </motion.div>
            )}
          </div>
        </div>
      </ScrollExpandMedia>

      {/* AI Synchronization Modal */}
      <AnimatePresence>
        {isAiModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[150] bg-zinc-950/70 backdrop-blur-3xl flex items-center justify-center p-6" onClick={() => setIsAiModalOpen(false)}>
            <motion.div initial={{ scale: 0.9, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 40 }} className="bg-white w-full max-w-2xl rounded-[4rem] p-16 relative shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden border border-white/20" onClick={e => e.stopPropagation()}>
              <button onClick={() => setIsAiModalOpen(false)} className="absolute top-10 right-10 p-4 text-slate-300 hover:text-slate-900 transition-colors bg-slate-50 rounded-full group"><X className="w-6 h-6 group-hover:rotate-90 transition-transform" /></button>
              <div className="absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-400" />
              <div className="space-y-12 py-6">
                <div className="flex items-center gap-4 text-indigo-600">
                  <Sparkles className="w-8 h-8" />
                  <span className="text-[11px] font-black uppercase tracking-[0.4em]">Energy Alignment</span>
                </div>
                {aiLoading ? (
                  <div className="flex flex-col items-center justify-center py-32 space-y-10">
                    <div className="relative">
                      <Loader2 className="w-20 h-20 text-indigo-500 animate-spin" />
                      <div className="absolute inset-0 bg-indigo-500/10 rounded-full animate-ping scale-150" />
                    </div>
                    <p className="text-slate-400 text-[11px] font-black uppercase tracking-[0.5em] animate-pulse">Scanning Archive Pool...</p>
                  </div>
                ) : aiQuote && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
                    <p className="text-4xl md:text-6xl font-light text-slate-900 leading-[1.2] italic tracking-tight">"{aiQuote.text}"</p>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 pt-12 border-t border-slate-100">
                      <div className="space-y-2">
                        <p className="text-[11px] uppercase font-black tracking-[0.4em] text-slate-300">Synthesized by</p>
                        <p className="text-2xl font-bold text-indigo-600 tracking-tight">{aiQuote.author}</p>
                      </div>
                      <button onClick={() => { toggleFavorite(aiQuote.id); setIsAiModalOpen(false); }} className="flex items-center justify-center gap-4 px-10 py-6 bg-indigo-600 text-white rounded-full text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all">
                        <Heart className="w-5 h-5 fill-current" /> Save Sanctuary
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="fixed bottom-10 left-1/2 -translate-x-1/2 w-[92%] max-w-md z-50 md:hidden">
        <div className="bg-white/95 backdrop-blur-3xl border border-white/20 rounded-[3.5rem] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.2)] flex justify-around items-center p-4">
          <button onClick={() => { setShowFavoritesOnly(false); setIsZenMode(false); window.scrollTo({top: 0, behavior: 'smooth'}); }} className={cn("flex-1 flex flex-col items-center py-5 px-2 gap-1.5 rounded-[3rem] transition-all", !showFavoritesOnly && !isZenMode ? "text-indigo-600 bg-indigo-50/50" : "text-slate-400")}><LayoutGrid className="w-6 h-6" /><span className="text-[9px] font-black uppercase tracking-widest">Feed</span></button>
          <button onClick={() => setIsZenMode(true)} className={cn("flex-1 flex flex-col items-center py-5 px-2 gap-1.5 rounded-[3rem] transition-all", isZenMode ? "text-purple-600 bg-purple-50/50" : "text-slate-400")}><ZenIcon className="w-6 h-6" /><span className="text-[9px] font-black uppercase tracking-widest">Zen</span></button>
          <button onClick={() => { setShowFavoritesOnly(true); setIsZenMode(false); }} className={cn("flex-1 flex flex-col items-center py-5 px-2 gap-1.5 rounded-[3rem] transition-all", showFavoritesOnly && !isZenMode ? "text-rose-500 bg-rose-50/50" : "text-slate-400")}><Heart className={cn("w-6 h-6", showFavoritesOnly && "fill-current")} /><span className="text-[9px] font-black uppercase tracking-widest">Saved</span></button>
        </div>
      </nav>
    </div>
  );
};

export default App;
