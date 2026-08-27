import React from 'react';
import { X, Layers, TrendingUp, TrendingDown } from 'lucide-react';
import { MarketItem } from '../types';

interface MarketHeatmapModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: MarketItem[];
  onSelectItem: (item: MarketItem) => void;
}

export const MarketHeatmapModal: React.FC<MarketHeatmapModalProps> = ({
  isOpen,
  onClose,
  items,
  onSelectItem,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col p-5 max-h-[85vh] animate-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-purple-600" />
            <h3 className="text-xl font-bold text-gray-900">Market Heatmap</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-gray-500 mb-4">
          Visual heat matrix colored by 24h performance. Green indicates gains; red indicates pullbacks.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 overflow-y-auto flex-1 p-1">
          {items.map((item) => {
            const isPos = item.changePercent >= 0;
            const intensity = Math.min(Math.abs(item.changePercent) * 20, 100);

            return (
              <div
                key={item.id}
                onClick={() => {
                  onSelectItem(item);
                  onClose();
                }}
                className={`p-3.5 rounded-2xl cursor-pointer transition-all hover:scale-[1.02] flex flex-col justify-between h-28 border ${
                  isPos
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs'
                    : 'bg-rose-600 text-white border-rose-500 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-bold text-sm truncate">{item.name}</span>
                  <span className="text-xs font-mono opacity-90">{item.symbol}</span>
                </div>
                <div>
                  <div className="text-xs opacity-90">
                    ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </div>
                  <div className="text-sm font-black flex items-center gap-1 mt-0.5">
                    {isPos ? '+' : ''}
                    {item.changePercent.toFixed(2)}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
