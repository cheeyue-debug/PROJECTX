import React, { useState, useEffect } from 'react';
import { MarketCategory, Region, MarketItem } from './types';
import { INITIAL_MARKET_DATA, NEWS_DATA } from './data/marketData';
import { Header } from './components/Header';
import { RegionSelector } from './components/RegionSelector';
import { CategoryNav } from './components/CategoryNav';
import { FeaturedIndicesSection } from './components/FeaturedIndicesSection';
import { WorldIndicesSection } from './components/WorldIndicesSection';
import { USStocksSection } from './components/USStocksSection';
import { OtherMarketsSection } from './components/OtherMarketsSection';
import { MarketMoversSection } from './components/MarketMoversSection';
import { NewsFeedSection } from './components/NewsFeedSection';
import { InteractiveChartModal } from './components/InteractiveChartModal';
import { SearchModal } from './components/SearchModal';
import { SideDrawer } from './components/SideDrawer';
import { GetStartedModal } from './components/GetStartedModal';
import { MarketHeatmapModal } from './components/MarketHeatmapModal';

export default function App() {
  const [marketData, setMarketData] = useState<MarketItem[]>(INITIAL_MARKET_DATA);
  const [selectedRegion, setSelectedRegion] = useState<Region>('Everywhere');
  const [activeCategory, setActiveCategory] = useState<MarketCategory>('Indices');
  
  // Modals & Drawers state
  const [selectedItem, setSelectedItem] = useState<MarketItem | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGetStartedOpen, setIsGetStartedOpen] = useState(false);
  const [isHeatmapOpen, setIsHeatmapOpen] = useState(false);
  const [watchlistIds, setWatchlistIds] = useState<string[]>(['sp500', 'nvda', 'btc', 'aapl']);
  const [isLiveUpdating, setIsLiveUpdating] = useState(true);

  // Keyboard shortcut Cmd+K or Ctrl+K for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Real-time market tick simulation
  useEffect(() => {
    if (!isLiveUpdating) return;

    const interval = setInterval(() => {
      setMarketData((prev) => {
        return prev.map((item) => {
          // 40% chance of price tick per interval
          if (Math.random() > 0.4) return item;

          const deltaPercent = (Math.random() - 0.49) * 0.12; // micro tick
          const priceChange = (item.price * deltaPercent) / 100;
          const newPrice = Math.max(0.01, item.price + priceChange);
          const newChange = item.change + priceChange;
          const newChangePercent = (newChange / (newPrice - newChange)) * 100;
          
          const newSparkline = [...item.sparkline.slice(1), newPrice];

          return {
            ...item,
            price: Number(newPrice.toFixed(item.category === 'Forex' ? 4 : 2)),
            change: Number(newChange.toFixed(item.category === 'Forex' ? 4 : 2)),
            changePercent: Number(newChangePercent.toFixed(2)),
            high24h: Math.max(item.high24h, newPrice),
            low24h: Math.min(item.low24h, newPrice),
            sparkline: newSparkline,
          };
        });
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [isLiveUpdating]);

  // Keep selected modal item synced with live market updates
  useEffect(() => {
    if (selectedItem) {
      const updated = marketData.find((m) => m.id === selectedItem.id);
      if (updated) {
        setSelectedItem(updated);
      }
    }
  }, [marketData]);

  // Filter items by region
  const regionFilteredData = marketData.filter((item) => {
    if (selectedRegion === 'Everywhere') return true;
    return item.region === selectedRegion || item.region === 'Everywhere';
  });

  // Featured Top Indices
  const featuredIndices = regionFilteredData.filter(
    (item) => item.category === 'Indices' && ['sp500', 'nasdaq100', 'dowjones', 'russell2000'].includes(item.id)
  );

  // World Indices
  const worldIndices = regionFilteredData.filter(
    (item) => item.category === 'Indices' && ['ni225', 'ukx', 'dax', 'cac40', 'hsi', 'asx200'].includes(item.id)
  );

  // US Stocks
  const usStocks = regionFilteredData.filter((item) => item.category === 'Stocks');

  // Category specific items when category navigation is switched
  const categoryItems = regionFilteredData.filter((item) => item.category === activeCategory);

  // Watchlist items
  const watchlistItems = marketData.filter((item) => watchlistIds.includes(item.id));

  const handleToggleWatchlist = (item: MarketItem) => {
    setWatchlistIds((prev) =>
      prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]
    );
  };

  const handleSelectSymbol = (symbol: string) => {
    const found = marketData.find(
      (m) => m.symbol.toLowerCase() === symbol.toLowerCase() || m.id.toLowerCase() === symbol.toLowerCase()
    );
    if (found) {
      setSelectedItem(found);
    }
  };

  return (
    <div className="bg-white text-gray-900 antialiased min-h-screen selection:bg-blue-100 selection:text-blue-900 font-sans">
      <div className="max-w-[780px] mx-auto min-h-screen flex flex-col">
        {/* Top Sticky Header */}
        <Header
          onOpenMenu={() => setIsMenuOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onGetStarted={() => setIsGetStartedOpen(true)}
          isLiveUpdating={isLiveUpdating}
        />

        {/* Main Content Body */}
        <main className="px-4 pt-6 pb-16 flex-1">
          {/* Title Section with Region Dropdown */}
          <RegionSelector
            selectedRegion={selectedRegion}
            onSelectRegion={setSelectedRegion}
          />

          {/* Category Navigation Capsule */}
          <CategoryNav
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />

          {/* Content Switching based on Active Category */}
          {activeCategory === 'Indices' && (
            <>
              {/* Featured Indices (S&P 500, Nasdaq 100, Dow Jones) */}
              <FeaturedIndicesSection
                items={featuredIndices}
                onSelectItem={setSelectedItem}
              />

              {/* World Indices Section (NI225, UKX, DAX, etc.) */}
              <WorldIndicesSection
                items={worldIndices}
                onSelectItem={setSelectedItem}
              />

              {/* US Stocks Section (NVIDIA, Apple, etc.) */}
              <USStocksSection
                items={usStocks}
                onSelectItem={setSelectedItem}
              />
            </>
          )}

          {activeCategory === 'Stocks' && (
            <>
              {/* US Stocks as Main Section */}
              <USStocksSection
                items={usStocks}
                onSelectItem={setSelectedItem}
              />

              {/* Featured Indices */}
              <FeaturedIndicesSection
                items={featuredIndices}
                onSelectItem={setSelectedItem}
              />
            </>
          )}

          {activeCategory !== 'Indices' && activeCategory !== 'Stocks' && (
            <>
              {/* Other Market categories (Futures, Forex, Bonds, Crypto, Commodities) */}
              <OtherMarketsSection
                category={activeCategory}
                items={categoryItems}
                onSelectItem={setSelectedItem}
              />

              {/* Secondary US Stocks */}
              <USStocksSection
                items={usStocks}
                onSelectItem={setSelectedItem}
              />
            </>
          )}

          {/* Market Movers Section */}
          <MarketMoversSection
            items={regionFilteredData}
            onSelectItem={setSelectedItem}
          />

          {/* Latest Financial News */}
          <NewsFeedSection
            news={NEWS_DATA}
            onSelectSymbol={handleSelectSymbol}
          />

          {/* Footer branding */}
          <div className="pt-8 border-t border-gray-100 text-center text-xs text-gray-400 pb-8 space-y-2">
            <div className="flex items-center justify-center gap-2">
              <div className="font-black text-lg tracking-tighter italic">
                <span className="inline-block -skew-x-12 bg-neutral-900 text-white px-1.5 py-0.5 rounded-xs text-xs">
                  TV
                </span>
              </div>
              <span className="font-bold text-gray-700">TradingView Markets</span>
            </div>
            <p>Quotes are simulated real-time data for global equity, index, currency, and commodity analysis.</p>
          </div>
        </main>

        {/* Interactive Modals & Drawers */}
        <InteractiveChartModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          isWatchlisted={selectedItem ? watchlistIds.includes(selectedItem.id) : false}
          onToggleWatchlist={handleToggleWatchlist}
        />

        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          items={marketData}
          onSelectItem={setSelectedItem}
        />

        <SideDrawer
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
          watchlist={watchlistItems}
          onSelectWatchlistItem={setSelectedItem}
          onOpenHeatmap={() => setIsHeatmapOpen(true)}
          onOpenGetStarted={() => setIsGetStartedOpen(true)}
          isLiveUpdating={isLiveUpdating}
          onToggleLiveUpdate={() => setIsLiveUpdating(!isLiveUpdating)}
        />

        <GetStartedModal
          isOpen={isGetStartedOpen}
          onClose={() => setIsGetStartedOpen(false)}
        />

        <MarketHeatmapModal
          isOpen={isHeatmapOpen}
          onClose={() => setIsHeatmapOpen(false)}
          items={regionFilteredData}
          onSelectItem={setSelectedItem}
        />
      </div>
    </div>
  );
}
