import React from 'react';
import {
  X,
  Star,
  Flame,
  Globe,
  Calendar,
  Layers,
  Settings,
  TrendingUp,
  Play,
  Pause,
  ExternalLink,
  ShieldCheck,
  Zap,
  HelpCircle
} from 'lucide-react';
import { MarketItem } from '../types';
import { MarketIcon } from './MarketIcon';

interface SideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  watchlist: MarketItem[];
  onSelectWatchlistItem: (item: MarketItem) => void;
  onOpenHeatmap: () => void;
  onOpenGetStarted: () => void;
  isLiveUpdating: boolean;
  onToggleLiveUpdate: () => void;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  isOpen,
  onClose,
  watchlist,
  onSelectWatchlistItem,
  onOpenHeatmap,
  onOpenGetStarted,
  isLiveUpdating,
  onToggleLiveUpdate,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex animate-in fade-in duration-200">
      <div className="w-full max-w-xs bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-left duration-200">
        {/* Top Branding & Close */}
        <div>
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="font-black text-2xl tracking-tighter italic">
                <span className="inline-block -skew-x-12 bg-neutral-900 text-white px-2 py-0.5 rounded-sm">
                  TV
                </span>
              </div>
              <span className="font-bold text-gray-900 text-sm">TradingView Markets</span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Action Navigation */}
          <div className="p-3 space-y-1">
            <button
              onClick={() => {
                onOpenHeatmap();
                onClose();
              }}
              className="w-full px-3 py-2.5 rounded-xl text-left text-sm font-semibold text-gray-700 hover:bg-gray-100 flex items-center gap-3 transition-colors cursor-pointer"
            >
              <Layers className="w-4 h-4 text-purple-600" />
              <span>Market Heatmap</span>
              <span className="ml-auto text-[10px] bg-purple-100 text-purple-700 font-bold px-1.5 py-0.5 rounded">
                NEW
              </span>
            </button>

            <button
              onClick={onToggleLiveUpdate}
              className="w-full px-3 py-2.5 rounded-xl text-left text-sm font-semibold text-gray-700 hover:bg-gray-100 flex items-center gap-3 transition-colors cursor-pointer"
            >
              {isLiveUpdating ? (
                <Pause className="w-4 h-4 text-emerald-600" />
              ) : (
                <Play className="w-4 h-4 text-amber-600" />
              )}
              <span>Live Tick Stream</span>
              <span
                className={`ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  isLiveUpdating ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-700'
                }`}
              >
                {isLiveUpdating ? 'Active' : 'Paused'}
              </span>
            </button>
          </div>

          {/* Watchlist Section */}
          <div className="px-4 pt-3 pb-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                My Watchlist ({watchlist.length})
              </span>
            </div>

            {watchlist.length === 0 ? (
              <div className="p-3 bg-gray-50 border border-dashed border-gray-200 rounded-xl text-center text-xs text-gray-400">
                Tap ★ on any instrument card to save it here for fast tracking.
              </div>
            ) : (
              <div className="space-y-1.5 max-h-48 overflow-y-auto no-scrollbar">
                {watchlist.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      onSelectWatchlistItem(item);
                      onClose();
                    }}
                    className="p-2 rounded-xl border border-gray-100 hover:border-gray-200 bg-white flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <MarketIcon item={item} size="sm" />
                      <div>
                        <div className="font-semibold text-xs text-gray-900">{item.name}</div>
                        <div className="text-[10px] text-gray-400">{item.symbol}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-gray-900">
                        ${item.price.toFixed(2)}
                      </div>
                      <div
                        className={`text-[10px] font-semibold ${
                          item.changePercent >= 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {item.changePercent >= 0 ? '+' : ''}
                        {item.changePercent.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Market Features List */}
          <div className="px-4 py-3 border-t border-gray-100 space-y-2 text-xs font-medium text-gray-600">
            <div className="flex items-center gap-2 text-gray-800 font-bold mb-2">
              <Zap className="w-4 h-4 text-blue-600" /> Trading Features
            </div>
            <div className="flex items-center justify-between py-1">
              <span>Technical Indicators</span>
              <span className="text-gray-400">SMA, Volume, RSI</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span>Paper Trading Simulator</span>
              <span className="text-emerald-600 font-bold">Enabled</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span>Global Exchanges</span>
              <span className="text-gray-400">NYSE, NASDAQ, TSE, LSE</span>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="p-4 border-t border-gray-100 bg-gray-50/70">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-3.5 text-white text-left shadow-md">
            <div className="font-black text-sm mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-300" /> Trade with Precision
            </div>
            <p className="text-xs text-blue-100 leading-snug mb-3">
              Unlock real-time institutional feeds, alerts, and multi-chart workspaces.
            </p>
            <button
              onClick={() => {
                onOpenGetStarted();
                onClose();
              }}
              className="w-full py-2 bg-white text-blue-700 font-bold text-xs rounded-xl shadow-xs hover:bg-blue-50 transition-colors cursor-pointer"
            >
              Get started free
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1" onClick={onClose}></div>
    </div>
  );
};
