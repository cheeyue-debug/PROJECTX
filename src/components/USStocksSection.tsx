import React from 'react';
import { ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import { MarketItem } from '../types';
import { MarketIcon, USFlagIcon } from './MarketIcon';
import { Sparkline } from './Sparkline';

interface USStocksSectionProps {
  items: MarketItem[];
  onSelectItem: (item: MarketItem) => void;
  onViewAll?: () => void;
}

export const USStocksSection: React.FC<USStocksSectionProps> = ({
  items,
  onSelectItem,
  onViewAll,
}) => {
  return (
    <section className="mb-10 select-none">
      {/* Section Header */}
      <div
        onClick={onViewAll}
        className="flex items-center gap-2 mb-4 cursor-pointer group w-fit"
      >
        <USFlagIcon size="w-7 h-7" />
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 group-hover:text-blue-600 transition-colors">
          US stocks
        </h2>
        <ChevronRight className="w-6 h-6 text-gray-900 mt-1 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
      </div>

      {/* Horizontal Cards Scroller */}
      <div className="flex overflow-x-auto no-scrollbar gap-4 pb-4 -mx-4 px-4 scroll-smooth">
        {items.map((item) => {
          const isPositive = item.changePercent >= 0;
          return (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="min-w-[280px] border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-blue-300 transition-all cursor-pointer bg-white group flex flex-col justify-between"
            >
              {/* Header with Icon and Symbol */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <MarketIcon item={item} size="sm" />
                  <div>
                    <span className="font-semibold text-base text-gray-900 group-hover:text-blue-600 transition-colors block">
                      {item.name}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">{item.symbol}</span>
                  </div>
                </div>

                <div
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${
                    isPositive
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-rose-50 text-rose-700'
                  }`}
                >
                  {isPositive ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {isPositive ? '+' : ''}
                  {item.changePercent.toFixed(2)}%
                </div>
              </div>

              {/* Price & Sparkline */}
              <div className="flex items-end justify-between mt-2 pt-2 border-t border-gray-100">
                <div>
                  <div className="text-xl font-bold text-gray-900">
                    ${item.price.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </div>
                  <div className="text-[11px] text-gray-400">
                    Cap: {item.marketCap || 'N/A'}
                  </div>
                </div>
                <div className="w-24 h-8 flex items-center justify-end">
                  <Sparkline data={item.sparkline} isPositive={isPositive} width={96} height={30} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
