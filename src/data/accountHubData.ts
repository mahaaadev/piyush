import type { InstrumentIconKey } from './dashboardData';

/* ==========================================================================
   XM Traders Club (lp-* Loyalty Program MFE) Data
   Matches real live my.xm.com Traders Club tiers ($0 -> $1M -> $10M -> $50M -> $200M)
   ========================================================================== */
export type LoyaltyTierId = 'bronze' | 'silver' | 'gold' | 'platinum' | 'elite';

export interface LoyaltyTier {
  id: LoyaltyTierId;
  name: string;
  volumeThreshold: number;
  volumeLabel: string;
  shortVolumeLabel: string;
  nextVolumeLabel: string;
  xmcPerLot: number;
  boostLabel: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  progressGradient: string;
  iconStyle: 'medal' | 'diamond';
  hasInfoDot?: boolean;
  medalColors: {
    light: string;
    mid: string;
    dark: string;
    ribbonTop: string;
    ribbonBottom: string;
    stroke: string;
  };
  summary: string;
  perks: {
    label: string;
    highlight?: boolean;
  }[];
}

export const LOYALTY_TIERS: LoyaltyTier[] = [
  {
    id: 'bronze',
    name: 'Bronze',
    volumeThreshold: 0,
    volumeLabel: '$0',
    shortVolumeLabel: '',
    nextVolumeLabel: '$1,000,000',
    xmcPerLot: 10,
    boostLabel: 'Base Rate',
    accentColor: '#dea485',
    badgeBg: 'rgba(222, 164, 133, 0.16)',
    badgeText: '#f5d0b5',
    progressGradient: 'linear-gradient(90deg, #dea485 0%, #a6b6ca 100%)',
    iconStyle: 'medal',
    medalColors: {
      light: '#f5d0b5',
      mid: '#b8734b',
      dark: '#5c2c16',
      ribbonTop: '#9a5430',
      ribbonBottom: '#451a03',
      stroke: '#fde6d2',
    },
    summary: 'Automatic entry for all XM members. Earn XM Coins (XMC) on every qualifying trade.',
    perks: [
      { label: 'Earn 10 XMC per qualifying standard lot traded' },
      { label: 'Redeem XMC for Trading Credit Bonus or Marketplace items' },
      { label: 'Access to weekly $25,000 XM Competitions' },
      { label: 'Daily Reuters market news & AI news summaries' },
    ],
  },
  {
    id: 'silver',
    name: 'Silver',
    volumeThreshold: 1_000_000,
    volumeLabel: '$1,000,000',
    shortVolumeLabel: '$1M',
    nextVolumeLabel: '$10,000,000',
    xmcPerLot: 13,
    boostLabel: '+30% Earn Rate',
    accentColor: '#a6b6ca',
    badgeBg: 'rgba(166, 182, 202, 0.18)',
    badgeText: '#e2e8f0',
    progressGradient: 'linear-gradient(90deg, #a6b6ca 0%, #fedf89 100%)',
    iconStyle: 'medal',
    medalColors: {
      light: '#f8fafc',
      mid: '#94a3b8',
      dark: '#334155',
      ribbonTop: '#64748b',
      ribbonBottom: '#1e293b',
      stroke: '#e2e8f0',
    },
    summary: 'Unlock withdrawable cash conversions and a 30% faster XMC accumulation rate.',
    perks: [
      { label: 'Earn 13 XMC per standard lot (+30% boost)', highlight: true },
      { label: 'Redeem XMC for withdrawable Cash Bonus', highlight: true },
      { label: 'Priority LiveChat & multilingual support queue' },
      { label: 'Exclusive Silver-tier deposit & cashback offers' },
    ],
  },
  {
    id: 'gold',
    name: 'Gold',
    volumeThreshold: 10_000_000,
    volumeLabel: '$10,000,000',
    shortVolumeLabel: '$10M',
    nextVolumeLabel: '$50,000,000',
    xmcPerLot: 16,
    boostLabel: '+60% Earn Rate',
    accentColor: '#fedf89',
    badgeBg: 'rgba(253, 176, 34, 0.16)',
    badgeText: '#fec84b',
    progressGradient: 'linear-gradient(90deg, #fedf89 0%, #cbd5e1 100%)',
    iconStyle: 'medal',
    medalColors: {
      light: '#fef3c7',
      mid: '#d4af37',
      dark: '#785a16',
      ribbonTop: '#b89428',
      ribbonBottom: '#5c430e',
      stroke: '#fef9c3',
    },
    summary: 'Built for active traders seeking ultra-low latency VPS access and faster payouts.',
    perks: [
      { label: 'Earn 16 XMC per standard lot (+60% boost)', highlight: true },
      { label: 'Free XM Equinix VPS hosting ($28/month value)', highlight: true },
      { label: 'Priority withdrawal settlement processing' },
      { label: 'Exclusive Gold Marketplace rewards & promos' },
    ],
  },
  {
    id: 'platinum',
    name: 'Platinum',
    volumeThreshold: 50_000_000,
    volumeLabel: '$50,000,000',
    shortVolumeLabel: '$50M',
    nextVolumeLabel: '$200,000,000',
    xmcPerLot: 20,
    boostLabel: '2× Earn Rate',
    accentColor: '#93c5fd',
    badgeBg: 'rgba(147, 197, 253, 0.16)',
    badgeText: '#bfdbfe',
    progressGradient: 'linear-gradient(90deg, #93c5fd 0%, #64748b 100%)',
    iconStyle: 'diamond',
    hasInfoDot: true,
    medalColors: {
      light: '#e0f2fe',
      mid: '#94a3b8',
      dark: '#334155',
      ribbonTop: '#64748b',
      ribbonBottom: '#1e293b',
      stroke: '#f1f5f9',
    },
    summary: 'Double XMC rewards paired with dedicated one-on-one account management and VIP events.',
    perks: [
      { label: 'Earn 20 XMC per standard lot (2× boost)', highlight: true },
      { label: 'Dedicated VIP Account Manager', highlight: true },
      { label: 'Complimentary high-speed Equinix LD4 VPS' },
      { label: 'Exclusive invitations to global XM trading summits' },
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    volumeThreshold: 200_000_000,
    volumeLabel: '$200,000,000',
    shortVolumeLabel: '$200M',
    nextVolumeLabel: 'Top Tier',
    xmcPerLot: 25,
    boostLabel: '2.5× Earn Rate',
    accentColor: '#cbd5e1',
    badgeBg: 'rgba(148, 163, 184, 0.2)',
    badgeText: '#f1f5f9',
    progressGradient: 'linear-gradient(90deg, #475569 0%, #0f172a 100%)',
    iconStyle: 'diamond',
    hasInfoDot: true,
    medalColors: {
      light: '#94a3b8',
      mid: '#334155',
      dark: '#090d16',
      ribbonTop: '#1e293b',
      ribbonBottom: '#020617',
      stroke: '#cbd5e1',
    },
    summary: 'XM’s pinnacle obsidian tier delivering maximum XMC earn rates and white-glove VIP service.',
    perks: [
      { label: 'Maximum 25 XMC per standard lot (2.5× boost)', highlight: true },
      { label: 'Personal Senior Account Manager 24/7', highlight: true },
      { label: 'Zero-fee priority wire, card & e-wallet payouts', highlight: true },
      { label: 'Bespoke Elite-only Marketplace rewards & luxury gifts' },
    ],
  },
];

export interface XmcRewardItem {
  id: string;
  title: string;
  category: 'Cash' | 'Bonus' | 'Perks' | 'Tools';
  xmcCost: number;
  valueLabel: string;
  description: string;
  accent: string;
  badgeColor: string;
  conversionNote: string;
  minTier: string;
}

export const XMC_REWARDS: XmcRewardItem[] = [
  {
    id: 'cash-bonus',
    title: 'Withdrawable Cash',
    category: 'Cash',
    xmcCost: 300,
    valueLabel: '$100 Withdrawable Cash',
    description: 'Convert XMC directly into real, withdrawable USD credited straight to your XM Wallet.',
    accent: '#17b26a',
    badgeColor: 'rgba(23, 178, 106, 0.16)',
    conversionNote: '3 XMC = $1.00 real cash · Instant credit',
    minTier: 'Silver+',
  },
  {
    id: 'credit-bonus',
    title: 'Trading Credit Bonus',
    category: 'Bonus',
    xmcCost: 150,
    valueLabel: '$100 Trading Bonus',
    description: 'Boost free margin and drawdown cushion on MT4/MT5 Standard and Ultra Low accounts.',
    accent: '#2e90fa',
    badgeColor: 'rgba(46, 144, 250, 0.16)',
    conversionNote: '1.5 XMC = $1.00 trading bonus · Profits withdrawable',
    minTier: 'All Tiers',
  },
  {
    id: 'priority-withdrawal',
    title: 'Priority Withdrawal Pass',
    category: 'Perks',
    xmcCost: 100,
    valueLabel: '30-Day Fast-Track Payouts',
    description: 'Move your withdrawal requests to the front of the treasury queue for 30 days.',
    accent: '#fdb022',
    badgeColor: 'rgba(253, 176, 34, 0.16)',
    conversionNote: 'Valid across Cards, Skrill, Neteller & Bank Wire',
    minTier: 'All Tiers',
  },
  {
    id: 'free-vps',
    title: 'XM Equinix LD4 VPS',
    category: 'Tools',
    xmcCost: 200,
    valueLabel: '1 Month Low-Latency VPS',
    description: 'Run Expert Advisors 24/7 with ultra-low latency optical fiber execution near XM servers.',
    accent: '#a78bfa',
    badgeColor: 'rgba(120, 57, 238, 0.2)',
    conversionNote: '1.5 GB RAM · 20 GB SSD · 99.9% uptime SLA',
    minTier: 'All Tiers',
  },
];

/* ==========================================================================
   News Drawer — Real live Reuters Feed Data (matches step_141_shot_1_research.png)
   ========================================================================== */
export type NewsDrawerCategory =
  | 'All News'
  | 'Top Stories'
  | 'Forex'
  | 'Stocks'
  | 'Cryptocurrencies'
  | 'Commodities';

export const NEWS_DRAWER_CATEGORIES: readonly NewsDrawerCategory[] = [
  'All News',
  'Top Stories',
  'Forex',
  'Stocks',
  'Cryptocurrencies',
  'Commodities',
] as const;

export interface NewsDrawerSymbolChip {
  symbol: string;
  label: string;
  iconKey?: InstrumentIconKey;
  customBadge?: 'x-equity' | 'oil';
}

export interface NewsDrawerStory {
  id: string;
  source: string;
  timestamp: string;
  title: string;
  categories: Exclude<NewsDrawerCategory, 'All News'>[];
  symbols: NewsDrawerSymbolChip[];
  aiSummary: string[];
}

export const NEWS_DRAWER_STORIES: NewsDrawerStory[] = [
  {
    id: 'news-1',
    source: 'REUTERS',
    timestamp: '27/11/26  02:08',
    title: 'Brazil leads LatAm assets higher after cooler-than-expected inflation data',
    categories: ['Top Stories', 'Forex'],
    symbols: [
      { symbol: 'USDMXN#', label: 'USDMXN#', iconKey: 'usdmxn' },
      { symbol: 'US100Cash#', label: 'LatAm Equity Index', customBadge: 'x-equity' },
    ],
    aiSummary: [
      'Mid-month Brazilian consumer price inflation slowed below consensus, lifting the real and São Paulo equities.',
      'Emerging-market FX carry pairs including USDMXN and USDZAR saw renewed risk-on flows during late New York trade.',
      'Bond traders pared back aggressive central bank tightening bets for the Q1 policy meeting.',
    ],
  },
  {
    id: 'news-2',
    source: 'REUTERS',
    timestamp: '27/11/26  01:35',
    title: 'Zelenskiy says Russia preparing new mass strike in coming days',
    categories: ['Top Stories', 'Commodities'],
    symbols: [],
    aiSummary: [
      'Ukrainian officials warned of heightened drone and missile mobilization targeting energy infrastructure.',
      'European natural gas benchmarks and safe-haven bullion saw modest defensive bidding in thin Asian liquidity.',
      'Markets continue monitoring geopolitical risk premia across Brent crude and gold futures.',
    ],
  },
  {
    id: 'news-3',
    source: 'REUTERS',
    timestamp: '27/11/26  01:30',
    title: "Turkey's capital markets catch cold from funds crisis",
    categories: ['Top Stories', 'Forex'],
    symbols: [],
    aiSummary: [
      'Domestic investment funds faced redemption pressure following sudden regulatory liquidity reviews in Istanbul.',
      'Borsa Istanbul banking indices underperformed regional peers while sovereign CDS spreads widened 14 bps.',
      'Foreign institutional desks remained cautious pending updated central bank liquidity guidance.',
    ],
  },
  {
    id: 'news-4',
    source: 'REUTERS',
    timestamp: '27/11/26  01:24',
    title: 'Thanksgiving storm knocks out power, disrupts flights on US East Coast',
    categories: ['Top Stories', 'Stocks', 'Commodities'],
    symbols: [],
    aiSummary: [
      'Severe winter gusts delayed more than 1,900 flights across Northeast hubs ahead of holiday travel peaks.',
      'Regional heating fuel demand ticked higher while airline equities traded softer in after-hours sessions.',
      'Utility crews across New England mobilized to restore grid lines before overnight temperatures drop.',
    ],
  },
  {
    id: 'news-5',
    source: 'REUTERS',
    timestamp: '27/11/26  01:13',
    title: "Argentina's 2026/27 wheat forecast may rise on strong yields",
    categories: ['Top Stories', 'Commodities'],
    symbols: [],
    aiSummary: [
      'Rosario Grains Exchange noted favorable soil moisture in core Pampas growing belts ahead of harvest.',
      'Higher South American export supply kept Chicago wheat futures capped near monthly range lows.',
      'Agricultural FX inflows are expected to bolster central bank reserve accumulation in early 2027.',
    ],
  },
  {
    id: 'news-6',
    source: 'REUTERS',
    timestamp: '27/11/26  00:39',
    title: 'Gold drifts lower as Fed rate-hike fears loom',
    categories: ['Top Stories', 'Commodities'],
    symbols: [
      { symbol: 'GOLD.i#', label: 'GOLD.i#', iconKey: 'gold' },
      { symbol: 'SILVER.i#', label: 'SILVER.i#', iconKey: 'silver' },
      { symbol: 'HSBC', label: 'HSBC', iconKey: 'hsbc' },
    ],
    aiSummary: [
      'Spot gold edged lower in early Asian trade as Treasury yields climbed on hawkish Federal Reserve remarks.',
      'Precious metals traders trimmed long exposure ahead of upcoming U.S. PCE inflation data.',
      'Silver followed bullion softer while dollar strength weighed on non-yielding metals.',
    ],
  },
  {
    id: 'news-7',
    source: 'REUTERS',
    timestamp: '27/11/26  00:22',
    title: 'Bitcoin holds above $60,700 as institutional ETF inflows extend weekly streak',
    categories: ['Cryptocurrencies'],
    symbols: [
      { symbol: 'BTCUSD#', label: 'BTCUSD#', iconKey: 'btcusd' },
      { symbol: 'ETHUSD#', label: 'ETHUSD#', iconKey: 'ethusd' },
    ],
    aiSummary: [
      'Spot Bitcoin ETF products recorded a fourth straight session of net inflows led by major asset managers.',
      'BTCUSD# gained +0.85% intraday with tight spreads and steady derivatives funding rates.',
      'Ethereum tracked higher above $1,703 as Layer-2 settlement volumes accelerated.',
    ],
  },
  {
    id: 'news-8',
    source: 'REUTERS',
    timestamp: '26/11/26  23:54',
    title: 'Wall Street tech shares rally as AI chip demand beats quarterly estimates',
    categories: ['Stocks'],
    symbols: [
      { symbol: 'Nvidia', label: 'Nvidia', iconKey: 'nvidia' },
      { symbol: 'Intel', label: 'Intel', iconKey: 'intel' },
    ],
    aiSummary: [
      'Semiconductor leaders advanced after hyperscaler capital expenditure guidance topped Wall Street estimates.',
      'XM client positioning remains heavily skewed long across Nvidia (95% Buy) and Intel (98% Buy).',
      'US100Cash# futures traded +0.88% firmer prior to the session close.',
    ],
  },
  {
    id: 'news-9',
    source: 'REUTERS',
    timestamp: '26/11/26  23:18',
    title: 'EUR/USD steadies near 1.0970 ahead of Eurozone CPI and ECB speakers',
    categories: ['Forex'],
    symbols: [
      { symbol: 'EURUSD#', label: 'EURUSD#', iconKey: 'eurusd' },
      { symbol: 'GBPUSD#', label: 'GBPUSD#', iconKey: 'gbpusd' },
    ],
    aiSummary: [
      'The euro consolidated in a tight 25-pip band as traders awaited flash German and Eurozone inflation readings.',
      'GBPUSD# eased 0.06% toward 1.3106 while USDJPY# held firm around 159.26.',
      'Options markets price subdued overnight volatility ahead of Friday macro releases.',
    ],
  },
  {
    id: 'news-10',
    source: 'REUTERS',
    timestamp: '26/11/26  22:40',
    title: 'Streaming and mega-cap media stocks edge higher on ad-tier momentum',
    categories: ['Stocks'],
    symbols: [
      { symbol: 'Netflix', label: 'Netflix', iconKey: 'netflix' },
      { symbol: 'Apple', label: 'Apple', iconKey: 'apple' },
    ],
    aiSummary: [
      'Netflix gained +0.84% after advertiser commitments for live sports programming exceeded Q4 targets.',
      'Retail sentiment on Netflix stands at 99% Buy across XM CFD accounts.',
      'Broader communication services outperformed the S&P 500 benchmark.',
    ],
  },
  {
    id: 'news-11',
    source: 'REUTERS',
    timestamp: '26/11/26  21:55',
    title: 'Ether and Solana outperform major tokens on surging DeFi activity',
    categories: ['Cryptocurrencies'],
    symbols: [
      { symbol: 'ETHUSD#', label: 'ETHUSD#', iconKey: 'ethusd' },
      { symbol: 'SOLUSD#', label: 'SOLUSD#', iconKey: 'solusd' },
    ],
    aiSummary: [
      'ETHUSD# rose +1.09% as decentralized exchange volumes reached a two-month high.',
      'Solana ecosystem tokens drew speculative momentum with elevated perpetual open interest.',
      'Analysts watch key resistance zones ahead of weekend liquidity shifts.',
    ],
  },
  {
    id: 'news-12',
    source: 'REUTERS',
    timestamp: '26/11/26  21:10',
    title: 'Crude oil ticks up on US inventory draw ahead of OPEC+ ministerial review',
    categories: ['Commodities'],
    symbols: [
      { symbol: 'OILCash#', label: 'OILCash#', customBadge: 'oil' },
      { symbol: 'GOLD.i#', label: 'GOLD.i#', iconKey: 'gold' },
    ],
    aiSummary: [
      'WTI crude (OILCash#) rose +0.81% to $85.90 after weekly US stockpiles fell more than forecast.',
      'Brent crude climbed +0.83% to $95.01 as OPEC+ delegates signaled disciplined output quotas.',
      'Energy traders focused on refinery run rates heading into winter peak demand.',
    ],
  },
];

/* ==========================================================================
   More Hub — Pip & Margin Calculator, Platforms, Quick Start & Webinars
   ========================================================================== */
export interface CalculatorInstrument {
  symbol: string;
  label: string;
  iconKey: InstrumentIconKey;
  price: number;
  contractSize: number;
  pipSize: number;
  /** Quote conversion to USD (1 for XXX/USD pairs, 1/price for USD/XXX pairs) */
  usdQuoteFactor: number;
  /** Notional USD value per 1.00 lot */
  notionalUsdPerLot: number;
  pipLabel: string;
}

export const CALCULATOR_INSTRUMENTS: CalculatorInstrument[] = [
  {
    symbol: 'EURUSD#',
    label: 'Euro vs US Dollar',
    iconKey: 'eurusd',
    price: 1.09695,
    contractSize: 100_000,
    pipSize: 0.0001,
    usdQuoteFactor: 1,
    notionalUsdPerLot: 109_695,
    pipLabel: '0.0001',
  },
  {
    symbol: 'GBPUSD#',
    label: 'British Pound vs US Dollar',
    iconKey: 'gbpusd',
    price: 1.31064,
    contractSize: 100_000,
    pipSize: 0.0001,
    usdQuoteFactor: 1,
    notionalUsdPerLot: 131_064,
    pipLabel: '0.0001',
  },
  {
    symbol: 'GOLD.i#',
    label: 'Gold vs US Dollar (XAUUSD)',
    iconKey: 'gold',
    price: 3565.71,
    contractSize: 100,
    pipSize: 0.1,
    usdQuoteFactor: 1,
    notionalUsdPerLot: 356_571,
    pipLabel: '0.10',
  },
  {
    symbol: 'BTCUSD#',
    label: 'Bitcoin vs US Dollar',
    iconKey: 'btcusd',
    price: 60746.95,
    contractSize: 1,
    pipSize: 1.0,
    usdQuoteFactor: 1,
    notionalUsdPerLot: 60_746.95,
    pipLabel: '1.00',
  },
  {
    symbol: 'USDMXN#',
    label: 'US Dollar vs Mexican Peso',
    iconKey: 'usdmxn',
    price: 19.7084,
    contractSize: 100_000,
    pipSize: 0.0001,
    usdQuoteFactor: 1 / 19.7084,
    notionalUsdPerLot: 100_000,
    pipLabel: '0.0001',
  },
  {
    symbol: 'USDZAR#',
    label: 'US Dollar vs South African Rand',
    iconKey: 'usdzar',
    price: 17.5187,
    contractSize: 100_000,
    pipSize: 0.0001,
    usdQuoteFactor: 1 / 17.5187,
    notionalUsdPerLot: 100_000,
    pipLabel: '0.0001',
  },
];

export const LEVERAGE_OPTIONS = [50, 100, 200, 500, 1000] as const;

export interface TradingPlatformCard {
  id: 'mt5' | 'mt4' | 'webtrader';
  name: string;
  shortTag: string;
  tagline: string;
  osList: string[];
  recommended?: boolean;
  ctaLabel: string;
  actionType: 'download' | 'launch';
}

export const TRADING_PLATFORMS: TradingPlatformCard[] = [
  {
    id: 'mt5',
    name: 'MetaTrader 5',
    shortTag: 'MT5',
    tagline: '1,400+ instruments, 21 timeframes, Depth of Market & MQL5 EAs.',
    osList: ['macOS', 'Windows', 'iOS', 'Android'],
    recommended: true,
    ctaLabel: 'Download MT5',
    actionType: 'download',
  },
  {
    id: 'mt4',
    name: 'MetaTrader 4',
    shortTag: 'MT4',
    tagline: 'Classic Forex & CFD platform with one-click execution & custom indicators.',
    osList: ['macOS', 'Windows', 'iOS', 'Android'],
    ctaLabel: 'Download MT4',
    actionType: 'download',
  },
  {
    id: 'webtrader',
    name: 'XM WebTrader',
    shortTag: 'WEB',
    tagline: 'Instant zero-install browser trading synced with your XM dashboard.',
    osList: ['Chrome', 'Safari', 'Edge'],
    ctaLabel: 'Launch WebTrader',
    actionType: 'launch',
  },
];

export interface QuickStartChecklistItem {
  id: string;
  title: string;
  description: string;
  defaultCompleted: boolean;
  actionLabel: string;
  route: 'home' | 'markets' | 'portfolio' | 'traders-club';
}

export const QUICK_START_STEPS: QuickStartChecklistItem[] = [
  {
    id: 'open-demo',
    title: 'Open Demo Account',
    description: 'MT5 Ultra Low Standard #346737925 created with $10,000 virtual funds.',
    defaultCompleted: true,
    actionLabel: 'View Account',
    route: 'home',
  },
  {
    id: 'first-trade',
    title: 'Place First Trade',
    description: 'Execute a buy or sell order across Forex, Gold, Crypto, or US Stocks.',
    defaultCompleted: true,
    actionLabel: 'Trade Now',
    route: 'markets',
  },
  {
    id: 'verify-profile',
    title: 'Verify Profile',
    description: 'Complete 3-step Sumsub identity verification to unlock low spreads.',
    defaultCompleted: false,
    actionLabel: 'Verify KYC',
    route: 'home',
  },
  {
    id: 'explore-markets',
    title: 'Explore Markets',
    description: 'Track live candlesticks, sentiment ratios, and favorite instruments.',
    defaultCompleted: false,
    actionLabel: 'Open Markets',
    route: 'markets',
  },
];

export interface LiveWebinarItem {
  id: string;
  title: string;
  schedule: string;
  instructor: string;
  level: 'Beginner' | 'Intermediate' | 'All Levels';
  spotsLeft: number;
}

export const UPCOMING_WEBINARS: LiveWebinarItem[] = [
  {
    id: 'web-1',
    title: 'Navigating Fed Rate Decisions & Gold Volatility',
    schedule: 'Today · 16:00 GMT',
    instructor: 'Avramis Despotis',
    level: 'Intermediate',
    spotsLeft: 42,
  },
  {
    id: 'web-2',
    title: 'Price Action & Smart Order Entries on MT5',
    schedule: 'Tomorrow · 13:00 GMT',
    instructor: 'Raffi Boyadjian',
    level: 'All Levels',
    spotsLeft: 68,
  },
  {
    id: 'web-3',
    title: 'Position Sizing & Margin Risk Masterclass',
    schedule: 'Fri, 29 Nov · 17:30 GMT',
    instructor: 'Marios Hadjikyriacos',
    level: 'Beginner',
    spotsLeft: 91,
  },
];

export const REFERRAL_LINK = 'https://clicks.pipaffiliates.com/c?c=928008&l=en&p=1';

/* ==========================================================================
   Profile, Sumsub KYC & Security Devices Data
   ========================================================================== */
export interface ActiveDeviceItem {
  id: string;
  deviceName: string;
  platform: string;
  location: string;
  ip: string;
  lastActive: string;
  status: 'Logged In' | 'Logged Out';
  isCurrent?: boolean;
}

export const INITIAL_DEVICES: ActiveDeviceItem[] = [
  {
    id: 'dev-1',
    deviceName: 'MacBook Pro · Chrome 131',
    platform: 'macOS Sequoia · Web Portal',
    location: 'London, United Kingdom',
    ip: '82.132.214.48',
    lastActive: 'Active now',
    status: 'Logged In',
    isCurrent: true,
  },
  {
    id: 'dev-2',
    deviceName: 'iPhone 16 Pro · XM App',
    platform: 'iOS 18.1 · Mobile PWA',
    location: 'London, United Kingdom',
    ip: '82.132.198.12',
    lastActive: '2 hours ago',
    status: 'Logged In',
  },
  {
    id: 'dev-3',
    deviceName: 'Windows Desktop · MT5 Terminal',
    platform: 'Windows 11 · Build 4620',
    location: 'Frankfurt, Germany',
    ip: '185.44.76.210',
    lastActive: 'Signed out 24 Nov 2026',
    status: 'Logged Out',
  },
];

export const DEFAULT_USER_PROFILE = {
  initials: 'PS',
  fullName: 'Piyush Sharma',
  email: 'piyush.sharma.107038@gmail.com',
  phone: '+91 98100 10703',
  memberId: 'XM-92800828',
  country: 'India',
  dob: '1996-06-14',
  address: 'New Delhi, India',
  joinedDate: 'Nov 2026',
};

/* ==========================================================================
   Funding Drawer Payment Methods (self-contained in accountHubData)
   ========================================================================== */
export type DrawerPaymentMethodId =
  | 'visa-mastercard'
  | 'apple-pay'
  | 'bank-wire'
  | 'skrill'
  | 'usdt-trc20';

export interface DrawerPaymentMethod {
  id: DrawerPaymentMethodId;
  name: string;
  badge: string;
  instant: boolean;
  processingTime: string;
  minAmount: number;
}

export const DRAWER_PAYMENT_METHODS: DrawerPaymentMethod[] = [
  {
    id: 'visa-mastercard',
    name: 'Visa / Mastercard',
    badge: '0% Fee · Instant',
    instant: true,
    processingTime: 'Instant',
    minAmount: 5,
  },
  {
    id: 'apple-pay',
    name: 'Apple Pay',
    badge: '0% Fee · Instant',
    instant: true,
    processingTime: 'Instant',
    minAmount: 5,
  },
  {
    id: 'bank-wire',
    name: 'Bank Wire',
    badge: '0% Fee · 1-3 Days',
    instant: false,
    processingTime: '1–3 Business Days',
    minAmount: 200,
  },
  {
    id: 'skrill',
    name: 'Skrill',
    badge: '0% Fee · Instant',
    instant: true,
    processingTime: 'Instant',
    minAmount: 5,
  },
  {
    id: 'usdt-trc20',
    name: 'Crypto USDT (TRC20)',
    badge: '0% Fee · Instant',
    instant: true,
    processingTime: 'Instant (~2 mins)',
    minAmount: 20,
  },
];

export const DRAWER_QUICK_AMOUNT_CHIPS = [100, 500, 1000, 5000] as const;
