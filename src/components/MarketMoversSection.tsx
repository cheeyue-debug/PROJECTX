import React, { useState } from 'react';
import { MarketItem } from '../types';
import { MarketIcon } from './MarketIcon';
import { Sparkline } from './Sparkline';
import { TrendingUp, TrendingDown, Flame } from 'lucide-react';

interface MarketMoversSectionProps {
  items: MarketItem[];
  onSelectItem: (item: MarketItem) => void;
}

export const MarketMoversSection: React.FC<MarketMoversSectionProps> = ({
  items,
  onSelectItem,
}) => {
  const [tab, setTab] = useState<'gainers' | 'losers' | 'active'>('gainers');

  let filtered = [...items];
  if (tab === 'gainers') {
    filtered = filtered.sort((a, b) => b.changePercent - a.changePercent).slice(0, 5);
  } else if (tab === 'losers') {
    filtered = filtered.sort((a, b) => a.changePercent - b.changePercent).slice(0, 5);
  } else {
    // Active by volume or price
    filtered = filtered.slice(0, 5);
  }

  return (
    <section className="mb-10 select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-amber-500" />
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Market movers
          </h2>
        </div>

        <div className="flex bg-gray-100 p-1 rounded-xl self-start text-xs font-semibold">
          <button
            onClick={() => setTab('gainers')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              tab === 'gainers' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Top Gainers
          </button>
          <button
            onClick={() => setTab('losers')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              tab === 'losers' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Top Losers
          </button>
          <button
            onClick={() => setTab('active')}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              tab === 'active' ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Most Active
          </button>
        </div>
      </div>

      <div className="border border-gray-200 rounded-2xl bg-white divide-y divide-gray-100 overflow-hidden shadow-sm">
        {filtered.map((item, idx) => {
          const isPositive = item.changePercent >= 0;
          return (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="p-3.5 flex items-center justify-between hover:bg-gray-50/80 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs font-bold text-gray-400 w-4 text-center">
                  {idx + 1}
                </span>
                <MarketIcon item={item} size="sm" />
                <div className="truncate">
                  <div className="font-semibold text-sm text-gray-900 truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-gray-400">{item.symbol} · {item.category}</div>
                </div>
              </div>

              <div className="hidden sm:block w-20">
                <Sparkline data={item.sparkline} isPositive={isPositive} width={80} height={24} />
              </div>

              <div className="text-right shrink-0">
                <div className="text-sm font-bold text-gray-900">
                  ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div
                  className={`text-xs font-semibold flex items-center justify-end gap-0.5 ${
                    isPositive ? 'text-emerald-600' : 'text-rose-600'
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
            </div>
          );
        })}
      </div>
    </section>
  );
};
