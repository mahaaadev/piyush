import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AreaSeries,
  CandlestickSeries,
  ColorType,
  CrosshairMode,
  LineSeries,
  LineStyle,
  PriceScaleMode,
  createChart,
  type CandlestickData,
  type IChartApi,
  type IPriceLine,
  type ISeriesApi,
  type UTCTimestamp,
} from 'lightweight-charts';
import { BINANCE_SYMBOL_BY_ID, useLiveMarketFeed } from '../context/LiveMarketFeedContext';
import {
  formatPrice,
  generateOhlcSeries,
  type MarketInstrument,
  type Timeframe,
} from '../data/marketsData';

interface LiveBar {
  time: UTCTimestamp;
  open: number;
  high: number;
  low: number;
  close: number;
}

type ChartStyleMode = 'candles' | 'hollow' | 'line';
type SplitLayoutMode = '1' | '2v' | '2h' | '4';

export interface ActiveIndicatorId {
  id: 'ema12' | 'ema26' | 'sma20' | 'sma50' | 'bb' | 'vwap';
  name: string;
  category: string;
  color: string;
}

const AVAILABLE_INDICATORS: ActiveIndicatorId[] = [
  { id: 'ema12', name: 'Moving Average Exponential (12)', category: 'Trend', color: '#38bdf8' },
  { id: 'ema26', name: 'Moving Average Exponential (26)', category: 'Trend', color: '#f59e0b' },
  { id: 'sma20', name: 'Moving Average Simple (20)', category: 'Trend', color: '#a855f7' },
  { id: 'sma50', name: 'Moving Average Simple (50)', category: 'Trend', color: '#ec4899' },
  { id: 'bb', name: 'Bollinger Bands (20, 2)', category: 'Volatility', color: '#60a5fa' },
  { id: 'vwap', name: 'VWAP Session Anchor', category: 'Volume', color: '#fbbf24' },
];

const TIMEFRAMES: Timeframe[] = ['1m', '5m', '15m', '1H', '4H', '1D', '1W'];

const BINANCE_TF_MAP: Record<Timeframe, string> = {
  '1m': '1m',
  '5m': '5m',
  '15m': '15m',
  '1H': '1h',
  '4H': '4h',
  '1D': '1d',
  '1W': '1w',
};

const TF_SECONDS: Record<Timeframe, number> = {
  '1m': 60,
  '5m': 300,
  '15m': 900,
  '1H': 3600,
  '4H': 14400,
  '1D': 86400,
  '1W': 604800,
};

const RANGE_BUTTONS: { label: string; mapTf: Timeframe }[] = [
  { label: '1H', mapTf: '1m' },
  { label: '1D', mapTf: '5m' },
  { label: '1W', mapTf: '15m' },
  { label: '1M', mapTf: '1H' },
  { label: '3M', mapTf: '4H' },
  { label: '1Y', mapTf: '1D' },
  { label: 'MAX', mapTf: '1W' },
];

const DRAWING_TOOLS: { id: string; label: string; group: number; icon: React.ReactNode }[] = [
  {
    id: 'crosshair',
    label: 'Crosshair',
    group: 1,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path d="M12 3V9M12 15V21M3 12H9M15 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'trendline',
    label: 'Horizontal Level / Ray (Click chart to place)',
    group: 1,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path d="M5.5 18.5L18.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="5.5" cy="18.5" r="2" fill="#101729" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18.5" cy="5.5" r="2" fill="#101729" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 'fib',
    label: 'Fib Retracement',
    group: 1,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path d="M4 6H20M4 10H20M4 14H20M4 18H20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="8" cy="10" r="1.6" fill="#101729" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="16" cy="14" r="1.6" fill="#101729" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: 'pattern',
    label: 'Patterns',
    group: 1,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path d="M5 17L9 7L14 14L19 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5" cy="17" r="1.5" fill="currentColor" />
        <circle cx="9" cy="7" r="1.5" fill="currentColor" />
        <circle cx="14" cy="14" r="1.5" fill="currentColor" />
        <circle cx="19" cy="6" r="1.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'forecast',
    label: 'Prediction & Measurement',
    group: 1,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path d="M4 12H20M5 6H19M5 18H19" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        <rect x="7" y="8" width="10" height="8" rx="1" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    id: 'brush',
    label: 'Brush',
    group: 1,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path d="M17.5 4.5L19.5 6.5L11 15C10 16 8.5 16.5 7 16.5C6.5 17.8 5.2 18.8 4 19C4.4 17.4 5 15.8 6.5 14.5L17.5 4.5Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'text',
    label: 'Text',
    group: 1,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path d="M6 6H18M12 6V19M9 19H15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'emoji',
    label: 'Icons',
    group: 1,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.45" />
        <circle cx="9.2" cy="10" r="1" fill="currentColor" />
        <circle cx="14.8" cy="10" r="1" fill="currentColor" />
        <path d="M8.8 14.3C9.6 15.5 10.7 16 12 16C13.3 16 14.4 15.5 15.2 14.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'measure',
    label: 'Measure',
    group: 2,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path d="M5 15.5L15.5 5L19 8.5L8.5 19L5 15.5Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
        <path d="M12.5 8L14 9.5M9.5 11L11 12.5M7 13.5L8.5 15" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'zoom',
    label: 'Zoom In',
    group: 2,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <circle cx="10.5" cy="10.5" r="5.8" stroke="currentColor" strokeWidth="1.45" />
        <path d="M15 15L19.5 19.5M10.5 8V13M8 10.5H13" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'magnet',
    label: 'Magnet Mode',
    group: 3,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path d="M7 5V12C7 14.76 9.24 17 12 17C14.76 17 17 14.76 17 12V5H14V12C14 13.1 13.1 14 12 14C10.9 14 10 13.1 10 12V5H7Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
        <path d="M7 8.5H10M14 8.5H17" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: 'stay-draw',
    label: 'Stay in Drawing Mode',
    group: 3,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path d="M5 17.5L14.5 8L17 10.5L7.5 20H5V17.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        <rect x="14.5" y="14.5" width="5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    ),
  },
  {
    id: 'lock',
    label: 'Lock All Drawing Tools',
    group: 3,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <rect x="6" y="11" width="12" height="8.5" rx="2" stroke="currentColor" strokeWidth="1.45" />
        <path d="M8.5 11V8.5C8.5 6.57 10.07 5 12 5C13.93 5 15.5 6.57 15.5 8.5V11" stroke="currentColor" strokeWidth="1.45" />
      </svg>
    ),
  },
  {
    id: 'hide',
    label: 'Hide All Drawings',
    group: 3,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path d="M3.5 12C5.4 8.4 8.4 6.6 12 6.6C15.6 6.6 18.6 8.4 20.5 12C18.6 15.6 15.6 17.4 12 17.4C8.4 17.4 5.4 15.6 3.5 12Z" stroke="currentColor" strokeWidth="1.45" />
        <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.4" />
        <path d="M5 19L19 5" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'trash',
    label: 'Remove Drawings',
    group: 4,
    icon: (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
        <path d="M5.5 7.5H18.5M9.5 7.5V5.5H14.5V7.5M7.5 7.5L8.2 19H15.8L16.5 7.5" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

/* --- Technical Indicator Math Helpers --- */
function calcEMA(bars: LiveBar[], period: number): { time: UTCTimestamp; value: number }[] {
  if (bars.length === 0) return [];
  const k = 2 / (period + 1);
  const out: { time: UTCTimestamp; value: number }[] = [];
  let ema = bars[0].close;
  for (let i = 0; i < bars.length; i++) {
    ema = i === 0 ? bars[0].close : bars[i].close * k + ema * (1 - k);
    out.push({ time: bars[i].time, value: ema });
  }
  return out;
}

function calcSMA(bars: LiveBar[], period: number): { time: UTCTimestamp; value: number }[] {
  const out: { time: UTCTimestamp; value: number }[] = [];
  let sum = 0;
  for (let i = 0; i < bars.length; i++) {
    sum += bars[i].close;
    if (i >= period) sum -= bars[i - period].close;
    if (i >= period - 1) {
      out.push({ time: bars[i].time, value: sum / period });
    }
  }
  return out;
}

function calcBollinger(bars: LiveBar[], period = 20, mult = 2) {
  const upper: { time: UTCTimestamp; value: number }[] = [];
  const lower: { time: UTCTimestamp; value: number }[] = [];
  for (let i = period - 1; i < bars.length; i++) {
    let mean = 0;
    for (let j = i - period + 1; j <= i; j++) mean += bars[j].close;
    mean /= period;
    let variance = 0;
    for (let j = i - period + 1; j <= i; j++) variance += Math.pow(bars[j].close - mean, 2);
    const std = Math.sqrt(variance / period);
    upper.push({ time: bars[i].time, value: mean + mult * std });
    lower.push({ time: bars[i].time, value: mean - mult * std });
  }
  return { upper, lower };
}

function calcVWAP(bars: LiveBar[]): { time: UTCTimestamp; value: number }[] {
  const out: { time: UTCTimestamp; value: number }[] = [];
  let cumPV = 0;
  let cumV = 0;
  for (let i = 0; i < bars.length; i++) {
    const typical = (bars[i].high + bars[i].low + bars[i].close) / 3;
    const pseudoVol = Math.max(0.0001, Math.abs(bars[i].high - bars[i].low) + 0.0001);
    cumPV += typical * pseudoVol;
    cumV += pseudoVol;
    out.push({ time: bars[i].time, value: cumPV / cumV });
  }
  return out;
}

/* ==========================================================================
   Individual Lightweight-Charts Live Pane
   ========================================================================== */

interface ChartPaneProps {
  paneIndex: number;
  isActivePane: boolean;
  showActiveRing: boolean;
  onActivate: () => void;
  instrument: MarketInstrument;
  timeframe: Timeframe;
  chartStyle: ChartStyleMode;
  activeIndicators: ActiveIndicatorId['id'][];
  scaleMode: 'normal' | 'percent' | 'log';
  autoScale: boolean;
  activeTool: string;
  hideDrawings: boolean;
  drawClearSeq: number;
  positionOverlay?: {
    entryPrice: number;
    label: string;
    isProfit: boolean;
  };
  bars: LiveBar[];
  showQuickOverlay: boolean;
  onQuickOrder: (side: 'buy' | 'sell') => void;
}

const LiveChartPane: React.FC<ChartPaneProps> = ({
  paneIndex,
  isActivePane,
  showActiveRing,
  onActivate,
  instrument,
  timeframe,
  chartStyle,
  activeIndicators,
  scaleMode,
  autoScale,
  activeTool,
  hideDrawings,
  drawClearSeq,
  positionOverlay,
  bars,
  showQuickOverlay,
  onQuickOrder,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const mainSeriesRef = useRef<ISeriesApi<'Candlestick'> | ISeriesApi<'Line'> | ISeriesApi<'Area'> | null>(null);
  const indicatorSeriesRef = useRef<ISeriesApi<'Line'>[]>([]);
  const drawingLinesRef = useRef<IPriceLine[]>([]);
  const posLineRef = useRef<IPriceLine | null>(null);
  const lastBarRef = useRef<LiveBar | null>(null);
  const activeToolRef = useRef<string>(activeTool);
  activeToolRef.current = activeTool;

  const [hoverOhlc, setHoverOhlc] = useState<LiveBar | null>(null);

  // Create chart instance once per pane & style
  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const chart = createChart(el, {
      layout: {
        background: { type: ColorType.Solid, color: '#101729' },
        textColor: '#8e9bb0',
        fontFamily: 'Poppins, -apple-system, BlinkMacSystemFont, sans-serif',
        fontSize: 11,
        attributionLogo: false,
      },
      grid: {
        vertLines: { color: 'rgba(37, 48, 72, 0.35)' },
        horzLines: { color: 'rgba(37, 48, 72, 0.35)' },
      },
      crosshair: {
        mode: CrosshairMode.Normal,
        vertLine: { color: 'rgba(148, 163, 184, 0.4)', style: LineStyle.Dashed, labelBackgroundColor: '#253048' },
        horzLine: { color: 'rgba(148, 163, 184, 0.4)', style: LineStyle.Dashed, labelBackgroundColor: '#253048' },
      },
      rightPriceScale: {
        borderColor: '#1d263a',
        scaleMargins: { top: 0.14, bottom: 0.12 },
      },
      timeScale: {
        borderColor: '#1d263a',
        timeVisible: true,
        secondsVisible: false,
        rightOffset: 8,
        barSpacing: 7,
      },
      width: Math.max(200, el.clientWidth),
      height: Math.max(180, el.clientHeight),
    });

    const priceFormat = {
      type: 'price' as const,
      precision: instrument.decimals,
      minMove: Math.pow(10, -instrument.decimals),
    };

    let mainSeries: ISeriesApi<'Candlestick'> | ISeriesApi<'Line'> | ISeriesApi<'Area'>;
    if (chartStyle === 'line') {
      mainSeries = chart.addSeries(AreaSeries, {
        lineColor: '#38bdf8',
        topColor: 'rgba(56, 189, 248, 0.25)',
        bottomColor: 'rgba(16, 23, 41, 0.0)',
        lineWidth: 2,
        priceFormat,
      });
    } else {
      mainSeries = chart.addSeries(CandlestickSeries, {
        upColor: chartStyle === 'hollow' ? '#101729' : '#18a974',
        downColor: '#df484c',
        borderUpColor: '#18a974',
        borderDownColor: '#df484c',
        wickUpColor: '#18a974',
        wickDownColor: '#df484c',
        priceFormat,
      });
    }

    chartRef.current = chart;
    mainSeriesRef.current = mainSeries;
    indicatorSeriesRef.current = [];
    drawingLinesRef.current = [];
    posLineRef.current = null;

    // Hover OHLC readout sync
    chart.subscribeCrosshairMove((param) => {
      if (!param.time || !param.seriesData) {
        setHoverOhlc(null);
        return;
      }
      const d = param.seriesData.get(mainSeries);
      if (d && 'open' in d && typeof d.open === 'number') {
        const cd = d as CandlestickData<UTCTimestamp>;
        setHoverOhlc({
          time: cd.time,
          open: cd.open,
          high: cd.high,
          low: cd.low,
          close: cd.close,
        });
      }
    });

    // Interactive horizontal level placement when trendline/fib tool active
    chart.subscribeClick((param) => {
      if (activeToolRef.current !== 'trendline' && activeToolRef.current !== 'fib') return;
      if (!param.point) return;
      const price = mainSeries.coordinateToPrice(param.point.y);
      if (price === null || !Number.isFinite(price)) return;
      const line = mainSeries.createPriceLine({
        price,
        color: activeToolRef.current === 'fib' ? '#f59e0b' : '#38bdf8',
        lineWidth: 1,
        lineStyle: LineStyle.Solid,
        axisLabelVisible: true,
        title: activeToolRef.current === 'fib' ? 'Fib' : 'Level',
      });
      drawingLinesRef.current.push(line);
    });

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect && rect.width > 0 && rect.height > 0) {
        chart.applyOptions({
          width: Math.floor(rect.width),
          height: Math.floor(rect.height),
        });
      }
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
      chart.remove();
      chartRef.current = null;
      mainSeriesRef.current = null;
      indicatorSeriesRef.current = [];
      drawingLinesRef.current = [];
      posLineRef.current = null;
    };
  }, [chartStyle, instrument.id, instrument.decimals, timeframe]);

  // Apply scale mode (% / log / normal) & autoScale
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    const mode =
      scaleMode === 'percent'
        ? PriceScaleMode.Percentage
        : scaleMode === 'log'
          ? PriceScaleMode.Logarithmic
          : PriceScaleMode.Normal;
    chart.priceScale('right').applyOptions({ mode, autoScale });
  }, [scaleMode, autoScale]);

  // Load historical bars & active technical indicators
  useEffect(() => {
    const chart = chartRef.current;
    const main = mainSeriesRef.current;
    if (!chart || !main || bars.length === 0) return;

    if (chartStyle === 'line') {
      (main as ISeriesApi<'Area'>).setData(bars.map((b) => ({ time: b.time, value: b.close })));
    } else {
      (main as ISeriesApi<'Candlestick'>).setData(bars);
    }
    lastBarRef.current = { ...bars[bars.length - 1] };
    setHoverOhlc(null);

    // Keep crisp right-aligned candle framing (~95 visible bars) & reset autoScale cleanly
    chart.priceScale('right').applyOptions({ autoScale: true });
    if (bars.length > 95) {
      chart.timeScale().setVisibleLogicalRange({
        from: bars.length - 95,
        to: bars.length + 6,
      });
    } else {
      chart.timeScale().fitContent();
    }

    // Rebuild indicator line series
    for (const s of indicatorSeriesRef.current) {
      try {
        chart.removeSeries(s);
      } catch {
        // Already detached
      }
    }
    indicatorSeriesRef.current = [];

    const addLine = (data: { time: UTCTimestamp; value: number }[], color: string, style = LineStyle.Solid) => {
      const s = chart.addSeries(LineSeries, {
        color,
        lineWidth: 1,
        lineStyle: style,
        priceLineVisible: false,
        lastValueVisible: false,
        crosshairMarkerVisible: false,
      });
      s.setData(data);
      indicatorSeriesRef.current.push(s);
    };

    if (activeIndicators.includes('ema12')) addLine(calcEMA(bars, 12), '#38bdf8');
    if (activeIndicators.includes('ema26')) addLine(calcEMA(bars, 26), '#f59e0b');
    if (activeIndicators.includes('sma20')) addLine(calcSMA(bars, 20), '#a855f7');
    if (activeIndicators.includes('sma50')) addLine(calcSMA(bars, 50), '#ec4899');
    if (activeIndicators.includes('bb')) {
      const bb = calcBollinger(bars, 20, 2);
      addLine(bb.upper, '#60a5fa', LineStyle.Dashed);
      addLine(bb.lower, '#60a5fa', LineStyle.Dashed);
    }
    if (activeIndicators.includes('vwap')) addLine(calcVWAP(bars), '#fbbf24', LineStyle.Dotted);
  }, [bars, activeIndicators, chartStyle]);

  // Real-time live tick update into rightmost candlestick (spike-proof & time-gap-safe!)
  useEffect(() => {
    const main = mainSeriesRef.current;
    const last = lastBarRef.current;
    if (!main || !last || !Number.isFinite(instrument.bid) || instrument.bid <= 0) return;

    const nextPrice = instrument.bid;
    // Hard continuity guard: NEVER draw an artificial vertical skyscraper bar if a feed/seed mismatch occurs (>1.2% single tick)
    const relJump = Math.abs(nextPrice - last.close) / Math.max(last.close, 1e-6);
    if (relJump > 0.012) return;

    const bucketSec = TF_SECONDS[timeframe];
    const nowBucket = (Math.floor(Date.now() / 1000 / bucketSec) * bucketSec) as UTCTimestamp;

    let updated: LiveBar;
    // Only open a new candle bucket when time advances smoothly (within 2 bars of last candle);
    // if Yahoo's last historical bar is from an earlier session, update the rightmost candle cleanly in-place.
    if (nowBucket > last.time && nowBucket - last.time <= bucketSec * 2) {
      updated = {
        time: nowBucket,
        open: last.close,
        high: Math.max(last.close, nextPrice),
        low: Math.min(last.close, nextPrice),
        close: nextPrice,
      };
    } else {
      updated = {
        time: last.time,
        open: last.open,
        high: Math.max(last.high, nextPrice),
        low: Math.min(last.low, nextPrice),
        close: nextPrice,
      };
    }

    lastBarRef.current = updated;
    if (chartStyle === 'line') {
      (main as ISeriesApi<'Area'>).update({ time: updated.time, value: updated.close });
    } else {
      (main as ISeriesApi<'Candlestick'>).update(updated);
    }
  }, [instrument.bid, timeframe, chartStyle]);

  // Clear drawings when trash button clicked
  useEffect(() => {
    if (drawClearSeq === 0) return;
    const main = mainSeriesRef.current;
    if (!main) return;
    for (const line of drawingLinesRef.current) {
      try {
        main.removePriceLine(line);
      } catch {
        // ignore
      }
    }
    drawingLinesRef.current = [];
  }, [drawClearSeq]);

  // Hide/show drawings toggle
  useEffect(() => {
    for (const line of drawingLinesRef.current) {
      line.applyOptions({ lineVisible: !hideDrawings, axisLabelVisible: !hideDrawings });
    }
  }, [hideDrawings]);

  // Live in-chart Open Position Price Line
  useEffect(() => {
    const main = mainSeriesRef.current;
    if (!main) return;
    if (posLineRef.current) {
      try {
        main.removePriceLine(posLineRef.current);
      } catch {
        // ignore
      }
      posLineRef.current = null;
    }
    if (positionOverlay && positionOverlay.entryPrice > 0) {
      posLineRef.current = main.createPriceLine({
        price: positionOverlay.entryPrice,
        color: '#2e90fa',
        lineWidth: 1,
        lineStyle: LineStyle.Dashed,
        axisLabelVisible: true,
        title: positionOverlay.label,
      });
    }
  }, [positionOverlay]);

  const activeBar = hoverOhlc ?? lastBarRef.current ?? bars[bars.length - 1];
  const barDiff = activeBar ? activeBar.close - activeBar.open : 0;
  const barPct = activeBar && activeBar.open > 0 ? (barDiff / activeBar.open) * 100 : 0;
  const barPos = barDiff >= 0;
  const tfShort = timeframe === '1m' ? '1' : timeframe;

  return (
    <div
      onMouseDown={onActivate}
      className={`relative flex-1 min-w-0 min-h-0 overflow-hidden bg-[#101729] ${
        showActiveRing && isActivePane
          ? 'ring-1 ring-inset ring-[#2e90fa]'
          : showActiveRing
            ? 'border border-[#1d263a]'
            : ''
      }`}
    >
      {/* Lightweight-Charts HiDPI Live Canvas Host */}
      <div ref={hostRef} className="w-full h-full" />

      {/* Clean XM Top-Left OHLC Legend (zero overlap across all pane widths) */}
      {activeBar && (
        <div className="pointer-events-none absolute top-[8px] left-[12px] right-[84px] z-10 flex flex-wrap items-center gap-x-[8px] gap-y-[2px] text-[11.5px] leading-[16px] tabular-nums select-none">
          <span className="text-[12px] font-semibold text-[#e2e8f0] whitespace-nowrap">
            {instrument.chartTitle} · {tfShort}
          </span>
          <span className="text-[#8e9bb0] whitespace-nowrap">
            O<span className={barPos ? 'text-[#18a974]' : 'text-[#df484c]'}>{formatPrice(activeBar.open, instrument.decimals)}</span>
          </span>
          <span className="text-[#8e9bb0] whitespace-nowrap">
            H<span className={barPos ? 'text-[#18a974]' : 'text-[#df484c]'}>{formatPrice(activeBar.high, instrument.decimals)}</span>
          </span>
          <span className="text-[#8e9bb0] whitespace-nowrap">
            L<span className={barPos ? 'text-[#18a974]' : 'text-[#df484c]'}>{formatPrice(activeBar.low, instrument.decimals)}</span>
          </span>
          <span className="text-[#8e9bb0] whitespace-nowrap">
            C<span className={barPos ? 'text-[#18a974]' : 'text-[#df484c]'}>{formatPrice(activeBar.close, instrument.decimals)}</span>
          </span>
          <span className={`${barPos ? 'text-[#18a974]' : 'text-[#df484c]'} whitespace-nowrap`}>
            {barPos ? '+' : ''}
            {formatPrice(barDiff, instrument.decimals)} ({barPos ? '+' : ''}
            {barPct.toFixed(2)}%)
          </span>
        </div>
      )}

      {/* Floating In-Chart Live SELL | spread | BUY Overlay (matches sec_202.jpg) */}
      {showQuickOverlay && paneIndex === 0 && (
        <div
          aria-label="Quick trade overlay"
          className="absolute top-[34px] left-[12px] z-20 flex items-center gap-[8px] select-none"
        >
          <button
            type="button"
            onClick={() => onQuickOrder('sell')}
            className="min-w-[85px] h-[34px] px-[10px] rounded-[4px] bg-[#df484c] hover:bg-[#c93a3e] text-white flex flex-col items-center justify-center transition-colors cursor-pointer shadow-lg"
          >
            <span className="text-[12px] font-semibold leading-[15px] tabular-nums">
              {formatPrice(instrument.bid, instrument.decimals)}
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.03em] text-white/90 leading-[11px]">
              SELL
            </span>
          </button>
          <span className="text-[11px] font-semibold text-[#e2e8f0] tabular-nums">
            {instrument.spreadInt}
          </span>
          <button
            type="button"
            onClick={() => onQuickOrder('buy')}
            className="min-w-[85px] h-[34px] px-[10px] rounded-[4px] bg-[#53b071] hover:bg-[#439c60] text-white flex flex-col items-center justify-center transition-colors cursor-pointer shadow-lg"
          >
            <span className="text-[12px] font-semibold leading-[15px] tabular-nums">
              {formatPrice(instrument.ask, instrument.decimals)}
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.03em] text-white/90 leading-[11px]">
              BUY
            </span>
          </button>
        </div>
      )}

      {/* Subtle Authentic TradingView Watermark Pill (bottom-left matching sec_056.jpg) */}
      <div className="pointer-events-none absolute bottom-[34px] left-[12px] z-10 w-[26px] h-[26px] rounded-full bg-[#182135]/80 flex items-center justify-center text-white/85 font-extrabold text-[10px] tracking-tighter select-none">
        TV
      </div>
    </div>
  );
};

/* ==========================================================================
   Main Seamless XM TradingView Terminal Component
   ========================================================================== */

interface TradingViewRealChartProps {
  instrument: MarketInstrument;
  showQuickOverlay?: boolean;
  onQuickOrder?: (side: 'buy' | 'sell') => void;
  positionOverlay?: {
    entryPrice: number;
    label: string;
    isProfit: boolean;
  };
  onToast?: (msg: string) => void;
}

export const TradingViewRealChart: React.FC<TradingViewRealChartProps> = ({
  instrument,
  showQuickOverlay = false,
  onQuickOrder,
  positionOverlay,
  onToast,
}) => {
  const [timeframe, setTimeframe] = useState<Timeframe>('1m');
  const [tfOpen, setTfOpen] = useState(false);
  const [chartStyle, setChartStyle] = useState<ChartStyleMode>('candles');
  const [activeIndicators, setActiveIndicators] = useState<ActiveIndicatorId['id'][]>([]);
  const [indicatorsModalOpen, setIndicatorsModalOpen] = useState(false);
  const [indicatorQuery, setIndicatorQuery] = useState('');
  const [layoutMode, setLayoutMode] = useState<SplitLayoutMode>('1');
  const [layoutMenuOpen, setLayoutMenuOpen] = useState(false);
  const [activePaneIdx, setActivePaneIdx] = useState(0);
  const [syncOpts, setSyncOpts] = useState({
    symbol: false,
    interval: false,
    crosshair: true,
    time: false,
    dateRange: false,
  });

  const [activeTool, setActiveTool] = useState('crosshair');
  const [hideDrawings, setHideDrawings] = useState(false);
  const [drawClearSeq, setDrawClearSeq] = useState(0);
  const [activeRange, setActiveRange] = useState('1H');
  const [scaleMode, setScaleMode] = useState<'normal' | 'percent' | 'log'>('normal');
  const [autoScale, setAutoScale] = useState(true);
  const [bars, setBars] = useState<LiveBar[]>([]);
  const [clockText, setClockText] = useState('');

  const { syncCandleClose } = useLiveMarketFeed();

  const tfRef = useRef<HTMLDivElement | null>(null);
  const layoutRef = useRef<HTMLDivElement | null>(null);
  const barsSourceRef = useRef<'fallback' | 'live'>('fallback');
  const barsAnchorPriceRef = useRef<number>(instrument.bid);
  const bidRef = useRef(instrument.bid);
  bidRef.current = instrument.bid;

  // Live UTC+2 clock matching XM bottom bar
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const utc2 = new Date(utcMs + 2 * 3600000);
      const hh = String(utc2.getHours()).padStart(2, '0');
      const mm = String(utc2.getMinutes()).padStart(2, '0');
      const ss = String(utc2.getSeconds()).padStart(2, '0');
      setClockText(`${hh}:${mm}:${ss} UTC+2`);
    };
    updateClock();
    const t = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(t);
  }, []);

  // Close toolbar menus on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (tfRef.current && !tfRef.current.contains(target)) setTfOpen(false);
      if (layoutRef.current && !layoutRef.current.contains(target)) setLayoutMenuOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  // Fetch REAL live historical OHLC candles (Binance klines for crypto, /api/live-candles Yahoo for Gold/FX/Indices/Stocks)
  useEffect(() => {
    let active = true;

    const buildFallback = (): LiveBar[] => {
      const mock = generateOhlcSeries({ ...instrument, bid: bidRef.current }, timeframe);
      return mock.map((c) => ({
        time: Math.floor(c.timestampMs / 1000) as UTCTimestamp,
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
      }));
    };

    const loadCandles = async () => {
      // Seed immediately rebased to current bid & Date.now() so zero blank flash or cliff ever occurs
      barsSourceRef.current = 'fallback';
      barsAnchorPriceRef.current = bidRef.current;
      setBars(buildFallback());

      try {
        const binanceSym = BINANCE_SYMBOL_BY_ID[instrument.id];
        if (binanceSym) {
          const bTf = BINANCE_TF_MAP[timeframe];
          const res = await fetch(
            `https://api.binance.com/api/v3/klines?symbol=${binanceSym}&interval=${bTf}&limit=160`
          );
          if (res.ok && active) {
            const raw = (await res.json()) as Array<
              [number, string, string, string, string]
            >;
            const parsed: LiveBar[] = raw
              .map((row) => ({
                time: Math.floor(row[0] / 1000) as UTCTimestamp,
                open: parseFloat(row[1]),
                high: parseFloat(row[2]),
                low: parseFloat(row[3]),
                close: parseFloat(row[4]),
              }))
              .filter((b) => Number.isFinite(b.close) && b.close > 0);
            if (parsed.length >= 10 && active) {
              barsSourceRef.current = 'live';
              barsAnchorPriceRef.current = parsed[parsed.length - 1].close;
              setBars(parsed);
              syncCandleClose(instrument.id, parsed[parsed.length - 1].close);
              return;
            }
          }
        } else {
          const res = await fetch(
            `/api/live-candles?id=${encodeURIComponent(instrument.id)}&interval=${encodeURIComponent(
              timeframe
            )}`
          );
          if (res.ok && active) {
            const data = (await res.json()) as {
              candles?: Array<{
                time: number;
                open: number;
                high: number;
                low: number;
                close: number;
              }>;
            };
            const list = (data.candles ?? []).map((c) => ({
              time: c.time as UTCTimestamp,
              open: c.open,
              high: c.high,
              low: c.low,
              close: c.close,
            }));
            if (list.length >= 10 && active) {
              barsSourceRef.current = 'live';
              barsAnchorPriceRef.current = list[list.length - 1].close;
              setBars(list);
              syncCandleClose(instrument.id, list[list.length - 1].close);
              return;
            }
          }
        }
      } catch {
        // Fallback bars already displayed cleanly
      }
    };

    loadCandles();
    return () => {
      active = false;
    };
  }, [instrument.id, timeframe, syncCandleClose]);

  // If still on fallback bars and live quote feed jumps cleanly (>0.4%) when bootstrapping,
  // smoothly rebase fallback bars to match the live price (zero gap/spike!)
  useEffect(() => {
    if (barsSourceRef.current !== 'fallback') return;
    const anchor = barsAnchorPriceRef.current;
    if (!Number.isFinite(anchor) || anchor <= 0 || !Number.isFinite(instrument.bid) || instrument.bid <= 0) {
      return;
    }
    if (Math.abs(instrument.bid - anchor) / anchor > 0.004) {
      barsAnchorPriceRef.current = instrument.bid;
      const mock = generateOhlcSeries({ ...instrument, bid: instrument.bid }, timeframe);
      setBars(
        mock.map((c) => ({
          time: Math.floor(c.timestampMs / 1000) as UTCTimestamp,
          open: c.open,
          high: c.high,
          low: c.low,
          close: c.close,
        }))
      );
    }
  }, [instrument, timeframe]);

  const toggleIndicator = useCallback((id: ActiveIndicatorId['id']) => {
    setActiveIndicators((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const filteredIndicators = useMemo(() => {
    const q = indicatorQuery.trim().toLowerCase();
    if (!q) return AVAILABLE_INDICATORS;
    return AVAILABLE_INDICATORS.filter(
      (i) => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
    );
  }, [indicatorQuery]);

  const paneCount = layoutMode === '1' ? 1 : layoutMode === '4' ? 4 : 2;
  const paneGridClass =
    layoutMode === '1'
      ? 'grid-cols-1 grid-rows-1'
      : layoutMode === '2v'
        ? 'grid-cols-2 grid-rows-1'
        : layoutMode === '2h'
          ? 'grid-cols-1 grid-rows-2'
          : 'grid-cols-2 grid-rows-2';

  const handleQuickOrder = useCallback(
    (side: 'buy' | 'sell') => {
      onQuickOrder?.(side);
    },
    [onQuickOrder]
  );

  return (
    <div
      aria-label={`Live TradingView chart for ${instrument.chartTitle}`}
      className="w-full h-full flex flex-col bg-[#101729] overflow-hidden select-none relative"
    >
      {/* === 1. SEAMLESS #101729 TOP 38px TRADINGVIEW TOOLBAR (Matches sec_056 & sec_119) === */}
      <div className="h-[38px] shrink-0 border-b border-[#1d263a] px-[10px] flex items-center justify-between text-[12.5px] text-[#cbd5e1] bg-[#101729] z-20">
        <div className="flex items-center gap-[2px] min-w-0">
          {/* Timeframe Selector */}
          <div className="relative" ref={tfRef}>
            <button
              type="button"
              onClick={() => setTfOpen((o) => !o)}
              className="h-[28px] px-[8px] rounded-[5px] hover:bg-[#1a2235] text-white font-medium text-[12.5px] flex items-center cursor-pointer"
            >
              {timeframe}
            </button>
            {tfOpen && (
              <div className="absolute left-0 top-[32px] w-[104px] rounded-[10px] bg-[#1c2538] border border-white/10 shadow-2xl py-[4px] z-50">
                {TIMEFRAMES.map((tf) => (
                  <button
                    key={tf}
                    type="button"
                    onClick={() => {
                      setTimeframe(tf);
                      setTfOpen(false);
                    }}
                    className={`w-full px-[12px] py-[6px] text-left text-[12px] flex items-center justify-between cursor-pointer ${
                      timeframe === tf
                        ? 'bg-[#2e90fa]/20 text-[#60a5fa] font-semibold'
                        : 'text-[#cbd5e1] hover:bg-white/[0.06]'
                    }`}
                  >
                    <span>{tf}</span>
                    {timeframe === tf && <span>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          <span className="h-[18px] w-[1px] bg-[#1d263a] mx-[4px]" />

          {/* Chart Style Toggle */}
          <button
            type="button"
            title="Chart Style (Candles / Hollow / Line)"
            onClick={() => {
              const next: ChartStyleMode =
                chartStyle === 'candles' ? 'hollow' : chartStyle === 'hollow' ? 'line' : 'candles';
              setChartStyle(next);
              onToast?.(
                `Chart style: ${next === 'candles' ? 'Candles' : next === 'hollow' ? 'Hollow Candles' : 'Area Line'}`
              );
            }}
            className="h-[28px] w-[30px] rounded-[5px] hover:bg-[#1a2235] flex items-center justify-center text-[#cbd5e1] hover:text-white cursor-pointer"
          >
            <svg viewBox="0 0 20 20" className="w-[17px] h-[17px]" fill="none">
              <path d="M6.5 3.5V6M6.5 13V16.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
              <rect x="4.8" y="6" width="3.4" height="7" rx="0.6" stroke="currentColor" strokeWidth="1.35" />
              <path d="M13.5 4.5V7.5M13.5 14.5V17" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
              <rect x="11.8" y="7.5" width="3.4" height="7" rx="0.6" stroke="currentColor" strokeWidth="1.35" />
            </svg>
          </button>

          <span className="h-[18px] w-[1px] bg-[#1d263a] mx-[4px]" />

          {/* fx Indicators Button */}
          <button
            type="button"
            onClick={() => setIndicatorsModalOpen(true)}
            className={`h-[28px] px-[8px] rounded-[5px] hover:bg-[#1a2235] flex items-center gap-[5px] text-[12.5px] cursor-pointer transition-colors ${
              activeIndicators.length > 0 ? 'text-[#38bdf8] font-medium' : 'text-[#cbd5e1] hover:text-white'
            }`}
          >
            <span className="italic font-serif text-[13.5px] leading-none">fx</span>
            <span>Indicators</span>
            {activeIndicators.length > 0 && (
              <span className="px-[5px] py-[0.5px] rounded-full bg-[#2e90fa]/25 text-[#60a5fa] text-[10px] font-bold">
                {activeIndicators.length}
              </span>
            )}
          </button>

          {/* Indicator Templates */}
          <button
            type="button"
            title="Indicator Templates"
            onClick={() => {
              setActiveIndicators(['ema12', 'ema26']);
              onToast?.('Applied XM EMA 12 / 26 template');
            }}
            className="hidden sm:flex h-[28px] w-[28px] rounded-[5px] hover:bg-[#1a2235] items-center justify-center hover:text-white cursor-pointer"
          >
            <svg viewBox="0 0 20 20" className="w-[16px] h-[16px]" fill="none">
              <rect x="4" y="4" width="4.8" height="4.8" rx="1" stroke="currentColor" strokeWidth="1.35" />
              <rect x="11.2" y="4" width="4.8" height="4.8" rx="1" stroke="currentColor" strokeWidth="1.35" />
              <rect x="4" y="11.2" width="4.8" height="4.8" rx="1" stroke="currentColor" strokeWidth="1.35" />
              <rect x="11.2" y="11.2" width="4.8" height="4.8" rx="1" stroke="currentColor" strokeWidth="1.35" />
            </svg>
          </button>

          <span className="hidden sm:block h-[18px] w-[1px] bg-[#1d263a] mx-[4px]" />

          {/* Compare (+) */}
          <button
            type="button"
            title="Compare or Add Symbol"
            onClick={() => setIndicatorsModalOpen(true)}
            className="hidden sm:flex h-[28px] w-[28px] rounded-[5px] hover:bg-[#1a2235] items-center justify-center hover:text-white cursor-pointer"
          >
            <svg viewBox="0 0 20 20" className="w-[16px] h-[16px]" fill="none">
              <circle cx="10" cy="10" r="6.8" stroke="currentColor" strokeWidth="1.4" />
              <path d="M10 6.8V13.2M6.8 10H13.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>

          <span className="hidden md:block h-[18px] w-[1px] bg-[#1d263a] mx-[4px]" />

          {/* Undo / Redo */}
          <button
            type="button"
            aria-label="Undo"
            onClick={() => setDrawClearSeq((s) => s + 1)}
            className="hidden md:flex h-[28px] w-[26px] rounded-[5px] items-center justify-center text-[#64758b] hover:text-white cursor-pointer"
          >
            <svg viewBox="0 0 20 20" className="w-[15px] h-[15px]" fill="none">
              <path d="M7.5 6.5L4 10L7.5 13.5M4.5 10H12.5C14.7 10 16.2 11.4 16.2 13.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Redo"
            className="hidden md:flex h-[28px] w-[26px] rounded-[5px] items-center justify-center text-[#475569] cursor-default"
          >
            <svg viewBox="0 0 20 20" className="w-[15px] h-[15px]" fill="none">
              <path d="M12.5 6.5L16 10L12.5 13.5M15.5 10H7.5C5.3 10 3.8 11.4 3.8 13.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Right Toolbar Controls (Multi-Chart Layout Switcher, Save, Gear, Camera) */}
        <div className="hidden sm:flex items-center gap-[8px] text-[#cbd5e1]">
          {/* Multi-Chart Split Layout Picker (Matches sec_119.jpg!) */}
          <div className="relative" ref={layoutRef}>
            <button
              type="button"
              title="Select Multi-Chart Layout"
              aria-label="Select Layout"
              onClick={() => setLayoutMenuOpen((o) => !o)}
              className={`h-[28px] w-[28px] rounded-[5px] flex items-center justify-center cursor-pointer transition-colors ${
                layoutMenuOpen || layoutMode !== '1'
                  ? 'bg-[#253048] text-white'
                  : 'hover:bg-[#1a2235] hover:text-white'
              }`}
            >
              <svg viewBox="0 0 20 20" className="w-[16px] h-[16px]" fill="none">
                <rect x="3.5" y="4.2" width="13" height="11.6" rx="1.6" stroke="currentColor" strokeWidth="1.4" />
                {layoutMode === '2v' && <path d="M10 4.2V15.8" stroke="currentColor" strokeWidth="1.4" />}
                {layoutMode === '2h' && <path d="M3.5 10H16.5" stroke="currentColor" strokeWidth="1.4" />}
                {layoutMode === '4' && <path d="M10 4.2V15.8M3.5 10H16.5" stroke="currentColor" strokeWidth="1.3" />}
              </svg>
            </button>

            {layoutMenuOpen && (
              <div className="absolute right-0 top-[34px] w-[262px] rounded-[12px] bg-[#1e222d] border border-white/10 shadow-2xl p-[12px] z-50 text-[12px]">
                <div className="space-y-[8px] pb-[10px] border-b border-white/[0.08]">
                  {/* Row 1: Single */}
                  <div className="flex items-center gap-[10px]">
                    <span className="w-[12px] text-[#8e9bb0] text-[11px]">1</span>
                    <button
                      type="button"
                      onClick={() => {
                        setLayoutMode('1');
                        setLayoutMenuOpen(false);
                      }}
                      className={`w-[28px] h-[24px] rounded-[5px] flex items-center justify-center cursor-pointer ${
                        layoutMode === '1' ? 'bg-white text-[#0f172a]' : 'hover:bg-white/10 text-[#cbd5e1]'
                      }`}
                    >
                      <svg viewBox="0 0 18 14" className="w-[16px] h-[13px]" fill="none">
                        <rect x="1.5" y="1.5" width="15" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </button>
                  </div>

                  {/* Row 2: 2-Pane Vertical & Horizontal */}
                  <div className="flex items-center gap-[10px]">
                    <span className="w-[12px] text-[#8e9bb0] text-[11px]">2</span>
                    <button
                      type="button"
                      title="2 Panes Side-by-Side"
                      onClick={() => {
                        setLayoutMode('2v');
                        setLayoutMenuOpen(false);
                      }}
                      className={`w-[28px] h-[24px] rounded-[5px] flex items-center justify-center cursor-pointer ${
                        layoutMode === '2v' ? 'bg-white text-[#0f172a]' : 'hover:bg-white/10 text-[#cbd5e1]'
                      }`}
                    >
                      <svg viewBox="0 0 18 14" className="w-[16px] h-[13px]" fill="none">
                        <rect x="1.5" y="1.5" width="15" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M9 1.5V12.5" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      title="2 Panes Stacked"
                      onClick={() => {
                        setLayoutMode('2h');
                        setLayoutMenuOpen(false);
                      }}
                      className={`w-[28px] h-[24px] rounded-[5px] flex items-center justify-center cursor-pointer ${
                        layoutMode === '2h' ? 'bg-white text-[#0f172a]' : 'hover:bg-white/10 text-[#cbd5e1]'
                      }`}
                    >
                      <svg viewBox="0 0 18 14" className="w-[16px] h-[13px]" fill="none">
                        <rect x="1.5" y="1.5" width="15" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M1.5 7H16.5" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </button>
                  </div>

                  {/* Row 4: 4-Pane Quad Grid */}
                  <div className="flex items-center gap-[10px]">
                    <span className="w-[12px] text-[#8e9bb0] text-[11px]">4</span>
                    <button
                      type="button"
                      title="4 Panes Grid"
                      onClick={() => {
                        setLayoutMode('4');
                        setLayoutMenuOpen(false);
                      }}
                      className={`w-[28px] h-[24px] rounded-[5px] flex items-center justify-center cursor-pointer ${
                        layoutMode === '4' ? 'bg-white text-[#0f172a]' : 'hover:bg-white/10 text-[#cbd5e1]'
                      }`}
                    >
                      <svg viewBox="0 0 18 14" className="w-[16px] h-[13px]" fill="none">
                        <rect x="1.5" y="1.5" width="15" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                        <path d="M9 1.5V12.5M1.5 7H16.5" stroke="currentColor" strokeWidth="1.4" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* SYNC IN LAYOUT toggles (Matches sec_119.jpg) */}
                <div className="pt-[10px] space-y-[8px]">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#8e9bb0]">
                    Sync in layout
                  </div>
                  {(
                    [
                      ['symbol', 'Symbol'],
                      ['interval', 'Interval'],
                      ['crosshair', 'Crosshair'],
                      ['time', 'Time'],
                      ['dateRange', 'Date range'],
                    ] as const
                  ).map(([key, label]) => {
                    const checked = syncOpts[key];
                    return (
                      <div key={key} className="flex items-center justify-between">
                        <span className="text-[12px] text-[#e2e8f0]">{label}</span>
                        <button
                          type="button"
                          onClick={() => setSyncOpts((prev) => ({ ...prev, [key]: !prev[key] }))}
                          className={`relative w-[32px] h-[18px] rounded-full transition-colors cursor-pointer ${
                            checked ? 'bg-white' : 'bg-[#363c4e]'
                          }`}
                        >
                          <span
                            className={`absolute top-[2px] left-[2px] w-[14px] h-[14px] rounded-full transition-transform ${
                              checked ? 'translate-x-[14px] bg-[#0f172a]' : 'bg-[#94a3b8]'
                            }`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Save Layout */}
          <button
            type="button"
            onClick={() => onToast?.(`Saved chart layout for ${instrument.chartTitle}`)}
            className="h-[30px] px-[8px] rounded-[5px] hover:bg-[#1a2235] flex items-center gap-[5px] cursor-pointer"
          >
            <div className="flex flex-col items-center leading-none">
              <span className="text-[12px] font-medium text-[#e2e8f0]">Save</span>
              <span className="text-[9.5px] font-medium text-[#2e90fa] mt-[1px]">Save</span>
            </div>
            <svg viewBox="0 0 12 12" className="w-[10px] h-[10px] text-[#94a3b8]" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <span className="h-[18px] w-[1px] bg-[#1d263a]" />

          {/* Settings Gear */}
          <button
            type="button"
            title="Chart Settings"
            onClick={() => onToast?.('Chart theme: XM Dark (#101729) · Live Feed Active')}
            className="h-[28px] w-[28px] rounded-[5px] hover:bg-[#1a2235] flex items-center justify-center hover:text-white cursor-pointer"
          >
            <svg viewBox="0 0 20 20" className="w-[16px] h-[16px]" fill="none">
              <path d="M10 3.2L15.8 6.6V13.4L10 16.8L4.2 13.4V6.6L10 3.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              <circle cx="10" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>

          {/* Camera Snapshot */}
          <button
            type="button"
            title="Take a Snapshot"
            onClick={() => onToast?.(`Chart snapshot captured for ${instrument.chartTitle}`)}
            className="h-[28px] w-[28px] rounded-[5px] hover:bg-[#1a2235] flex items-center justify-center hover:text-white cursor-pointer"
          >
            <svg viewBox="0 0 20 20" className="w-[16px] h-[16px]" fill="none">
              <path d="M3.5 7.2C3.5 6.3 4.2 5.6 5.1 5.6H6.9L8.1 4.1H11.9L13.1 5.6H14.9C15.8 5.6 16.5 6.3 16.5 7.2V14.4C16.5 15.3 15.8 16 14.9 16H5.1C4.2 16 3.5 15.3 3.5 14.4V7.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              <circle cx="10" cy="10.7" r="2.5" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        </div>
      </div>

      {/* === 2. MAIN WORKSPACE: LEFT 52px DRAWING RAIL + MULTI-PANE LIGHTWEIGHT-CHARTS === */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Left Drawing Tools Rail (Exact 52px matching live XM step_300.json!) */}
        <div className="hidden sm:flex w-[52px] shrink-0 border-r border-[#1d263a] bg-[#101729] py-[6px] flex-col items-center justify-between text-[#8e9bb0] overflow-y-auto no-scrollbar">
          {DRAWING_TOOLS.map((tool, idx) => {
            const prevGroup = idx > 0 ? DRAWING_TOOLS[idx - 1].group : tool.group;
            const isActive =
              tool.id === 'hide' ? hideDrawings : activeTool === tool.id;
            return (
              <React.Fragment key={tool.id}>
                {idx > 0 && tool.group !== prevGroup && (
                  <div className="w-[24px] h-[1px] bg-[#1d263a] my-[2px] shrink-0" />
                )}
                <button
                  type="button"
                  title={tool.label}
                  aria-label={tool.label}
                  onClick={() => {
                    if (tool.id === 'trash') {
                      setDrawClearSeq((s) => s + 1);
                      setActiveTool('crosshair');
                      onToast?.('Removed all chart drawings');
                      return;
                    }
                    if (tool.id === 'hide') {
                      setHideDrawings((h) => !h);
                      return;
                    }
                    setActiveTool(tool.id);
                    if (tool.id === 'trendline' || tool.id === 'fib') {
                      onToast?.('Click anywhere on the chart to place a price level');
                    }
                  }}
                  className={`w-[34px] h-[30px] rounded-[6px] flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                    isActive
                      ? 'text-[#2e90fa] bg-[#19243b]'
                      : 'text-[#8e9bb0] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {tool.icon}
                </button>
              </React.Fragment>
            );
          })}
        </div>

        {/* Multi-Pane Chart Grid (1, 2v, 2h, or 4 live panes) */}
        <div className={`flex-1 min-w-0 min-h-0 grid ${paneGridClass} bg-[#101729]`}>
          {Array.from({ length: paneCount }).map((_, idx) => (
            <LiveChartPane
              key={`${layoutMode}-${idx}`}
              paneIndex={idx}
              isActivePane={activePaneIdx === idx}
              showActiveRing={paneCount > 1}
              onActivate={() => setActivePaneIdx(idx)}
              instrument={instrument}
              timeframe={timeframe}
              chartStyle={chartStyle}
              activeIndicators={activeIndicators}
              scaleMode={scaleMode}
              autoScale={autoScale}
              activeTool={activeTool}
              hideDrawings={hideDrawings}
              drawClearSeq={drawClearSeq}
              positionOverlay={idx === 0 ? positionOverlay : undefined}
              bars={bars}
              showQuickOverlay={showQuickOverlay}
              onQuickOrder={handleQuickOrder}
            />
          ))}
        </div>
      </div>

      {/* === 3. SEAMLESS #101729 BOTTOM 38px RANGE & CLOCK BAR === */}
      <div className="h-[38px] shrink-0 border-t border-[#1d263a] px-[14px] flex items-center justify-between text-[12px] text-[#cbd5e1] bg-[#101729]">
        <div className="flex items-center gap-[12px]">
          {RANGE_BUTTONS.map((r) => (
            <button
              key={r.label}
              type="button"
              onClick={() => {
                setActiveRange(r.label);
                setTimeframe(r.mapTf);
              }}
              className={`cursor-pointer transition-colors ${
                activeRange === r.label
                  ? 'text-white font-semibold'
                  : 'text-[#94a3b8] hover:text-white'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-[12px] tabular-nums">
          <span className="hidden md:inline text-[#cbd5e1]">{clockText}</span>
          <span className="hidden md:block h-[14px] w-[1px] bg-[#1d263a]" />
          <button
            type="button"
            onClick={() => setScaleMode((m) => (m === 'percent' ? 'normal' : 'percent'))}
            className={`cursor-pointer transition-colors ${
              scaleMode === 'percent' ? 'text-[#2e90fa] font-semibold' : 'text-[#94a3b8] hover:text-white'
            }`}
          >
            %
          </button>
          <button
            type="button"
            onClick={() => setScaleMode((m) => (m === 'log' ? 'normal' : 'log'))}
            className={`cursor-pointer transition-colors ${
              scaleMode === 'log' ? 'text-[#2e90fa] font-semibold' : 'text-[#94a3b8] hover:text-white'
            }`}
          >
            log
          </button>
          <button
            type="button"
            onClick={() => setAutoScale((a) => !a)}
            className={`cursor-pointer transition-colors ${
              autoScale ? 'text-[#2e90fa] font-medium' : 'text-[#94a3b8] hover:text-white'
            }`}
          >
            auto
          </button>
        </div>
      </div>

      {/* === 4. SEARCHABLE fx INDICATORS MODAL (Matches sec_105.jpg) === */}
      {indicatorsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Indicators"
          onClick={() => setIndicatorsModalOpen(false)}
          className="absolute inset-0 z-40 flex items-center justify-center bg-black/50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] rounded-[12px] bg-[#1e222d] border border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="h-[44px] px-[14px] flex items-center justify-between border-b border-white/[0.08]">
              <span className="text-[14px] font-semibold text-white">Indicators</span>
              <button
                type="button"
                onClick={() => setIndicatorsModalOpen(false)}
                className="text-[#94a3b8] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-[10px] border-b border-white/[0.06]">
              <input
                type="text"
                autoFocus
                value={indicatorQuery}
                onChange={(e) => setIndicatorQuery(e.target.value)}
                placeholder="Search indicators..."
                className="w-full h-[34px] rounded-[8px] bg-[#131722] border border-white/10 focus:border-[#2e90fa] px-[10px] text-[12.5px] text-white placeholder-[#64758b] outline-none"
              />
            </div>
            <div className="max-h-[260px] overflow-y-auto xm-scroll-container divide-y divide-white/[0.05]">
              {filteredIndicators.map((ind) => {
                const enabled = activeIndicators.includes(ind.id);
                return (
                  <button
                    key={ind.id}
                    type="button"
                    onClick={() => toggleIndicator(ind.id)}
                    className={`w-full px-[14px] py-[10px] flex items-center justify-between text-left transition-colors cursor-pointer ${
                      enabled ? 'bg-[#2e90fa]/15 text-white' : 'text-[#cbd5e1] hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center gap-[8px]">
                      <span
                        className="w-[8px] h-[8px] rounded-full shrink-0"
                        style={{ backgroundColor: ind.color }}
                      />
                      <span className="text-[12.5px] font-medium">{ind.name}</span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#60a5fa]">
                      {enabled ? 'Active ✓' : '+ Add'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
