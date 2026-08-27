import React from 'react';
import { ChevronRight, TrendingUp, TrendingDown } from 'lucide-react';
import { MarketItem } from '../types';
import { Sparkline } from './Sparkline';

interface WorldIndicesSectionProps {
  items: MarketItem[];
  onSelectItem: (item: MarketItem) => void;
  onViewAll?: () => void;
}

export const WorldIndicesSection: React.FC<WorldIndicesSectionProps> = ({
  items,
  onSelectItem,
  onViewAll,
}) => {
  return (
    <section className="mb-10 select-none">
      {/* Section Header */}
      <div
        onClick={onViewAll}
        className="flex items-center gap-1 mb-4 cursor-pointer group w-fit"
      >
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 group-hover:text-blue-600 transition-colors">
          World indices
        </h2>
        <ChevronRight className="w-5 h-5 text-gray-900 mt-1 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
      </div>

      {/* Horizontal Cards Scroller */}
      <div className="flex overflow-x-auto no-scrollbar gap-4 pb-4 -mx-4 px-4 scroll-smooth">
        {items.map((item) => {
          const isPositive = item.changePercent >= 0;
          return (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="min-w-[280px] border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-300 transition-all cursor-pointer bg-white group flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-full text-white flex items-center justify-center text-sm font-bold shrink-0 shadow-2xs"
                    style={{
                      backgroundColor: item.badge?.bgColor || '#1e3a5f',
                    }}
                  >
                    {item.badge?.text || '225'}
                  </div>
                  <div>
                    <div className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                      {item.name}
                    </div>
                    <div className="text-gray-500 text-sm">{item.subtitle}</div>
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

              {/* Bottom Quote & Sparkline */}
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <div className="text-lg font-bold text-gray-900">
                    {item.price.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </div>
                  <div className="text-xs text-gray-400 font-medium">
                    {item.currency} · {item.exchange || 'Index'}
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
