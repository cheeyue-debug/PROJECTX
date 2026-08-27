import React from 'react';
import { MarketItem } from '../types';
import { Sparkline } from './Sparkline';
import { TrendingUp, TrendingDown, Eye } from 'lucide-react';

interface FeaturedIndicesSectionProps {
  items: MarketItem[];
  onSelectItem: (item: MarketItem) => void;
  showLiveQuotes?: boolean;
}

export const FeaturedIndicesSection: React.FC<FeaturedIndicesSectionProps> = ({
  items,
  onSelectItem,
  showLiveQuotes = true,
}) => {
  return (
    <div className="flex overflow-x-auto no-scrollbar gap-4 mb-10 pb-2 -mx-4 px-4 scroll-smooth">
      {items.map((item) => {
        const isPositive = item.changePercent >= 0;
        return (
          <div
            key={item.id}
            onClick={() => onSelectItem(item)}
            className="min-w-[280px] max-w-[300px] flex-1 border border-gray-200 rounded-2xl p-4 flex flex-col h-[200px] shadow-sm hover:shadow-md hover:border-blue-300 transition-all cursor-pointer bg-white group relative justify-between select-none"
          >
            {/* Top Bar: Badge & Name */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded-full text-white flex items-center justify-center text-[10px] font-bold shrink-0 shadow-2xs"
                  style={{
                    backgroundColor: item.badge?.bgColor || '#b91c1c',
                  }}
                >
                  {item.badge?.text || '500'}
                </div>
                <span className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {item.name}
                </span>
              </div>

              {showLiveQuotes && (
                <div
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${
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
              )}
            </div>

            {/* Middle Content */}
            {showLiveQuotes ? (
              <div className="my-auto">
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-2xl font-black tracking-tight text-gray-900">
                      {item.price.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                    <div
                      className={`text-xs font-medium flex items-center gap-1 ${
                        isPositive ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {isPositive ? '+' : ''}
                      {item.change.toFixed(2)} ({isPositive ? '+' : ''}
                      {item.changePercent.toFixed(2)}%)
                    </div>
                  </div>

                  <div className="w-[110px] h-[40px] flex items-center justify-end">
                    <Sparkline data={item.sparkline} isPositive={isPositive} width={110} height={38} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex justify-center items-center h-full text-gray-300 text-sm font-medium pb-4">
                No data here yet
              </div>
            )}

            {/* Bottom info bar */}
            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
              <span className="truncate max-w-[170px]">{item.subtitle || item.category}</span>
              <span className="text-blue-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                Chart <Eye className="w-3 h-3" />
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
