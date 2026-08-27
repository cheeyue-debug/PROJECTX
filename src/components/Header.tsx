import React from 'react';
import { Menu, Search, Activity } from 'lucide-react';

interface HeaderProps {
  onOpenMenu: () => void;
  onOpenSearch: () => void;
  onGetStarted: () => void;
  isLiveUpdating: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMenu,
  onOpenSearch,
  onGetStarted,
  isLiveUpdating,
}) => {
  return (
    <header className="flex items-center justify-between px-4 py-3 sticky top-0 bg-white/95 backdrop-blur-md z-40 border-b border-gray-100/80 transition-colors">
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenMenu}
          aria-label="Open menu"
          className="p-1 text-gray-800 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors active:scale-95 cursor-pointer"
        >
          <Menu className="w-6 h-6 stroke-[2.2]" />
        </button>

        <div className="flex items-center gap-2 cursor-pointer select-none">
          <div className="font-black text-2xl tracking-tighter italic">
            <span className="inline-block -skew-x-12 bg-neutral-900 text-white px-1.5 py-0.5 rounded-sm">
              TV
            </span>
          </div>
          {isLiveUpdating && (
            <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[11px] font-semibold rounded-full border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              LIVE
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSearch}
          aria-label="Search markets and symbols"
          className="p-2 text-gray-700 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors active:scale-95 cursor-pointer"
        >
          <Search className="w-5 h-5 stroke-[2.2]" />
        </button>

        <button
          onClick={onGetStarted}
          className="text-white font-medium px-4 py-2 text-sm bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-tl-lg rounded-tr-lg rounded-br-lg rounded-bl-3xl shadow-sm hover:shadow transition-all active:scale-95 cursor-pointer whitespace-nowrap"
        >
          Get started
        </button>
      </div>
    </header>
  );
};
