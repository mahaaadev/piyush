export interface TradingAccount {
  id: string;
  shortLabel: string;
  fullLabel: string;
  accountType: 'Demo' | 'Real';
  platform: string;
  accountSubtitle: string;
  currency: 'USD' | 'EUR';
  equityInt: string;
  equityDec: string;
  pnlDisplay: string;
  pnlState: 'positive' | 'negative' | 'zero';
  pnlPositive: boolean;
  unrealizedPnl: string;
  balance: string;
  margin: string;
  freeMargin: string;
  marginLevel: string;
  credit: string;
  leverage: string;
  roleBadge?: string;
}

export interface PortfolioPosition {
  id: string;
  accountId?: string;
  symbol: string;
  iconKey: InstrumentIconKey;
  quantityShort: string;
  quantityFull: string;
  direction: 'buy' | 'sell';
  pnl: string;
  pnlPositive: boolean;
  tpSl: string;
}

export interface TopMoverItem {
  id: string;
  symbol: string;
  marketSymbol: string;
  iconKey: InstrumentIconKey;
  changePercent: string;
  isPositive: boolean;
}

export type InstrumentIconKey =
  | 'btcusd'
  | 'fetusd'
  | 'lrcusd'
  | 'sandusd'
  | 'zecusd'
  | 'vix'
  | 'atomusd'
  | 'netflix'
  | 'intel'
  | 'nvidia'
  | 'usdzar'
  | 'usdmxn'
  | 'ethusd'
  | 'solusd'
  | 'eurusd'
  | 'gbpusd'
  | 'apple'
  | 'tesla'
  | 'hsbc'
  | 'gold'
  | 'silver'
  | 'metals'
  | 'gold247'
  | 'aptusd'
  | 'bchusd'
  | 'dogeusd'
  | 'aaveusd'
  | 'manausd'
  | 'arbusd'
  | 'ethgbp'
  | 'etheur'
  | 'algousd'
  | 'crvusd';

export interface MarketInstrumentCard {
  id: string;
  symbol: string;
  description: string;
  iconKey: InstrumentIconKey;
  price: string;
  changePercent: string;
  isPositive: boolean;
  sparkline: number[];
  sentiment?: {
    buyPercent: number;
    sellPercent: number;
  };
}

export interface NewsStory {
  id: string;
  source: string;
  timestamp: string;
  title: string;
  symbols: { name: string; iconKey: InstrumentIconKey }[];
  aiSummary: string[];
}

export const ACCOUNTS: TradingAccount[] = [
  {
    id: '92800828',
    shortLabel: 'Standard',
    fullLabel: 'Standard',
    accountType: 'Real',
    platform: 'MT5 Standard',
    accountSubtitle: 'Standard, MT5',
    currency: 'USD',
    equityInt: '$200',
    equityDec: '.00',
    pnlDisplay: '$0.00',
    pnlState: 'zero',
    pnlPositive: true,
    unrealizedPnl: '$0.00',
    balance: '$100.00',
    margin: '$0.00',
    freeMargin: '$200.00',
    marginLevel: '-',
    credit: '$100.00',
    leverage: '1000:1',
  },
  {
    id: '89147415',
    shortLabel: 'Strategy M...',
    fullLabel: 'Strategy Manager',
    accountType: 'Real',
    platform: 'MT5 Ultra Low Standard',
    accountSubtitle: 'Ultra Low Standard, MT5',
    currency: 'USD',
    equityInt: '$1,000',
    equityDec: '.00',
    pnlDisplay: '$0.00',
    pnlState: 'zero',
    pnlPositive: true,
    unrealizedPnl: '$0.00',
    balance: '$1,000.00',
    margin: '$0.00',
    freeMargin: '$1,000.00',
    marginLevel: '-',
    credit: '$0.00',
    leverage: '1000:1',
    roleBadge: 'Strategy Manager',
  },
  {
    id: '346700538',
    shortLabel: 'Standard',
    fullLabel: 'Standard',
    accountType: 'Demo',
    platform: 'MT5 Standard',
    accountSubtitle: 'Standard, MT5',
    currency: 'USD',
    equityInt: '$10,000',
    equityDec: '.00',
    pnlDisplay: '$0.00',
    pnlState: 'zero',
    pnlPositive: true,
    unrealizedPnl: '$0.00',
    balance: '$10,000.00',
    margin: '$0.00',
    freeMargin: '$10,000.00',
    marginLevel: '-',
    credit: '$0.00',
    leverage: '1000:1',
  },
  {
    id: '346737925',
    shortLabel: 'Ultra Low ...',
    fullLabel: 'Ultra Low Standard',
    accountType: 'Demo',
    platform: 'MT5 Ultra Low Standard',
    accountSubtitle: 'Ultra Low Standard, MT5',
    currency: 'USD',
    equityInt: '$10,000',
    equityDec: '.00',
    pnlDisplay: '$0.00',
    pnlState: 'zero',
    pnlPositive: true,
    unrealizedPnl: '$0.00',
    balance: '$10,000.00',
    margin: '$0.00',
    freeMargin: '$10,000.00',
    marginLevel: '-',
    credit: '$0.00',
    leverage: '1000:1',
  },
];

export const PORTFOLIO_POSITIONS: PortfolioPosition[] = [];

export const TOP_MOVERS_GAINERS: TopMoverItem[] = [
  { id: 'mv-apt', symbol: 'APTUSD', marketSymbol: 'BTCUSD#', iconKey: 'aptusd', changePercent: '13.66%', isPositive: true },
  { id: 'mv-bch', symbol: 'BCHUSD', marketSymbol: 'BTCUSD#', iconKey: 'bchusd', changePercent: '13.52%', isPositive: true },
  { id: 'mv-doge', symbol: 'DOGEUSD', marketSymbol: 'BTCUSD#', iconKey: 'dogeusd', changePercent: '9.63%', isPositive: true },
  { id: 'mv-aave', symbol: 'AAVEUSD', marketSymbol: 'ETHUSD#', iconKey: 'aaveusd', changePercent: '9.28%', isPositive: true },
  { id: 'mv-mana', symbol: 'MANAUSD', marketSymbol: 'ETHUSD#', iconKey: 'manausd', changePercent: '8.52%', isPositive: true },
  { id: 'mv-arb', symbol: 'ARBUSD', marketSymbol: 'ETHUSD#', iconKey: 'arbusd', changePercent: '8.27%', isPositive: true },
  { id: 'mv-ethgbp', symbol: 'ETHGBP', marketSymbol: 'ETHUSD#', iconKey: 'ethgbp', changePercent: '8.05%', isPositive: true },
  { id: 'mv-etheur', symbol: 'ETHEUR', marketSymbol: 'ETHUSD#', iconKey: 'etheur', changePercent: '7.84%', isPositive: true },
  { id: 'mv-ethusd', symbol: 'ETHUSD', marketSymbol: 'ETHUSD#', iconKey: 'ethusd', changePercent: '7.81%', isPositive: true },
  { id: 'mv-solusd', symbol: 'SOLUSD', marketSymbol: 'BTCUSD#', iconKey: 'solusd', changePercent: '7.75%', isPositive: true },
];

export const TOP_MOVERS_LOSERS: TopMoverItem[] = [
  { id: 'mv-zec', symbol: 'ZECUSD', marketSymbol: 'BTCUSD#', iconKey: 'zecusd', changePercent: '-1.56%', isPositive: false },
  { id: 'mv-algo', symbol: 'ALGOUSD', marketSymbol: 'ETHUSD#', iconKey: 'algousd', changePercent: '-1.46%', isPositive: false },
  { id: 'mv-crv', symbol: 'CRVUSD', marketSymbol: 'ETHUSD#', iconKey: 'crvusd', changePercent: '-1.10%', isPositive: false },
];

export const TOP_GAINERS: MarketInstrumentCard[] = [
  {
    id: 'fetusd',
    symbol: 'FETUSD#',
    description: 'Fetch AI vs US Dol...',
    iconKey: 'fetusd',
    price: '0.11863',
    changePercent: '+12.95%',
    isPositive: true,
    sparkline: [
      31, 31, 33, 29, 29, 29, 29, 29, 33, 35, 35, 38, 38, 44, 42, 44, 44, 42, 42, 42, 40, 38, 38,
      38, 38, 42, 45, 44, 45, 47, 45, 49, 51, 51, 51, 51, 51, 51, 47, 45, 53, 53, 53, 51, 53, 60,
      62, 65,
    ],
  },
  {
    id: 'lrcusd',
    symbol: 'LRCUSD#',
    description: 'Loopring vs US D...',
    iconKey: 'lrcusd',
    price: '0.0063',
    changePercent: '+10.53%',
    isPositive: true,
    sparkline: [
      31, 29, 31, 31, 31, 31, 31, 31, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36, 36,
      36, 36, 36, 36, 42, 42, 42, 42, 42, 44, 53, 44, 47, 42, 47, 42, 42, 47, 47, 64, 65, 58, 60,
      65,
    ],
  },
  {
    id: 'sandusd',
    symbol: 'SANDUSD#',
    description: 'The Sandbox vs ...',
    iconKey: 'sandusd',
    price: '0.03476',
    changePercent: '+7.78%',
    isPositive: true,
    sparkline: [
      40, 40, 40, 40, 40, 40, 40, 42, 44, 42, 44, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45, 45,
      45, 47, 49, 47, 47, 47, 47, 51, 51, 53, 53, 51, 51, 55, 53, 53, 55, 56, 56, 58, 58, 58, 60,
      64,
    ],
  },
  {
    id: 'solusd',
    symbol: 'SOLUSD#',
    description: 'Solana vs US Dol...',
    iconKey: 'solusd',
    price: '218.45',
    changePercent: '+6.41%',
    isPositive: true,
    sparkline: [30, 32, 34, 33, 36, 38, 40, 39, 44, 47, 46, 50, 54, 52, 56, 58, 61, 60, 65, 67, 71, 69, 73, 76],
  },
  {
    id: 'ethusd',
    symbol: 'ETHUSD#',
    description: 'Ethereum vs US ...',
    iconKey: 'ethusd',
    price: '3,412.80',
    changePercent: '+4.82%',
    isPositive: true,
    sparkline: [36, 38, 37, 39, 41, 40, 44, 46, 45, 48, 50, 49, 53, 55, 54, 58, 61, 59, 63, 64, 67, 68, 70, 72],
  },
  {
    id: 'nvidia-g',
    symbol: 'Nvidia',
    description: 'NVIDIA Corp (NV...',
    iconKey: 'nvidia',
    price: '138.60',
    changePercent: '+3.94%',
    isPositive: true,
    sparkline: [40, 41, 43, 42, 45, 47, 46, 48, 51, 50, 53, 55, 54, 57, 59, 60, 62, 61, 65, 67, 68, 70, 71, 74],
  },
];

export const TOP_LOSERS: MarketInstrumentCard[] = [
  {
    id: 'zecusd',
    symbol: 'ZECUSD#',
    description: 'Zcash vs US Dollar',
    iconKey: 'zecusd',
    price: '711.42',
    changePercent: '-5.92%',
    isPositive: false,
    sparkline: [
      56, 55, 58, 60, 58, 56, 56, 58, 64, 64, 60, 62, 64, 65, 64, 62, 60, 62, 60, 60, 56, 56, 55,
      53, 53, 53, 53, 53, 53, 49, 45, 45, 45, 45, 45, 44, 44, 40, 33, 31, 38, 36, 38, 38, 38, 40,
      42, 42,
    ],
  },
  {
    id: 'vix-l',
    symbol: 'VIX-DEC26',
    description: 'Volatility Index Fu...',
    iconKey: 'vix',
    price: '24.40',
    changePercent: '-3.63%',
    isPositive: false,
    sparkline: [
      55, 53, 45, 36, 33, 29, 29, 29, 31, 29, 29, 31, 29, 27, 25, 24, 24, 25, 24, 22, 24, 24, 24,
      24, 24, 24, 27, 25, 25, 25, 27, 24, 25, 25, 25, 29, 27, 27, 25, 25, 25, 25, 27, 24, 24, 24,
      22,
    ],
  },
  {
    id: 'atomusd',
    symbol: 'ATOMUSD#',
    description: 'Cosmos vs US Do...',
    iconKey: 'atomusd',
    price: '1.211',
    changePercent: '-1.70%',
    isPositive: false,
    sparkline: [
      67, 67, 65, 62, 58, 58, 60, 62, 62, 60, 58, 56, 58, 62, 64, 60, 65, 58, 56, 58, 62, 65, 69,
      67, 71, 64, 58, 56, 53, 47, 47, 47, 45, 45, 45, 44, 44, 36, 29, 36, 38, 38, 44, 44, 47, 47,
      53,
    ],
  },
  {
    id: 'tesla-l',
    symbol: 'Tesla',
    description: 'Tesla Inc (TSLA...',
    iconKey: 'tesla',
    price: '312.15',
    changePercent: '-1.48%',
    isPositive: false,
    sparkline: [62, 60, 61, 58, 56, 57, 54, 53, 51, 52, 49, 48, 47, 48, 45, 44, 45, 43, 42, 41, 40, 39, 38, 37],
  },
  {
    id: 'eurusd-l',
    symbol: 'EURUSD#',
    description: 'Euro vs US Dollar',
    iconKey: 'eurusd',
    price: '1.0512',
    changePercent: '-0.84%',
    isPositive: false,
    sparkline: [55, 54, 53, 54, 52, 51, 50, 51, 49, 48, 49, 47, 46, 47, 45, 45, 44, 43, 44, 42, 41, 41, 40, 39],
  },
  {
    id: 'gbpusd-l',
    symbol: 'GBPUSD#',
    description: 'British Pound vs...',
    iconKey: 'gbpusd',
    price: '1.2640',
    changePercent: '-0.62%',
    isPositive: false,
    sparkline: [52, 51, 52, 50, 49, 50, 48, 47, 48, 46, 45, 46, 44, 44, 43, 43, 42, 41, 42, 40, 40, 39, 39, 38],
  },
];

export const TOP_LONG: MarketInstrumentCard[] = [
  {
    id: 'netflix',
    symbol: 'Netflix',
    description: 'Netflix Inc (NFLX...',
    iconKey: 'netflix',
    price: '59.17',
    changePercent: '+0.84%',
    isPositive: true,
    sparkline: [
      57, 56, 54, 52, 52, 54, 52, 48, 43, 54, 63, 61, 61, 59, 56, 56, 63, 59, 63, 65, 67, 63, 70,
      81, 74, 76, 74, 74, 80, 76, 76, 76, 78, 74, 70, 52, 63, 54, 52, 50, 67, 72, 70, 74, 78, 78,
      78, 80,
    ],
    sentiment: { buyPercent: 99, sellPercent: 1 },
  },
  {
    id: 'intel',
    symbol: 'Intel',
    description: 'Intel Corp (INTC...',
    iconKey: 'intel',
    price: '54.12',
    changePercent: '-0.86%',
    isPositive: false,
    sparkline: [
      65, 63, 63, 63, 65, 63, 65, 61, 74, 85, 87, 81, 83, 83, 83, 83, 83, 83, 85, 85, 87, 81, 78,
      72, 69, 69, 69, 72, 72, 72, 72, 74, 72, 70, 70, 57, 54, 54, 52, 54, 57, 61, 65, 67, 69, 67,
      67,
    ],
    sentiment: { buyPercent: 98, sellPercent: 2 },
  },
  {
    id: 'nvidia',
    symbol: 'Nvidia',
    description: 'NVIDIA Corp (NV...',
    iconKey: 'nvidia',
    price: '147.92',
    changePercent: '-2.73%',
    isPositive: false,
    sparkline: [
      83, 81, 81, 63, 67, 63, 65, 67, 61, 63, 56, 56, 54, 59, 59, 57, 59, 57, 57, 57, 59, 59, 59,
      59, 59, 59, 57, 48, 46, 46, 44, 46, 37, 43, 39, 39, 37, 43, 43, 46, 48, 48, 48, 48, 48, 50,
      52,
    ],
    sentiment: { buyPercent: 95, sellPercent: 5 },
  },
  {
    id: 'apple',
    symbol: 'Apple',
    description: 'Apple Inc (AAPL...',
    iconKey: 'apple',
    price: '234.82',
    changePercent: '+1.12%',
    isPositive: true,
    sparkline: [44, 45, 44, 46, 47, 48, 47, 49, 51, 50, 52, 53, 52, 54, 55, 56, 55, 57, 58, 59, 60, 61, 62, 64],
    sentiment: { buyPercent: 79, sellPercent: 21 },
  },
  {
    id: 'btcusd-long',
    symbol: 'BTCUSD#',
    description: 'Bitcoin vs US Do...',
    iconKey: 'btcusd',
    price: '96,420.5',
    changePercent: '+3.18%',
    isPositive: true,
    sparkline: [35, 38, 37, 41, 44, 43, 47, 50, 49, 53, 55, 54, 58, 60, 59, 62, 64, 63, 66, 68, 70, 69, 72, 74],
    sentiment: { buyPercent: 76, sellPercent: 24 },
  },
  {
    id: 'gold-long',
    symbol: 'GOLD#',
    description: 'Gold vs US Dollar',
    iconKey: 'gold',
    price: '2,654.30',
    changePercent: '+0.47%',
    isPositive: true,
    sparkline: [46, 47, 46, 48, 47, 49, 50, 49, 51, 52, 51, 53, 52, 54, 55, 54, 56, 57, 56, 58, 57, 59, 60, 61],
    sentiment: { buyPercent: 74, sellPercent: 26 },
  },
];

export const TOP_SHORT: MarketInstrumentCard[] = [
  {
    id: 'usdzar',
    symbol: 'USDZAR#',
    description: 'US Dollar vs Sout...',
    iconKey: 'usdzar',
    price: '17.5187',
    changePercent: '-0.08%',
    isPositive: false,
    sparkline: [
      61, 61, 61, 61, 59, 59, 61, 61, 59, 59, 61, 61, 61, 54, 57, 57, 57, 57, 59, 61, 61, 59, 57,
      52, 54, 57, 56, 63, 63, 72, 74, 72, 70, 63, 63, 57, 59, 59, 56, 57, 57, 59, 57, 59, 59, 57,
      57, 57,
    ],
    sentiment: { buyPercent: 15, sellPercent: 85 },
  },
  {
    id: 'usdmxn',
    symbol: 'USDMXN#',
    description: 'US Dollar vs Mexi...',
    iconKey: 'usdmxn',
    price: '19.70842',
    changePercent: '+0.65%',
    isPositive: true,
    sparkline: [
      50, 50, 48, 50, 48, 48, 50, 50, 50, 50, 50, 56, 54, 48, 48, 48, 48, 48, 48, 50, 50, 48, 48,
      44, 57, 56, 56, 65, 67, 67, 63, 67, 63, 56, 63, 57, 57, 61, 63, 69, 80, 76, 74, 74, 74, 76,
      76,
    ],
    sentiment: { buyPercent: 20, sellPercent: 80 },
  },
  {
    id: 'vix-s',
    symbol: 'VIX-DEC26',
    description: 'Volatility Index Fu...',
    iconKey: 'vix',
    price: '24.40',
    changePercent: '-3.63%',
    isPositive: false,
    sparkline: [
      70, 65, 61, 50, 44, 44, 43, 44, 46, 43, 44, 46, 43, 41, 39, 39, 39, 39, 37, 39, 39, 39, 39,
      37, 37, 39, 41, 41, 39, 39, 41, 41, 41, 39, 41, 43, 43, 41, 39, 41, 41, 41, 41, 39, 39, 37,
      37,
    ],
    sentiment: { buyPercent: 22, sellPercent: 78 },
  },
  {
    id: 'eurusd-s',
    symbol: 'EURUSD#',
    description: 'Euro vs US Dollar',
    iconKey: 'eurusd',
    price: '1.0512',
    changePercent: '-0.84%',
    isPositive: false,
    sparkline: [58, 57, 55, 56, 53, 52, 51, 52, 50, 48, 49, 47, 46, 45, 46, 44, 43, 44, 42, 41, 40, 41, 39, 38],
    sentiment: { buyPercent: 25, sellPercent: 75 },
  },
  {
    id: 'gbpusd-s',
    symbol: 'GBPUSD#',
    description: 'British Pound vs...',
    iconKey: 'gbpusd',
    price: '1.2640',
    changePercent: '-0.62%',
    isPositive: false,
    sparkline: [56, 55, 54, 55, 53, 52, 50, 51, 49, 48, 47, 48, 46, 45, 44, 45, 43, 42, 43, 41, 40, 39, 39, 38],
    sentiment: { buyPercent: 27, sellPercent: 73 },
  },
  {
    id: 'zecusd-s',
    symbol: 'ZECUSD#',
    description: 'Zcash vs US Dollar',
    iconKey: 'zecusd',
    price: '711.42',
    changePercent: '-5.92%',
    isPositive: false,
    sparkline: [70, 68, 65, 66, 62, 60, 61, 57, 55, 54, 52, 50, 51, 48, 46, 45, 43, 42, 41, 39, 37, 36, 34, 31],
    sentiment: { buyPercent: 29, sellPercent: 71 },
  },
];

export const TOP_STORIES: NewsStory[] = [
  {
    id: 'story-1',
    source: 'REUTERS',
    timestamp: '27/11/26  00:39',
    title: 'Gold drifts lower as Fed rate-hike fears loom',
    symbols: [
      { name: 'HSBC', iconKey: 'hsbc' },
      { name: 'GOLD#', iconKey: 'gold' },
      { name: 'SILVER#', iconKey: 'silver' },
      { name: 'Precious Metals Index', iconKey: 'metals' },
      { name: 'GOLD24/7', iconKey: 'gold247' },
    ],
    aiSummary: [
      'Spot gold edged down 0.4% in early Asian trade as Treasury yields climbed on hawkish Federal Reserve commentary.',
      'Precious metals traders trimmed long exposure ahead of upcoming U.S. PCE inflation data.',
      'Silver and platinum followed gold lower while USD strength pressured non-yielding bullion assets.',
    ],
  },
  {
    id: 'story-2',
    source: 'REUTERS',
    timestamp: '27/11/26  00:32',
    title: 'Binance lifts withdrawal suspension after $6.3 billion crypto heist',
    symbols: [],
    aiSummary: [
      'Crypto exchange withdrawals resumed in staged batches following emergency hot-wallet security audits.',
      'BTCUSD volatility spiked intraday before stabilizing near key short-term support levels.',
      'Industry liquidity providers reported widening spreads across major altcoin pairs.',
    ],
  },
  {
    id: 'story-3',
    source: 'REUTERS',
    timestamp: '27/11/26  00:26',
    title: "Mexico's central bank raises 2026 growth forecast",
    symbols: [],
    aiSummary: [
      'Banxico revised its 2026 GDP growth projection upward, citing resilient manufacturing exports and nearshoring inflows.',
      'USDMXN traders increased short positioning (80% Sell sentiment) following the upbeat domestic outlook.',
      'Policymakers reiterated a data-dependent path for benchmark rate adjustments into Q1.',
    ],
  },
  {
    id: 'story-4',
    source: 'REUTERS',
    timestamp: '26/11/26  23:54',
    title: 'Wall Street tech shares rally as AI chip demand beats quarterly estimates',
    symbols: [
      { name: 'Nvidia', iconKey: 'nvidia' },
      { name: 'Intel', iconKey: 'intel' },
    ],
    aiSummary: [
      'Semiconductor leaders extended gains after data-center capital expenditure guidance topped consensus.',
      'Retail sentiment remains heavily skewed long across flagship U.S. technology CFDs.',
    ],
  },
];
