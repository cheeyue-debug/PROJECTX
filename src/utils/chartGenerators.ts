import { CandlePoint, ChartTimeframe } from '../types';

export function generateHistoricalData(
  basePrice: number,
  volatility = 0.015,
  trend = 0.002
): Record<ChartTimeframe, CandlePoint[]> {
  const timeframes: ChartTimeframe[] = ['1D', '5D', '1M', '6M', '1Y', '5Y', 'ALL'];
  const result: Partial<Record<ChartTimeframe, CandlePoint[]>> = {};

  timeframes.forEach((tf) => {
    let count = 30;
    let intervalMinutes = 5;
    let tfVol = volatility;

    switch (tf) {
      case '1D':
        count = 48; // every 10 min in trading day
        intervalMinutes = 10;
        tfVol = volatility * 0.4;
        break;
      case '5D':
        count = 60;
        intervalMinutes = 60;
        tfVol = volatility * 0.8;
        break;
      case '1M':
        count = 30;
        intervalMinutes = 24 * 60;
        tfVol = volatility * 1.5;
        break;
      case '6M':
        count = 60;
        intervalMinutes = 3 * 24 * 60;
        tfVol = volatility * 2.5;
        break;
      case '1Y':
        count = 52;
        intervalMinutes = 7 * 24 * 60;
        tfVol = volatility * 3.5;
        break;
      case '5Y':
        count = 60;
        intervalMinutes = 30 * 24 * 60;
        tfVol = volatility * 5.0;
        break;
      case 'ALL':
        count = 80;
        intervalMinutes = 60 * 24 * 60;
        tfVol = volatility * 7.0;
        break;
    }

    const now = Date.now();
    const points: CandlePoint[] = [];
    let currentPrice = basePrice * (1 - (trend * count * 0.3));

    // Generate random walk
    for (let i = count - 1; i >= 0; i--) {
      const timestamp = now - i * intervalMinutes * 60 * 1000;
      const date = new Date(timestamp);
      
      let timeLabel = '';
      if (tf === '1D') {
        timeLabel = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      } else if (tf === '5D' || tf === '1M') {
        timeLabel = date.toLocaleDateString([], { month: 'short', day: 'numeric' });
      } else {
        timeLabel = date.toLocaleDateString([], { month: 'short', year: '2-digit' });
      }

      const deltaPct = (Math.random() - 0.48) * tfVol + (trend / count);
      const open = currentPrice;
      const close = Math.max(open * 0.2, open * (1 + deltaPct));
      const range = Math.abs(close - open) + (open * tfVol * 0.5 * Math.random());
      const high = Math.max(open, close) + range * Math.random();
      const low = Math.max(open * 0.1, Math.min(open, close) - range * Math.random());
      const volume = Math.floor((basePrice * 1000) * (0.5 + Math.random()));

      points.push({
        time: timeLabel,
        timestamp,
        open: Number(open.toFixed(2)),
        high: Number(high.toFixed(2)),
        low: Number(low.toFixed(2)),
        close: Number(close.toFixed(2)),
        volume,
      });

      currentPrice = close;
    }

    // Adjust last point close to basePrice
    if (points.length > 0) {
      points[points.length - 1].close = basePrice;
    }

    result[tf] = points;
  });

  return result as Record<ChartTimeframe, CandlePoint[]>;
}

export function generateSparkline(basePrice: number, changePercent: number, length = 16): number[] {
  const points: number[] = [];
  const isPositive = changePercent >= 0;
  const startPrice = basePrice / (1 + changePercent / 100);
  
  let current = startPrice;
  points.push(Number(current.toFixed(2)));

  for (let i = 1; i < length - 1; i++) {
    const progress = i / (length - 1);
    const expected = startPrice + (basePrice - startPrice) * progress;
    const noise = (Math.random() - 0.5) * (basePrice * 0.008);
    current = expected + noise;
    points.push(Number(current.toFixed(2)));
  }

  points.push(basePrice);
  return points;
}
