
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Share2, Copy, Check, Maximize2, X, Star, Leaf, Sparkles } from 'lucide-react';
import { Quote } from '../types';
import { cn } from '../lib/utils';

interface QuoteCardProps {
  quote: Quote;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

const QuoteCard: React.FC<QuoteCardProps> = ({ quote, isFavorite, onToggleFavorite }) => {
  const [copied, setCopied] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleCopy = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(`"${quote.text}" - ${quote.author}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareData = {
      title: 'Aura Wisdom',
      text: `"${quote.text}" - ${quote.author}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.debug('Share failed or aborted', err);
      }
    } else {
      handleCopy();
    }
  };

  const toggleFavoriteLocal = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(quote.id);
  };

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        whileHover={{ y: -8, transition: { duration: 0.3 } }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsFocused(true)}
        className="group bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 flex flex-col justify-between hover:shadow-2xl hover:shadow-indigo-100/40 transition-all duration-500 h-full relative cursor-pointer overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
          <Maximize2 className="w-4 h-4 text-slate-300" />
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.15em] text-indigo-500 bg-indigo-50/50">
              {quote.category}
            </span>
            {quote.id.toString().startsWith('gen') && (
               <span className="inline-block px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.15em] text-amber-500 bg-amber-50/50 flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" /> Discovery
              </span>
            )}
          </div>
          <blockquote className="text-xl md:text-2xl font-light text-slate-900 leading-[1.35] italic tracking-tight">
            "{quote.text}"
          </blockquote>
          <cite className="block not-italic text-xs font-bold text-slate-400 tracking-[0.2em] uppercase">
            — {quote.author}
          </cite>
        </div>

        <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-50">
          <div className="flex gap-1">
            <button
              onClick={handleCopy}
              className="p-3 rounded-2xl hover:bg-slate-50 text-slate-400 active:scale-95 transition-all relative"
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.div key="check" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}>
                    <Check className="w-5 h-5 text-green-500" />
                  </motion.div>
                ) : (
                  <motion.div key="copy" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}>
                    <Copy className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
            <button
              onClick={handleShare}
              className="p-3 rounded-2xl hover:bg-slate-50 text-slate-400 active:scale-95 transition-all"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          <button
            onClick={toggleFavoriteLocal}
            className={cn(
              "p-3 rounded-2xl transition-all duration-300 active:scale-125 group/fav",
              isFavorite ? "bg-rose-50 text-rose-500 shadow-sm shadow-rose-100" : "text-slate-200 hover:text-rose-400"
            )}
          >
            <Heart className={cn("w-6 h-6 transition-transform", isFavorite && "fill-current scale-110")} />
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {isFocused && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-white/98 backdrop-blur-3xl flex flex-col items-center justify-center p-8 overflow-hidden"
            onClick={() => setIsFocused(false)}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-white to-rose-50/30"
              animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            />

            <motion.button
              className="absolute top-8 right-8 p-4 text-slate-300 z-10 hover:text-slate-900 transition-colors bg-slate-100 rounded-full"
              whileHover={{ rotate: 90, scale: 1.1 }}
              onClick={() => setIsFocused(false)}
            >
              <X className="w-6 h-6" />
            </motion.button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="max-w-3xl text-center space-y-12 relative z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-center mb-8">
                 <motion.div
                  animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="bg-indigo-50 p-5 rounded-full"
                >
                    <Leaf className="w-10 h-10 text-indigo-500" />
                 </motion.div>
              </div>
              <p className="text-4xl md:text-7xl font-light text-slate-900 leading-[1.1] italic tracking-tight px-4">
                "{quote.text}"
              </p>
              <p className="text-2xl md:text-3xl font-bold text-indigo-600/60 tracking-[0.2em] uppercase">— {quote.author}</p>

              <div className="flex justify-center gap-12 pt-16">
                <button
                  onClick={toggleFavoriteLocal}
                  className={cn("flex flex-col items-center gap-4 transition-all", isFavorite ? "text-rose-500" : "text-slate-400")}
                >
                  <div className={cn("p-8 rounded-full transition-all shadow-2xl", isFavorite ? "bg-rose-50 shadow-rose-100 scale-110" : "bg-slate-50 shadow-slate-100")}>
                    <Heart className={cn("w-10 h-10", isFavorite && "fill-current")} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">{isFavorite ? 'Saved' : 'Sanctuary'}</span>
                </button>
                <button onClick={handleShare} className="flex flex-col items-center gap-4 text-slate-400 group">
                  <div className="p-8 rounded-full bg-slate-50 group-hover:bg-indigo-50 transition-all shadow-2xl shadow-slate-100">
                    <Share2 className="w-10 h-10 group-hover:text-indigo-500" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">Share</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default QuoteCard;
