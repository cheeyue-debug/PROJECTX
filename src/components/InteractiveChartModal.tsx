import React, { useState, useMemo, useRef } from 'react';
import { MarketItem, ChartTimeframe, ChartType, CandlePoint } from '../types';
import { MarketIcon } from './MarketIcon';
import {
  X,
  Star,
  Share2,
  TrendingUp,
  TrendingDown,
  BarChart2,
  Activity,
  SlidersHorizontal,
  Check,
  PlusCircle,
  Clock,
  DollarSign
} from 'lucide-react';

interface InteractiveChartModalProps {
  item: MarketItem | null;
  onClose: () => void;
  isWatchlisted: boolean;
  onToggleWatchlist: (item: MarketItem) => void;
}

export const InteractiveChartModal: React.FC<InteractiveChartModalProps> = ({
  item,
  onClose,
  isWatchlisted,
  onToggleWatchlist,
}) => {
  if (!item) return null;

  const [timeframe, setTimeframe] = useState<ChartTimeframe>('1D');
  const [chartType, setChartType] = useState<ChartType>('area');
  const [showSMA, setShowSMA] = useState(true);
  const [hoveredPoint, setHoveredPoint] = useState<CandlePoint | null>(null);
  const [orderType, setOrderType] = useState<'buy' | 'sell' | null>(null);
  const [orderQuantity, setOrderQuantity] = useState('10');
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const candles: CandlePoint[] = useMemo(() => {
    if (item.historicalData && item.historicalData[timeframe]) {
      return item.historicalData[timeframe];
    }
    // Fallback simple generated array
    return [];
  }, [item, timeframe]);

  // Derived calculations
  const prices = candles.map((c) => c.close);
  const minPrice = Math.min(...candles.map((c) => c.low));
  const maxPrice = Math.max(...candles.map((c) => c.high));
  const priceRange = maxPrice - minPrice === 0 ? 1 : maxPrice - minPrice;

  const maxVolume = Math.max(...candles.map((c) => c.volume));

  // Simple Moving Average (20-period)
  const sma20 = useMemo(() => {
    const period = Math.min(10, Math.floor(candles.length / 3));
    return candles.map((_, idx, arr) => {
      if (idx < period - 1) return null;
      const slice = arr.slice(idx - period + 1, idx + 1);
      const sum = slice.reduce((acc, curr) => acc + curr.close, 0);
      return sum / period;
    });
  }, [candles]);

  const activeCandle = hoveredPoint || (candles.length > 0 ? candles[candles.length - 1] : null);
  const isPositive = item.changePercent >= 0;

  // Chart coordinate helpers (width 600, height 260)
  const chartW = 600;
  const chartH = 260;
  const volH = 50;
  const mainH = chartH - volH - 10;
  const pad = 12;

  const getX = (index: number) => {
    if (candles.length <= 1) return pad;
    return pad + (index / (candles.length - 1)) * (chartW - pad * 2);
  };

  const getY = (val: number) => {
    return mainH - pad - ((val - minPrice) / priceRange) * (mainH - pad * 2);
  };

  // Build SVG path for Area / Line
  const linePoints = candles.map((c, i) => `${getX(i)},${getY(c.close)}`);
  const linePath = linePoints.length > 0 ? `M ${linePoints.join(' L ')}` : '';
  const areaPath =
    linePoints.length > 0
      ? `${linePath} L ${getX(candles.length - 1)},${mainH} L ${getX(0)},${mainH} Z`
      : '';

  // Handle crosshair tracking
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (candles.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, (mouseX - pad) / (rect.width - pad * 2)));
    const index = Math.round(ratio * (candles.length - 1));
    if (candles[index]) {
      setHoveredPoint(candles[index]);
    }
  };

  const handleMouseLeave = () => {
    setHoveredPoint(null);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/#${item.symbol}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleExecuteOrder = () => {
    const qty = parseInt(orderQuantity) || 1;
    const total = (qty * item.price).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    setOrderSuccess(`Simulated ${orderType?.toUpperCase()} order of ${qty} ${item.symbol} ($${total}) filled at market price!`);
    setTimeout(() => {
      setOrderSuccess(null);
      setOrderType(null);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200">
      <div
        ref={containerRef}
        className="bg-white w-full max-w-3xl max-h-[92vh] rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
      >
        {/* Modal Top Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-3">
            <MarketIcon item={item} size="md" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-gray-900">{item.name}</h2>
                <span className="text-xs font-semibold px-2 py-0.5 bg-gray-200 text-gray-700 rounded-md">
                  {item.symbol}
                </span>
                <span className="text-xs text-gray-400 hidden sm:inline">
                  {item.exchange} · {item.sector}
                </span>
              </div>
              <p className="text-xs text-gray-500">{item.subtitle || item.category}</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onToggleWatchlist(item)}
              aria-label="Toggle Watchlist"
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                isWatchlisted
                  ? 'text-amber-500 bg-amber-50 hover:bg-amber-100'
                  : 'text-gray-400 hover:text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Star className={`w-5 h-5 ${isWatchlisted ? 'fill-amber-500' : ''}`} />
            </button>

            <button
              onClick={handleShare}
              aria-label="Share"
              className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            >
              {copiedLink ? <Check className="w-5 h-5 text-emerald-600" /> : <Share2 className="w-5 h-5" />}
            </button>

            <button
              onClick={onClose}
              aria-label="Close"
              className="p-2 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors cursor-pointer ml-1"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto p-5 space-y-6">
          {/* Price & OHLC Banner */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl sm:text-4xl font-black tracking-tight text-gray-900">
                  {item.currency === 'USD' ? '$' : ''}
                  {activeCandle ? activeCandle.close.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: item.category === 'Forex' ? 4 : 2 }) : item.price}
                  {item.currency === '%' ? '%' : ''}
                </span>

                <div
                  className={`text-sm font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                    isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                  }`}
                >
                  {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {isPositive ? '+' : ''}
                  {item.change.toFixed(2)} ({isPositive ? '+' : ''}
                  {item.changePercent.toFixed(2)}%)
                </div>
              </div>

              {/* Crosshair readout */}
              {activeCandle && (
                <div className="flex items-center gap-3 text-xs text-gray-500 mt-2 font-mono flex-wrap">
                  <span>
                    Time: <strong className="text-gray-800">{activeCandle.time}</strong>
                  </span>
                  <span>
                    O: <strong className="text-gray-800">{activeCandle.open}</strong>
                  </span>
                  <span>
                    H: <strong className="text-gray-800">{activeCandle.high}</strong>
                  </span>
                  <span>
                    L: <strong className="text-gray-800">{activeCandle.low}</strong>
                  </span>
                  <span>
                    C: <strong className="text-gray-800">{activeCandle.close}</strong>
                  </span>
                </div>
              )}
            </div>

            {/* Simulated Paper Trading Order Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setOrderType('buy')}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-xs transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" /> Buy
              </button>
              <button
                onClick={() => setOrderType('sell')}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm rounded-xl shadow-xs transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
              >
                <DollarSign className="w-4 h-4" /> Sell
              </button>
            </div>
          </div>

          {/* Quick Order Simulator Panel */}
          {orderType && (
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl animate-in slide-in-from-top-2">
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-sm text-gray-900 capitalize">
                  Paper Trading Order: {orderType} {item.symbol}
                </span>
                <button
                  onClick={() => setOrderType(null)}
                  className="text-gray-400 hover:text-gray-600 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <label className="text-xs text-gray-500 font-medium block mb-1">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={orderQuantity}
                    onChange={(e) => setOrderQuantity(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-3 py-1.5 text-sm font-semibold text-gray-900 focus:outline-blue-500"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-500 font-medium block mb-1">Est. Total</label>
                  <div className="text-sm font-bold text-gray-900 py-1.5">
                    ${((parseInt(orderQuantity) || 0) * item.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </div>
                </div>
                <button
                  onClick={handleExecuteOrder}
                  className={`self-end px-5 py-2 text-white font-bold text-sm rounded-xl transition-all cursor-pointer ${
                    orderType === 'buy' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'
                  }`}
                >
                  Confirm {orderType.toUpperCase()}
                </button>
              </div>
              {orderSuccess && (
                <div className="mt-3 p-2.5 bg-emerald-100 border border-emerald-300 text-emerald-800 rounded-lg text-xs font-semibold flex items-center gap-1.5">
                  <Check className="w-4 h-4 shrink-0 text-emerald-600" /> {orderSuccess}
                </div>
              )}
            </div>
          )}

          {/* Chart Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-gray-100 py-2.5">
            {/* Timeframes */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
              {(['1D', '5D', '1M', '6M', '1Y', '5Y', 'ALL'] as ChartTimeframe[]).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                    timeframe === tf ? 'bg-white text-gray-900 shadow-xs' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>

            {/* Chart Type & Indicators */}
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-gray-100 p-1 rounded-xl">
                <button
                  onClick={() => setChartType('area')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg cursor-pointer ${
                    chartType === 'area' ? 'bg-white text-blue-600 shadow-xs' : 'text-gray-500'
                  }`}
                >
                  Area
                </button>
                <button
                  onClick={() => setChartType('candles')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg cursor-pointer ${
                    chartType === 'candles' ? 'bg-white text-blue-600 shadow-xs' : 'text-gray-500'
                  }`}
                >
                  Candles
                </button>
                <button
                  onClick={() => setChartType('line')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-lg cursor-pointer ${
                    chartType === 'line' ? 'bg-white text-blue-600 shadow-xs' : 'text-gray-500'
                  }`}
                >
                  Line
                </button>
              </div>

              <button
                onClick={() => setShowSMA(!showSMA)}
                className={`text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition-colors cursor-pointer ${
                  showSMA ? 'border-amber-400 bg-amber-50 text-amber-800' : 'border-gray-200 text-gray-500'
                }`}
              >
                SMA 20
              </button>
            </div>
          </div>

          {/* Main Chart SVG Viewport */}
          <div className="relative w-full h-[280px] bg-white select-none">
            <svg
              viewBox={`0 0 ${chartW} ${chartH}`}
              className="w-full h-full cursor-crosshair overflow-visible"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <defs>
                <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={isPositive ? '#16a34a' : '#dc2626'} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={isPositive ? '#16a34a' : '#dc2626'} stopOpacity={0.0} />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1={pad} y1={mainH * 0.25} x2={chartW - pad} y2={mainH * 0.25} stroke="#f3f4f6" strokeDasharray="3 3" />
              <line x1={pad} y1={mainH * 0.5} x2={chartW - pad} y2={mainH * 0.5} stroke="#f3f4f6" strokeDasharray="3 3" />
              <line x1={pad} y1={mainH * 0.75} x2={chartW - pad} y2={mainH * 0.75} stroke="#f3f4f6" strokeDasharray="3 3" />

              {/* Volume Bars */}
              {candles.map((c, i) => {
                const x = getX(i);
                const barW = Math.max(2, (chartW / candles.length) * 0.6);
                const h = (c.volume / (maxVolume || 1)) * (volH - 10);
                const y = chartH - h;
                const isGreen = c.close >= c.open;
                return (
                  <rect
                    key={`vol-${i}`}
                    x={x - barW / 2}
                    y={y}
                    width={barW}
                    height={h}
                    fill={isGreen ? '#86efac' : '#fca5a5'}
                    opacity={0.6}
                  />
                );
              })}

              {/* Area Chart Mode */}
              {chartType === 'area' && (
                <>
                  <path d={areaPath} fill="url(#chartAreaGrad)" />
                  <path
                    d={linePath}
                    fill="none"
                    stroke={isPositive ? '#16a34a' : '#dc2626'}
                    strokeWidth={2.2}
                    strokeLinecap="round"
                  />
                </>
              )}

              {/* Line Chart Mode */}
              {chartType === 'line' && (
                <path
                  d={linePath}
                  fill="none"
                  stroke={isPositive ? '#2563eb' : '#dc2626'}
                  strokeWidth={2.2}
                  strokeLinecap="round"
                />
              )}

              {/* Candlestick Chart Mode */}
              {chartType === 'candles' && (
                candles.map((c, i) => {
                  const x = getX(i);
                  const yOpen = getY(c.open);
                  const yClose = getY(c.close);
                  const yHigh = getY(c.high);
                  const yLow = getY(c.low);
                  const isUp = c.close >= c.open;
                  const candleW = Math.max(3, (chartW / candles.length) * 0.7);
                  const candleColor = isUp ? '#16a34a' : '#dc2626';

                  return (
                    <g key={`candle-${i}`}>
                      {/* Wick */}
                      <line x1={x} y1={yHigh} x2={x} y2={yLow} stroke={candleColor} strokeWidth={1.2} />
                      {/* Body */}
                      <rect
                        x={x - candleW / 2}
                        y={Math.min(yOpen, yClose)}
                        width={candleW}
                        height={Math.max(2, Math.abs(yClose - yOpen))}
                        fill={candleColor}
                        rx={1}
                      />
                    </g>
                  );
                })
              )}

              {/* SMA 20 Line Overlay */}
              {showSMA && (
                <path
                  d={sma20.reduce((acc, val, i) => {
                    if (val === null) return acc;
                    const pt = `${getX(i)},${getY(val)}`;
                    return acc ? `${acc} L ${pt}` : `M ${pt}`;
                  }, '')}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth={1.5}
                  strokeDasharray="2 2"
                />
              )}

              {/* Crosshair Cursor on Hover */}
              {hoveredPoint && (
                <g>
                  {/* Vertical Line */}
                  <line
                    x1={getX(candles.indexOf(hoveredPoint))}
                    y1={0}
                    x2={getX(candles.indexOf(hoveredPoint))}
                    y2={chartH}
                    stroke="#9ca3af"
                    strokeWidth={1}
                    strokeDasharray="3 3"
                  />
                  {/* Point circle */}
                  <circle
                    cx={getX(candles.indexOf(hoveredPoint))}
                    cy={getY(hoveredPoint.close)}
                    r={4.5}
                    fill="#ffffff"
                    stroke="#2563eb"
                    strokeWidth={2.5}
                  />
                </g>
              )}
            </svg>
          </div>

          {/* Key Fundamentals & Statistics Grid */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-3">Key Statistics</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                <span className="text-[11px] text-gray-400 font-medium block">24h Range</span>
                <span className="text-sm font-bold text-gray-800">
                  {item.low24h} - {item.high24h}
                </span>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                <span className="text-[11px] text-gray-400 font-medium block">Open</span>
                <span className="text-sm font-bold text-gray-800">{item.open}</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                <span className="text-[11px] text-gray-400 font-medium block">Prev Close</span>
                <span className="text-sm font-bold text-gray-800">{item.prevClose}</span>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                <span className="text-[11px] text-gray-400 font-medium block">Volume</span>
                <span className="text-sm font-bold text-gray-800">{item.volume}</span>
              </div>
              {item.marketCap && (
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-[11px] text-gray-400 font-medium block">Market Cap</span>
                  <span className="text-sm font-bold text-gray-800">{item.marketCap}</span>
                </div>
              )}
              {item.peRatio !== undefined && (
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-[11px] text-gray-400 font-medium block">P/E Ratio</span>
                  <span className="text-sm font-bold text-gray-800">{item.peRatio}</span>
                </div>
              )}
              {item.dividendYield !== undefined && (
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <span className="text-[11px] text-gray-400 font-medium block">Div Yield</span>
                  <span className="text-sm font-bold text-gray-800">{item.dividendYield}%</span>
                </div>
              )}
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                <span className="text-[11px] text-gray-400 font-medium block">Category</span>
                <span className="text-sm font-bold text-gray-800">{item.category}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          {item.description && (
            <div className="text-xs text-gray-600 bg-gray-50 p-3.5 rounded-2xl border border-gray-100 leading-relaxed">
              <span className="font-bold text-gray-800 block mb-1">About {item.name}:</span>
              {item.description}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
