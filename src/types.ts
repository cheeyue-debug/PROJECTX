export type MarketCategory = 
  | 'Indices' 
  | 'Futures' 
  | 'Forex' 
  | 'Government bonds' 
  | 'Crypto' 
  | 'Commodities' 
  | 'Stocks';

export type Region = 
  | 'Everywhere' 
  | 'United States' 
  | 'Europe' 
  | 'Asia-Pacific' 
  | 'Americas';

export type ChartTimeframe = '1D' | '5D' | '1M' | '6M' | '1Y' | '5Y' | 'ALL';
export type ChartType = 'area' | 'candles' | 'line' | 'bars';

export interface CandlePoint {
  time: string;
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface SparklinePoint {
  time: string;
  value: number;
}

export interface MarketItem {
  id: string;
  symbol: string;
  name: string;
  subtitle?: string;
  category: MarketCategory;
  region: Region;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  badge?: {
    text: string;
    bgColor: string;
    textColor?: string;
    icon?: string;
  };
  iconType?: 'badge' | 'nvidia' | 'apple' | 'flag-us' | 'flag-jp' | 'flag-uk' | 'flag-de' | 'flag-eu' | 'crypto-btc' | 'crypto-eth' | 'crypto-sol' | 'tesla' | 'microsoft' | 'amazon' | 'google' | 'gold' | 'oil' | 'generic';
  iconColor?: string;
  high24h: number;
  low24h: number;
  open: number;
  prevClose: number;
  volume: string;
  avgVolume?: string;
  marketCap?: string;
  peRatio?: number;
  dividendYield?: number;
  sparkline: number[];
  historicalData?: Record<ChartTimeframe, CandlePoint[]>;
  description?: string;
  exchange?: string;
  sector?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  timeAgo: string;
  category: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  url?: string;
  relatedSymbols: string[];
}
