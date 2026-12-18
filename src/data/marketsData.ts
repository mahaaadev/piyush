import type { InstrumentIconKey } from './dashboardData';

export type AssetClass = 'Crypto' | 'Forex' | 'Stocks' | 'Commodities' | 'Indices';

export type MarketCategory = 'All' | 'Favorites' | AssetClass;

export type WatchlistCategory =
  | 'Popular'
  | 'Forex'
  | 'Stocks CFDs'
  | 'Turbo Stocks'
  | 'Equity Indices'
  | 'Thematic Indices'
  | 'ETFs'
  | 'Commodities'
  | 'Cryptocurrencies'
  | 'Top Gainers'
  | 'Top Losers'
  | 'My Watchlist';

export type SearchModalCategory =
  | 'All'
  | 'ETFs'
  | 'Forex'
  | 'Stocks CFDs'
  | 'Turbo Stocks'
  | 'Cryptocurrencies'
  | 'Commodities'
  | 'Equity Indices'
  | 'Thematic Indices';

export type Timeframe = '1m' | '5m' | '15m' | '1H' | '4H' | '1D' | '1W';

export type CustomMarketIcon =
  | 'usdjpy'
  | 'gbpjpy'
  | 'jp225'
  | 'us100'
  | 'us30'
  | 'ger40'
  | 'oil'
  | 'brent'
  | 'usoil'
  | 'us500';

export interface OhlcCandle {
  time: string;
  timestampMs: number;
  open: number;
  high: number;
  low: number;
  close: number;
  isMajorTick?: boolean;
}

export interface MarketInstrument {
  id: string;
  symbol: string;
  name: string;
  shortSubtitle?: string;
  chartTitle: string;
  category: AssetClass;
  popular?: boolean;
  iconKey: InstrumentIconKey;
  customIcon?: CustomMarketIcon;
  bid: number;
  ask: number;
  decimals: number;
  spreadInt: string;
  spreadLabel: string;
  spreadCostPerLot: number;
  contractSize: number;
  unitLabel: string;
  defaultQty: number;
  requiredMarginLabel: string;
  leverageNum: number;
  changePercent: number;
  changeLabel: string;
  hourChangeAbs: string;
  hourChangePct: string;
  hourPositive: boolean;
  high24h: number;
  low24h: number;
  marketClosed?: boolean;
  closedUntil?: string;
  opensIn?: string;
  sparkline: number[];
  sentiment: {
    buyPercent: number;
    sellPercent: number;
    shift24h: string;
  };
  topMover?: boolean;
  marketHours: string;
  subCategory?: 'ETF' | 'Thematic' | 'Turbo';
}

export const WATCHLIST_CATEGORIES: WatchlistCategory[] = [
  'Popular',
  'Forex',
  'Stocks CFDs',
  'Turbo Stocks',
  'Equity Indices',
  'Thematic Indices',
  'ETFs',
  'Commodities',
  'Cryptocurrencies',
  'Top Gainers',
  'Top Losers',
  'My Watchlist',
];

export const SEARCH_MODAL_CATEGORIES: SearchModalCategory[] = [
  'All',
  'ETFs',
  'Forex',
  'Stocks CFDs',
  'Turbo Stocks',
  'Cryptocurrencies',
  'Commodities',
  'Equity Indices',
  'Thematic Indices',
];

export function formatDisplaySymbol(
  symbol: string,
  account?: { accountType?: 'Real' | 'Demo'; platform?: string }
): string {
  const clean = symbol.replace(/\.i#$/, '').replace(/#$/, '');
  if (!account) return clean;
  const isUltraLow = Boolean(account.platform && /ultra\s*low/i.test(account.platform));
  if (!isUltraLow) {
    // Standard / Bonus / Micro accounts show bare symbols (GOLD, BTCUSD, SILVER, EURUSD) matching sec_056
    return clean;
  }
  // Ultra Low Standard accounts append # (GOLD#, BTCUSD#, SILVER#, EURUSD#) matching sec_173
  if (/^(Netflix|Nvidia|Intel|Apple|Tesla|VIX|SPY|QQQ|AI-Tech|CleanEnergy)/i.test(clean)) {
    return clean;
  }
  return `${clean}#`;
}

export function getInstrumentBadgeCategory(item: MarketInstrument): string {
  if (item.subCategory === 'ETF') return 'ETFS';
  if (item.subCategory === 'Thematic') return 'THEMATIC INDICES';
  if (item.subCategory === 'Turbo') return 'TURBO STOCKS';
  if (item.symbol === 'GOLD.i#' || item.symbol === 'SILVER.i#') return 'PRECIOUS METALS';
  if (item.symbol === 'OILCash#' || item.symbol === 'BRENTCash#') return 'ENERGIES';
  if (item.category === 'Crypto') return 'CRYPTOCURRENCIES';
  if (item.category === 'Indices') return 'EQUITY INDICES';
  if (item.category === 'Stocks') return 'STOCKS CFDS';
  if (item.category === 'Forex') return 'FOREX';
  return 'COMMODITIES';
}

export function matchesWatchlistCategory(
  item: MarketInstrument,
  cat: WatchlistCategory,
  favorites: string[]
): boolean {
  switch (cat) {
    case 'Popular':
      return Boolean(item.popular);
    case 'Forex':
      return item.category === 'Forex';
    case 'Stocks CFDs':
      return item.category === 'Stocks' && item.subCategory !== 'ETF';
    case 'Turbo Stocks':
      return item.subCategory === 'Turbo' || item.id === 'nvidia' || item.id === 'tesla' || item.id === 'apple';
    case 'Equity Indices':
      return item.category === 'Indices' && item.subCategory !== 'Thematic';
    case 'Thematic Indices':
      return item.subCategory === 'Thematic';
    case 'ETFs':
      return item.subCategory === 'ETF';
    case 'Commodities':
      return item.category === 'Commodities';
    case 'Cryptocurrencies':
      return item.category === 'Crypto';
    case 'Top Gainers':
      return item.changePercent > 0;
    case 'Top Losers':
      return item.changePercent < 0;
    case 'My Watchlist':
      return favorites.includes(item.symbol);
  }
}

export function matchesSearchCategory(item: MarketInstrument, cat: SearchModalCategory): boolean {
  if (cat === 'All') return true;
  if (cat === 'Forex') return item.category === 'Forex';
  if (cat === 'Stocks CFDs') return item.category === 'Stocks' && item.subCategory !== 'ETF';
  if (cat === 'Turbo Stocks') return item.subCategory === 'Turbo' || item.id === 'nvidia' || item.id === 'tesla' || item.id === 'apple';
  if (cat === 'Cryptocurrencies') return item.category === 'Crypto';
  if (cat === 'Commodities') return item.category === 'Commodities';
  if (cat === 'Equity Indices') return item.category === 'Indices' && item.subCategory !== 'Thematic';
  if (cat === 'Thematic Indices') return item.subCategory === 'Thematic';
  if (cat === 'ETFs') return item.subCategory === 'ETF';
  return true;
}

export const MARKET_CATEGORIES: MarketCategory[] = [
  'All',
  'Favorites',
  'Crypto',
  'Forex',
  'Stocks',
  'Commodities',
  'Indices',
];

export const MARKET_INSTRUMENTS: MarketInstrument[] = [
  // === EXACT LIVE XM POPULAR WATCHLIST (15 INSTRUMENTS IN EXACT VIDEO ORDER) ===
  {
    id: 'gold-i',
    symbol: 'GOLD.i#',
    name: 'GOLD',
    chartTitle: 'GOLD',
    category: 'Commodities',
    popular: true,
    iconKey: 'gold',
    bid: 3622.99,
    ask: 3623.54,
    decimals: 2,
    spreadInt: '0.55',
    spreadLabel: '0.55',
    spreadCostPerLot: 55.0,
    contractSize: 100,
    unitLabel: 'Troy Ounce(s)',
    defaultQty: 1,
    requiredMarginLabel: '$3.62',
    leverageNum: 1000,
    changePercent: -2.16,
    changeLabel: '-2.16%',
    hourChangeAbs: '-6.89',
    hourChangePct: '-0.19%',
    hourPositive: false,
    high24h: 3638.0,
    low24h: 3612.0,
    marketClosed: false,
    closedUntil: 'Nov 27, 04:32',
    opensIn: '2h 13m',
    sparkline: [58, 56, 59, 62, 61, 57, 54, 52, 48, 51, 64, 71, 68, 63, 66, 61, 56, 54, 51, 47, 44, 42, 40, 39],
    sentiment: { buyPercent: 74, sellPercent: 26, shift24h: '+1.6% Long' },
    topMover: true,
    marketHours: '23/5',
  },
  {
    id: 'btcusd',
    symbol: 'BTCUSD#',
    name: 'Bitcoin vs US Dollar',
    chartTitle: 'Bitcoin vs US Dollar',
    category: 'Crypto',
    popular: true,
    iconKey: 'btcusd',
    bid: 60746.95,
    ask: 60761.95,
    decimals: 2,
    spreadInt: '15',
    spreadLabel: '15',
    spreadCostPerLot: 15.0,
    contractSize: 1,
    unitLabel: 'Token(s)',
    defaultQty: 0.01,
    requiredMarginLabel: '$0.61',
    leverageNum: 1000,
    changePercent: 0.85,
    changeLabel: '+0.85%',
    hourChangeAbs: '+158.10',
    hourChangePct: '0.26%',
    hourPositive: true,
    high24h: 60840.0,
    low24h: 60540.0,
    marketClosed: false,
    sparkline: [35, 38, 37, 41, 44, 43, 47, 50, 49, 53, 55, 54, 58, 60, 59, 62, 64, 63, 66, 68, 70, 69, 72, 74],
    sentiment: { buyPercent: 76, sellPercent: 24, shift24h: '+3.2% Long' },
    topMover: true,
    marketHours: '24/7',
  },
  {
    id: 'jp225cash',
    symbol: 'JP225Cash#',
    name: 'Japan 225 Index Cash',
    chartTitle: 'JP225Cash',
    category: 'Indices',
    popular: true,
    iconKey: 'vix',
    customIcon: 'jp225',
    bid: 57618,
    ask: 57625,
    decimals: 0,
    spreadInt: '7',
    spreadLabel: '7',
    spreadCostPerLot: 7.0,
    contractSize: 1,
    unitLabel: 'Contract(s)',
    defaultQty: 1,
    requiredMarginLabel: '$1.15',
    leverageNum: 500,
    changePercent: 0.78,
    changeLabel: '+0.78%',
    hourChangeAbs: '+92',
    hourChangePct: '0.16%',
    hourPositive: true,
    high24h: 57890,
    low24h: 57120,
    marketClosed: true,
    closedUntil: 'Nov 27, 05:00',
    opensIn: '2h 41m',
    sparkline: [42, 44, 43, 45, 47, 46, 48, 50, 52, 51, 54, 55, 57, 56, 58, 60, 59, 62, 61, 63, 64, 66, 65, 67],
    sentiment: { buyPercent: 68, sellPercent: 32, shift24h: '+1.9% Long' },
    marketHours: '23/5',
  },
  {
    id: 'usdjpy',
    symbol: 'USDJPY#',
    name: 'US Dollar vs Japanese Yen',
    chartTitle: 'US Dollar vs Japanese Yen',
    category: 'Forex',
    popular: true,
    iconKey: 'eurusd',
    customIcon: 'usdjpy',
    bid: 159.261,
    ask: 159.27,
    decimals: 3,
    spreadInt: '9',
    spreadLabel: '0.9 pips',
    spreadCostPerLot: 5.82,
    contractSize: 100000,
    unitLabel: 'Units',
    defaultQty: 0.01,
    requiredMarginLabel: '$1.00',
    leverageNum: 1000,
    changePercent: 0.06,
    changeLabel: '+0.06%',
    hourChangeAbs: '+0.084',
    hourChangePct: '0.05%',
    hourPositive: true,
    high24h: 159.58,
    low24h: 158.92,
    marketClosed: false,
    sparkline: [42, 43, 44, 43, 45, 46, 48, 47, 49, 51, 50, 52, 54, 53, 55, 56, 55, 58, 59, 60, 59, 61, 63, 64],
    sentiment: { buyPercent: 64, sellPercent: 36, shift24h: '+2.1% Long' },
    marketHours: '24/5',
  },
  {
    id: 'us100cash',
    symbol: 'US100Cash#',
    name: 'US 100 Index Cash',
    chartTitle: 'US100Cash',
    category: 'Indices',
    popular: true,
    iconKey: 'vix',
    customIcon: 'us100',
    bid: 26169.89,
    ask: 26171.89,
    decimals: 2,
    spreadInt: '20',
    spreadLabel: '2.0',
    spreadCostPerLot: 2.0,
    contractSize: 1,
    unitLabel: 'Contract(s)',
    defaultQty: 0.1,
    requiredMarginLabel: '$5.23',
    leverageNum: 500,
    changePercent: 0.88,
    changeLabel: '+0.88%',
    hourChangeAbs: '+48.60',
    hourChangePct: '0.19%',
    hourPositive: true,
    high24h: 26245.5,
    low24h: 25920.0,
    marketClosed: true,
    closedUntil: 'Nov 27, 04:32',
    opensIn: '2h 13m',
    sparkline: [40, 42, 41, 44, 46, 48, 47, 50, 52, 53, 55, 54, 57, 59, 58, 61, 62, 64, 63, 65, 67, 68, 69, 71],
    sentiment: { buyPercent: 73, sellPercent: 27, shift24h: '+2.4% Long' },
    topMover: true,
    marketHours: '23/5',
  },
  {
    id: 'eurusd',
    symbol: 'EURUSD#',
    name: 'Euro vs US Dollar',
    chartTitle: 'Euro vs US Dollar',
    category: 'Forex',
    popular: true,
    iconKey: 'eurusd',
    bid: 1.09695,
    ask: 1.09703,
    decimals: 5,
    spreadInt: '8',
    spreadLabel: '0.8 pips',
    spreadCostPerLot: 8.0,
    contractSize: 100000,
    unitLabel: 'Units',
    defaultQty: 0.01,
    requiredMarginLabel: '$1.10',
    leverageNum: 1000,
    changePercent: -0.05,
    changeLabel: '-0.05%',
    hourChangeAbs: '-0.00042',
    hourChangePct: '-0.04%',
    hourPositive: false,
    high24h: 1.0994,
    low24h: 1.0948,
    marketClosed: false,
    sparkline: [55, 54, 53, 54, 52, 51, 50, 51, 49, 48, 49, 47, 46, 47, 45, 45, 44, 43, 44, 42, 41, 41, 40, 39],
    sentiment: { buyPercent: 25, sellPercent: 75, shift24h: '-2.7% Short' },
    marketHours: '24/5',
  },
  {
    id: 'oilcash',
    symbol: 'OILCash#',
    name: 'WTI Oil Cash',
    chartTitle: 'OILCash',
    category: 'Commodities',
    popular: true,
    iconKey: 'metals',
    customIcon: 'oil',
    bid: 85.9,
    ask: 85.94,
    decimals: 2,
    spreadInt: '4',
    spreadLabel: '0.04',
    spreadCostPerLot: 4.0,
    contractSize: 100,
    unitLabel: 'Barrel(s)',
    defaultQty: 0.1,
    requiredMarginLabel: '$4.30',
    leverageNum: 200,
    changePercent: 0.81,
    changeLabel: '+0.81%',
    hourChangeAbs: '+0.32',
    hourChangePct: '0.37%',
    hourPositive: true,
    high24h: 86.45,
    low24h: 84.95,
    marketClosed: true,
    closedUntil: 'Nov 27, 04:32',
    opensIn: '2h 13m',
    sparkline: [39, 41, 40, 42, 43, 45, 44, 46, 48, 47, 49, 51, 52, 50, 53, 55, 54, 56, 58, 57, 60, 61, 63, 64],
    sentiment: { buyPercent: 62, sellPercent: 38, shift24h: '+2.3% Long' },
    marketHours: '23/5',
  },
  {
    id: 'silver-i',
    symbol: 'SILVER.i#',
    name: 'SILVER',
    chartTitle: 'SILVER',
    category: 'Commodities',
    popular: true,
    iconKey: 'silver',
    bid: 41.51,
    ask: 41.532,
    decimals: 3,
    spreadInt: '22',
    spreadLabel: '0.022',
    spreadCostPerLot: 11.0,
    contractSize: 500,
    unitLabel: 'Oz',
    defaultQty: 0.01,
    requiredMarginLabel: '$0.42',
    leverageNum: 500,
    changePercent: 0.33,
    changeLabel: '+0.33%',
    hourChangeAbs: '+0.085',
    hourChangePct: '0.21%',
    hourPositive: true,
    high24h: 41.88,
    low24h: 41.12,
    marketClosed: true,
    closedUntil: 'Nov 27, 04:32',
    opensIn: '2h 13m',
    sparkline: [46, 47, 48, 47, 49, 50, 49, 51, 52, 50, 53, 54, 53, 55, 56, 55, 57, 56, 58, 57, 59, 58, 60, 61],
    sentiment: { buyPercent: 68, sellPercent: 32, shift24h: '+0.9% Long' },
    marketHours: '23/5',
  },
  {
    id: 'ethusd',
    symbol: 'ETHUSD#',
    name: 'Ethereum vs US Dollar',
    chartTitle: 'Ethereum vs US Dollar',
    category: 'Crypto',
    popular: true,
    iconKey: 'ethusd',
    bid: 1703.38,
    ask: 1705.18,
    decimals: 2,
    spreadInt: '18',
    spreadLabel: '1.80',
    spreadCostPerLot: 1.8,
    contractSize: 1,
    unitLabel: 'Token(s)',
    defaultQty: 0.1,
    requiredMarginLabel: '$0.34',
    leverageNum: 500,
    changePercent: 1.09,
    changeLabel: '+1.09%',
    hourChangeAbs: '+12.40',
    hourChangePct: '0.73%',
    hourPositive: true,
    high24h: 1724.5,
    low24h: 1678.2,
    marketClosed: false,
    sparkline: [36, 38, 37, 39, 41, 40, 44, 46, 45, 48, 50, 49, 53, 55, 54, 58, 61, 59, 63, 64, 67, 68, 70, 72],
    sentiment: { buyPercent: 72, sellPercent: 28, shift24h: '+4.1% Long' },
    topMover: true,
    marketHours: '24/7',
  },
  {
    id: 'gbpusd',
    symbol: 'GBPUSD#',
    name: 'Great Britain Pound vs US Dollar',
    chartTitle: 'GBP vs US Dollar',
    category: 'Forex',
    popular: true,
    iconKey: 'gbpusd',
    bid: 1.31064,
    ask: 1.31075,
    decimals: 5,
    spreadInt: '11',
    spreadLabel: '1.1 pips',
    spreadCostPerLot: 11.0,
    contractSize: 100000,
    unitLabel: 'Units',
    defaultQty: 0.01,
    requiredMarginLabel: '$1.31',
    leverageNum: 1000,
    changePercent: -0.06,
    changeLabel: '-0.06%',
    hourChangeAbs: '-0.00064',
    hourChangePct: '-0.05%',
    hourPositive: false,
    high24h: 1.3134,
    low24h: 1.3082,
    marketClosed: false,
    sparkline: [52, 51, 52, 50, 49, 50, 48, 47, 48, 46, 45, 46, 44, 44, 43, 43, 42, 41, 42, 40, 40, 39, 39, 38],
    sentiment: { buyPercent: 27, sellPercent: 73, shift24h: '-1.9% Short' },
    marketHours: '24/5',
  },
  {
    id: 'us30cash',
    symbol: 'US30Cash#',
    name: 'Wall Street 30 Index Cash',
    chartTitle: 'US30Cash',
    category: 'Indices',
    popular: true,
    iconKey: 'vix',
    customIcon: 'us30',
    bid: 50399.25,
    ask: 50402.25,
    decimals: 2,
    spreadInt: '30',
    spreadLabel: '3.0',
    spreadCostPerLot: 3.0,
    contractSize: 1,
    unitLabel: 'Contract(s)',
    defaultQty: 0.1,
    requiredMarginLabel: '$10.08',
    leverageNum: 500,
    changePercent: 0.43,
    changeLabel: '+0.43%',
    hourChangeAbs: '+64.50',
    hourChangePct: '0.13%',
    hourPositive: true,
    high24h: 50520.0,
    low24h: 50110.0,
    marketClosed: true,
    closedUntil: 'Nov 27, 04:32',
    opensIn: '2h 13m',
    sparkline: [44, 45, 46, 45, 47, 48, 49, 48, 50, 51, 52, 51, 53, 54, 55, 56, 55, 57, 58, 59, 60, 61, 62, 63],
    sentiment: { buyPercent: 70, sellPercent: 30, shift24h: '+1.5% Long' },
    marketHours: '23/5',
  },
  {
    id: 'gbpjpy',
    symbol: 'GBPJPY#',
    name: 'Great Britain Pound vs Japanese Yen',
    shortSubtitle: 'Great Britain Pound vs...',
    chartTitle: 'GBP vs Japanese Yen',
    category: 'Forex',
    popular: true,
    iconKey: 'gbpusd',
    customIcon: 'gbpjpy',
    bid: 208.739,
    ask: 208.758,
    decimals: 3,
    spreadInt: '19',
    spreadLabel: '1.9 pips',
    spreadCostPerLot: 12.1,
    contractSize: 100000,
    unitLabel: 'Units',
    defaultQty: 0.01,
    requiredMarginLabel: '$1.31',
    leverageNum: 1000,
    changePercent: -0.01,
    changeLabel: '-0.01%',
    hourChangeAbs: '-0.022',
    hourChangePct: '-0.01%',
    hourPositive: false,
    high24h: 209.24,
    low24h: 208.35,
    marketClosed: false,
    sparkline: [50, 51, 50, 49, 50, 51, 49, 48, 49, 50, 49, 48, 49, 48, 49, 48, 47, 48, 49, 48, 47, 48, 48, 47],
    sentiment: { buyPercent: 52, sellPercent: 48, shift24h: '-0.4% Short' },
    marketHours: '24/5',
  },
  {
    id: 'brentcash',
    symbol: 'BRENTCash#',
    name: 'Brent Cash',
    chartTitle: 'BRENTCash',
    category: 'Commodities',
    popular: true,
    iconKey: 'metals',
    customIcon: 'brent',
    bid: 87.52,
    ask: 87.56,
    decimals: 2,
    spreadInt: '4',
    spreadLabel: '0.04',
    spreadCostPerLot: 4.0,
    contractSize: 100,
    unitLabel: 'Barrel(s)',
    defaultQty: 0.1,
    requiredMarginLabel: '$4.38',
    leverageNum: 200,
    changePercent: 3.38,
    changeLabel: '+3.38%',
    hourChangeAbs: '+0.38',
    hourChangePct: '0.43%',
    hourPositive: true,
    high24h: 88.1,
    low24h: 86.2,
    marketClosed: false,
    closedUntil: 'Nov 27, 04:32',
    opensIn: '2h 13m',
    sparkline: [40, 42, 43, 42, 44, 46, 47, 48, 49, 48, 51, 52, 53, 54, 55, 54, 57, 58, 59, 60, 62, 63, 64, 66],
    sentiment: { buyPercent: 65, sellPercent: 35, shift24h: '+1.8% Long' },
    marketHours: '23/5',
  },
  {
    id: 'ger40cash',
    symbol: 'GER40Cash#',
    name: 'Germany 40 Index Cash',
    chartTitle: 'GER40Cash',
    category: 'Indices',
    popular: true,
    iconKey: 'vix',
    customIcon: 'ger40',
    bid: 24960.84,
    ask: 24962.34,
    decimals: 2,
    spreadInt: '1.5',
    spreadLabel: '1.5',
    spreadCostPerLot: 1.5,
    contractSize: 1,
    unitLabel: 'Contract(s)',
    defaultQty: 1,
    requiredMarginLabel: '$4.99',
    leverageNum: 500,
    changePercent: 0.14,
    changeLabel: '+0.14%',
    hourChangeAbs: '+28.40',
    hourChangePct: '0.11%',
    hourPositive: true,
    high24h: 25040.0,
    low24h: 24820.0,
    marketClosed: false,
    sparkline: [48, 49, 50, 49, 51, 52, 51, 53, 52, 54, 55, 54, 56, 57, 56, 58, 57, 59, 58, 60, 61, 60, 62, 63],
    sentiment: { buyPercent: 61, sellPercent: 39, shift24h: '+1.1% Long' },
    marketHours: '23/5',
  },
  {
    id: 'us500cash',
    symbol: 'US500Cash#',
    name: 'US 500 Index Cash',
    chartTitle: 'US500Cash',
    category: 'Indices',
    popular: true,
    iconKey: 'vix',
    customIcon: 'us500',
    bid: 6943.26,
    ask: 6943.76,
    decimals: 2,
    spreadInt: '0.5',
    spreadLabel: '0.5',
    spreadCostPerLot: 0.5,
    contractSize: 1,
    unitLabel: 'Contract(s)',
    defaultQty: 1,
    requiredMarginLabel: '$1.39',
    leverageNum: 500,
    changePercent: 0.64,
    changeLabel: '+0.64%',
    hourChangeAbs: '+12.80',
    hourChangePct: '0.18%',
    hourPositive: true,
    high24h: 6968.0,
    low24h: 6890.0,
    marketClosed: false,
    sparkline: [44, 46, 45, 47, 49, 50, 49, 52, 53, 55, 54, 57, 58, 60, 59, 61, 63, 62, 64, 66, 65, 67, 68, 70],
    sentiment: { buyPercent: 69, sellPercent: 31, shift24h: '+2.0% Long' },
    marketHours: '23/5',
  },

  // === ADDITIONAL XM INSTRUMENTS (Accessible via category filters / Home drilldowns) ===
  {
    id: 'solusd',
    symbol: 'SOLUSD#',
    name: 'Solana vs US Dollar',
    chartTitle: 'Solana vs US Dollar',
    category: 'Crypto',
    popular: false,
    iconKey: 'solusd',
    bid: 218.25,
    ask: 218.65,
    decimals: 2,
    spreadInt: '40',
    spreadLabel: '0.40',
    spreadCostPerLot: 0.4,
    contractSize: 10,
    unitLabel: 'Token(s)',
    defaultQty: 1,
    requiredMarginLabel: '$0.87',
    leverageNum: 250,
    changePercent: 6.41,
    changeLabel: '+6.41%',
    hourChangeAbs: '+3.12',
    hourChangePct: '1.45%',
    hourPositive: true,
    high24h: 224.1,
    low24h: 204.3,
    marketClosed: false,
    sparkline: [30, 32, 34, 33, 36, 38, 40, 39, 44, 47, 46, 50, 54, 52, 56, 58, 61, 60, 65, 67, 71, 69, 73, 76],
    sentiment: { buyPercent: 79, sellPercent: 21, shift24h: '+5.4% Long' },
    topMover: true,
    marketHours: '24/7',
  },
  {
    id: 'fetusd',
    symbol: 'FETUSD#',
    name: 'Fetch AI vs US Dollar',
    chartTitle: 'Fetch AI vs US Dollar',
    category: 'Crypto',
    popular: false,
    iconKey: 'fetusd',
    bid: 0.11842,
    ask: 0.11884,
    decimals: 5,
    spreadInt: '42',
    spreadLabel: '0.00042',
    spreadCostPerLot: 4.2,
    contractSize: 10000,
    unitLabel: 'Token(s)',
    defaultQty: 100,
    requiredMarginLabel: '$0.12',
    leverageNum: 100,
    changePercent: 12.95,
    changeLabel: '+12.95%',
    hourChangeAbs: '+0.0041',
    hourChangePct: '3.58%',
    hourPositive: true,
    high24h: 0.1224,
    low24h: 0.1041,
    marketClosed: false,
    sparkline: [26, 25, 23, 24, 24, 23, 25, 27, 29, 34, 33, 36, 39, 44, 41, 44, 42, 43, 41, 38, 41, 46, 48, 52],
    sentiment: { buyPercent: 83, sellPercent: 17, shift24h: '+6.8% Long' },
    topMover: true,
    marketHours: '24/7',
  },
  {
    id: 'lrcusd',
    symbol: 'LRCUSD#',
    name: 'Loopring vs US Dollar',
    chartTitle: 'Loopring vs US Dollar',
    category: 'Crypto',
    popular: false,
    iconKey: 'lrcusd',
    bid: 0.00626,
    ask: 0.00634,
    decimals: 5,
    spreadInt: '8',
    spreadLabel: '0.00008',
    spreadCostPerLot: 0.8,
    contractSize: 10000,
    unitLabel: 'Token(s)',
    defaultQty: 1000,
    requiredMarginLabel: '$0.06',
    leverageNum: 100,
    changePercent: 10.53,
    changeLabel: '+10.53%',
    hourChangeAbs: '+0.00024',
    hourChangePct: '3.98%',
    hourPositive: true,
    high24h: 0.00668,
    low24h: 0.00565,
    marketClosed: false,
    sparkline: [22, 23, 23, 22, 22, 23, 24, 30, 31, 31, 31, 31, 31, 33, 33, 33, 33, 33, 32, 31, 31, 30, 34, 43],
    sentiment: { buyPercent: 77, sellPercent: 23, shift24h: '+4.9% Long' },
    marketHours: '24/7',
  },
  {
    id: 'sandusd',
    symbol: 'SANDUSD#',
    name: 'The Sandbox vs US Dollar',
    chartTitle: 'The Sandbox vs US Dollar',
    category: 'Crypto',
    popular: false,
    iconKey: 'sandusd',
    bid: 0.03468,
    ask: 0.03484,
    decimals: 5,
    spreadInt: '16',
    spreadLabel: '0.00016',
    spreadCostPerLot: 1.6,
    contractSize: 10000,
    unitLabel: 'Token(s)',
    defaultQty: 100,
    requiredMarginLabel: '$0.03',
    leverageNum: 100,
    changePercent: 7.78,
    changeLabel: '+7.78%',
    hourChangeAbs: '+0.00082',
    hourChangePct: '2.42%',
    hourPositive: true,
    high24h: 0.0359,
    low24h: 0.0321,
    marketClosed: false,
    sparkline: [32, 32, 33, 35, 36, 36, 37, 37, 38, 41, 43, 44, 45, 48, 46, 47, 46, 45, 46, 44, 46, 48, 52, 55],
    sentiment: { buyPercent: 71, sellPercent: 29, shift24h: '+2.4% Long' },
    marketHours: '24/7',
  },
  {
    id: 'zecusd',
    symbol: 'ZECUSD#',
    name: 'Zcash vs US Dollar',
    chartTitle: 'Zcash vs US Dollar',
    category: 'Crypto',
    popular: false,
    iconKey: 'zecusd',
    bid: 710.8,
    ask: 712.04,
    decimals: 2,
    spreadInt: '124',
    spreadLabel: '1.24',
    spreadCostPerLot: 1.24,
    contractSize: 1,
    unitLabel: 'Token(s)',
    defaultQty: 0.1,
    requiredMarginLabel: '$0.71',
    leverageNum: 100,
    changePercent: -5.92,
    changeLabel: '-5.92%',
    hourChangeAbs: '-8.40',
    hourChangePct: '-1.17%',
    hourPositive: false,
    high24h: 761.0,
    low24h: 702.4,
    marketClosed: false,
    sparkline: [72, 70, 68, 69, 66, 63, 64, 60, 58, 59, 55, 53, 54, 51, 48, 49, 46, 44, 42, 43, 39, 36, 34, 30],
    sentiment: { buyPercent: 29, sellPercent: 71, shift24h: '-4.6% Short' },
    topMover: true,
    marketHours: '24/7',
  },
  {
    id: 'atomusd',
    symbol: 'ATOMUSD#',
    name: 'Cosmos vs US Dollar',
    chartTitle: 'Cosmos vs US Dollar',
    category: 'Crypto',
    popular: false,
    iconKey: 'atomusd',
    bid: 1.209,
    ask: 1.213,
    decimals: 3,
    spreadInt: '4',
    spreadLabel: '0.004',
    spreadCostPerLot: 0.4,
    contractSize: 100,
    unitLabel: 'Token(s)',
    defaultQty: 10,
    requiredMarginLabel: '$0.12',
    leverageNum: 100,
    changePercent: -1.7,
    changeLabel: '-1.70%',
    hourChangeAbs: '-0.011',
    hourChangePct: '-0.90%',
    hourPositive: false,
    high24h: 1.258,
    low24h: 1.198,
    marketClosed: false,
    sparkline: [58, 56, 57, 54, 52, 53, 50, 48, 49, 47, 48, 45, 44, 45, 42, 43, 41, 40, 39, 40, 38, 37, 36, 35],
    sentiment: { buyPercent: 44, sellPercent: 56, shift24h: '-1.8% Short' },
    marketHours: '24/7',
  },
  {
    id: 'usdzar',
    symbol: 'USDZAR#',
    name: 'US Dollar vs South African Rand',
    chartTitle: 'US Dollar vs South African Rand',
    category: 'Forex',
    popular: false,
    iconKey: 'usdzar',
    bid: 17.5152,
    ask: 17.5222,
    decimals: 4,
    spreadInt: '70',
    spreadLabel: '7.0 pips',
    spreadCostPerLot: 4.0,
    contractSize: 100000,
    unitLabel: 'Units',
    defaultQty: 0.01,
    requiredMarginLabel: '$2.50',
    leverageNum: 400,
    changePercent: -0.08,
    changeLabel: '-0.08%',
    hourChangeAbs: '-0.012',
    hourChangePct: '-0.07%',
    hourPositive: false,
    high24h: 17.641,
    low24h: 17.448,
    marketClosed: false,
    sparkline: [50, 49, 48, 47, 49, 48, 50, 47, 46, 48, 49, 48, 46, 44, 42, 45, 43, 42, 46, 54, 58, 56, 52, 50],
    sentiment: { buyPercent: 15, sellPercent: 85, shift24h: '-5.1% Short' },
    marketHours: '24/5',
  },
  {
    id: 'usdmxn',
    symbol: 'USDMXN#',
    name: 'US Dollar vs Mexican Peso',
    chartTitle: 'US Dollar vs Mexican Peso',
    category: 'Forex',
    popular: false,
    iconKey: 'usdmxn',
    bid: 19.70492,
    ask: 19.71192,
    decimals: 5,
    spreadInt: '70',
    spreadLabel: '7.0 pips',
    spreadCostPerLot: 3.55,
    contractSize: 100000,
    unitLabel: 'Units',
    defaultQty: 0.01,
    requiredMarginLabel: '$2.50',
    leverageNum: 400,
    changePercent: 0.65,
    changeLabel: '+0.65%',
    hourChangeAbs: '+0.042',
    hourChangePct: '0.21%',
    hourPositive: true,
    high24h: 19.825,
    low24h: 19.532,
    marketClosed: false,
    sparkline: [42, 40, 41, 39, 38, 40, 39, 41, 40, 42, 43, 41, 43, 42, 44, 42, 40, 45, 48, 52, 50, 56, 58, 63],
    sentiment: { buyPercent: 20, sellPercent: 80, shift24h: '-3.8% Short' },
    marketHours: '24/5',
  },
  {
    id: 'vix',
    symbol: 'VIX-DEC26',
    name: 'CBOE Volatility Index Future',
    chartTitle: 'VIX-DEC26',
    category: 'Indices',
    popular: false,
    iconKey: 'vix',
    bid: 24.36,
    ask: 24.44,
    decimals: 2,
    spreadInt: '8',
    spreadLabel: '0.08',
    spreadCostPerLot: 8.0,
    contractSize: 100,
    unitLabel: 'Contract(s)',
    defaultQty: 1,
    requiredMarginLabel: '$4.88',
    leverageNum: 50,
    changePercent: -3.63,
    changeLabel: '-3.63%',
    hourChangeAbs: '-0.34',
    hourChangePct: '-1.38%',
    hourPositive: false,
    high24h: 25.65,
    low24h: 24.18,
    marketClosed: true,
    closedUntil: 'Nov 27, 04:32',
    opensIn: '2h 13m',
    sparkline: [68, 66, 61, 55, 50, 46, 47, 45, 44, 43, 44, 42, 42, 41, 42, 41, 40, 40, 39, 39, 38, 38, 37, 36],
    sentiment: { buyPercent: 22, sellPercent: 78, shift24h: '-4.2% Short' },
    topMover: true,
    marketHours: '23/5',
  },
  {
    id: 'us500',
    symbol: 'US500#',
    name: 'US S&P 500 Cash Index',
    chartTitle: 'US500',
    category: 'Indices',
    popular: false,
    iconKey: 'vix',
    customIcon: 'us500',
    bid: 6018.4,
    ask: 6019.0,
    decimals: 1,
    spreadInt: '6',
    spreadLabel: '0.6',
    spreadCostPerLot: 0.6,
    contractSize: 1,
    unitLabel: 'Contract(s)',
    defaultQty: 0.1,
    requiredMarginLabel: '$1.20',
    leverageNum: 500,
    changePercent: 1.18,
    changeLabel: '+1.18%',
    hourChangeAbs: '+14.2',
    hourChangePct: '0.24%',
    hourPositive: true,
    high24h: 6034.8,
    low24h: 5946.2,
    marketClosed: true,
    closedUntil: 'Nov 27, 04:32',
    opensIn: '2h 13m',
    sparkline: [41, 42, 44, 43, 45, 47, 46, 49, 51, 50, 52, 54, 55, 56, 57, 58, 59, 61, 60, 63, 64, 65, 67, 68],
    sentiment: { buyPercent: 71, sellPercent: 29, shift24h: '+2.8% Long' },
    marketHours: '23/5',
  },
  {
    id: 'netflix',
    symbol: 'Netflix',
    name: 'Netflix Inc (NFLX.OQ)',
    chartTitle: 'Netflix Inc',
    category: 'Stocks',
    popular: false,
    iconKey: 'netflix',
    bid: 59.15,
    ask: 59.19,
    decimals: 2,
    spreadInt: '4',
    spreadLabel: '0.04',
    spreadCostPerLot: 0.4,
    contractSize: 10,
    unitLabel: 'Share(s)',
    defaultQty: 1,
    requiredMarginLabel: '$2.96',
    leverageNum: 20,
    changePercent: 0.84,
    changeLabel: '+0.84%',
    hourChangeAbs: '+0.28',
    hourChangePct: '0.47%',
    hourPositive: true,
    high24h: 59.95,
    low24h: 58.42,
    marketClosed: true,
    closedUntil: 'Nov 27, 14:30',
    opensIn: '12h 11m',
    sparkline: [42, 41, 43, 44, 43, 45, 46, 45, 47, 48, 47, 49, 50, 52, 51, 53, 54, 53, 56, 55, 57, 58, 57, 60],
    sentiment: { buyPercent: 88, sellPercent: 12, shift24h: '+1.9% Long' },
    marketHours: '14:30–21:00 GMT',
  },
  {
    id: 'nvidia',
    symbol: 'Nvidia',
    name: 'NVIDIA Corp (NVDA.OQ)',
    chartTitle: 'NVIDIA Corp',
    category: 'Stocks',
    popular: false,
    iconKey: 'nvidia',
    bid: 138.55,
    ask: 138.65,
    decimals: 2,
    spreadInt: '10',
    spreadLabel: '0.10',
    spreadCostPerLot: 1.0,
    contractSize: 10,
    unitLabel: 'Share(s)',
    defaultQty: 1,
    requiredMarginLabel: '$6.93',
    leverageNum: 20,
    changePercent: 3.94,
    changeLabel: '+3.94%',
    hourChangeAbs: '+1.84',
    hourChangePct: '1.34%',
    hourPositive: true,
    high24h: 140.2,
    low24h: 133.1,
    marketClosed: true,
    closedUntil: 'Nov 27, 14:30',
    opensIn: '12h 11m',
    sparkline: [34, 36, 35, 38, 40, 42, 41, 44, 47, 46, 49, 52, 51, 54, 57, 56, 59, 61, 60, 64, 65, 67, 69, 71],
    sentiment: { buyPercent: 81, sellPercent: 19, shift24h: '+3.6% Long' },
    topMover: true,
    marketHours: '14:30–21:00 GMT',
  },
  {
    id: 'intel',
    symbol: 'Intel',
    name: 'Intel Corp (INTC.OQ)',
    chartTitle: 'Intel Corp',
    category: 'Stocks',
    popular: false,
    iconKey: 'intel',
    bid: 24.16,
    ask: 24.2,
    decimals: 2,
    spreadInt: '4',
    spreadLabel: '0.04',
    spreadCostPerLot: 0.4,
    contractSize: 10,
    unitLabel: 'Share(s)',
    defaultQty: 1,
    requiredMarginLabel: '$1.21',
    leverageNum: 20,
    changePercent: 1.42,
    changeLabel: '+1.42%',
    hourChangeAbs: '+0.19',
    hourChangePct: '0.79%',
    hourPositive: true,
    high24h: 24.55,
    low24h: 23.72,
    marketClosed: true,
    closedUntil: 'Nov 27, 14:30',
    opensIn: '12h 11m',
    sparkline: [36, 37, 36, 38, 40, 39, 41, 43, 42, 44, 46, 45, 48, 49, 51, 50, 53, 55, 54, 56, 58, 57, 60, 62],
    sentiment: { buyPercent: 84, sellPercent: 16, shift24h: '+2.5% Long' },
    marketHours: '14:30–21:00 GMT',
  },
  {
    id: 'apple',
    symbol: 'Apple',
    name: 'Apple Inc (AAPL.OQ)',
    chartTitle: 'Apple Inc',
    category: 'Stocks',
    popular: false,
    iconKey: 'apple',
    bid: 234.78,
    ask: 234.86,
    decimals: 2,
    spreadInt: '8',
    spreadLabel: '0.08',
    spreadCostPerLot: 0.8,
    contractSize: 10,
    unitLabel: 'Share(s)',
    defaultQty: 1,
    requiredMarginLabel: '$11.74',
    leverageNum: 20,
    changePercent: 1.12,
    changeLabel: '+1.12%',
    hourChangeAbs: '+0.95',
    hourChangePct: '0.41%',
    hourPositive: true,
    high24h: 236.4,
    low24h: 231.9,
    marketClosed: true,
    closedUntil: 'Nov 27, 14:30',
    opensIn: '12h 11m',
    sparkline: [44, 45, 44, 46, 47, 48, 47, 49, 51, 50, 52, 53, 52, 54, 55, 56, 55, 57, 58, 59, 60, 61, 62, 64],
    sentiment: { buyPercent: 79, sellPercent: 21, shift24h: '+1.4% Long' },
    marketHours: '14:30–21:00 GMT',
  },
  {
    id: 'tesla',
    symbol: 'Tesla',
    name: 'Tesla Inc (TSLA.OQ)',
    chartTitle: 'Tesla Inc',
    category: 'Stocks',
    popular: false,
    iconKey: 'tesla',
    bid: 312.08,
    ask: 312.22,
    decimals: 2,
    spreadInt: '14',
    spreadLabel: '0.14',
    spreadCostPerLot: 1.4,
    contractSize: 10,
    unitLabel: 'Share(s)',
    defaultQty: 1,
    requiredMarginLabel: '$15.61',
    leverageNum: 20,
    changePercent: -1.48,
    changeLabel: '-1.48%',
    hourChangeAbs: '-2.14',
    hourChangePct: '-0.68%',
    hourPositive: false,
    high24h: 319.4,
    low24h: 309.6,
    marketClosed: true,
    closedUntil: 'Nov 27, 14:30',
    opensIn: '12h 11m',
    sparkline: [62, 60, 61, 58, 56, 57, 54, 53, 51, 52, 49, 48, 47, 48, 45, 44, 45, 43, 42, 41, 40, 39, 38, 37],
    sentiment: { buyPercent: 58, sellPercent: 42, shift24h: '-1.2% Short' },
    marketHours: '14:30–21:00 GMT',
    subCategory: 'Turbo',
  },
  {
    id: 'etf-spy',
    symbol: 'SPY',
    name: 'SPDR S&P 500 ETF Trust',
    chartTitle: 'SPY ETF',
    category: 'Stocks',
    popular: false,
    iconKey: 'vix',
    customIcon: 'us500',
    bid: 602.45,
    ask: 602.52,
    decimals: 2,
    spreadInt: '0.07',
    spreadLabel: '0.07',
    spreadCostPerLot: 0.7,
    contractSize: 10,
    unitLabel: 'Share(s)',
    defaultQty: 1,
    requiredMarginLabel: '$30.12',
    leverageNum: 20,
    changePercent: 0.54,
    changeLabel: '+0.54%',
    hourChangeAbs: '+1.20',
    hourChangePct: '0.20%',
    hourPositive: true,
    high24h: 604.2,
    low24h: 599.1,
    marketClosed: false,
    sparkline: [50, 52, 51, 53, 54, 55, 56, 55, 57, 58, 59, 60, 61, 60, 62, 63, 64, 63, 65, 66, 65, 67, 68, 69],
    sentiment: { buyPercent: 71, sellPercent: 29, shift24h: '+1.4% Long' },
    marketHours: '14:30–21:00 GMT',
    subCategory: 'ETF',
  },
  {
    id: 'etf-qqq',
    symbol: 'QQQ',
    name: 'Invesco QQQ Trust ETF',
    chartTitle: 'QQQ ETF',
    category: 'Stocks',
    popular: false,
    iconKey: 'vix',
    customIcon: 'us100',
    bid: 528.18,
    ask: 528.26,
    decimals: 2,
    spreadInt: '0.08',
    spreadLabel: '0.08',
    spreadCostPerLot: 0.8,
    contractSize: 10,
    unitLabel: 'Share(s)',
    defaultQty: 1,
    requiredMarginLabel: '$26.41',
    leverageNum: 20,
    changePercent: 0.89,
    changeLabel: '+0.89%',
    hourChangeAbs: '+1.85',
    hourChangePct: '0.35%',
    hourPositive: true,
    high24h: 530.4,
    low24h: 524.0,
    marketClosed: false,
    sparkline: [45, 47, 48, 47, 50, 52, 51, 54, 55, 56, 58, 57, 59, 61, 60, 63, 64, 63, 66, 67, 68, 69, 70, 72],
    sentiment: { buyPercent: 75, sellPercent: 25, shift24h: '+2.2% Long' },
    marketHours: '14:30–21:00 GMT',
    subCategory: 'ETF',
  },
  {
    id: 'thematic-ai',
    symbol: 'AI-Tech',
    name: 'Global AI & Robotics Index',
    chartTitle: 'AI-Tech Index',
    category: 'Indices',
    popular: false,
    iconKey: 'nvidia',
    bid: 1428.6,
    ask: 1429.4,
    decimals: 2,
    spreadInt: '0.8',
    spreadLabel: '0.80',
    spreadCostPerLot: 0.8,
    contractSize: 1,
    unitLabel: 'Contract(s)',
    defaultQty: 1,
    requiredMarginLabel: '$7.14',
    leverageNum: 200,
    changePercent: 1.94,
    changeLabel: '+1.94%',
    hourChangeAbs: '+8.40',
    hourChangePct: '0.59%',
    hourPositive: true,
    high24h: 1435.0,
    low24h: 1398.0,
    marketClosed: false,
    sparkline: [40, 43, 45, 46, 49, 51, 50, 54, 56, 58, 60, 62, 61, 65, 67, 68, 70, 72, 74, 73, 76, 78, 79, 82],
    sentiment: { buyPercent: 81, sellPercent: 19, shift24h: '+3.1% Long' },
    marketHours: '14:30–21:00 GMT',
    subCategory: 'Thematic',
  },
  {
    id: 'thematic-clean',
    symbol: 'CleanEnergy',
    name: 'Global Clean Energy Index',
    chartTitle: 'CleanEnergy Index',
    category: 'Indices',
    popular: false,
    iconKey: 'metals',
    bid: 412.35,
    ask: 412.75,
    decimals: 2,
    spreadInt: '0.4',
    spreadLabel: '0.40',
    spreadCostPerLot: 0.4,
    contractSize: 1,
    unitLabel: 'Contract(s)',
    defaultQty: 1,
    requiredMarginLabel: '$2.06',
    leverageNum: 200,
    changePercent: -0.62,
    changeLabel: '-0.62%',
    hourChangeAbs: '-1.15',
    hourChangePct: '-0.28%',
    hourPositive: false,
    high24h: 416.8,
    low24h: 410.1,
    marketClosed: false,
    sparkline: [60, 58, 59, 57, 56, 55, 56, 54, 53, 52, 53, 51, 50, 49, 50, 48, 47, 48, 46, 45, 46, 45, 44, 43],
    sentiment: { buyPercent: 47, sellPercent: 53, shift24h: '-0.9% Short' },
    marketHours: '14:30–21:00 GMT',
    subCategory: 'Thematic',
  },
];

export function formatPrice(value: number, decimals: number): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

const SYMBOL_ALIASES: Record<string, string> = {
  'gold#': 'GOLD.i#',
  gold: 'GOLD.i#',
  'gold24/7': 'GOLD.i#',
  'silver#': 'SILVER.i#',
  silver: 'SILVER.i#',
  'usoil#': 'OILCash#',
  usoil: 'OILCash#',
};

export function findInstrumentBySymbol(symbol: string): MarketInstrument {
  const normalized = symbol.trim().toLowerCase();
  const aliased = SYMBOL_ALIASES[normalized];
  const lookup = (aliased ?? symbol).trim().toLowerCase();

  const exact = MARKET_INSTRUMENTS.find((item) => item.symbol.toLowerCase() === lookup);
  if (exact) return exact;

  const stripped = lookup.replace(/(\.i)?#$/, '');
  const fuzzy = MARKET_INSTRUMENTS.find(
    (item) => item.symbol.toLowerCase().replace(/(\.i)?#$/, '') === stripped
  );
  return fuzzy ?? MARKET_INSTRUMENTS[1]; // Default to BTCUSD#
}

/* ==========================================================================
   Deterministic High-Fidelity OHLC Candlestick Series Generator
   Sculpted to match the real TradingView price action in XM screenshots
   ========================================================================== */

const TIMEFRAME_META: Record<
  Timeframe,
  { count: number; stepMinutes: number; tvCode: string; ampScale: number }
> = {
  '1m': { count: 78, stepMinutes: 1, tvCode: '1', ampScale: 1.0 },
  '5m': { count: 76, stepMinutes: 5, tvCode: '5', ampScale: 1.8 },
  '15m': { count: 74, stepMinutes: 15, tvCode: '15', ampScale: 2.8 },
  '1H': { count: 74, stepMinutes: 60, tvCode: '60', ampScale: 4.5 },
  '4H': { count: 72, stepMinutes: 240, tvCode: '240', ampScale: 7.2 },
  '1D': { count: 72, stepMinutes: 1440, tvCode: 'D', ampScale: 12.0 },
  '1W': { count: 68, stepMinutes: 10080, tvCode: 'W', ampScale: 20.0 },
};

export function getTimeframeTvCode(tf: Timeframe): string {
  return TIMEFRAME_META[tf].tvCode;
}

// Hand-sculpted 1m BTCUSD# close curve matching step_121_shot_1_markets_btcusd_open.png (78 candles)
const BTC_1M_WAYPOINTS: number[] = [
  60582, 60590, 60612, 60642, 60662, 60638, 60624, 60602, 60598, 60618,
  60620, 60625, 60634, 60645, 60634, 60648, 60654, 60668, 60676, 60686,
  60702, 60696, 60670, 60662, 60676, 60694, 60718, 60748, 60742, 60712,
  60710, 60744, 60736, 60722, 60720, 60722, 60725, 60721, 60675, 60706,
  60730, 60722, 60702, 60714, 60738, 60746, 60744, 60748, 60754, 60738,
  60732, 60718, 60698, 60694, 60716, 60706, 60696, 60670, 60678, 60666,
  60686, 60674, 60682, 60696, 60716, 60698, 60714, 60730, 60754, 60740,
  60744, 60752, 60760, 60790, 60796, 60814, 60786, 60762.55,
];

// Hand-sculpted 1m GOLD.i# close curve matching step_117_shot_1_markets.png (76 candles)
const GOLD_1M_WAYPOINTS: number[] = [
  3567.75, 3566.95, 3567.1, 3567.6, 3567.25, 3567.1, 3567.45, 3568.25, 3568.18, 3567.52,
  3568.18, 3567.85, 3567.62, 3567.74, 3567.6, 3567.15, 3566.22, 3566.62, 3566.55, 3566.35,
  3566.65, 3566.08, 3565.38, 3566.15, 3567.35, 3567.22, 3568.38, 3568.58, 3568.98, 3568.62,
  3568.42, 3568.52, 3569.1, 3569.85, 3569.52, 3569.38, 3569.58, 3569.42, 3568.96, 3568.82,
  3568.25, 3568.26, 3568.32, 3568.65, 3569.05, 3568.98, 3568.92, 3568.68, 3568.58, 3568.14,
  3568.28, 3569.02, 3568.9, 3568.45, 3568.34, 3568.4, 3568.22, 3568.12, 3567.55, 3567.92,
  3567.82, 3567.58, 3567.65, 3567.22, 3567.12, 3567.24, 3567.18, 3567.21, 3567.15, 3567.1,
  3566.96, 3566.55, 3566.5, 3566.7, 3565.98, 3566.19,
];

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function formatAxisTime(tsMs: number, timeframe: Timeframe): { label: string; isMajor: boolean } {
  const d = new Date(tsMs);
  if (timeframe === '1D' || timeframe === '1W') {
    const mon = d.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
    const day = d.getUTCDate();
    return { label: `${day} ${mon}`, isMajor: day === 1 };
  }
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return { label: `${hh}:${mm}`, isMajor: mm === '00' };
}

export function generateOhlcSeries(
  instrument: MarketInstrument,
  timeframe: Timeframe
): OhlcCandle[] {
  const meta = TIMEFRAME_META[timeframe];
  const seedBase =
    instrument.symbol.split('').reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 13), 0) +
    timeframe.charCodeAt(0) * 97 +
    timeframe.length * 31;
  const rand = seededRandom(seedBase);

  const round = (v: number) => Number(v.toFixed(instrument.decimals));

  // Anchor end timestamps to CURRENT live wall-clock bucket so real-time ticks never bridge across days!
  const stepMs = meta.stepMinutes * 60_000;
  const anchorMs = Math.floor(Date.now() / stepMs) * stepMs;

  // Special exact sculpted 1m series for BTCUSD# and GOLD.i# — rebased cleanly to instrument.bid (0.00 cliff!)
  if (instrument.symbol === 'BTCUSD#' && timeframe === '1m') {
    const candles: OhlcCandle[] = [];
    const total = BTC_1M_WAYPOINTS.length;
    const targetBid = Number.isFinite(instrument.bid) && instrument.bid > 0 ? instrument.bid : 60746.95;
    const baseEnd = 60746.95;
    const shift = targetBid - baseEnd;
    for (let i = 0; i < total; i++) {
      const ts = anchorMs - (total - 1 - i) * 60_000;
      const { label, isMajor } = formatAxisTime(ts, timeframe);
      const isLast = i === total - 1;
      const open = (i === 0 ? 60572.0 : BTC_1M_WAYPOINTS[i - 1]) + shift;
      const close = (isLast ? baseEnd : BTC_1M_WAYPOINTS[i]) + shift;
      const bodyTop = Math.max(open, close);
      const bodyBot = Math.min(open, close);
      const wickUp = isLast ? 4.0 : 3 + rand() * (i % 7 === 0 ? 28 : 13);
      const wickDn = isLast ? 2.0 : 3 + rand() * (i % 9 === 0 ? 24 : 11);
      candles.push({
        time: label,
        timestampMs: ts,
        open: round(open),
        high: round(bodyTop + wickUp),
        low: round(Math.max(0.01, bodyBot - wickDn)),
        close: round(close),
        isMajorTick: isMajor,
      });
    }
    return candles;
  }

  if (instrument.symbol === 'GOLD.i#' && timeframe === '1m') {
    const candles: OhlcCandle[] = [];
    const total = GOLD_1M_WAYPOINTS.length;
    const targetBid = Number.isFinite(instrument.bid) && instrument.bid > 0 ? instrument.bid : 3622.22;
    const baseEnd = 3565.71;
    const amp = 2.6; // Authentic ~$14 intraday Gold swing matching live XM video
    const mapPt = (v: number) => targetBid + (v - baseEnd) * amp;
    for (let i = 0; i < total; i++) {
      const ts = anchorMs - (total - 1 - i) * 60_000;
      const { label, isMajor } = formatAxisTime(ts, timeframe);
      const isLast = i === total - 1;
      const open = mapPt(i === 0 ? 3567.85 : GOLD_1M_WAYPOINTS[i - 1]);
      const close = isLast ? targetBid : mapPt(GOLD_1M_WAYPOINTS[i]);
      const bodyTop = Math.max(open, close);
      const bodyBot = Math.min(open, close);
      const wickUp = 0.12 + rand() * (i % 6 === 0 ? 1.15 : 0.45);
      const wickDn = 0.12 + rand() * (i % 8 === 0 ? 1.05 : 0.42);
      candles.push({
        time: label,
        timestampMs: ts,
        open: round(open),
        high: round(bodyTop + wickUp),
        low: round(Math.max(0.01, bodyBot - wickDn)),
        close: round(close),
        isMajorTick: isMajor,
      });
    }
    return candles;
  }

  // Generic realistic OHLC generator for every other instrument & timeframe
  const count = meta.count;
  const endPrice = instrument.bid;
  const baseSpan = Math.max(instrument.high24h - instrument.low24h, endPrice * 0.0045);
  const stepVol = (baseSpan / 18) * Math.sqrt(meta.ampScale);
  const drift = (instrument.changePercent >= 0 ? 1 : -1) * stepVol * 0.085;

  const rawCloses: number[] = [0];
  let regime = 0;
  for (let i = 1; i < count; i++) {
    if (i % 11 === 0) {
      regime = (rand() - 0.48) * 1.4;
    }
    const shock = (rand() - 0.5) * 2.1;
    const wave = Math.sin(i * 0.24 + (seedBase % 10)) * 0.45;
    const delta = (shock + regime * 0.38 + wave * 0.35) * stepVol + drift;
    rawCloses.push(rawCloses[i - 1] + delta);
  }

  const finalShift = endPrice - rawCloses[count - 1];
  const candles: OhlcCandle[] = [];
  for (let i = 0; i < count; i++) {
    const ts = anchorMs - (count - 1 - i) * meta.stepMinutes * 60_000;
    const { label, isMajor } = formatAxisTime(ts, timeframe);
    const close = i === count - 1 ? endPrice : Math.max(endPrice * 0.25, rawCloses[i] + finalShift);
    const prevClose =
      i === 0
        ? Math.max(endPrice * 0.25, close - (rand() - 0.5) * stepVol * 0.8)
        : candles[i - 1].close;
    const open = prevClose;
    const bodyTop = Math.max(open, close);
    const bodyBot = Math.min(open, close);
    const wickUp = (0.12 + rand() * (i % 7 === 0 ? 1.35 : 0.65)) * stepVol;
    const wickDn = (0.12 + rand() * (i % 8 === 0 ? 1.25 : 0.6)) * stepVol;
    candles.push({
      time: label,
      timestampMs: ts,
      open: round(open),
      high: round(bodyTop + wickUp),
      low: round(Math.max(endPrice * 0.1, bodyBot - wickDn)),
      close: round(close),
      isMajorTick: isMajor,
    });
  }

  return candles;
}

/* ==========================================================================
   Legacy Compatibility Helpers (for TradePage / ResearchPage compilation)
   ========================================================================== */

export interface ChartSeriesData {
  labels: string[];
  prices: number[];
  high: number;
  low: number;
  open: number;
  changePct: number;
}

export function generateTimeframeSeries(
  instrument: MarketInstrument,
  timeframe: Timeframe
): ChartSeriesData {
  const candles = generateOhlcSeries(instrument, timeframe);
  const labels = candles.map((c) => c.time);
  const prices = candles.map((c) => c.close);
  const open = candles[0]?.open ?? instrument.bid;
  const close = candles[candles.length - 1]?.close ?? instrument.bid;
  const high = Math.max(...candles.map((c) => c.high));
  const low = Math.min(...candles.map((c) => c.low));
  const changePct = open > 0 ? ((close - open) / open) * 100 : instrument.changePercent;
  return { labels, prices, high, low, open, changePct };
}

/* ==========================================================================
   Research Portal Data: Top Stories, Economic Calendar & Market Sentiment
   ========================================================================== */

export type ResearchStoryCategory = 'All' | 'Macro' | 'Crypto' | 'Metals' | 'Forex' | 'Equities';

export interface ResearchStory {
  id: string;
  source: string;
  timestamp: string;
  readTime: string;
  category: Exclude<ResearchStoryCategory, 'All'>;
  title: string;
  excerpt: string;
  symbols: { name: string; iconKey: InstrumentIconKey }[];
  aiSentiment: 'Bullish' | 'Bearish' | 'Neutral';
  keyTakeaway: string;
  aiSummary: string[];
}

export const RESEARCH_STORY_CATEGORIES: ResearchStoryCategory[] = [
  'All',
  'Macro',
  'Crypto',
  'Metals',
  'Forex',
  'Equities',
];

export const RESEARCH_STORIES: ResearchStory[] = [
  {
    id: 'res-story-1',
    source: 'REUTERS',
    timestamp: '27/11/26  00:39',
    readTime: '2 min read',
    category: 'Metals',
    title: 'Gold drifts lower as Fed rate-hike fears loom ahead of PCE inflation print',
    excerpt:
      'Bullion slipped from session highs in Asian trading as 10-year Treasury yields firmed following hawkish commentary from Federal Reserve officials.',
    symbols: [
      { name: 'GOLD.i#', iconKey: 'gold' },
      { name: 'SILVER.i#', iconKey: 'silver' },
      { name: 'HSBC', iconKey: 'hsbc' },
      { name: 'GOLD24/7', iconKey: 'gold247' },
    ],
    aiSentiment: 'Bearish',
    keyTakeaway: 'Watch $3,565 support on GOLD.i# ahead of US Core PCE release.',
    aiSummary: [
      'Spot gold edged down 0.64% into the rollover break as Treasury yields climbed on hawkish Federal Reserve commentary.',
      'Precious metals traders trimmed long exposure ahead of upcoming U.S. PCE inflation data while keeping 74% net long retail positioning.',
      'Silver and platinum followed gold while USD strength pressured non-yielding bullion assets.',
    ],
  },
  {
    id: 'res-story-2',
    source: 'REUTERS',
    timestamp: '27/11/26  00:32',
    readTime: '3 min read',
    category: 'Crypto',
    title: 'Bitcoin rebounds above $60,700 as institutional ETF inflows turn net positive',
    excerpt:
      'Spot Bitcoin liquidity strengthened across major exchanges as overnight institutional bids absorbed intraday profit-taking.',
    symbols: [
      { name: 'BTCUSD#', iconKey: 'btcusd' },
      { name: 'ETHUSD#', iconKey: 'ethusd' },
      { name: 'SOLUSD#', iconKey: 'solusd' },
    ],
    aiSentiment: 'Bullish',
    keyTakeaway: 'BTCUSD# holding firm near $60,746 with +0.85% session gain.',
    aiSummary: [
      'BTCUSD# climbed steadily from $60,580 intraday lows to test $60,818 before modest consolidation.',
      'ETHUSD# advanced +1.09% toward $1,703 as cross-exchange funding rates normalized.',
      'Liquidity providers reported tight 15-point spreads across XM crypto CFDs.',
    ],
  },
  {
    id: 'res-story-3',
    source: 'REUTERS',
    timestamp: '27/11/26  00:26',
    readTime: '2 min read',
    category: 'Forex',
    title: "Mexico's central bank raises 2026 growth forecast on resilient export demand",
    excerpt:
      'Banxico nudged its 2026 GDP growth projection higher in its quarterly inflation report, bolstering conviction among short USDMXN traders.',
    symbols: [
      { name: 'USDMXN#', iconKey: 'usdmxn' },
      { name: 'USDZAR#', iconKey: 'usdzar' },
    ],
    aiSentiment: 'Bullish',
    keyTakeaway: 'MXN tailwinds align with 80% Sell retail bias on USDMXN#.',
    aiSummary: [
      'Banxico revised its 2026 GDP growth projection upward, citing resilient manufacturing exports and nearshoring inflows.',
      'USDMXN traders increased short positioning (80% Sell sentiment) following the upbeat domestic outlook.',
      'Policymakers reiterated a cautious, data-dependent path for benchmark rate adjustments into Q1.',
    ],
  },
  {
    id: 'res-story-4',
    source: 'REUTERS',
    timestamp: '26/11/26  23:54',
    readTime: '3 min read',
    category: 'Equities',
    title: 'Wall Street tech shares rally as AI chip demand beats quarterly estimates',
    excerpt:
      'Mega-cap semiconductor and cloud infrastructure leaders powered US100Cash# gains after hyperscaler capital expenditure guidance topped expectations.',
    symbols: [
      { name: 'Nvidia', iconKey: 'nvidia' },
      { name: 'Intel', iconKey: 'intel' },
      { name: 'Apple', iconKey: 'apple' },
      { name: 'US100Cash#', iconKey: 'vix' },
    ],
    aiSentiment: 'Bullish',
    keyTakeaway: 'Semiconductor momentum lifts Nvidia (+3.94%) and US100Cash# (+0.88%).',
    aiSummary: [
      'Semiconductor leaders extended gains after data-center capital expenditure guidance topped Wall Street consensus.',
      'Nvidia and Intel attracted 81% and 84% Buy sentiment respectively across active XM equity CFD accounts.',
      'Volatility futures (VIX-DEC26) dropped 3.63% as broad equity risk appetite returned.',
    ],
  },
  {
    id: 'res-story-5',
    source: 'REUTERS',
    timestamp: '26/11/26  22:40',
    readTime: '2 min read',
    category: 'Macro',
    title: 'ECB policymakers signal measured December easing path as Eurozone services cool',
    excerpt:
      'Eurozone forward swaps priced in a steady 25 bps cut trajectory after flash PMI readings highlighted diverging German industrial and services momentum.',
    symbols: [
      { name: 'EURUSD#', iconKey: 'eurusd' },
      { name: 'GBPUSD#', iconKey: 'gbpusd' },
    ],
    aiSentiment: 'Bearish',
    keyTakeaway: 'Rate-differential pressure keeps EURUSD# capped below 1.0995.',
    aiSummary: [
      'Governing Council members emphasized gradual easing rather than an accelerated 50 bps move.',
      'EURUSD# edged -0.05% lower toward 1.09695 as US-German two-year yield spreads widened slightly.',
      'Traders are closely monitoring Friday Eurozone HICP inflation prints for confirmation.',
    ],
  },
  {
    id: 'res-story-6',
    source: 'REUTERS',
    timestamp: '26/11/26  19:50',
    readTime: '2 min read',
    category: 'Macro',
    title: 'Crude oil climbs above $85.90 as OPEC+ weighs Q1 output discipline',
    excerpt:
      'WTI and Brent cash benchmarks advanced more than 0.8% alongside sharper-than-expected US Cushing inventory drawdowns.',
    symbols: [
      { name: 'OILCash#', iconKey: 'metals' },
      { name: 'USDJPY#', iconKey: 'eurusd' },
    ],
    aiSentiment: 'Bullish',
    keyTakeaway: 'Tighter US stockpile data supports OILCash# ($85.90) and BRENTCash# ($95.01).',
    aiSummary: [
      'EIA data revealed a 2.8 million barrel draw in US commercial crude inventories, beating estimates.',
      'Energy desks expect OPEC+ delegates to maintain voluntary supply curbs into early Q1.',
      'Higher crude benchmarks added modest upward pressure to USDJPY# near 159.26.',
    ],
  },
];

export type EventImpact = 'High' | 'Medium' | 'Low';

export interface EconomicEvent {
  id: string;
  dateLabel: string;
  time: string;
  countryCode: 'US' | 'EU' | 'UK' | 'MX' | 'JP';
  countryName: string;
  currency: string;
  event: string;
  impact: EventImpact;
  forecast: string;
  previous: string;
  actual: string;
  actualBeat?: 'positive' | 'negative' | 'neutral';
  relatedSymbol: string;
}

export const ECONOMIC_CALENDAR_EVENTS: EconomicEvent[] = [
  {
    id: 'ec-1',
    dateLabel: 'Today · 27 Nov',
    time: '13:30 GMT',
    countryCode: 'US',
    countryName: 'United States',
    currency: 'USD',
    event: 'US Core CPI (YoY)',
    impact: 'High',
    forecast: '3.2%',
    previous: '3.3%',
    actual: 'Pending',
    relatedSymbol: 'GOLD.i#',
  },
  {
    id: 'ec-2',
    dateLabel: 'Today · 27 Nov',
    time: '19:00 GMT',
    countryCode: 'US',
    countryName: 'United States',
    currency: 'USD',
    event: 'Fed Interest Rate Decision (FOMC)',
    impact: 'High',
    forecast: '4.50%',
    previous: '4.75%',
    actual: 'Pending',
    relatedSymbol: 'US100Cash#',
  },
  {
    id: 'ec-3',
    dateLabel: 'Today · 27 Nov',
    time: '13:30 GMT',
    countryCode: 'US',
    countryName: 'United States',
    currency: 'USD',
    event: 'US Initial Jobless Claims',
    impact: 'Medium',
    forecast: '215K',
    previous: '213K',
    actual: '211K',
    actualBeat: 'positive',
    relatedSymbol: 'EURUSD#',
  },
  {
    id: 'ec-4',
    dateLabel: 'Tomorrow · 28 Nov',
    time: '07:00 GMT',
    countryCode: 'UK',
    countryName: 'United Kingdom',
    currency: 'GBP',
    event: 'UK Quarterly GDP (QoQ)',
    impact: 'High',
    forecast: '0.2%',
    previous: '0.1%',
    actual: 'Pending',
    relatedSymbol: 'GBPUSD#',
  },
  {
    id: 'ec-5',
    dateLabel: 'Tomorrow · 28 Nov',
    time: '13:15 GMT',
    countryCode: 'EU',
    countryName: 'Eurozone',
    currency: 'EUR',
    event: 'ECB Deposit Facility Rate Decision',
    impact: 'High',
    forecast: '3.00%',
    previous: '3.25%',
    actual: 'Pending',
    relatedSymbol: 'EURUSD#',
  },
  {
    id: 'ec-6',
    dateLabel: 'Fri · 29 Nov',
    time: '13:30 GMT',
    countryCode: 'US',
    countryName: 'United States',
    currency: 'USD',
    event: 'US Non-Farm Payrolls (NFP)',
    impact: 'High',
    forecast: '195K',
    previous: '182K',
    actual: 'Pending',
    relatedSymbol: 'BTCUSD#',
  },
  {
    id: 'ec-7',
    dateLabel: 'Fri · 29 Nov',
    time: '23:30 GMT',
    countryCode: 'JP',
    countryName: 'Japan',
    currency: 'JPY',
    event: 'Tokyo Core CPI (YoY)',
    impact: 'Medium',
    forecast: '2.2%',
    previous: '2.0%',
    actual: 'Pending',
    relatedSymbol: 'USDJPY#',
  },
];
