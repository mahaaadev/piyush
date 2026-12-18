import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const PROJECT_DIR = path.dirname(fileURLToPath(import.meta.url));
const STATE_DIR = path.join(PROJECT_DIR, 'data');
const STATE_FILE = path.join(STATE_DIR, 'workspace-state.json');

const ALLOWED_STATE_KEYS = [
  'version',
  'updatedAt',
  'selectedSymbol',
  'selectedAccountId',
  'masked',
  'hasSeenMarketsTour',
  'accountCounter',
  'accounts',
  'allPositions',
  'allPendingOrders',
  'closedPositions',
  'priceAlerts',
  'favorites',
  'transactions',
  'notifications',
  'copiedStrategies',
  'joinedCompetitions',
  'remindedCompetitionIds',
  'entryPrices',
  'positionScales',
  'positionMargins',
] as const;

interface YahooLiveQuote {
  price: number;
  prevClose: number;
  changePercent: number;
  high24h: number;
  low24h: number;
  hourChangeAbs: number;
  hourChangePct: number;
  marketState?: string;
}

interface CandlePoint {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

const YAHOO_SYMBOL_MAP: Record<string, string> = {
  'gold-i': 'GC=F',
  'silver-i': 'SI=F',
  oilcash: 'CL=F',
  brentcash: 'BZ=F',
  jp225cash: '^N225',
  us100cash: 'NQ=F',
  us30cash: 'YM=F',
  ger40cash: '^GDAXI',
  us500cash: 'ES=F',
  us500: 'ES=F',
  vix: '^VIX',
  usdjpy: 'USDJPY=X',
  eurusd: 'EURUSD=X',
  gbpusd: 'GBPUSD=X',
  gbpjpy: 'GBPJPY=X',
  usdzar: 'USDZAR=X',
  usdmxn: 'USDMXN=X',
  netflix: 'NFLX',
  nvidia: 'NVDA',
  intel: 'INTC',
  apple: 'AAPL',
  tesla: 'TSLA',
  'etf-spy': 'SPY',
  'etf-qqq': 'QQQ',
  'thematic-ai': 'BOTZ',
  'thematic-clean': 'ICLN',
};

const INTERVAL_MAP: Record<string, { interval: string; range: string }> = {
  '1m': { interval: '1m', range: '1d' },
  '5m': { interval: '5m', range: '5d' },
  '15m': { interval: '15m', range: '5d' },
  '1H': { interval: '60m', range: '1mo' },
  '4H': { interval: '60m', range: '3mo' },
  '1D': { interval: '1d', range: '1y' },
  '1W': { interval: '1wk', range: '5y' },
};

function liveMarketQuotesPlugin(): Plugin {
  let quoteCache: { data: Record<string, YahooLiveQuote>; ts: number } | null = null;
  let quoteInFlight: Promise<Record<string, YahooLiveQuote>> | null = null;
  const candleCache = new Map<string, { candles: CandlePoint[]; ts: number }>();

  async function fetchAllYahooQuotes(): Promise<Record<string, YahooLiveQuote>> {
    const entries = Object.entries(YAHOO_SYMBOL_MAP);
    const results: Record<string, YahooLiveQuote> = {};

    await Promise.all(
      entries.map(async ([id, yahooSym]) => {
        try {
          const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
            yahooSym
          )}?interval=5m&range=1d`;
          const res = await fetch(url, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
              Accept: 'application/json',
            },
            signal: AbortSignal.timeout(4500),
          });
          if (!res.ok) return;
          const json = (await res.json()) as {
            chart?: {
              result?: Array<{
                meta?: {
                  regularMarketPrice?: number;
                  chartPreviousClose?: number;
                  previousClose?: number;
                  regularMarketDayHigh?: number;
                  regularMarketDayLow?: number;
                  regularMarketChangePercent?: number;
                };
                indicators?: {
                  quote?: Array<{ close?: Array<number | null> }>;
                };
              }>;
            };
          };

          const item = json.chart?.result?.[0];
          const meta = item?.meta;
          if (!meta || typeof meta.regularMarketPrice !== 'number') return;

          const price = meta.regularMarketPrice;
          const prevClose = meta.chartPreviousClose ?? meta.previousClose ?? price;
          const changePercent =
            typeof meta.regularMarketChangePercent === 'number'
              ? meta.regularMarketChangePercent
              : prevClose > 0
                ? ((price - prevClose) / prevClose) * 100
                : 0;

          const closes = (item?.indicators?.quote?.[0]?.close ?? []).filter(
            (v): v is number => typeof v === 'number' && Number.isFinite(v)
          );
          const hourAgoPrice =
            closes.length >= 13 ? closes[closes.length - 13] : closes[0] ?? prevClose;
          const hourChangeAbs = price - hourAgoPrice;
          const hourChangePct = hourAgoPrice > 0 ? (hourChangeAbs / hourAgoPrice) * 100 : 0;

          results[id] = {
            price,
            prevClose,
            changePercent,
            high24h:
              typeof meta.regularMarketDayHigh === 'number' && meta.regularMarketDayHigh > 0
                ? meta.regularMarketDayHigh
                : price * 1.005,
            low24h:
              typeof meta.regularMarketDayLow === 'number' && meta.regularMarketDayLow > 0
                ? meta.regularMarketDayLow
                : price * 0.995,
            hourChangeAbs,
            hourChangePct,
          };
        } catch {
          // Skip individual symbol timeouts gracefully
        }
      })
    );

    return results;
  }

  async function fetchYahooCandles(id: string, tf: string): Promise<CandlePoint[]> {
    const yahooSym = YAHOO_SYMBOL_MAP[id];
    if (!yahooSym) return [];
    const spec = INTERVAL_MAP[tf] ?? INTERVAL_MAP['1m'];
    const rangesToTry = tf === '1m' ? ['1d', '5d'] : [spec.range];

    for (const range of rangesToTry) {
      const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
        yahooSym
      )}?interval=${spec.interval}&range=${range}`;

      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(5500),
      });
      if (!res.ok) continue;
      const json = (await res.json()) as {
        chart?: {
          result?: Array<{
            timestamp?: number[];
            indicators?: {
              quote?: Array<{
                open?: Array<number | null>;
                high?: Array<number | null>;
                low?: Array<number | null>;
                close?: Array<number | null>;
              }>;
            };
          }>;
        };
      };

      const result = json.chart?.result?.[0];
      const tsList = result?.timestamp ?? [];
      const q = result?.indicators?.quote?.[0];
      if (!q || tsList.length === 0) continue;

      const raw: CandlePoint[] = [];
      for (let i = 0; i < tsList.length; i++) {
        const o = q.open?.[i];
        const h = q.high?.[i];
        const l = q.low?.[i];
        const c = q.close?.[i];
        const t = tsList[i];
        if (
          typeof t === 'number' &&
          typeof o === 'number' &&
          typeof h === 'number' &&
          typeof l === 'number' &&
          typeof c === 'number' &&
          o > 0 &&
          h > 0 &&
          l > 0 &&
          c > 0 &&
          Number.isFinite(o) &&
          Number.isFinite(h) &&
          Number.isFinite(l) &&
          Number.isFinite(c)
        ) {
          const cleanHigh = Math.max(h, o, c);
          const cleanLow = Math.min(l, o, c);
          if (raw.length === 0 || t > raw[raw.length - 1].time) {
            raw.push({ time: t, open: o, high: cleanHigh, low: cleanLow, close: c });
          }
        }
      }

      if (raw.length < 10) continue;

      // Filter out occasional Yahoo Finance corrupted spike bars (> 6% single-bar jump vs median)
      const recent = raw.slice(-180);
      const sortedCloses = [...recent].map((b) => b.close).sort((a, b) => a - b);
      const median = sortedCloses[Math.floor(sortedCloses.length / 2)] || recent[recent.length - 1].close;
      const sanitized = recent.filter((b) => {
        const dev = Math.abs(b.close - median) / median;
        const barRange = (b.high - b.low) / Math.max(b.close, 1e-6);
        return dev < 0.18 && barRange < 0.08;
      });

      if (sanitized.length >= 10) {
        // Yahoo FX 1m feeds often report flat O=H=L=C ticks; chain open to previous close so FX candles show full bodies
        if (yahooSym.endsWith('=X')) {
          const flatRatio =
            sanitized.filter((b) => Math.abs(b.high - b.low) < 1e-9).length / sanitized.length;
          if (flatRatio > 0.65) {
            for (let i = 1; i < sanitized.length; i++) {
              const prevClose = sanitized[i - 1].close;
              const cur = sanitized[i];
              const o = prevClose;
              const c = cur.close;
              sanitized[i] = {
                time: cur.time,
                open: o,
                high: Math.max(cur.high, o, c),
                low: Math.min(cur.low, o, c),
                close: c,
              };
            }
          }
        }
        return sanitized;
      }
    }
    return [];
  }

  return {
    name: 'xm-live-market-quotes',
    configureServer(server) {
      server.middlewares.use('/api/live-quotes', async (_req, res) => {
        try {
          const now = Date.now();
          if (!quoteCache || now - quoteCache.ts > 4500) {
            if (!quoteInFlight) {
              quoteInFlight = fetchAllYahooQuotes().finally(() => {
                quoteInFlight = null;
              });
            }
            const data = await quoteInFlight;
            if (Object.keys(data).length > 0) {
              quoteCache = { data, ts: Date.now() };
            }
          }
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-store');
          res.end(
            JSON.stringify({
              quotes: quoteCache?.data ?? {},
              updatedAt: quoteCache?.ts ?? Date.now(),
            })
          );
        } catch {
          res.statusCode = 500;
          res.end(JSON.stringify({ quotes: {}, updatedAt: Date.now() }));
        }
      });

      server.middlewares.use('/api/live-candles', async (req, res) => {
        try {
          const parsedUrl = new URL(req.url ?? '', 'http://127.0.0.1:5188');
          const id = parsedUrl.searchParams.get('id') ?? 'gold-i';
          const tf = parsedUrl.searchParams.get('interval') ?? '1m';
          const cacheKey = `${id}:${tf}`;
          const now = Date.now();
          const hit = candleCache.get(cacheKey);

          let candles: CandlePoint[];
          if (hit && now - hit.ts < 15000 && hit.candles.length > 0) {
            candles = hit.candles;
          } else {
            candles = await fetchYahooCandles(id, tf);
            if (candles.length > 0) {
              candleCache.set(cacheKey, { candles, ts: now });
            }
          }

          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify({ candles, id, interval: tf }));
        } catch {
          res.statusCode = 500;
          res.end(JSON.stringify({ candles: [] }));
        }
      });

      // Local JSON file state persistence (/data/workspace-state.json) — strictly allowlisted non-credential workspace state
      server.middlewares.use('/api/workspace-state', (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');

        if (req.method === 'GET') {
          try {
            if (!fs.existsSync(STATE_FILE)) {
              res.end(JSON.stringify({ exists: false, state: null }));
              return;
            }
            const stat = fs.statSync(STATE_FILE);
            const raw = fs.readFileSync(STATE_FILE, 'utf-8');
            const parsed = JSON.parse(raw) as Record<string, unknown>;
            const fileUpdatedAt =
              typeof parsed.updatedAt === 'number' ? parsed.updatedAt : 0;
            const effectiveUpdatedAt =
              fileUpdatedAt > 1
                ? Math.max(fileUpdatedAt, Math.floor(stat.mtimeMs))
                : fileUpdatedAt;
            res.end(
              JSON.stringify({
                exists: true,
                state: parsed,
                effectiveUpdatedAt,
              })
            );
          } catch {
            res.statusCode = 500;
            res.end(JSON.stringify({ exists: false, state: null }));
          }
          return;
        }

        if (req.method === 'POST') {
          let body = '';
          let aborted = false;
          req.on('data', (chunk: Buffer | string) => {
            if (aborted) return;
            body += chunk.toString();
            if (body.length > 512_000) {
              aborted = true;
              res.statusCode = 413;
              res.end(JSON.stringify({ ok: false, error: 'Payload too large' }));
            }
          });
          req.on('end', () => {
            if (aborted) return;
            try {
              const incoming = JSON.parse(body || '{}') as Record<string, unknown>;
              const sanitized: Record<string, unknown> = {};
              for (const key of ALLOWED_STATE_KEYS) {
                if (key in incoming) {
                  sanitized[key] = incoming[key];
                }
              }
              sanitized.version = 1;
              sanitized.updatedAt =
                typeof incoming.updatedAt === 'number' ? incoming.updatedAt : Date.now();

              fs.mkdirSync(STATE_DIR, { recursive: true });
              const tmpFile = `${STATE_FILE}.tmp`;
              fs.writeFileSync(tmpFile, `${JSON.stringify(sanitized, null, 2)}\n`, 'utf-8');
              fs.renameSync(tmpFile, STATE_FILE);
              res.end(JSON.stringify({ ok: true, updatedAt: sanitized.updatedAt }));
            } catch {
              res.statusCode = 400;
              res.end(JSON.stringify({ ok: false }));
            }
          });
          return;
        }

        res.statusCode = 405;
        res.end(JSON.stringify({ ok: false }));
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), liveMarketQuotesPlugin()],
  server: {
    port: 5188,
    strictPort: true,
    host: '127.0.0.1',
    watch: {
      ignored: ['**/data/**'],
    },
  },
});
