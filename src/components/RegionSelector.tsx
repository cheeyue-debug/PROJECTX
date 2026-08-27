import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Globe } from 'lucide-react';
import { Region } from '../types';

interface RegionSelectorProps {
  selectedRegion: Region;
  onSelectRegion: (region: Region) => void;
}

export const RegionSelector: React.FC<RegionSelectorProps> = ({
  selectedRegion,
  onSelectRegion,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const regions: { id: Region; label: string; desc: string }[] = [
    { id: 'Everywhere', label: 'Everywhere', desc: 'Global multi-asset overview' },
    { id: 'United States', label: 'United States', desc: 'S&P 500, Nasdaq, NYSE' },
    { id: 'Europe', label: 'Europe', desc: 'FTSE, DAX, CAC 40, Euronext' },
    { id: 'Asia-Pacific', label: 'Asia-Pacific', desc: 'Nikkei, Hang Seng, ASX' },
    { id: 'Americas', label: 'Americas', desc: 'TSX, Bovespa, Commodities' },
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative mb-6" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-left group cursor-pointer select-none focus:outline-none"
      >
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 group-hover:text-blue-600 transition-colors">
          Markets, {selectedRegion === 'Everywhere' ? 'everywhere' : selectedRegion.toLowerCase()}
        </h1>
        <ChevronDown
          className={`w-6 h-6 text-gray-900 group-hover:text-blue-600 transition-transform duration-200 mt-1 ${
            isOpen ? 'rotate-180 text-blue-600' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="px-3 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Select Market Region
          </div>
          {regions.map((r) => {
            const isSelected = selectedRegion === r.id;
            return (
              <button
                key={r.id}
                onClick={() => {
                  onSelectRegion(r.id);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-2.5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors ${
                  isSelected ? 'bg-blue-50/70 text-blue-600 font-semibold' : 'text-gray-700'
                }`}
              >
                <div>
                  <div className="text-sm font-medium">{r.label}</div>
                  <div className="text-xs text-gray-400">{r.desc}</div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
