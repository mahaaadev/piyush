import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  formatPrice,
  getTimeframeTvCode,
  type MarketInstrument,
  type OhlcCandle,
  type Timeframe,
} from '../data/marketsData';

export interface TradingViewCandlesProps {
  instrument: MarketInstrument;
  timeframe: Timeframe;
  candles: OhlcCandle[];
  chartStyle?: 'candles' | 'hollow' | 'line';
  showIndicators?: boolean;
  scaleMode?: 'normal' | 'percent' | 'log';
  autoScale?: boolean;
}

function computeNiceStep(range: number, targetTicks: number): number {
  if (range <= 0 || !Number.isFinite(range)) return 1;
  const rough = range / Math.max(1, targetTicks);
  const exp = Math.floor(Math.log10(rough));
  const pow = Math.pow(10, exp);
  const frac = rough / pow;
  let nice = 1;
  if (frac <= 1.2) nice = 1;
  else if (frac <= 2.4) nice = 2;
  else if (frac <= 3.5) nice = 2.5;
  else if (frac <= 6.5) nice = 5;
  else nice = 10;
  return nice * pow;
}

function computeEma(values: number[], period: number): number[] {
  if (values.length === 0) return [];
  const k = 2 / (period + 1);
  const out: number[] = [values[0]];
  for (let i = 1; i < values.length; i++) {
    out.push(values[i] * k + out[i - 1] * (1 - k));
  }
  return out;
}

function computeSma(values: number[], period: number): (number | null)[] {
  const out: (number | null)[] = [];
  let sum = 0;
  for (let i = 0; i < values.length; i++) {
    sum += values[i];
    if (i >= period) sum -= values[i - period];
    out.push(i >= period - 1 ? sum / period : null);
  }
  return out;
}

export const TradingViewCandles: React.FC<TradingViewCandlesProps> = ({
  instrument,
  timeframe,
  candles,
  chartStyle = 'candles',
  showIndicators = false,
  scaleMode = 'normal',
  autoScale = true,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [size, setSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [hover, setHover] = useState<{ x: number; y: number; index: number } | null>(null);

  const ema12 = useMemo(() => computeEma(candles.map((c) => c.close), 12), [candles]);
  const sma26 = useMemo(() => computeSma(candles.map((c) => c.close), 26), [candles]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.floor(rect.width);
      const h = Math.floor(rect.height);
      setSize((prev) => (prev.width === w && prev.height === h ? prev : { width: w, height: h }));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const yAxisW = size.width < 460 ? 60 : 74;
  const xAxisH = 26;
  const plotW = Math.max(0, size.width - yAxisW);
  const plotH = Math.max(0, size.height - xAxisH);

  // Compute price domain with clean vertical padding so candles fill the pane with balanced TradingView headroom
  const bounds = useMemo(() => {
    if (candles.length === 0) {
      return { minP: 0, maxP: 1, basePrice: 1 };
    }
    let minVal = Infinity;
    let maxVal = -Infinity;
    for (const c of candles) {
      if (c.low < minVal) minVal = c.low;
      if (c.high > maxVal) maxVal = c.high;
    }
    const span = Math.max(maxVal - minVal, Math.abs(maxVal) * 0.001, 1e-5);
    const padTop = autoScale ? span * 0.14 : span * 0.25;
    const padBot = autoScale ? span * 0.16 : span * 0.25;
    return {
      minP: minVal - padBot,
      maxP: maxVal + padTop,
      basePrice: candles[0].open,
    };
  }, [candles, autoScale]);

  const rightBreath = Math.max(46, Math.min(82, plotW * 0.11));
  const drawW = Math.max(20, plotW - rightBreath - 4);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || size.width <= 0 || size.height <= 0 || candles.length === 0) return;

    const dpr = Math.max(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size.width * dpr);
    canvas.height = Math.round(size.height * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Background fill (#101729 exact XM TradingView dark slate)
    ctx.fillStyle = '#101729';
    ctx.fillRect(0, 0, size.width, size.height);

    const { minP, maxP, basePrice } = bounds;
    const logMin = Math.log(Math.max(minP, 1e-6));
    const logMax = Math.log(Math.max(maxP, 1e-5));

    const priceToY = (price: number): number => {
      if (scaleMode === 'log') {
        const lp = Math.log(Math.max(price, 1e-6));
        const ratio = (lp - logMin) / Math.max(logMax - logMin, 1e-9);
        return plotH - ratio * plotH;
      }
      const ratio = (price - minP) / Math.max(maxP - minP, 1e-9);
      return plotH - ratio * plotH;
    };

    const yToPrice = (y: number): number => {
      const ratio = (plotH - y) / Math.max(plotH, 1);
      if (scaleMode === 'log') {
        return Math.exp(logMin + ratio * (logMax - logMin));
      }
      return minP + ratio * (maxP - minP);
    };

    const count = candles.length;
    const slotW = drawW / count;
    const indexToX = (idx: number) => 4 + (idx + 0.5) * slotW;

    // 2. Horizontal price gridlines & right Y-axis labels
    const targetYTicks = Math.max(6, Math.min(16, Math.floor(plotH / 38)));
    const step = computeNiceStep(maxP - minP, targetYTicks);
    const firstTick = Math.ceil(minP / step) * step;

    ctx.lineWidth = 1;
    ctx.font = '400 11px Poppins, -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textBaseline = 'middle';

    const priceTicks: number[] = [];
    for (let p = firstTick; p <= maxP + step * 0.001; p += step) {
      priceTicks.push(p);
    }

    for (const p of priceTicks) {
      const y = Math.floor(priceToY(p)) + 0.5;
      if (y < 6 || y > plotH - 6) continue;

      // Gridline across plot area
      ctx.strokeStyle = '#182236';
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(plotW, y);
      ctx.stroke();

      // Price label in right Y-axis
      ctx.fillStyle = '#8e9bb0';
      ctx.textAlign = 'left';
      const labelText =
        scaleMode === 'percent'
          ? `${(((p - basePrice) / Math.max(basePrice, 1e-6)) * 100).toFixed(2)}%`
          : formatPrice(p, instrument.decimals);
      ctx.fillText(labelText, plotW + 8, y);
    }

    // 3. Vertical time gridlines & bottom X-axis labels
    const minTickGapPx = 78;
    const stepIndices = Math.max(1, Math.ceil(minTickGapPx / Math.max(slotW, 1)));
    const tickIndices: number[] = [];
    // Prefer round 15-min marks on 1m timeframe (21:30, 21:45, 22:00, 22:15, 22:30, 22:45)
    if (timeframe === '1m') {
      for (let i = 0; i < count; i++) {
        const mins = new Date(candles[i].timestampMs).getUTCMinutes();
        if (mins % 15 === 0) {
          const x = indexToX(i);
          if (x > 26 && x < plotW - 18) {
            tickIndices.push(i);
          }
        }
      }
    }
    if (tickIndices.length < 3) {
      tickIndices.length = 0;
      for (let i = Math.floor(stepIndices * 0.6); i < count; i += stepIndices) {
        tickIndices.push(i);
      }
    }

    for (const idx of tickIndices) {
      const c = candles[idx];
      const x = Math.floor(indexToX(idx)) + 0.5;
      if (x < 10 || x > plotW - 4) continue;

      ctx.strokeStyle = '#182236';
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, plotH);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.font = c.isMajorTick
        ? '600 11px Poppins, -apple-system, BlinkMacSystemFont, sans-serif'
        : '400 11px Poppins, -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = c.isMajorTick ? '#e2e8f0' : '#8e9bb0';
      ctx.fillText(c.time, x, plotH + xAxisH / 2 + 0.5);
    }

    // 4. Axis separator borders
    ctx.strokeStyle = '#1d273c';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(Math.floor(plotW) + 0.5, 0);
    ctx.lineTo(Math.floor(plotW) + 0.5, size.height);
    ctx.moveTo(0, Math.floor(plotH) + 0.5);
    ctx.lineTo(size.width, Math.floor(plotH) + 0.5);
    ctx.stroke();

    // 5. Clip plot area before drawing price action
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, plotW, plotH);
    ctx.clip();

    if (chartStyle === 'line') {
      // Smooth line + gradient fill mode
      const grad = ctx.createLinearGradient(0, 0, 0, plotH);
      grad.addColorStop(0, 'rgba(41, 98, 255, 0.28)');
      grad.addColorStop(1, 'rgba(41, 98, 255, 0.0)');

      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const x = indexToX(i);
        const y = priceToY(candles[i].close);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = '#2962ff';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.lineTo(indexToX(count - 1), plotH);
      ctx.lineTo(indexToX(0), plotH);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    } else {
      // Authentic TradingView OHLC Candlesticks (#089981 bullish, #f23645 bearish)
      const bodyW = Math.max(2, Math.min(8, Math.floor(slotW * 0.68)));
      const halfBody = bodyW / 2;

      for (let i = 0; i < count; i++) {
        const c = candles[i];
        const isBull = c.close >= c.open;
        const color = isBull ? '#089981' : '#f23645';

        const cx = Math.floor(indexToX(i)) + 0.5;
        const yHigh = priceToY(c.high);
        const yLow = priceToY(c.low);
        const yOpen = priceToY(c.open);
        const yClose = priceToY(c.close);

        // Wick
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, yHigh);
        ctx.lineTo(cx, yLow);
        ctx.stroke();

        // Body
        const top = Math.min(yOpen, yClose);
        const height = Math.max(1.2, Math.abs(yClose - yOpen));
        const left = Math.round(cx - halfBody);

        if (chartStyle === 'hollow' && isBull) {
          ctx.fillStyle = '#101729';
          ctx.fillRect(left, top, bodyW, height);
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.1;
          ctx.strokeRect(left + 0.5, top + 0.5, Math.max(1, bodyW - 1), Math.max(1, height - 1));
        } else {
          ctx.fillStyle = color;
          ctx.fillRect(left, top, bodyW, height);
        }
      }
    }

    // 6. Optional EMA(12) + SMA(26) technical indicator overlays
    if (showIndicators) {
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = '#3b82f6';
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const x = indexToX(i);
        const y = priceToY(ema12[i]);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = '#f59e0b';
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < count; i++) {
        const v = sma26[i];
        if (v === null) continue;
        const x = indexToX(i);
        const y = priceToY(v);
        if (!started) {
          ctx.moveTo(x, y);
          started = true;
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }

    // 7. Dotted horizontal current price line
    const lastCandle = candles[count - 1];
    const lastY = Math.floor(priceToY(lastCandle.close)) + 0.5;
    ctx.save();
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.58)';
    ctx.lineWidth = 1;
    ctx.setLineDash([1.5, 2.5]);
    ctx.beginPath();
    ctx.moveTo(0, lastY);
    ctx.lineTo(plotW, lastY);
    ctx.stroke();
    ctx.restore();

    // 8. Interactive crosshair inside plot area
    if (hover && hover.x >= 0 && hover.x <= plotW && hover.y >= 0 && hover.y <= plotH) {
      const snapX = Math.floor(indexToX(hover.index)) + 0.5;
      const curY = Math.floor(hover.y) + 0.5;
      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.48)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(snapX, 0);
      ctx.lineTo(snapX, plotH);
      ctx.moveTo(0, curY);
      ctx.lineTo(plotW, curY);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore(); // End plot area clip

    // 9. Crisp white current price pill on right Y-axis (black bold text on #ffffff!)
    const pillH = 20;
    const pillY = Math.max(2, Math.min(plotH - pillH - 2, lastY - pillH / 2));
    const pillX = plotW + 1;
    const pillW = yAxisW - 4;
    const currentPriceLabel =
      scaleMode === 'percent'
        ? `${(((lastCandle.close - basePrice) / Math.max(basePrice, 1e-6)) * 100).toFixed(2)}%`
        : formatPrice(lastCandle.close, instrument.decimals);

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 3);
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.font = '600 11px Poppins, -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(currentPriceLabel, pillX + 6, pillY + pillH / 2 + 0.5);

    // 10. Hover crosshair axis pills (Y price & X time)
    if (hover && hover.x >= 0 && hover.x <= plotW && hover.y >= 0 && hover.y <= plotH) {
      const hoverPrice = yToPrice(hover.y);
      const hpLabel =
        scaleMode === 'percent'
          ? `${(((hoverPrice - basePrice) / Math.max(basePrice, 1e-6)) * 100).toFixed(2)}%`
          : formatPrice(hoverPrice, instrument.decimals);
      const hPillY = Math.max(2, Math.min(plotH - pillH - 2, hover.y - pillH / 2));

      ctx.fillStyle = '#2b364d';
      ctx.beginPath();
      ctx.roundRect(pillX, hPillY, pillW, pillH, 3);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = '500 11px Poppins, -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(hpLabel, pillX + 6, hPillY + pillH / 2 + 0.5);

      const hc = candles[hover.index];
      if (hc) {
        const snapX = indexToX(hover.index);
        const tw = 52;
        const tx = Math.max(2, Math.min(plotW - tw - 2, snapX - tw / 2));
        ctx.fillStyle = '#2b364d';
        ctx.beginPath();
        ctx.roundRect(tx, plotH + 3, tw, xAxisH - 6, 3);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.fillText(hc.time, tx + tw / 2, plotH + xAxisH / 2 + 0.5);
      }
    }
  }, [size, candles, bounds, instrument.decimals, timeframe, chartStyle, showIndicators, scaleMode, ema12, sma26, hover, plotW, plotH, yAxisW, drawW]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x < 0 || x > plotW || y < 0 || y > plotH || candles.length === 0) {
      setHover(null);
      return;
    }
    const slotW = drawW / candles.length;
    const rawIdx = Math.floor((x - 4) / Math.max(slotW, 1));
    const clampedIdx = Math.max(0, Math.min(candles.length - 1, rawIdx));
    setHover({ x, y, index: clampedIdx });
  };

  const activeCandle =
    hover !== null && candles[hover.index]
      ? candles[hover.index]
      : candles[candles.length - 1];

  const ohlcDelta = activeCandle ? activeCandle.close - activeCandle.open : 0;
  const ohlcPct =
    activeCandle && activeCandle.open !== 0
      ? (ohlcDelta / activeCandle.open) * 100
      : 0;
  const isCandleBull = ohlcDelta >= 0;
  const ohlcColorClass = isCandleBull ? 'text-[#089981]' : 'text-[#f23645]';
  const deltaSign = ohlcDelta >= 0 ? '+' : '';
  const tvCode = getTimeframeTvCode(timeframe);

  return (
    <div
      ref={containerRef}
      className="relative flex-1 min-w-0 h-full bg-[#101729] select-none overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHover(null)}
        className="block w-full h-full cursor-crosshair"
      />

      {/* Top-Left TradingView OHLC Legend Bar */}
      {activeCandle && (
        <div className="pointer-events-none absolute top-[8px] left-[10px] right-[80px] flex flex-col gap-[2px] leading-tight z-10">
          <div className="flex items-center flex-wrap gap-x-[8px] gap-y-[2px]">
            <span className="text-[12.5px] font-medium text-[#e2e8f0] tracking-[-0.01em]">
              {instrument.chartTitle} <span className="text-[#8e9bb0]">·</span> {tvCode}
            </span>
          </div>
          <div className="flex items-center flex-wrap gap-x-[6px] gap-y-[1px] text-[11px] tabular-nums">
            <span>
              <span className="text-[#8e9bb0] mr-[2px]">O</span>
              <span className={ohlcColorClass}>
                {formatPrice(activeCandle.open, instrument.decimals)}
              </span>
            </span>
            <span>
              <span className="text-[#8e9bb0] mr-[2px]">H</span>
              <span className={ohlcColorClass}>
                {formatPrice(activeCandle.high, instrument.decimals)}
              </span>
            </span>
            <span>
              <span className="text-[#8e9bb0] mr-[2px]">L</span>
              <span className={ohlcColorClass}>
                {formatPrice(activeCandle.low, instrument.decimals)}
              </span>
            </span>
            <span>
              <span className="text-[#8e9bb0] mr-[2px]">C</span>
              <span className={ohlcColorClass}>
                {formatPrice(activeCandle.close, instrument.decimals)}
              </span>
            </span>
            <span className={ohlcColorClass}>
              {deltaSign}
              {formatPrice(ohlcDelta, instrument.decimals)} ({deltaSign}
              {ohlcPct.toFixed(2)}%)
            </span>
          </div>
          {showIndicators && (
            <div className="flex items-center gap-[10px] text-[10.5px] tabular-nums mt-[1px]">
              <span className="text-[#3b82f6]">
                EMA 12{' '}
                {formatPrice(
                  ema12[hover?.index ?? candles.length - 1] ?? activeCandle.close,
                  instrument.decimals
                )}
              </span>
              {sma26[hover?.index ?? candles.length - 1] !== null && (
                <span className="text-[#f59e0b]">
                  SMA 26{' '}
                  {formatPrice(
                    sma26[hover?.index ?? candles.length - 1] as number,
                    instrument.decimals
                  )}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* Bottom-Left Circular Dark TradingView TV Badge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10px] bottom-[34px] w-[28px] h-[28px] rounded-full bg-[#1a2235]/95 border border-white/[0.06] flex items-center justify-center shadow-sm"
      >
        <svg viewBox="0 0 28 16" className="w-[17px] h-[10px]" fill="none">
          <path d="M2 3H11.5V6H8.2V13.5H5V6H2V3Z" fill="#ffffff" />
          <circle cx="13.5" cy="5.2" r="2.1" fill="#ffffff" />
          <path d="M16.5 13.5L21 3H24.6L20.1 13.5H16.5Z" fill="#ffffff" />
        </svg>
      </div>

      {/* Bottom-Right Axis Corner Settings Hexagon Icon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 flex items-center justify-center text-[#8e9bb0]"
        style={{ width: yAxisW, height: xAxisH }}
      >
        <svg viewBox="0 0 18 18" className="w-[13px] h-[13px]" fill="none">
          <path
            d="M9 2.6L14.5 5.8V12.2L9 15.4L3.5 12.2V5.8L9 2.6Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="9" cy="9" r="2.1" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </div>
    </div>
  );
};
