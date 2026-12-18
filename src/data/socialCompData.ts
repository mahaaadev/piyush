/* ==========================================================================
   XM Copy Trading Data — Exact match to my.xm.com/copy-trading/strategies
   ========================================================================== */

export type StrategySortOption =
  | 'Featured'
  | 'Highest Return'
  | 'Lowest Risk'
  | 'Most Investors';

export type StrategyAssetFilter =
  | 'All Assets'
  | 'Gold'
  | 'Forex'
  | 'Crypto'
  | 'Indices';

export type RiskLevel = 'Low Risk' | 'Medium Risk' | 'High Risk';

export type AvatarVariant =
  | 'winbot'
  | 'zonavip'
  | 'hcla3'
  | 'moonhorizon'
  | 'leigold'
  | 'goldgod'
  | 'quantumbtc'
  | 'us500'
  | 'cryptovelocity';

export const STRATEGY_SORT_OPTIONS: readonly StrategySortOption[] = [
  'Featured',
  'Highest Return',
  'Lowest Risk',
  'Most Investors',
] as const;

export const STRATEGY_ASSET_FILTERS: readonly StrategyAssetFilter[] = [
  'All Assets',
  'Gold',
  'Forex',
  'Crypto',
  'Indices',
] as const;

export interface StrategyManager {
  id: string;
  featuredRank: number;
  name: string;
  handle: string;
  avatarVariant: AvatarVariant;
  riskLevel: RiskLevel;
  riskScore: number; // 1-10
  return1M: number; // e.g., 72.06 -> 72.06%
  returnAllTime: number;
  ownFunds: number;
  minInvestment: number;
  invested: number;
  fee: number; // %
  investors: number;
  drawdown: number; // %
  winRate: number; // %
  activeDays: number;
  assetClass: Exclude<StrategyAssetFilter, 'All Assets'>;
  primaryInstruments: string[];
  description: string;
  equityCurve: number[];
}

export interface CopiedStrategy {
  id: string;
  strategyId: string;
  allocatedAmount: number;
  stopLossPercent: number;
  copyMode: 'Proportional' | 'Fixed Multiplier';
  status: 'Active' | 'Paused';
  currentPnl: number;
  currentPnlPercent: number;
  copiedSince: string;
  accountId: string;
}

export const STRATEGY_MANAGERS: StrategyManager[] = [
  {
    id: 'steady-harbor',
    featuredRank: 1,
    name: 'Steady Harbor',
    handle: '@WmaE7_1',
    avatarVariant: 'goldgod',
    riskLevel: 'Medium Risk',
    riskScore: 5,
    return1M: 75.6,
    returnAllTime: 248.4,
    ownFunds: 2931,
    minInvestment: 60,
    invested: 28754,
    fee: 25,
    investors: 212,
    drawdown: 36,
    winRate: 76.4,
    activeDays: 318,
    assetClass: 'Gold',
    primaryInstruments: ['GOLD', 'SILVER', 'EURUSD'],
    description:
      'Automated XAUUSD momentum and London/NY breakout engine engineered for structured gold trend continuation with dynamic trailing stops.',
    equityCurve: [
      22, 23, 24, 25, 26, 28, 29, 31, 32, 34, 35, 37, 38, 40, 41, 44, 46, 48, 52, 54, 56, 58, 72, 78,
    ],
  },
  {
    id: 'whites-no01',
    featuredRank: 2,
    name: "White's 🦖 NO.01",
    handle: '@White1688',
    avatarVariant: 'zonavip',
    riskLevel: 'Medium Risk',
    riskScore: 5,
    return1M: 47.33,
    returnAllTime: 164.8,
    ownFunds: 2065,
    minInvestment: 500,
    invested: 5500,
    fee: 10,
    investors: 10,
    drawdown: 26,
    winRate: 73.8,
    activeDays: 246,
    assetClass: 'Forex',
    primaryInstruments: ['EURUSD', 'GBPUSD', 'GOLD'],
    description:
      'Institutional liquidity-sweep and intraday forex session strategy targeting high-probability setups with low 10% performance fee.',
    equityCurve: [
      22, 22, 23, 23, 24, 29, 36, 40, 40, 41, 43, 52, 62, 68, 69, 69, 68, 69, 69, 70, 70, 70, 71, 71,
    ],
  },
  {
    id: 'gold-hunter-mt5',
    featuredRank: 3,
    name: 'Gold Hunter MT5',
    handle: '@GRsOU',
    avatarVariant: 'hcla3',
    riskLevel: 'Medium Risk',
    riskScore: 6,
    return1M: 39.01,
    returnAllTime: 142.5,
    ownFunds: 1255,
    minInvestment: 200,
    invested: 5131,
    fee: 25,
    investors: 17,
    drawdown: 34,
    winRate: 71.2,
    activeDays: 192,
    assetClass: 'Gold',
    primaryInstruments: ['GOLD', 'EURUSD', 'USDJPY'],
    description:
      'Disciplined multi-session swing positioning focusing on steady compounding across spot metals and major FX pairs.',
    equityCurve: [
      28, 26, 25, 48, 45, 41, 38, 36, 35, 34, 30, 34, 42, 46, 48, 52, 57, 63, 68, 70, 71, 68, 65, 66,
    ],
  },
  {
    id: 'goldminer-ai',
    featuredRank: 4,
    name: 'GoldMinerAi',
    handle: '@GoldMinerAi',
    avatarVariant: 'winbot',
    riskLevel: 'Low Risk',
    riskScore: 2,
    return1M: 32.16,
    returnAllTime: 186.3,
    ownFunds: 4858,
    minInvestment: 50,
    invested: 210384,
    fee: 33,
    investors: 601,
    drawdown: 12,
    winRate: 81.5,
    activeDays: 410,
    assetClass: 'Gold',
    primaryInstruments: ['GOLD', 'SILVER', 'EURUSD'],
    description:
      'Low-volatility algorithmic spot gold model built for conservative investors with controlled 12% historical maximum drawdown.',
    equityCurve: [
      22, 24, 25, 27, 29, 31, 32, 34, 36, 38, 39, 41, 43, 45, 47, 48, 50, 52, 54, 56, 58, 60, 62, 64,
    ],
  },
  {
    id: 'elliott-wave-master',
    featuredRank: 5,
    name: 'Elliott Wave Master 3x',
    handle: '@10S89',
    avatarVariant: 'quantumbtc',
    riskLevel: 'Medium Risk',
    riskScore: 5,
    return1M: 21.88,
    returnAllTime: 92.9,
    ownFunds: 1124,
    minInvestment: 150,
    invested: 600,
    fee: 20,
    investors: 4,
    drawdown: 38,
    winRate: 74.0,
    activeDays: 365,
    assetClass: 'Gold',
    primaryInstruments: ['GOLD', 'BTCUSD', 'US100Cash'],
    description:
      'Impulse-wave technical structure strategy executing high-R:R macro setups across Gold and index CFDs.',
    equityCurve: [
      22, 22, 23, 23, 24, 24, 34, 54, 60, 61, 61, 62, 62, 63, 63, 64, 64, 64, 65, 65, 66, 66, 67, 67,
    ],
  },
  {
    id: 'giaphat-no1',
    featuredRank: 6,
    name: 'GIAPHAT No1',
    handle: '@2zUJs',
    avatarVariant: 'moonhorizon',
    riskLevel: 'Medium Risk',
    riskScore: 4,
    return1M: 20.18,
    returnAllTime: 118.4,
    ownFunds: 1746,
    minInvestment: 50,
    invested: 15951,
    fee: 20,
    investors: 134,
    drawdown: 31,
    winRate: 78.6,
    activeDays: 294,
    assetClass: 'Gold',
    primaryInstruments: ['GOLD', 'EURUSD'],
    description:
      'Structured Asian & London session gold precision scalping managed with fixed risk-per-trade and smooth equity progression.',
    equityCurve: [
      22, 23, 25, 26, 28, 30, 32, 34, 35, 37, 39, 41, 42, 44, 47, 50, 52, 54, 55, 57, 59, 60, 62, 64,
    ],
  },
  {
    id: 'quantum-btc-alpha',
    featuredRank: 7,
    name: 'Quantum BTC Alpha',
    handle: '@QuantumBTC',
    avatarVariant: 'quantumbtc',
    riskLevel: 'Medium Risk',
    riskScore: 6,
    return1M: 34.85,
    returnAllTime: 182.0,
    ownFunds: 8450,
    minInvestment: 250,
    invested: 112400,
    fee: 25,
    investors: 94,
    drawdown: 18,
    winRate: 69.8,
    activeDays: 224,
    assetClass: 'Crypto',
    primaryInstruments: ['BTCUSD#', 'ETHUSD#', 'SOLUSD#'],
    description:
      '24/7 quantitative breakout & funding-rate divergence model trading liquid XM cryptocurrency CFDs with automated volatility sizing.',
    equityCurve: [
      20, 23, 22, 28, 33, 31, 37, 42, 40, 46, 51, 49, 55, 60, 58, 64, 68, 66, 72, 75, 78, 80, 82, 86,
    ],
  },
  {
    id: 'us500-momentum-pro',
    featuredRank: 8,
    name: 'US500 Momentum Pro',
    handle: '@IndexPulse',
    avatarVariant: 'us500',
    riskLevel: 'Low Risk',
    riskScore: 2,
    return1M: 12.6,
    returnAllTime: 74.2,
    ownFunds: 15200,
    minInvestment: 500,
    invested: 184600,
    fee: 15,
    investors: 132,
    drawdown: 6,
    winRate: 80.1,
    activeDays: 486,
    assetClass: 'Indices',
    primaryInstruments: ['US500Cash', 'US100Cash', 'Nvidia'],
    description:
      'US equity index trend-following model riding NY open momentum with strict 6% max drawdown cap and steady weekly returns.',
    equityCurve: [
      26, 27, 29, 30, 32, 33, 35, 36, 38, 40, 41, 43, 45, 47, 48, 50, 52, 54, 56, 58, 60, 62, 64, 66,
    ],
  },
  {
    id: 'crypto-velocity-x',
    featuredRank: 9,
    name: 'Crypto Velocity X',
    handle: '@SolanaEdge',
    avatarVariant: 'cryptovelocity',
    riskLevel: 'High Risk',
    riskScore: 8,
    return1M: 58.14,
    returnAllTime: 294.6,
    ownFunds: 4120,
    minInvestment: 150,
    invested: 64900,
    fee: 30,
    investors: 57,
    drawdown: 31,
    winRate: 65.4,
    activeDays: 148,
    assetClass: 'Crypto',
    primaryInstruments: ['SOLUSD#', 'BTCUSD#', 'ETHUSD#'],
    description:
      'High-beta momentum capture across top-volume digital assets during weekend and macro volatility breakouts.',
    equityCurve: [
      18, 24, 20, 29, 36, 31, 42, 38, 49, 54, 47, 58, 63, 56, 67, 72, 65, 76, 81, 77, 84, 88, 85, 92,
    ],
  },
];

export const INITIAL_COPIED_STRATEGIES: CopiedStrategy[] = [
  {
    id: 'copy-seed-1',
    strategyId: 'goldminer-ai',
    allocatedAmount: 500,
    stopLossPercent: 15,
    copyMode: 'Proportional',
    status: 'Active',
    currentPnl: 46.8,
    currentPnlPercent: 9.36,
    copiedSince: '12 Dec 2026',
    accountId: '92800828',
  },
  {
    id: 'copy-seed-2',
    strategyId: 'steady-harbor',
    allocatedAmount: 750,
    stopLossPercent: 20,
    copyMode: 'Proportional',
    status: 'Active',
    currentPnl: 128.45,
    currentPnlPercent: 17.13,
    copiedSince: '15 Dec 2026',
    accountId: '92800828',
  },
];

/* ==========================================================================
   XM Competitions Data — Exact match to my.xm.com/competitions/list/in-progress
   ========================================================================== */

export type CompetitionStatusFilter =
  | 'Participating'
  | 'In Progress'
  | 'Upcoming'
  | 'Ended';

export type CompetitionArtTheme =
  | 'demo-weekly'
  | 'daily-arena'
  | 'monthly-pro'
  | 'crypto-sprint'
  | 'grand-fx'
  | 'gold-cup';

export interface CompetitionItem {
  id: string;
  title: string;
  subtitle: string;
  status: 'in-progress' | 'upcoming' | 'ended';
  theme: CompetitionArtTheme;
  entryBadge: string; // e.g. 'FREE ENTRY' or 'ENTRY FEE $5'
  entryFeeAmount: number;
  initialSecondsLeft: number; // live countdown in seconds
  countdownPrefix: 'ENDS IN' | 'STARTS IN' | 'ENDED';
  prizePool: string;
  prizePoolNumeric: number;
  winnersCount: number;
  participants: number;
  startingBalance: string;
  topPrize: string;
  duration: string;
  featuredSymbol: string;
  endedWinner?: {
    trader: string;
    countryFlag: string;
    returnPercent: number;
    prizeWon: string;
    endedDate: string;
  };
}

export interface JoinedCompetition {
  competitionId: string;
  joinedAt: string;
  rank: number;
  returnPercent: number;
  trades: number;
  prizeEstimate: string;
}

export interface LeaderboardEntry {
  rank: number;
  trader: string;
  handle: string;
  initials: string;
  avatarBg: string;
  countryCode: string;
  countryName: string;
  flag: string;
  returnPercent: number;
  prize: string;
  trades: number;
  winRate: number;
  favoriteSymbol: string;
}

export interface CompetitionHistoryItem {
  id: string;
  competitionTitle: string;
  dateRange: string;
  tier: 'Demo' | 'Daily' | 'Monthly';
  finalRank: number;
  totalParticipants: number;
  returnPercent: number;
  prizeEarned: string;
  status: 'Completed' | 'Prize Paid';
}

export const IN_PROGRESS_COMPETITIONS: CompetitionItem[] = [
  {
    id: 'demo-weekly',
    title: 'DEMO WEEKLY',
    subtitle:
      'Risk-free weekly demo trading showdown. Trade virtual funds and win withdrawable cash rewards.',
    status: 'in-progress',
    theme: 'demo-weekly',
    entryBadge: 'FREE ENTRY',
    entryFeeAmount: 0,
    initialSecondsLeft: 5 * 86400 + 15 * 3600 + 10 * 60 + 19,
    countdownPrefix: 'ENDS IN',
    prizePool: '$25,000',
    prizePoolNumeric: 25000,
    winnersCount: 100,
    participants: 18420,
    startingBalance: '$10,000 Virtual',
    topPrize: '$4,000 Cash',
    duration: '7 Days',
    featuredSymbol: 'GOLD#',
  },
  {
    id: 'daily-arena-5k',
    title: '$5,000 Daily Arena',
    subtitle:
      'Fast-paced 24-hour live market battle. Outperform global traders in a single trading day.',
    status: 'in-progress',
    theme: 'daily-arena',
    entryBadge: 'ENTRY FEE $5',
    entryFeeAmount: 5,
    initialSecondsLeft: 14 * 3600 + 10 * 60 + 19,
    countdownPrefix: 'ENDS IN',
    prizePool: '$5,000',
    prizePoolNumeric: 5000,
    winnersCount: 25,
    participants: 4860,
    startingBalance: '$10,000 Virtual',
    topPrize: '$1,500 Cash',
    duration: '24 Hours',
    featuredSymbol: 'BTCUSD#',
  },
  {
    id: 'top-trader-monthly',
    title: '$50,000 Top Trader Monthly',
    subtitle:
      'Flagship monthly championship ranked by verified net return across all XM instruments.',
    status: 'in-progress',
    theme: 'monthly-pro',
    entryBadge: 'FREE ENTRY',
    entryFeeAmount: 0,
    initialSecondsLeft: 12 * 86400 + 8 * 3600 + 45 * 60 + 19,
    countdownPrefix: 'ENDS IN',
    prizePool: '$50,000',
    prizePoolNumeric: 50000,
    winnersCount: 50,
    participants: 9240,
    startingBalance: 'Real MT5 Account',
    topPrize: '$12,000 Cash',
    duration: '30 Days',
    featuredSymbol: 'EURUSD#',
  },
];

export const UPCOMING_COMPETITIONS: CompetitionItem[] = [
  {
    id: 'dec-grand-fx',
    title: '$75,000 December Grand FX',
    subtitle:
      'Year-end premier currency and commodities arena with boosted top-150 cash payout tiers.',
    status: 'upcoming',
    theme: 'grand-fx',
    entryBadge: 'FREE ENTRY',
    entryFeeAmount: 0,
    initialSecondsLeft: 3 * 86400 + 8 * 3600 + 22 * 60 + 40,
    countdownPrefix: 'STARTS IN',
    prizePool: '$75,000',
    prizePoolNumeric: 75000,
    winnersCount: 150,
    participants: 5420,
    startingBalance: 'Real MT5 Account',
    topPrize: '$15,000 Cash',
    duration: '14 Days',
    featuredSymbol: 'EURUSD#',
  },
  {
    id: 'gold-metals-blitz',
    title: '$20,000 Gold & Metals Cup',
    subtitle:
      'Dedicated spot Gold and Silver precision tournament for bullion intraday and swing traders.',
    status: 'upcoming',
    theme: 'gold-cup',
    entryBadge: 'FREE ENTRY',
    entryFeeAmount: 0,
    initialSecondsLeft: 5 * 86400 + 12 * 3600 + 5 * 60 + 11,
    countdownPrefix: 'STARTS IN',
    prizePool: '$20,000',
    prizePoolNumeric: 20000,
    winnersCount: 60,
    participants: 3890,
    startingBalance: '$10,000 Virtual',
    topPrize: '$3,500 Cash',
    duration: '7 Days',
    featuredSymbol: 'GOLD#',
  },
  {
    id: 'weekend-crypto-arena',
    title: '$15,000 Crypto Sprint',
    subtitle:
      '48-hour non-stop weekend volatility showdown across BTCUSD#, ETHUSD#, and SOLUSD#.',
    status: 'upcoming',
    theme: 'crypto-sprint',
    entryBadge: 'ENTRY FEE $5',
    entryFeeAmount: 5,
    initialSecondsLeft: 1 * 86400 + 19 * 3600 + 30 * 60 + 48,
    countdownPrefix: 'STARTS IN',
    prizePool: '$15,000',
    prizePoolNumeric: 15000,
    winnersCount: 40,
    participants: 6180,
    startingBalance: '$25,000 Virtual',
    topPrize: '$3,000 Cash',
    duration: '48 Hours',
    featuredSymbol: 'BTCUSD#',
  },
];

export const ENDED_COMPETITIONS: CompetitionItem[] = [
  {
    id: 'ended-demo-weekly-46',
    title: 'DEMO WEEKLY — Round #46',
    subtitle: 'Completed weekly demo challenge with 100 verified cash prize winners paid.',
    status: 'ended',
    theme: 'demo-weekly',
    entryBadge: 'FREE ENTRY',
    entryFeeAmount: 0,
    initialSecondsLeft: 0,
    countdownPrefix: 'ENDED',
    prizePool: '$25,000',
    prizePoolNumeric: 25000,
    winnersCount: 100,
    participants: 19650,
    startingBalance: '$10,000 Virtual',
    topPrize: '$4,000 Cash',
    duration: '7 Days',
    featuredSymbol: 'GOLD#',
    endedWinner: {
      trader: 'Kenji Sato',
      countryFlag: '🇯🇵',
      returnPercent: 412.8,
      prizeWon: '$4,000',
      endedDate: '22 Nov 2026',
    },
  },
  {
    id: 'ended-daily-arena-112',
    title: '$5,000 Daily Arena #112',
    subtitle: '24-hour rapid trading sprint across FX majors, Gold, and Crypto CFDs.',
    status: 'ended',
    theme: 'daily-arena',
    entryBadge: 'ENTRY FEE $5',
    entryFeeAmount: 5,
    initialSecondsLeft: 0,
    countdownPrefix: 'ENDED',
    prizePool: '$5,000',
    prizePoolNumeric: 5000,
    winnersCount: 25,
    participants: 5110,
    startingBalance: '$10,000 Virtual',
    topPrize: '$1,500 Cash',
    duration: '24 Hours',
    featuredSymbol: 'BTCUSD#',
    endedWinner: {
      trader: 'Jin-Woo Park',
      countryFlag: '🇰🇷',
      returnPercent: 188.4,
      prizeWon: '$1,500',
      endedDate: '25 Nov 2026',
    },
  },
  {
    id: 'ended-october-monthly',
    title: '$50,000 October Top Trader',
    subtitle: 'Premier 30-day championship featuring global real-account participants.',
    status: 'ended',
    theme: 'monthly-pro',
    entryBadge: 'FREE ENTRY',
    entryFeeAmount: 0,
    initialSecondsLeft: 0,
    countdownPrefix: 'ENDED',
    prizePool: '$50,000',
    prizePoolNumeric: 50000,
    winnersCount: 50,
    participants: 11420,
    startingBalance: 'Real MT5 Account',
    topPrize: '$12,000 Cash',
    duration: '30 Days',
    featuredSymbol: 'EURUSD#',
    endedWinner: {
      trader: 'Henrik Lindholm',
      countryFlag: '🇸🇪',
      returnPercent: 286.4,
      prizeWon: '$12,000',
      endedDate: '31 Oct 2026',
    },
  },
];

export const INITIAL_JOINED_COMPETITIONS: JoinedCompetition[] = [
  {
    competitionId: 'top-trader-monthly',
    joinedAt: '14 Nov 2026',
    rank: 84,
    returnPercent: 24.6,
    trades: 18,
    prizeEstimate: 'Top 50 share $50,000',
  },
];

export const LEADERBOARD_BY_COMPETITION: Record<string, LeaderboardEntry[]> = {
  'demo-weekly': [
    {
      rank: 1,
      trader: 'Kenji Sato',
      handle: '@ksato_fx',
      initials: 'KS',
      avatarBg: 'linear-gradient(135deg, #f59e0b, #b45309)',
      countryCode: 'JP',
      countryName: 'Japan',
      flag: '🇯🇵',
      returnPercent: 412.8,
      prize: '$4,000',
      trades: 64,
      winRate: 78.1,
      favoriteSymbol: 'GOLD#',
    },
    {
      rank: 2,
      trader: 'Mateo Herrera',
      handle: '@mherrera_pro',
      initials: 'MH',
      avatarBg: 'linear-gradient(135deg, #94a3b8, #475569)',
      countryCode: 'MX',
      countryName: 'Mexico',
      flag: '🇲🇽',
      returnPercent: 368.4,
      prize: '$2,500',
      trades: 52,
      winRate: 75.0,
      favoriteSymbol: 'USDMXN#',
    },
    {
      rank: 3,
      trader: 'Nadia Al-Mansoor',
      handle: '@nadia_gold',
      initials: 'NA',
      avatarBg: 'linear-gradient(135deg, #d97706, #78350f)',
      countryCode: 'AE',
      countryName: 'UAE',
      flag: '🇦🇪',
      returnPercent: 319.2,
      prize: '$1,750',
      trades: 47,
      winRate: 76.6,
      favoriteSymbol: 'GOLD#',
    },
    {
      rank: 4,
      trader: 'Lukas Weber',
      handle: '@lweber_de',
      initials: 'LW',
      avatarBg: 'linear-gradient(135deg, #2e90fa, #175cd3)',
      countryCode: 'DE',
      countryName: 'Germany',
      flag: '🇩🇪',
      returnPercent: 274.6,
      prize: '$1,200',
      trades: 39,
      winRate: 71.8,
      favoriteSymbol: 'EURUSD#',
    },
    {
      rank: 5,
      trader: 'Arjun Patel',
      handle: '@arjun_scalps',
      initials: 'AP',
      avatarBg: 'linear-gradient(135deg, #17b26a, #065f46)',
      countryCode: 'IN',
      countryName: 'India',
      flag: '🇮🇳',
      returnPercent: 248.1,
      prize: '$900',
      trades: 83,
      winRate: 68.7,
      favoriteSymbol: 'BTCUSD#',
    },
    {
      rank: 6,
      trader: 'Sofia Papadopoulos',
      handle: '@sofia_p',
      initials: 'SP',
      avatarBg: 'linear-gradient(135deg, #7839ee, #4c1f9a)',
      countryCode: 'GR',
      countryName: 'Greece',
      flag: '🇬🇷',
      returnPercent: 219.5,
      prize: '$750',
      trades: 41,
      winRate: 73.2,
      favoriteSymbol: 'EURUSD#',
    },
    {
      rank: 7,
      trader: 'Daniel Mensah',
      handle: '@dmensah_za',
      initials: 'DM',
      avatarBg: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
      countryCode: 'ZA',
      countryName: 'South Africa',
      flag: '🇿🇦',
      returnPercent: 196.3,
      prize: '$600',
      trades: 58,
      winRate: 67.2,
      favoriteSymbol: 'USDZAR#',
    },
    {
      rank: 8,
      trader: 'Chloe Lim',
      handle: '@chloelim_sg',
      initials: 'CL',
      avatarBg: 'linear-gradient(135deg, #ec4899, #9c1e56)',
      countryCode: 'SG',
      countryName: 'Singapore',
      flag: '🇸🇬',
      returnPercent: 178.9,
      prize: '$500',
      trades: 33,
      winRate: 75.8,
      favoriteSymbol: 'Nvidia',
    },
    {
      rank: 9,
      trader: 'Tomasz Nowak',
      handle: '@tnowak_pl',
      initials: 'TN',
      avatarBg: 'linear-gradient(135deg, #14b8a6, #0f766e)',
      countryCode: 'PL',
      countryName: 'Poland',
      flag: '🇵🇱',
      returnPercent: 164.2,
      prize: '$450',
      trades: 49,
      winRate: 69.4,
      favoriteSymbol: 'GBPUSD#',
    },
    {
      rank: 10,
      trader: 'Rafael Costa',
      handle: '@rcosta_br',
      initials: 'RC',
      avatarBg: 'linear-gradient(135deg, #6366f1, #3730a3)',
      countryCode: 'BR',
      countryName: 'Brazil',
      flag: '🇧🇷',
      returnPercent: 151.7,
      prize: '$400',
      trades: 61,
      winRate: 65.6,
      favoriteSymbol: 'BTCUSD#',
    },
  ],
  'daily-arena-5k': [
    {
      rank: 1,
      trader: 'Jin-Woo Park',
      handle: '@jwpark_btc',
      initials: 'JP',
      avatarBg: 'linear-gradient(135deg, #f59e0b, #b45309)',
      countryCode: 'KR',
      countryName: 'South Korea',
      flag: '🇰🇷',
      returnPercent: 188.4,
      prize: '$1,500',
      trades: 29,
      winRate: 79.3,
      favoriteSymbol: 'BTCUSD#',
    },
    {
      rank: 2,
      trader: 'Elena Volkov',
      handle: '@evolkov_fx',
      initials: 'EV',
      avatarBg: 'linear-gradient(135deg, #94a3b8, #475569)',
      countryCode: 'CY',
      countryName: 'Cyprus',
      flag: '🇨🇾',
      returnPercent: 154.2,
      prize: '$900',
      trades: 22,
      winRate: 77.3,
      favoriteSymbol: 'GOLD#',
    },
    {
      rank: 3,
      trader: 'Narin Srisai',
      handle: '@narin_th',
      initials: 'NS',
      avatarBg: 'linear-gradient(135deg, #d97706, #78350f)',
      countryCode: 'TH',
      countryName: 'Thailand',
      flag: '🇹🇭',
      returnPercent: 132.7,
      prize: '$600',
      trades: 34,
      winRate: 73.5,
      favoriteSymbol: 'GOLD#',
    },
    {
      rank: 4,
      trader: 'Marco Bellini',
      handle: '@mbellini_it',
      initials: 'MB',
      avatarBg: 'linear-gradient(135deg, #2e90fa, #175cd3)',
      countryCode: 'IT',
      countryName: 'Italy',
      flag: '🇮🇹',
      returnPercent: 118.9,
      prize: '$420',
      trades: 19,
      winRate: 73.7,
      favoriteSymbol: 'EURUSD#',
    },
    {
      rank: 5,
      trader: 'Aisha Rahman',
      handle: '@aisha_my',
      initials: 'AR',
      avatarBg: 'linear-gradient(135deg, #17b26a, #065f46)',
      countryCode: 'MY',
      countryName: 'Malaysia',
      flag: '🇲🇾',
      returnPercent: 104.5,
      prize: '$300',
      trades: 27,
      winRate: 70.4,
      favoriteSymbol: 'GOLD#',
    },
    {
      rank: 6,
      trader: 'Liam OConnor',
      handle: '@loconnor_ie',
      initials: 'LO',
      avatarBg: 'linear-gradient(135deg, #7839ee, #4c1f9a)',
      countryCode: 'IE',
      countryName: 'Ireland',
      flag: '🇮🇪',
      returnPercent: 92.1,
      prize: '$220',
      trades: 16,
      winRate: 75.0,
      favoriteSymbol: 'US500Cash',
    },
    {
      rank: 7,
      trader: 'Diego Morales',
      handle: '@dmorales_cl',
      initials: 'DM',
      avatarBg: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
      countryCode: 'CL',
      countryName: 'Chile',
      flag: '🇨🇱',
      returnPercent: 84.6,
      prize: '$180',
      trades: 24,
      winRate: 66.7,
      favoriteSymbol: 'BTCUSD#',
    },
    {
      rank: 8,
      trader: 'Farah Al-Harbi',
      handle: '@falharbi',
      initials: 'FA',
      avatarBg: 'linear-gradient(135deg, #ec4899, #9c1e56)',
      countryCode: 'SA',
      countryName: 'Saudi Arabia',
      flag: '🇸🇦',
      returnPercent: 76.2,
      prize: '$150',
      trades: 21,
      winRate: 71.4,
      favoriteSymbol: 'SILVER#',
    },
  ],
  'top-trader-monthly': [
    {
      rank: 1,
      trader: 'Henrik Lindholm',
      handle: '@hlindholm',
      initials: 'HL',
      avatarBg: 'linear-gradient(135deg, #f59e0b, #b45309)',
      countryCode: 'SE',
      countryName: 'Sweden',
      flag: '🇸🇪',
      returnPercent: 286.4,
      prize: '$12,000',
      trades: 92,
      winRate: 76.1,
      favoriteSymbol: 'GOLD#',
    },
    {
      rank: 2,
      trader: 'Yuki Watanabe',
      handle: '@ywatanabe',
      initials: 'YW',
      avatarBg: 'linear-gradient(135deg, #94a3b8, #475569)',
      countryCode: 'JP',
      countryName: 'Japan',
      flag: '🇯🇵',
      returnPercent: 241.9,
      prize: '$7,500',
      trades: 78,
      winRate: 74.4,
      favoriteSymbol: 'EURUSD#',
    },
    {
      rank: 3,
      trader: 'Oliver Brooks',
      handle: '@obrooks_uk',
      initials: 'OB',
      avatarBg: 'linear-gradient(135deg, #d97706, #78350f)',
      countryCode: 'GB',
      countryName: 'United Kingdom',
      flag: '🇬🇧',
      returnPercent: 214.3,
      prize: '$5,000',
      trades: 65,
      winRate: 72.3,
      favoriteSymbol: 'GBPUSD#',
    },
    {
      rank: 4,
      trader: 'Viktor Petrenko',
      handle: '@vpetrenko',
      initials: 'VP',
      avatarBg: 'linear-gradient(135deg, #2e90fa, #175cd3)',
      countryCode: 'PL',
      countryName: 'Poland',
      flag: '🇵🇱',
      returnPercent: 189.7,
      prize: '$3,200',
      trades: 104,
      winRate: 69.2,
      favoriteSymbol: 'GOLD#',
    },
    {
      rank: 5,
      trader: 'Mei-Ling Zhou',
      handle: '@mlzhou_hk',
      initials: 'MZ',
      avatarBg: 'linear-gradient(135deg, #17b26a, #065f46)',
      countryCode: 'HK',
      countryName: 'Hong Kong',
      flag: '🇭🇰',
      returnPercent: 168.5,
      prize: '$2,400',
      trades: 57,
      winRate: 71.9,
      favoriteSymbol: 'EURUSD#',
    },
    {
      rank: 6,
      trader: 'Carlos Mendez',
      handle: '@cmendez_es',
      initials: 'CM',
      avatarBg: 'linear-gradient(135deg, #7839ee, #4c1f9a)',
      countryCode: 'ES',
      countryName: 'Spain',
      flag: '🇪🇸',
      returnPercent: 152.0,
      prize: '$1,800',
      trades: 88,
      winRate: 67.0,
      favoriteSymbol: 'BTCUSD#',
    },
  ],
};

export const COMPETITION_HISTORY: CompetitionHistoryItem[] = [
  {
    id: 'hist-1',
    competitionTitle: 'DEMO WEEKLY — Round #46',
    dateRange: '15 Nov – 22 Nov 2026',
    tier: 'Demo',
    finalRank: 38,
    totalParticipants: 19650,
    returnPercent: 64.2,
    prizeEarned: '$150.00',
    status: 'Prize Paid',
  },
  {
    id: 'hist-2',
    competitionTitle: '$5,000 Daily Arena #110',
    dateRange: '18 Nov 2026',
    tier: 'Daily',
    finalRank: 19,
    totalParticipants: 4920,
    returnPercent: 41.8,
    prizeEarned: '$85.00',
    status: 'Prize Paid',
  },
  {
    id: 'hist-3',
    competitionTitle: 'DEMO WEEKLY — Round #45',
    dateRange: '08 Nov – 15 Nov 2026',
    tier: 'Demo',
    finalRank: 142,
    totalParticipants: 18110,
    returnPercent: 22.5,
    prizeEarned: '$0.00',
    status: 'Completed',
  },
  {
    id: 'hist-4',
    competitionTitle: '$50,000 October Top Trader',
    dateRange: '01 Oct – 31 Oct 2026',
    tier: 'Monthly',
    finalRank: 44,
    totalParticipants: 11420,
    returnPercent: 53.9,
    prizeEarned: '$320.00',
    status: 'Prize Paid',
  },
];
