import type { InstrumentIconKey } from '../data/dashboardData';

export type PageId =
  | 'home'
  | 'markets'
  | 'portfolio'
  | 'copy-trading'
  | 'competitions'
  | 'traders-club';

export type LeftDrawerId = null | 'more' | 'news';

export type RightDrawerId = null | 'notifications' | 'profile' | 'funding' | 'create-account';

export const VALID_PAGE_IDS: readonly PageId[] = [
  'home',
  'markets',
  'portfolio',
  'copy-trading',
  'competitions',
  'traders-club',
] as const;

export const PAGE_TITLES: Record<PageId, string> = {
  home: 'Home',
  markets: 'Markets',
  portfolio: 'Portfolio',
  'copy-trading': 'Copy Trading',
  competitions: 'Competitions',
  'traders-club': 'XM Traders Club',
};

export interface TradeOrderInput {
  symbol: string;
  iconKey: InstrumentIconKey;
  direction: 'buy' | 'sell';
  lots: number;
  entryPrice: number;
  tp?: string;
  sl?: string;
  unitLabel?: string;
}

export interface PendingOrderItem {
  id: string;
  accountId: string;
  symbol: string;
  iconKey: InstrumentIconKey;
  direction: 'buy' | 'sell';
  quantityFull: string;
  triggerPrice: string;
  gtc: boolean;
  expiryLabel: string;
  createdAt: string;
}

export interface PriceAlertItem {
  id: string;
  symbol: string;
  iconKey: InstrumentIconKey;
  side: 'buy' | 'sell';
  targetPrice: string;
  createdAt: string;
}

export interface CreateAccountInput {
  accountType: 'Real' | 'Demo';
  platform: 'MT5' | 'MT4';
  tier: 'Standard' | 'Micro' | 'Ultra Low Standard' | 'Ultra Low Micro' | 'Shares';
  leverage: string;
  currency: 'USD' | 'EUR';
  investmentAmount: number;
  accountName: string;
}

export interface ClosedPosition {
  id: string;
  symbol: string;
  iconKey: InstrumentIconKey;
  direction: 'buy' | 'sell';
  quantity: string;
  openPrice: string;
  closePrice: string;
  pnl: string;
  pnlPositive: boolean;
  closedAt: string;
}

export interface TransactionItem {
  id: string;
  type: 'Deposit' | 'Withdrawal' | 'Transfer';
  method: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Processing';
  date: string;
  accountId: string;
}

export interface AppNotification {
  id: string;
  category: 'Trading' | 'Account' | 'Promotions';
  title: string;
  body: string;
  time: string;
  read: boolean;
}
