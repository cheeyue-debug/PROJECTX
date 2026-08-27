import React from 'react';
import { MarketItem } from '../types';

interface MarketIconProps {
  item: MarketItem;
  size?: 'sm' | 'md' | 'lg';
}

export const MarketIcon: React.FC<MarketIconProps> = ({ item, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6 text-[10px]',
    md: 'w-8 h-8 text-xs',
    lg: 'w-10 h-10 text-sm',
  };

  const currentSize = sizeClasses[size];

  // Specific Stock & Asset Icons
  if (item.iconType === 'nvidia') {
    return (
      <div className={`${currentSize} rounded-full bg-black text-white flex items-center justify-center shrink-0 shadow-sm border border-neutral-800`}>
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-green-500" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6zm4 4h-2v-4h2v4zm0-6h-2V7h2v4z"/>
        </svg>
      </div>
    );
  }

  if (item.iconType === 'apple') {
    return (
      <div className={`${currentSize} rounded-full bg-black text-white flex items-center justify-center shrink-0 shadow-sm border border-neutral-800`}>
        <svg viewBox="0 0 170 170" className="w-4 h-4 fill-white" xmlns="http://www.w3.org/2000/svg">
          <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.56-7.81-11.6-14.3-5.33-8.61-9.56-18.49-12.69-29.64-3.13-11.16-4.7-22.18-4.7-33.07 0-14.38 3.58-26.69 10.74-36.93 7.16-10.23 16.51-15.48 28.05-15.74 4.35 0 9.29 1.13 14.81 3.4 5.52 2.27 9.4 3.46 11.64 3.58 1.63-.12 5.76-1.37 12.38-3.76 6.63-2.39 12.08-3.41 16.36-3.07 14.48 1.14 25.56 6.85 33.24 17.13-12.83 7.74-19.13 18.25-18.9 31.54.24 10.34 4.15 19.01 11.74 26.02 4.13 3.82 8.91 6.57 14.33 8.26-2.9 8.62-6.52 17.12-10.84 25.5zm-33.15-110.1c0-7.39 2.67-14.31 8.01-20.76 5.34-6.45 11.96-10.45 19.86-12 1.09 7.61-1.28 14.73-7.1 21.36-5.83 6.63-12.74 10.44-20.77 11.4z"/>
        </svg>
      </div>
    );
  }

  if (item.iconType === 'microsoft') {
    return (
      <div className={`${currentSize} rounded-full bg-neutral-900 text-white flex items-center justify-center shrink-0 shadow-sm border border-neutral-700 p-1.5`}>
        <div className="grid grid-cols-2 gap-0.5 w-full h-full">
          <div className="bg-[#f25022] rounded-[1px]"></div>
          <div className="bg-[#7fba00] rounded-[1px]"></div>
          <div className="bg-[#00a4ef] rounded-[1px]"></div>
          <div className="bg-[#ffb900] rounded-[1px]"></div>
        </div>
      </div>
    );
  }

  if (item.iconType === 'tesla') {
    return (
      <div className={`${currentSize} rounded-full bg-red-700 text-white flex items-center justify-center shrink-0 shadow-sm font-black text-[11px]`}>
        <span className="font-serif">T</span>
      </div>
    );
  }

  if (item.iconType === 'amazon') {
    return (
      <div className={`${currentSize} rounded-full bg-neutral-900 text-[#ff9900] flex items-center justify-center shrink-0 shadow-sm font-black text-xs`}>
        a
      </div>
    );
  }

  if (item.iconType === 'google') {
    return (
      <div className={`${currentSize} rounded-full bg-white text-gray-900 flex items-center justify-center shrink-0 shadow-sm border border-gray-200 font-bold text-xs`}>
        <span className="text-blue-600">G</span>
      </div>
    );
  }

  if (item.iconType === 'crypto-btc') {
    return (
      <div className={`${currentSize} rounded-full bg-[#f7931a] text-white flex items-center justify-center shrink-0 shadow-sm font-bold text-xs`}>
        ₿
      </div>
    );
  }

  if (item.iconType === 'crypto-eth') {
    return (
      <div className={`${currentSize} rounded-full bg-[#627eea] text-white flex items-center justify-center shrink-0 shadow-sm font-bold text-xs`}>
        Ξ
      </div>
    );
  }

  if (item.iconType === 'crypto-sol') {
    return (
      <div className={`${currentSize} rounded-full bg-gradient-to-tr from-[#9945FF] to-[#14F195] text-white flex items-center justify-center shrink-0 shadow-sm font-bold text-xs`}>
        ◎
      </div>
    );
  }

  if (item.iconType === 'gold') {
    return (
      <div className={`${currentSize} rounded-full bg-amber-500 text-amber-950 flex items-center justify-center shrink-0 shadow-sm font-bold text-[10px]`}>
        AU
      </div>
    );
  }

  if (item.iconType === 'oil') {
    return (
      <div className={`${currentSize} rounded-full bg-neutral-800 text-yellow-400 flex items-center justify-center shrink-0 shadow-sm font-bold text-[10px]`}>
        🛢️
      </div>
    );
  }

  // Fallback to Badge
  if (item.badge) {
    return (
      <div
        className={`${currentSize} rounded-full flex items-center justify-center font-bold shrink-0 shadow-sm`}
        style={{
          backgroundColor: item.badge.bgColor,
          color: item.badge.textColor || '#ffffff',
        }}
      >
        {item.badge.text}
      </div>
    );
  }

  return (
    <div className={`${currentSize} rounded-full bg-neutral-800 text-white flex items-center justify-center font-bold shrink-0 shadow-sm`}>
      {item.symbol.substring(0, 3)}
    </div>
  );
};

export const USFlagIcon: React.FC<{ size?: string }> = ({ size = 'w-7 h-7' }) => {
  return (
    <div className={`${size} rounded-full overflow-hidden border border-gray-200 flex items-center justify-center bg-gray-100 shrink-0 shadow-xs`}>
      <div className="w-full h-full relative flex flex-col">
        <div className="h-1/2 bg-blue-800 w-1/2 absolute top-0 left-0 z-10 flex flex-wrap p-[2px] gap-[1px]">
          <div className="w-[3px] h-[3px] bg-white rounded-full"></div>
          <div className="w-[3px] h-[3px] bg-white rounded-full"></div>
          <div className="w-[3px] h-[3px] bg-white rounded-full"></div>
          <div className="w-[3px] h-[3px] bg-white rounded-full"></div>
        </div>
        <div className="flex-1 bg-red-600 w-full"></div>
        <div className="flex-1 bg-white w-full"></div>
        <div className="flex-1 bg-red-600 w-full"></div>
        <div className="flex-1 bg-white w-full"></div>
        <div className="flex-1 bg-red-600 w-full"></div>
      </div>
    </div>
  );
};
