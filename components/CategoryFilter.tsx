
import React from 'react';
import { QuoteCategory } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

interface CategoryFilterProps {
  activeCategory: QuoteCategory;
  onCategoryChange: (category: QuoteCategory) => void;
  showFavoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  activeCategory,
  onCategoryChange,
  showFavoritesOnly,
  onToggleFavoritesOnly
}) => {
  const categories = Object.values(QuoteCategory);

  return (
    <div className="sticky top-0 z-40 bg-zinc-50/90 backdrop-blur-2xl -mx-4 px-4 py-6 md:-mx-8 md:px-8 border-b border-slate-200/50">
      <div className="flex gap-3 overflow-x-auto no-scrollbar scroll-smooth">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
                onCategoryChange(category);
                if (showFavoritesOnly) onToggleFavoritesOnly();
            }}
            className={cn(
              "relative whitespace-nowrap px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 active:scale-95 group",
              activeCategory === category && !showFavoritesOnly
                ? "bg-slate-900 text-white shadow-2xl shadow-slate-200"
                : "bg-white text-slate-400 hover:text-slate-900 hover:bg-slate-50 border border-slate-100"
            )}
          >
            {category}
            {activeCategory === category && !showFavoritesOnly && (
              <motion.div
                layoutId="active-pill"
                className="absolute inset-0 bg-indigo-600 -z-10 rounded-full"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
