import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  MARKET_INSTRUMENTS,
  formatPrice,
  type MarketInstrument,
} from '../data/marketsData';

export interface LiveQuotePatch {
  bid: number;
  ask: number;
  changePercent?: number;
  high24h?: number;
  low24h?: number;
  hourChangeAbs?: number;
  hourChangePct?: number;
  source: 'binance-ws' | 'binance-rest' | 'yahoo' | 'micro-tick';
  updatedAt: number;
}

export type TickDirection = 'up' | 'down';

interface LiveMarketFeedContextValue {
  instruments: MarketInstrument[];
  getInstrument: (symbolOrId: string) => MarketInstrument;
  tickDirections: Record<string, TickDirection>;
  isLiveConnected: boolean;
  isInstrumentSynced: (id: string) => boolean;
  syncCandleClose: (id: string, closePrice: number) => void;
  lastUpdatedAt: number | null;
}

const LiveMarketFeedContext = createContext<LiveMarketFeedContextValue | null>(null);

// Pure crypto symbols streamed sub-second via Binance WS (GOLD uses Yahoo GC=F to stay 100% aligned with Gold candles!)
export const BINANCE_SYMBOL_BY_ID: Record<string, string> = {
  btcusd: 'BTCUSDT',
  ethusd: 'ETHUSDT',
  solusd: 'SOLUSDT',
  fetusd: 'FETUSDT',
  lrcusd: 'LRCUSDT',
  sandusd: 'SANDUSDT',
  zecusd: 'ZECUSDT',
  atomusd: 'ATOMUSDT',
};

const BINANCE_TO_ID: Record<string, string> = Object.fromEntries(
  Object.entries(BINANCE_SYMBOL_BY_ID).map(([id, sym]) => [sym, id])
);

const BINANCE_STREAMS = Object.keys(BINANCE_TO_ID)
  .flatMap((sym) => {
    const lower = sym.toLowerCase();
    return [`${lower}@bookTicker`, `${lower}@miniTicker`];
  })
  .join('/');

function formatSignedDelta(val: number, decimals: number): string {
  const abs = formatPrice(Math.abs(val), decimals);
  return val >= 0 ? `+${abs}` : `-${abs}`;
}

function formatPctLabel(pct: number): string {
  const sign = pct >= 0 ? '+' : '';
  return `${sign}${pct.toFixed(2)}%`;
}

interface SpreadSpec {
  standard: [number, number];
  ultraLow: [number, number];
  step: number;
  fixed?: boolean;
}

// Exact live my.xm.com variable & fixed spread ranges (in quote price units)
const SPREAD_SPECS: Record<string, SpreadSpec> = {
  'gold-i': { standard: [0.46, 0.56], ultraLow: [0.17, 0.25], step: 0.01 },
  'silver-i': { standard: [0.035, 0.055], ultraLow: [0.018, 0.032], step: 0.002 },
  eurusd: { standard: [0.00016, 0.00021], ultraLow: [0.00008, 0.00012], step: 0.00001 },
  gbpusd: { standard: [0.00019, 0.00026], ultraLow: [0.0001, 0.00015], step: 0.00001 },
  usdjpy: { standard: [0.02, 0.026], ultraLow: [0.01, 0.015], step: 0.001 },
  gbpjpy: { standard: [0.028, 0.038], ultraLow: [0.016, 0.024], step: 0.001 },
  usdzar: { standard: [0.028, 0.042], ultraLow: [0.018, 0.03], step: 0.001 },
  usdmxn: { standard: [0.016, 0.024], ultraLow: [0.01, 0.016], step: 0.001 },
  btcusd: { standard: [15, 15], ultraLow: [10, 10], step: 1, fixed: true },
  ethusd: { standard: [1.8, 2.6], ultraLow: [1.0, 1.5], step: 0.1 },
  solusd: { standard: [0.35, 0.55], ultraLow: [0.2, 0.35], step: 0.02 },
  oilcash: { standard: [0.05, 0.08], ultraLow: [0.03, 0.05], step: 0.01 },
  brentcash: { standard: [0.05, 0.08], ultraLow: [0.03, 0.05], step: 0.01 },
  us100cash: { standard: [2.2, 3.4], ultraLow: [1.4, 2.2], step: 0.1 },
  us30cash: { standard: [3.0, 4.8], ultraLow: [1.8, 3.0], step: 0.1 },
  us500cash: { standard: [0.6, 1.0], ultraLow: [0.4, 0.7], step: 0.05 },
  jp225cash: { standard: [10, 16], ultraLow: [7, 12], step: 1 },
  ger40cash: { standard: [1.8, 3.0], ultraLow: [1.1, 2.0], step: 0.1 },
};

function getInstrumentSpread(base: MarketInstrument): number {
  const spec = SPREAD_SPECS[base.id];
  if (spec) {
    const mid = (spec.standard[0] + spec.standard[1]) / 2;
    return Number(mid.toFixed(base.decimals));
  }
  const diff = base.ask - base.bid;
  if (diff > 0) return diff;
  return Math.pow(10, -base.decimals) * 2;
}

/** Exact live XM spread badge formatter:
 *  - 5-decimal Forex -> pips ((ask - bid) * 10_000), 1 decimal, trailing .0 stripped ("0.9", "1", "1.1", "1.8")
 *  - 3-decimal JPY Forex -> pips ((ask - bid) * 100), 1 decimal, trailing .0 stripped ("1", "1.2", "1.4")
 *  - Metals / Crypto / Indices / Commodities / Stocks -> exact (ask - bid) quote diff, trailing zeros stripped ("0.18", "0.49", "10")
 */
export function formatSpreadBadge(
  bid: number,
  ask: number,
  decimals: number,
  _id?: string,
  category?: MarketInstrument['category']
): string {
  const diff = Math.max(0, ask - bid);
  if (category === 'Forex') {
    if (decimals >= 4) {
      return String(Number((diff * 10_000).toFixed(1)));
    }
    if (decimals === 3) {
      return String(Number((diff * 100).toFixed(1)));
    }
  }
  const rounded = Number(diff.toFixed(Math.min(decimals, 3)));
  return String(rounded);
}

/** Recomputes account-aware live Ask & Spread (Standard vs Ultra Low Standard) while preserving exact tick-by-tick variance */
export function applyAccountSpread(
  instrument: MarketInstrument,
  account?: { accountType?: 'Real' | 'Demo'; platform?: string }
): MarketInstrument {
  const isUltraLow = Boolean(account?.platform && /ultra\s*low/i.test(account.platform));
  const spec = SPREAD_SPECS[instrument.id];
  if (!spec) {
    return {
      ...instrument,
      spreadInt: formatSpreadBadge(
        instrument.bid,
        instrument.ask,
        instrument.decimals,
        instrument.id,
        instrument.category
      ),
    };
  }

  const [stdMin, stdMax] = spec.standard;
  const [ulMin, ulMax] = spec.ultraLow;
  const currentStdSpread = Math.max(0, instrument.ask - instrument.bid);

  let targetSpread: number;
  if (spec.fixed) {
    targetSpread = isUltraLow ? ulMin : stdMin;
  } else if (isUltraLow) {
    // Map current dynamic position inside [stdMin, stdMax] proportionally into [ulMin, ulMax]
    const ratio =
      stdMax > stdMin
        ? Math.min(1, Math.max(0, (currentStdSpread - stdMin) / (stdMax - stdMin)))
        : 0.5;
    const raw = ulMin + ratio * (ulMax - ulMin);
    const snapped = Math.round(raw / spec.step) * spec.step;
    targetSpread = Math.min(ulMax, Math.max(ulMin, snapped));
  } else {
    const snapped = Math.round(currentStdSpread / spec.step) * spec.step;
    targetSpread = Math.min(stdMax, Math.max(stdMin, snapped || (stdMin + stdMax) / 2));
  }

  const ask = Number((instrument.bid + targetSpread).toFixed(instrument.decimals));
  const spreadInt = formatSpreadBadge(
    instrument.bid,
    ask,
    instrument.decimals,
    instrument.id,
    instrument.category
  );

  return {
    ...instrument,
    ask,
    spreadInt,
    spreadLabel: `${spreadInt} ${instrument.category === 'Forex' ? 'pips' : 'pts'}`,
  };
}

export const LiveMarketFeedProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [patches, setPatches] = useState<Record<string, LiveQuotePatch>>({});
  const [tickDirections, setTickDirections] = useState<Record<string, TickDirection>>({});
  const [isLiveConnected, setIsLiveConnected] = useState<boolean>(false);
  const [lastUpdatedAt, setLastUpdatedAt] = useState<number | null>(null);

  const prevBidsRef = useRef<Record<string, number>>({});
  const baseMapRef = useRef<Record<string, MarketInstrument>>({});
  const patchesRef = useRef<Record<string, LiveQuotePatch>>({});
  const pendingPatchesRef = useRef<Record<string, LiveQuotePatch>>({});
  const hourAnchorRef = useRef<Record<string, number>>({});
  const flashTimersRef = useRef<Record<string, number>>({});

  if (Object.keys(baseMapRef.current).length === 0) {
    for (const inst of MARKET_INSTRUMENTS) {
      baseMapRef.current[inst.id] = inst;
      prevBidsRef.current[inst.id] = inst.bid;
    }
  }

  const queuePatch = useCallback((id: string, next: LiveQuotePatch) => {
    const prevBid = prevBidsRef.current[id];
    if (typeof prevBid === 'number' && Math.abs(next.bid - prevBid) > 1e-9) {
      const dir: TickDirection = next.bid > prevBid ? 'up' : 'down';
      prevBidsRef.current[id] = next.bid;
      setTickDirections((prev) => (prev[id] === dir ? prev : { ...prev, [id]: dir }));
      if (flashTimersRef.current[id]) {
        window.clearTimeout(flashTimersRef.current[id]);
      }
      flashTimersRef.current[id] = window.setTimeout(() => {
        setTickDirections((prev) => {
          if (!(id in prev)) return prev;
          const copy = { ...prev };
          delete copy[id];
          return copy;
        });
      }, 500);
    } else {
      prevBidsRef.current[id] = next.bid;
    }

    const existing = pendingPatchesRef.current[id] ?? patchesRef.current[id];
    pendingPatchesRef.current[id] = {
      ...existing,
      ...next,
    };
  }, []);

  // Flush throttled WS/REST updates at 4 Hz for silky-smooth rendering
  useEffect(() => {
    const flushTimer = window.setInterval(() => {
      const pending = pendingPatchesRef.current;
      const keys = Object.keys(pending);
      if (keys.length === 0) return;

      pendingPatchesRef.current = {};
      setPatches((prev) => {
        const merged = { ...prev, ...pending };
        patchesRef.current = merged;
        return merged;
      });
      setLastUpdatedAt(Date.now());
    }, 250);

    return () => window.clearInterval(flushTimer);
  }, []);

  // 1. Binance 24hr + real 1h ticker bootstrap + live Binance WebSocket stream
  useEffect(() => {
    let active = true;
    let ws: WebSocket | null = null;
    let reconnectTimer: number | null = null;

    const bootstrapBinance = async () => {
      try {
        const symsParam = encodeURIComponent(JSON.stringify(Object.keys(BINANCE_TO_ID)));
        const [res24h, res1h] = await Promise.all([
          fetch(`https://api.binance.com/api/v3/ticker/24hr?symbols=${symsParam}`),
          fetch(`https://api.binance.com/api/v3/ticker?symbols=${symsParam}&windowSize=1h`).catch(() => null),
        ]);

        if (res1h && res1h.ok && active) {
          const rows1h = (await res1h.json()) as Array<{ symbol: string; openPrice: string }>;
          for (const r of rows1h) {
            const id = BINANCE_TO_ID[r.symbol];
            const op = parseFloat(r.openPrice);
            if (id && Number.isFinite(op) && op > 0) {
              hourAnchorRef.current[id] = op;
            }
          }
        }

        if (!res24h.ok || !active) return;
        const rows = (await res24h.json()) as Array<{
          symbol: string;
          bidPrice: string;
          askPrice: string;
          lastPrice: string;
          priceChangePercent: string;
          highPrice: string;
          lowPrice: string;
          openPrice: string;
        }>;
        const now = Date.now();
        for (const r of rows) {
          const id = BINANCE_TO_ID[r.symbol];
          if (!id) continue;
          const base = baseMapRef.current[id];
          if (!base) continue;
          const bid = parseFloat(r.bidPrice) || parseFloat(r.lastPrice);
          const rawAsk = parseFloat(r.askPrice) || bid;
          const minSpread = id === 'btcusd' ? 15 : id === 'ethusd' ? 2.1 : getInstrumentSpread(base);
          const ask = Number((bid + minSpread).toFixed(base.decimals));
          const changePercent = parseFloat(r.priceChangePercent);
          const high24h = parseFloat(r.highPrice);
          const low24h = parseFloat(r.lowPrice);
          const hourOpen = hourAnchorRef.current[id] ?? parseFloat(r.openPrice) ?? bid;
          const hourChangeAbs = bid - hourOpen;
          const hourChangePct = hourOpen > 0 ? (hourChangeAbs / hourOpen) * 100 : 0;

          if (Number.isFinite(bid) && bid > 0) {
            queuePatch(id, {
              bid,
              ask,
              changePercent: Number.isFinite(changePercent) ? changePercent : base.changePercent,
              high24h: Number.isFinite(high24h) && high24h > 0 ? high24h : base.high24h,
              low24h: Number.isFinite(low24h) && low24h > 0 ? low24h : base.low24h,
              hourChangeAbs,
              hourChangePct,
              source: 'binance-rest',
              updatedAt: now,
            });
          }
        }
        setIsLiveConnected(true);
      } catch {
        // Ignore gracefully
      }
    };

    const connectWs = () => {
      if (!active) return;
      try {
        ws = new WebSocket(`wss://stream.binance.com:9443/stream?streams=${BINANCE_STREAMS}`);
        ws.onopen = () => {
          if (active) setIsLiveConnected(true);
        };
        ws.onmessage = (ev) => {
          if (!active) return;
          try {
            const msg = JSON.parse(ev.data as string) as {
              stream?: string;
              data?: {
                s?: string;
                b?: string;
                a?: string;
                c?: string;
                o?: string;
                h?: string;
                l?: string;
              };
            };
            const d = msg.data;
            if (!d?.s) return;
            const id = BINANCE_TO_ID[d.s];
            if (!id) return;
            const base = baseMapRef.current[id];
            if (!base) return;

            const minSpread = id === 'btcusd' ? 15 : id === 'ethusd' ? 2.1 : getInstrumentSpread(base);

            if (msg.stream?.endsWith('@bookTicker') && d.b && d.a) {
              const bid = parseFloat(d.b);
              if (!Number.isFinite(bid) || bid <= 0) return;
              const ask = Number((bid + minSpread).toFixed(base.decimals));
              const hourOpen = hourAnchorRef.current[id];
              const hourChangeAbs = hourOpen ? bid - hourOpen : undefined;
              const hourChangePct = hourOpen && hourOpen > 0 ? ((bid - hourOpen) / hourOpen) * 100 : undefined;
              queuePatch(id, {
                bid,
                ask,
                ...(typeof hourChangeAbs === 'number' ? { hourChangeAbs, hourChangePct } : {}),
                source: 'binance-ws',
                updatedAt: Date.now(),
              });
            } else if (msg.stream?.endsWith('@miniTicker') && d.c && d.o) {
              const close = parseFloat(d.c);
              const open = parseFloat(d.o);
              const high = parseFloat(d.h ?? '0');
              const low = parseFloat(d.l ?? '0');
              if (!Number.isFinite(close) || close <= 0) return;
              const changePercent = open > 0 ? ((close - open) / open) * 100 : 0;
              const hourOpen = hourAnchorRef.current[id] ?? open;
              const hourChangeAbs = close - hourOpen;
              const hourChangePct = hourOpen > 0 ? (hourChangeAbs / hourOpen) * 100 : 0;
              queuePatch(id, {
                bid: close,
                ask: close + minSpread,
                changePercent,
                high24h: Number.isFinite(high) && high > 0 ? high : undefined,
                low24h: Number.isFinite(low) && low > 0 ? low : undefined,
                hourChangeAbs,
                hourChangePct,
                source: 'binance-ws',
                updatedAt: Date.now(),
              });
            }
          } catch {
            // Skip malformed packets
          }
        };
        ws.onerror = () => {};
        ws.onclose = () => {
          if (!active) return;
          reconnectTimer = window.setTimeout(connectWs, 3500);
        };
      } catch {
        // WS unavailable
      }
    };

    bootstrapBinance();
    // Slight defer avoids React StrictMode premature pre-handshake WS abort warning
    const wsStart = window.setTimeout(connectWs, 120);

    return () => {
      active = false;
      window.clearTimeout(wsStart);
      if (reconnectTimer) window.clearTimeout(reconnectTimer);
      if (ws) {
        ws.onclose = null;
        if (ws.readyState === WebSocket.OPEN) {
          ws.close();
        }
      }
    };
  }, [queuePatch]);

  // 2. Live Gold, Silver, Forex, Indices, Energies, ETFs & Stocks from Vite /api/live-quotes
  useEffect(() => {
    let active = true;

    const pollYahoo = async () => {
      try {
        const res = await fetch('/api/live-quotes');
        if (!res.ok || !active) return;
        const payload = (await res.json()) as {
          quotes?: Record<
            string,
            {
              price: number;
              prevClose: number;
              changePercent: number;
              high24h: number;
              low24h: number;
              hourChangeAbs: number;
              hourChangePct: number;
            }
          >;
        };
        const quotes = payload.quotes ?? {};
        const now = Date.now();
        for (const [id, q] of Object.entries(quotes)) {
          const base = baseMapRef.current[id];
          if (!base || !Number.isFinite(q.price) || q.price <= 0) continue;
          const prev = patchesRef.current[id];
          const prevSpread = prev ? prev.ask - prev.bid : 0;
          const spread = prevSpread > 0 ? prevSpread : getInstrumentSpread(base);
          queuePatch(id, {
            bid: q.price,
            ask: Number((q.price + spread).toFixed(base.decimals)),
            changePercent: q.changePercent,
            high24h: q.high24h,
            low24h: q.low24h,
            hourChangeAbs: q.hourChangeAbs,
            hourChangePct: q.hourChangePct,
            source: 'yahoo',
            updatedAt: now,
          });
        }
        if (Object.keys(quotes).length > 0 && active) {
          setIsLiveConnected(true);
        }
      } catch {
        // Ignore offline/static mode cleanly
      }
    };

    pollYahoo();
    const timer = window.setInterval(pollYahoo, 7000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [queuePatch]);

  // 3. Live ECN variable spread & micro-tick liquidity stream (Bid & Ask tick independently so spreads breathe live like my.xm.com!)
  useEffect(() => {
    const timer = window.setInterval(() => {
      const activeIds = [
        'gold-i',
        'eurusd',
        'usdjpy',
        'gbpusd',
        'gbpjpy',
        'us100cash',
        'us30cash',
        'jp225cash',
        'ger40cash',
        'us500cash',
        'oilcash',
        'silver-i',
        'brentcash',
      ];
      // Always include GOLD & EURUSD frequently + 3 random instruments so active tickets visibly breathe every ~1s
      const batch = [
        'gold-i',
        'eurusd',
        'usdjpy',
        activeIds[Math.floor(Math.random() * activeIds.length)],
        activeIds[Math.floor(Math.random() * activeIds.length)],
      ];
      const seen = new Set<string>();
      for (const id of batch) {
        if (seen.has(id)) continue;
        seen.add(id);
        const base = baseMapRef.current[id];
        if (!base) continue;
        const current = patchesRef.current[id] ?? {
          bid: base.bid,
          ask: base.ask,
          changePercent: base.changePercent,
          high24h: base.high24h,
          low24h: base.low24h,
          source: 'micro-tick' as const,
          updatedAt: Date.now(),
        };
        const step = Math.pow(10, -base.decimals);
        const bidMult =
          id === 'gold-i'
            ? Math.floor(Math.random() * 5) + 1
            : Math.floor(Math.random() * 2) + 1;
        const bidDelta = (Math.random() > 0.49 ? 1 : -1) * step * bidMult;
        const nextBid = Math.max(step, Number((current.bid + bidDelta).toFixed(base.decimals)));

        // Dynamically walk spread inside live XM range (independent of bid so spread visibly fluctuates e.g. 0.48->0.51 / 0.18->0.22 / 0.9->1.1!)
        const spec = SPREAD_SPECS[id];
        let nextSpread = getInstrumentSpread(base);
        if (spec && !spec.fixed) {
          const [minSp, maxSp] = spec.standard;
          const prevSp = Math.max(minSp, Math.min(maxSp, current.ask - current.bid));
          const spDir = Math.random() < 0.34 ? -1 : Math.random() < 0.68 ? 1 : 0;
          const spStepCount = id === 'gold-i' ? (Math.random() < 0.5 ? 2 : 1) : 1;
          nextSpread = Math.min(
            maxSp,
            Math.max(minSp, Number((prevSp + spDir * spec.step * spStepCount).toFixed(base.decimals)))
          );
        }

        queuePatch(id, {
          ...current,
          bid: nextBid,
          ask: Number((nextBid + nextSpread).toFixed(base.decimals)),
          source: 'micro-tick',
          updatedAt: Date.now(),
        });
      }
    }, 950);

    return () => window.clearInterval(timer);
  }, [queuePatch]);

  useEffect(() => {
    return () => {
      Object.values(flashTimersRef.current).forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const instruments = useMemo<MarketInstrument[]>(() => {
    return MARKET_INSTRUMENTS.map((base) => {
      const patch = patches[base.id];
      if (!patch) {
        return {
          ...base,
          marketClosed: false,
        };
      }

      const bid = Number(patch.bid.toFixed(base.decimals));
      const ask = Number(patch.ask.toFixed(base.decimals));
      const changePercent =
        typeof patch.changePercent === 'number' && Number.isFinite(patch.changePercent)
          ? patch.changePercent
          : base.changePercent;
      const high24h =
        typeof patch.high24h === 'number' && Number.isFinite(patch.high24h)
          ? Math.max(patch.high24h, bid)
          : Math.max(base.high24h, bid);
      const low24h =
        typeof patch.low24h === 'number' && Number.isFinite(patch.low24h)
          ? Math.min(patch.low24h, bid)
          : Math.min(base.low24h, bid);
      const hourAbsVal =
        typeof patch.hourChangeAbs === 'number' && Number.isFinite(patch.hourChangeAbs)
          ? patch.hourChangeAbs
          : (bid * changePercent) / 100 / 4;
      const hourPctVal =
        typeof patch.hourChangePct === 'number' && Number.isFinite(patch.hourChangePct)
          ? patch.hourChangePct
          : changePercent / 4;

      const spreadInt = formatSpreadBadge(bid, ask, base.decimals, base.id, base.category);

      return {
        ...base,
        bid,
        ask,
        spreadInt,
        changePercent,
        changeLabel: formatPctLabel(changePercent),
        high24h,
        low24h,
        hourChangeAbs: formatSignedDelta(hourAbsVal, base.decimals),
        hourChangePct: `${Math.abs(hourPctVal).toFixed(2)}%`,
        hourPositive: hourAbsVal >= 0,
        marketClosed: false,
      };
    });
  }, [patches]);

  const getInstrument = useCallback(
    (symbolOrId: string): MarketInstrument => {
      const normalized = symbolOrId.toLowerCase().replace(/[^a-z0-9]/g, '');
      return (
        instruments.find(
          (m) =>
            m.symbol.toLowerCase() === symbolOrId.toLowerCase() ||
            m.id.toLowerCase() === symbolOrId.toLowerCase() ||
            m.symbol.toLowerCase().replace(/(\.i)?#$/, '') ===
              symbolOrId.toLowerCase().replace(/(\.i)?#$/, '') ||
            m.symbol.toLowerCase().replace(/[^a-z0-9]/g, '') === normalized
        ) ?? instruments[0]
      );
    },
    [instruments]
  );

  const isInstrumentSynced = useCallback(
    (id: string) => Boolean(patches[id] && patches[id].source !== 'micro-tick'),
    [patches]
  );

  const syncCandleClose = useCallback(
    (id: string, closePrice: number) => {
      if (!Number.isFinite(closePrice) || closePrice <= 0) return;
      const base = baseMapRef.current[id];
      if (!base) return;
      const existing = patchesRef.current[id];
      // Only override if no authoritative live quote exists yet or if drifted > 0.6%
      if (
        existing &&
        existing.source !== 'micro-tick' &&
        Math.abs(existing.bid - closePrice) / closePrice < 0.006
      ) {
        return;
      }
      const spread = getInstrumentSpread(base);
      queuePatch(id, {
        ...(existing ?? {}),
        bid: closePrice,
        ask: Number((closePrice + spread).toFixed(base.decimals)),
        source: 'yahoo',
        updatedAt: Date.now(),
      });
    },
    [queuePatch]
  );

  const value = useMemo<LiveMarketFeedContextValue>(
    () => ({
      instruments,
      getInstrument,
      tickDirections,
      isLiveConnected,
      isInstrumentSynced,
      syncCandleClose,
      lastUpdatedAt,
    }),
    [instruments, getInstrument, tickDirections, isLiveConnected, isInstrumentSynced, syncCandleClose, lastUpdatedAt]
  );

  return (
    <LiveMarketFeedContext.Provider value={value}>{children}</LiveMarketFeedContext.Provider>
  );
};

export function useLiveMarketFeed(): LiveMarketFeedContextValue {
  const ctx = useContext(LiveMarketFeedContext);
  if (!ctx) {
    throw new Error('useLiveMarketFeed must be used within LiveMarketFeedProvider');
  }
  return ctx;
}
