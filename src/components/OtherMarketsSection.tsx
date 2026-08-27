import React from 'react';
import { MarketCategory, MarketItem } from '../types';
import { MarketIcon } from './MarketIcon';
import { Sparkline } from './Sparkline';
import { TrendingUp, TrendingDown, ChevronRight } from 'lucide-react';

interface OtherMarketsSectionProps {
  category: MarketCategory;
  items: MarketItem[];
  onSelectItem: (item: MarketItem) => void;
}

export const OtherMarketsSection: React.FC<OtherMarketsSectionProps> = ({
  category,
  items,
  onSelectItem,
}) => {
  if (items.length === 0) return null;

  return (
    <section className="mb-10 select-none">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1 cursor-pointer group">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 group-hover:text-blue-600 transition-colors">
            {category}
          </h2>
          <ChevronRight className="w-5 h-5 text-gray-900 mt-1 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
        </div>
        <span className="text-xs text-gray-400 font-medium">{items.length} instruments</span>
      </div>

      <div className="flex overflow-x-auto no-scrollbar gap-4 pb-4 -mx-4 px-4 scroll-smooth">
        {items.map((item) => {
          const isPositive = item.changePercent >= 0;
          return (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="min-w-[260px] border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-blue-300 transition-all cursor-pointer bg-white group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <MarketIcon item={item} size="sm" />
                  <div>
                    <div className="font-semibold text-base text-gray-900 group-hover:text-blue-600 transition-colors">
                      {item.name}
                    </div>
                    <div className="text-xs text-gray-400">{item.subtitle || item.symbol}</div>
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

              <div className="flex items-end justify-between pt-2 border-t border-gray-100">
                <div>
                  <div className="text-lg font-bold text-gray-900">
                    {item.currency === 'USD' ? '$' : ''}
                    {item.price.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: item.category === 'Forex' ? 4 : 2,
                    })}
                    {item.currency === '%' ? '%' : ''}
                  </div>
                  <div className="text-[11px] text-gray-400">
                    Vol: {item.volume}
                  </div>
                </div>
                <div className="w-20 h-7 flex items-center justify-end">
                  <Sparkline data={item.sparkline} isPositive={isPositive} width={80} height={28} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
