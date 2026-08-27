import React, { useRef } from 'react';
import { MarketCategory } from '../types';

interface CategoryNavProps {
  activeCategory: MarketCategory;
  onSelectCategory: (cat: MarketCategory) => void;
}

const CATEGORIES: MarketCategory[] = [
  'Indices',
  'Futures',
  'Forex',
  'Government bonds',
  'Crypto',
  'Commodities',
  'Stocks',
];

export const CategoryNav: React.FC<CategoryNavProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative mb-8 select-none">
      <div className="relative border border-gray-200/90 rounded-full bg-white shadow-xs p-1">
        <nav
          ref={scrollContainerRef}
          className="flex overflow-x-auto no-scrollbar gap-3 items-center whitespace-nowrap text-sm font-medium text-gray-600 px-2 py-1 scroll-smooth"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-1.5 rounded-full transition-all duration-200 text-sm cursor-pointer ${
                  isActive
                    ? 'text-gray-900 font-bold bg-gray-100/90 shadow-2xs'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
