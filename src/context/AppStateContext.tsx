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
  ACCOUNTS,
  PORTFOLIO_POSITIONS,
  type PortfolioPosition,
  type TradingAccount,
} from '../data/dashboardData';
import {
  INITIAL_COPIED_STRATEGIES,
  INITIAL_JOINED_COMPETITIONS,
  type CopiedStrategy,
  type JoinedCompetition,
} from '../data/socialCompData';
import { useLiveMarketFeed } from './LiveMarketFeedContext';
import {
  VALID_PAGE_IDS,
  type AppNotification,
  type ClosedPosition,
  type CreateAccountInput,
  type LeftDrawerId,
  type PageId,
  type PendingOrderItem,
  type PriceAlertItem,
  type RightDrawerId,
  type TradeOrderInput,
  type TransactionItem,
} from '../types/navigation';

const INITIAL_CLOSED_POSITIONS: ClosedPosition[] = [
  {
    id: 'closed-1',
    symbol: 'GOLD.i#',
    iconKey: 'gold',
    direction: 'buy',
    quantity: '1 Troy Ounce(s)',
    openPrice: '3,618.40',
    closePrice: '3,624.10',
    pnl: '+$5.70',
    pnlPositive: true,
    closedAt: '16/12/26 18:14',
  },
  {
    id: 'closed-2',
    symbol: 'EURUSD#',
    iconKey: 'eurusd',
    direction: 'sell',
    quantity: '0.10 Lots',
    openPrice: '1.0715',
    closePrice: '1.0669',
    pnl: '+$46.00',
    pnlPositive: true,
    closedAt: '15/12/26 16:42',
  },
];

const INITIAL_TRANSACTIONS: TransactionItem[] = [
  {
    id: 'tx-1004',
    type: 'Deposit',
    method: 'Cryptocurrencies',
    amount: '+$100.00',
    status: 'Completed',
    date: '16/12/26 14:20',
    accountId: '92800828',
  },
  {
    id: 'tx-1003',
    type: 'Deposit',
    method: 'Visa / Mastercard',
    amount: '+$1,000.00',
    status: 'Completed',
    date: '14/12/26 09:15',
    accountId: '89147415',
  },
];

// Clean initial favorites (neutral '+' icons on load matching live XM video)
const INITIAL_FAVORITES: string[] = [];

// Clean initial notifications (all read on boot so Bell has no spurious red dot matching video)
const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-3',
    category: 'Promotions',
    title: 'End-of-Year Deposit Bonus',
    body: 'Claim your 100% Deposit Bonus up to $500 on eligible Standard accounts.',
    time: '4h ago',
    read: true,
  },
  {
    id: 'notif-4',
    category: 'Promotions',
    title: 'XM Competitions: $25,000 Weekly Pool',
    body: '100 winners each week. Join the weekly competition directly from Competitions.',
    time: 'Yesterday',
    read: true,
  },
  {
    id: 'notif-5',
    category: 'Account',
    title: 'Deposit of $100.00 Completed',
    body: 'Funds + $100.00 Credit have been credited to Standard #92800828.',
    time: '16/12/26',
    read: true,
  },
];

function parsePageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim();
  if ((VALID_PAGE_IDS as readonly string[]).includes(raw)) {
    return raw as PageId;
  }
  if (raw === 'trade') return 'markets';
  if (raw === 'trades/positions' || raw === 'trades') return 'portfolio';
  return 'home';
}

function formatNowTimestamp(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yy = String(now.getFullYear()).slice(-2);
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${dd}/${mm}/${yy} ${hh}:${min}`;
}

function formatPriceNumber(price: number): string {
  if (!Number.isFinite(price)) return '0.00';
  if (price >= 1000) {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
  if (price >= 10) {
    return price.toFixed(2);
  }
  return price.toFixed(4);
}

function parseCurrency(val: string): number {
  const num = Number(val.replace(/[^0-9.-]/g, ''));
  return Number.isFinite(num) ? num : 0;
}

function formatCurrency(val: number): string {
  return `$${val.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const WORKSPACE_STORAGE_KEY = 'xm_workspace_state_v1';
const WORKSPACE_STATE_ENDPOINT = '/api/workspace-state';

interface PersistedWorkspaceComparable {
  selectedSymbol: string;
  selectedAccountId: string;
  masked: boolean;
  hasSeenMarketsTour: boolean;
  accountCounter: number;
  accounts: TradingAccount[];
  allPositions: PortfolioPosition[];
  allPendingOrders: PendingOrderItem[];
  closedPositions: ClosedPosition[];
  priceAlerts: PriceAlertItem[];
  favorites: string[];
  transactions: TransactionItem[];
  notifications: AppNotification[];
  copiedStrategies: CopiedStrategy[];
  joinedCompetitions: JoinedCompetition[];
  remindedCompetitionIds: string[];
  entryPrices: Record<string, number>;
  positionScales: Record<string, number>;
  positionMargins: Record<string, number>;
}

interface PersistedWorkspaceState extends PersistedWorkspaceComparable {
  version: number;
  updatedAt: number;
}

function normalizeNumberMap(val: unknown): Record<string, number> {
  if (!val || typeof val !== 'object') return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
    if (typeof v === 'number' && Number.isFinite(v)) {
      out[k] = v;
    }
  }
  return out;
}

function readLocalSnapshot(): Partial<PersistedWorkspaceState> | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(WORKSPACE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedWorkspaceState>;
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function normalizeSnapshot(
  raw?: Partial<PersistedWorkspaceState> | null
): PersistedWorkspaceComparable {
  const accounts =
    Array.isArray(raw?.accounts) && raw.accounts.length > 0 ? raw.accounts : ACCOUNTS;
  const candidateAccId =
    typeof raw?.selectedAccountId === 'string' && raw.selectedAccountId
      ? raw.selectedAccountId
      : accounts[0].id;
  const selectedAccountId = accounts.some((a) => a.id === candidateAccId)
    ? candidateAccId
    : accounts[0].id;

  return {
    selectedSymbol:
      typeof raw?.selectedSymbol === 'string' && raw.selectedSymbol.trim()
        ? raw.selectedSymbol
        : 'GOLD.i#',
    selectedAccountId,
    masked: typeof raw?.masked === 'boolean' ? raw.masked : false,
    hasSeenMarketsTour:
      typeof raw?.hasSeenMarketsTour === 'boolean' ? raw.hasSeenMarketsTour : false,
    accountCounter:
      typeof raw?.accountCounter === 'number' && Number.isFinite(raw.accountCounter)
        ? raw.accountCounter
        : 1,
    accounts,
    allPositions: Array.isArray(raw?.allPositions) ? raw.allPositions : PORTFOLIO_POSITIONS,
    allPendingOrders: Array.isArray(raw?.allPendingOrders) ? raw.allPendingOrders : [],
    closedPositions: Array.isArray(raw?.closedPositions)
      ? raw.closedPositions
      : INITIAL_CLOSED_POSITIONS,
    priceAlerts: Array.isArray(raw?.priceAlerts) ? raw.priceAlerts : [],
    favorites: Array.isArray(raw?.favorites) ? raw.favorites : INITIAL_FAVORITES,
    transactions: Array.isArray(raw?.transactions) ? raw.transactions : INITIAL_TRANSACTIONS,
    notifications: Array.isArray(raw?.notifications)
      ? raw.notifications
      : INITIAL_NOTIFICATIONS,
    copiedStrategies: Array.isArray(raw?.copiedStrategies)
      ? raw.copiedStrategies
      : INITIAL_COPIED_STRATEGIES,
    joinedCompetitions: Array.isArray(raw?.joinedCompetitions)
      ? raw.joinedCompetitions
      : INITIAL_JOINED_COMPETITIONS,
    remindedCompetitionIds: Array.isArray(raw?.remindedCompetitionIds)
      ? raw.remindedCompetitionIds
      : [],
    entryPrices: normalizeNumberMap(raw?.entryPrices),
    positionScales: normalizeNumberMap(raw?.positionScales),
    positionMargins: normalizeNumberMap(raw?.positionMargins),
  };
}

export interface AppStateContextValue {
  activePage: PageId;
  navigate: (page: PageId, opts?: { symbol?: string }) => void;

  leftDrawer: LeftDrawerId;
  setLeftDrawer: (d: LeftDrawerId) => void;
  toggleLeftDrawer: (d: 'more' | 'news') => void;

  rightDrawer: RightDrawerId;
  setRightDrawer: (d: RightDrawerId) => void;
  toggleRightDrawer: (d: 'notifications' | 'profile' | 'funding' | 'create-account') => void;

  selectedSymbol: string;
  setSelectedSymbol: (symbol: string) => void;

  accounts: TradingAccount[];
  selectedAccount: TradingAccount;
  setSelectedAccountId: (id: string) => void;
  isSwitchingAccount: boolean;
  updateDemoBalance: (newBal: number) => void;
  createRealAccount: () => void;
  createTradingAccount: (input: CreateAccountInput) => TradingAccount;

  masked: boolean;
  toggleMasked: () => void;

  positions: PortfolioPosition[];
  pendingOrders: PendingOrderItem[];
  closedPositions: ClosedPosition[];
  priceAlerts: PriceAlertItem[];
  placeTrade: (order: TradeOrderInput) => void;
  placePendingOrder: (order: Omit<PendingOrderItem, 'id' | 'accountId' | 'createdAt'>) => void;
  cancelPendingOrder: (id: string) => void;
  closePosition: (id: string) => void;
  updatePositionTpSl: (id: string, tpSl: string) => void;
  addPriceAlert: (alert: Omit<PriceAlertItem, 'id' | 'createdAt'>) => void;
  removePriceAlert: (id: string) => void;
  getPositionEntryPrice: (positionId: string) => number | undefined;

  favorites: string[];
  toggleFavorite: (symbol: string) => void;

  transactions: TransactionItem[];
  addTransaction: (tx: Omit<TransactionItem, 'id' | 'date'>) => void;

  notifications: AppNotification[];
  markAllRead: () => void;
  markRead: (id: string) => void;
  unreadCount: number;

  copiedStrategies: CopiedStrategy[];
  setCopiedStrategies: React.Dispatch<React.SetStateAction<CopiedStrategy[]>>;
  joinedCompetitions: JoinedCompetition[];
  setJoinedCompetitions: React.Dispatch<React.SetStateAction<JoinedCompetition[]>>;
  remindedCompetitionIds: string[];
  setRemindedCompetitionIds: React.Dispatch<React.SetStateAction<string[]>>;

  hasSeenMarketsTour: boolean;
  dismissMarketsTour: () => void;

  openSupport: () => void;
  showToast: (message: string) => void;
  toastMessage: string | null;
  dismissToast: () => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

interface AppStateProviderProps {
  children: React.ReactNode;
  onOpenSupport?: () => void;
}

export const AppStateProvider: React.FC<AppStateProviderProps> = ({
  children,
  onOpenSupport,
}) => {
  const { getInstrument } = useLiveMarketFeed();
  const [initialRawSnap] = useState<Partial<PersistedWorkspaceState> | null>(() =>
    readLocalSnapshot()
  );
  const [initialNorm] = useState<PersistedWorkspaceComparable>(() =>
    normalizeSnapshot(initialRawSnap)
  );

  const [activePage, setActivePage] = useState<PageId>(() => parsePageFromHash());
  const [leftDrawer, setLeftDrawerRaw] = useState<LeftDrawerId>(null);
  const [rightDrawer, setRightDrawerRaw] = useState<RightDrawerId>(null);
  const [selectedSymbol, setSelectedSymbol] = useState<string>(initialNorm.selectedSymbol);
  const [accounts, setAccounts] = useState<TradingAccount[]>(initialNorm.accounts);
  const [selectedAccountId, setSelectedAccountIdRaw] = useState<string>(
    initialNorm.selectedAccountId
  );
  const [isSwitchingAccount, setIsSwitchingAccount] = useState<boolean>(false);
  const [masked, setMasked] = useState<boolean>(initialNorm.masked);

  const [allPositions, setAllPositions] = useState<PortfolioPosition[]>(
    initialNorm.allPositions
  );
  const [allPendingOrders, setAllPendingOrders] = useState<PendingOrderItem[]>(
    initialNorm.allPendingOrders
  );
  const [closedPositions, setClosedPositions] = useState<ClosedPosition[]>(
    initialNorm.closedPositions
  );
  const [priceAlerts, setPriceAlerts] = useState<PriceAlertItem[]>(initialNorm.priceAlerts);
  const [favorites, setFavorites] = useState<string[]>(initialNorm.favorites);
  const [transactions, setTransactions] = useState<TransactionItem[]>(
    initialNorm.transactions
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(
    initialNorm.notifications
  );
  const [copiedStrategies, setCopiedStrategies] = useState<CopiedStrategy[]>(
    initialNorm.copiedStrategies
  );
  const [joinedCompetitions, setJoinedCompetitions] = useState<JoinedCompetition[]>(
    initialNorm.joinedCompetitions
  );
  const [remindedCompetitionIds, setRemindedCompetitionIds] = useState<string[]>(
    initialNorm.remindedCompetitionIds
  );
  const [hasSeenMarketsTour, setHasSeenMarketsTour] = useState<boolean>(
    initialNorm.hasSeenMarketsTour
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const switchTimerRef = useRef<number | null>(null);
  const entryPricesRef = useRef<Record<string, number>>({ ...initialNorm.entryPrices });
  const positionScalesRef = useRef<Record<string, number>>({ ...initialNorm.positionScales });
  const positionMarginsRef = useRef<Record<string, number>>({
    ...initialNorm.positionMargins,
  });
  const positionsRef = useRef<PortfolioPosition[]>(allPositions);
  const accountCounterRef = useRef<number>(initialNorm.accountCounter);

  const lastSavedComparableRef = useRef<string>(JSON.stringify(initialNorm));
  const latestComparableRef = useRef<PersistedWorkspaceComparable>(initialNorm);
  const localUpdatedAtRef = useRef<number>(
    typeof initialRawSnap?.updatedAt === 'number' ? initialRawSnap.updatedAt : 0
  );
  const isHydratedRef = useRef<boolean>(false);
  const mutatedBeforeHydrateRef = useRef<boolean>(false);

  const writeSnapshotEverywhere = useCallback(
    (payload: PersistedWorkspaceComparable, ts?: number, pushToFile = true) => {
      const updatedAt = typeof ts === 'number' && ts > 0 ? ts : Date.now();
      localUpdatedAtRef.current = updatedAt;
      const fullState: PersistedWorkspaceState = {
        version: 1,
        updatedAt,
        ...payload,
      };
      const serialized = JSON.stringify(fullState);
      try {
        window.localStorage.setItem(WORKSPACE_STORAGE_KEY, serialized);
      } catch {
        // ignore storage quota errors
      }
      if (pushToFile) {
        fetch(WORKSPACE_STATE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: serialized,
          keepalive: true,
        }).catch(() => {
          // graceful fallback on static hosts without Vite middleware
        });
      }
    },
    []
  );

  // Hydrate from disk JSON (/data/workspace-state.json via /api/workspace-state) on boot
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(WORKSPACE_STATE_ENDPOINT, { cache: 'no-store' });
        if (!res.ok) {
          isHydratedRef.current = true;
          return;
        }
        const json = (await res.json()) as {
          exists?: boolean;
          state?: Partial<PersistedWorkspaceState> | null;
          effectiveUpdatedAt?: number;
        };
        if (cancelled || mutatedBeforeHydrateRef.current) {
          isHydratedRef.current = true;
          return;
        }

        if (json.exists && json.state) {
          const fileNorm = normalizeSnapshot(json.state);
          const fileComparable = JSON.stringify(fileNorm);
          const fileTs =
            typeof json.effectiveUpdatedAt === 'number'
              ? json.effectiveUpdatedAt
              : typeof json.state.updatedAt === 'number'
                ? json.state.updatedAt
                : 0;

          if (!initialRawSnap || fileTs >= localUpdatedAtRef.current) {
            lastSavedComparableRef.current = fileComparable;
            latestComparableRef.current = fileNorm;
            writeSnapshotEverywhere(fileNorm, fileTs || Date.now(), false);

            if (fileComparable !== JSON.stringify(initialNorm)) {
              entryPricesRef.current = { ...fileNorm.entryPrices };
              positionScalesRef.current = { ...fileNorm.positionScales };
              positionMarginsRef.current = { ...fileNorm.positionMargins };
              accountCounterRef.current = fileNorm.accountCounter;

              setSelectedSymbol(fileNorm.selectedSymbol);
              setAccounts(fileNorm.accounts);
              setSelectedAccountIdRaw(fileNorm.selectedAccountId);
              setMasked(fileNorm.masked);
              setHasSeenMarketsTour(fileNorm.hasSeenMarketsTour);
              setAllPositions(fileNorm.allPositions);
              setAllPendingOrders(fileNorm.allPendingOrders);
              setClosedPositions(fileNorm.closedPositions);
              setPriceAlerts(fileNorm.priceAlerts);
              setFavorites(fileNorm.favorites);
              setTransactions(fileNorm.transactions);
              setNotifications(fileNorm.notifications);
              setCopiedStrategies(fileNorm.copiedStrategies);
              setJoinedCompetitions(fileNorm.joinedCompetitions);
              setRemindedCompetitionIds(fileNorm.remindedCompetitionIds);
            }
            isHydratedRef.current = true;
            return;
          }

          // Local snapshot is newer than disk JSON -> sync disk JSON forward
          isHydratedRef.current = true;
          writeSnapshotEverywhere(
            latestComparableRef.current,
            localUpdatedAtRef.current || Date.now(),
            true
          );
          return;
        }

        // Disk JSON file didn't exist yet -> create it from current state
        isHydratedRef.current = true;
        writeSnapshotEverywhere(latestComparableRef.current, Date.now(), true);
      } catch {
        isHydratedRef.current = true;
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [initialNorm, initialRawSnap, writeSnapshotEverywhere]);

  // Persist every workspace state change to localStorage + data/workspace-state.json
  useEffect(() => {
    const currentPayload: PersistedWorkspaceComparable = {
      selectedSymbol,
      selectedAccountId,
      masked,
      hasSeenMarketsTour,
      accountCounter: accountCounterRef.current,
      accounts,
      allPositions,
      allPendingOrders,
      closedPositions,
      priceAlerts,
      favorites,
      transactions,
      notifications,
      copiedStrategies,
      joinedCompetitions,
      remindedCompetitionIds,
      entryPrices: { ...entryPricesRef.current },
      positionScales: { ...positionScalesRef.current },
      positionMargins: { ...positionMarginsRef.current },
    };
    latestComparableRef.current = currentPayload;

    const currentComparable = JSON.stringify(currentPayload);
    if (currentComparable === lastSavedComparableRef.current) {
      return;
    }

    if (!isHydratedRef.current) {
      mutatedBeforeHydrateRef.current = true;
    }
    lastSavedComparableRef.current = currentComparable;
    writeSnapshotEverywhere(currentPayload, Date.now(), true);
  }, [
    selectedSymbol,
    selectedAccountId,
    masked,
    hasSeenMarketsTour,
    accounts,
    allPositions,
    allPendingOrders,
    closedPositions,
    priceAlerts,
    favorites,
    transactions,
    notifications,
    copiedStrategies,
    joinedCompetitions,
    remindedCompetitionIds,
    writeSnapshotEverywhere,
  ]);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToastMessage(null);
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3600);
  }, []);

  // Compute live mark-to-market PnL for every open position on each market tick
  const liveAllPositions = useMemo<PortfolioPosition[]>(() => {
    return allPositions.map((p) => {
      const inst = getInstrument(p.symbol);
      const entry = entryPricesRef.current[p.id];
      if (!inst || !entry) return p;

      const exitPrice = p.direction === 'buy' ? inst.bid : inst.ask;
      const sign = p.direction === 'buy' ? 1 : -1;
      let scale = positionScalesRef.current[p.id];
      if (typeof scale !== 'number') {
        const qty = parseFloat(p.quantityFull) || 0.01;
        const isLots = /lot/i.test(p.quantityFull);
        scale = isLots ? qty * inst.contractSize : qty;
      }
      const pnlVal = (exitPrice - entry) * sign * scale;
      const absStr = Math.abs(pnlVal).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      const pnlStr = pnlVal > 0 ? `+$${absStr}` : pnlVal < 0 ? `-$${absStr}` : '$0.00';
      return {
        ...p,
        pnl: pnlStr,
        pnlPositive: pnlVal >= 0,
      };
    });
  }, [allPositions, getInstrument]);

  positionsRef.current = liveAllPositions;

  const liveAccounts = useMemo<TradingAccount[]>(() => {
    return accounts.map((acc) => {
      const accPositions = liveAllPositions.filter(
        (p) => !p.accountId || p.accountId === acc.id
      );
      if (accPositions.length === 0) return acc;

      const openPnl = accPositions.reduce((s, p) => s + parseCurrency(p.pnl), 0);
      const bal = parseCurrency(acc.balance);
      const credit = parseCurrency(acc.credit);
      const eq = Math.max(0, bal + credit + openPnl);
      const [intPart, decPart] = eq.toFixed(2).split('.');

      // Real notional margin calculation summed across open positions
      const marginNum = accPositions.reduce((sum, p) => {
        const stored = positionMarginsRef.current[p.id];
        if (typeof stored === 'number' && stored > 0) return sum + stored;
        const inst = getInstrument(p.symbol);
        const entry = entryPricesRef.current[p.id] ?? inst?.bid ?? 100;
        const scale = positionScalesRef.current[p.id] ?? 1;
        return sum + Math.max(0.01, (entry * scale) / Math.max(inst?.leverageNum ?? 1000, 1));
      }, 0);

      const freeMarginNum = Math.max(0, eq - marginNum);
      const mlVal = marginNum > 0 ? (eq / marginNum) * 100 : 0;
      const absPnl = Math.abs(openPnl).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      const signedPnl = openPnl > 0 ? `+$${absPnl}` : openPnl < 0 ? `-$${absPnl}` : '$0.00';

      return {
        ...acc,
        equityInt: `$${Number(intPart).toLocaleString('en-US')}`,
        equityDec: `.${decPart}`,
        pnlDisplay: signedPnl,
        pnlState: openPnl > 0 ? 'positive' : openPnl < 0 ? 'negative' : 'zero',
        pnlPositive: openPnl >= 0,
        unrealizedPnl: signedPnl,
        margin: formatCurrency(marginNum),
        freeMargin: formatCurrency(freeMarginNum),
        marginLevel:
          marginNum > 0
            ? `${mlVal.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}%`
            : '-',
      };
    });
  }, [accounts, liveAllPositions, getInstrument]);

  const selectedAccount = useMemo(
    () => liveAccounts.find((a) => a.id === selectedAccountId) ?? liveAccounts[0],
    [liveAccounts, selectedAccountId]
  );

  const positions = useMemo(
    () => liveAllPositions.filter((p) => !p.accountId || p.accountId === selectedAccount.id),
    [liveAllPositions, selectedAccount.id]
  );

  const pendingOrders = useMemo(
    () => allPendingOrders.filter((o) => o.accountId === selectedAccount.id),
    [allPendingOrders, selectedAccount.id]
  );

  const setSelectedAccountId = useCallback((id: string) => {
    setSelectedAccountIdRaw(id);
    setIsSwitchingAccount(true);
    if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);
    switchTimerRef.current = window.setTimeout(() => {
      setIsSwitchingAccount(false);
    }, 340);
  }, []);

  // Sync URL hash -> state on browser back/forward
  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parsePageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (switchTimerRef.current !== null) window.clearTimeout(switchTimerRef.current);
    };
  }, []);

  const setLeftDrawer = useCallback((d: LeftDrawerId) => {
    setLeftDrawerRaw(d);
    if (d !== null) setRightDrawerRaw(null);
  }, []);

  const toggleLeftDrawer = useCallback((d: 'more' | 'news') => {
    setLeftDrawerRaw((prev) => {
      const next = prev === d ? null : d;
      if (next !== null) setRightDrawerRaw(null);
      return next;
    });
  }, []);

  const setRightDrawer = useCallback((d: RightDrawerId) => {
    setRightDrawerRaw(d);
    if (d !== null) setLeftDrawerRaw(null);
  }, []);

  const toggleRightDrawer = useCallback(
    (d: 'notifications' | 'profile' | 'funding' | 'create-account') => {
      setRightDrawerRaw((prev) => {
        const next = prev === d ? null : d;
        if (next !== null) setLeftDrawerRaw(null);
        return next;
      });
    },
    []
  );

  const navigate = useCallback((page: PageId, opts?: { symbol?: string }) => {
    if (opts?.symbol) {
      setSelectedSymbol(opts.symbol);
    }
    setActivePage(page);
    setLeftDrawerRaw(null);
    setRightDrawerRaw(null);
    const targetHash = `#/${page}`;
    if (typeof window !== 'undefined' && window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    if (typeof document !== 'undefined') {
      const scroller = document.querySelector('.xm-scroll-container');
      if (scroller) scroller.scrollTop = 0;
    }
  }, []);

  const updateDemoBalance = useCallback(
    (newBal: number) => {
      setAccounts((prev) =>
        prev.map((a) => {
          if (a.id !== selectedAccount.id) return a;
          const unrealized = parseCurrency(a.unrealizedPnl);
          const marginNum = parseCurrency(a.margin);
          const credit = parseCurrency(a.credit);
          const eq = Math.max(0, newBal + credit + unrealized);
          const [intPart, decPart] = eq.toFixed(2).split('.');
          return {
            ...a,
            equityInt: `$${Number(intPart).toLocaleString('en-US')}`,
            equityDec: `.${decPart}`,
            balance: formatCurrency(newBal),
            freeMargin: formatCurrency(Math.max(0, eq - marginNum)),
          };
        })
      );
    },
    [selectedAccount.id]
  );

  const createTradingAccount = useCallback(
    (input: CreateAccountInput): TradingAccount => {
      const seq = accountCounterRef.current++;
      const newId = String((input.accountType === 'Demo' ? 346737925 : 92800828) + seq);
      const startBal = input.accountType === 'Demo' ? Math.max(100, input.investmentAmount) : 0;
      const [intPart, decPart] = startBal.toFixed(2).split('.');
      const displayName = input.accountName.trim() || input.tier;
      const shortLabel =
        displayName.length > 11 ? `${displayName.slice(0, 10)}...` : displayName;

      const newAccount: TradingAccount = {
        id: newId,
        shortLabel,
        fullLabel: displayName,
        accountType: input.accountType,
        platform: `${input.platform} ${input.tier}`,
        accountSubtitle: `${input.tier}, ${input.platform}`,
        currency: input.currency,
        equityInt: `$${Number(intPart).toLocaleString('en-US')}`,
        equityDec: `.${decPart}`,
        pnlDisplay: '$0.00',
        pnlState: 'zero',
        pnlPositive: true,
        unrealizedPnl: '$0.00',
        balance: formatCurrency(startBal),
        margin: '$0.00',
        freeMargin: formatCurrency(startBal),
        marginLevel: '-',
        credit: '$0.00',
        leverage: input.leverage,
      };

      setAccounts((prev) => [newAccount, ...prev]);
      setSelectedAccountId(newId);
      showToast(`You have successfully switched to your #${newId} - ${displayName} account`);
      return newAccount;
    },
    [setSelectedAccountId, showToast]
  );

  const createRealAccount = useCallback(() => {
    createTradingAccount({
      accountType: 'Real',
      platform: 'MT5',
      tier: 'Ultra Low Standard',
      leverage: '1000:1',
      currency: 'USD',
      investmentAmount: 0,
      accountName: 'Ultra Low Standard',
    });
  }, [createTradingAccount]);

  const toggleMasked = useCallback(() => {
    setMasked((m) => !m);
  }, []);

  const placeTrade = useCallback(
    (order: TradeOrderInput) => {
      const id = `pos-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const isCrypto = /^(BTC|ETH|SOL|FET|LRC|SAND|ZEC|ATOM)/i.test(order.symbol);
      const unit = order.unitLabel ?? (isCrypto ? 'Token(s)' : 'Lots');
      const qtyLabel = unit === 'Lots' ? order.lots.toFixed(2) : String(order.lots);
      const quantityFull = `${qtyLabel} ${unit}`;
      const quantityShort =
        quantityFull.length > 10 ? `${quantityFull.slice(0, 8)}...` : quantityFull;

      const tpVal = order.tp?.trim() ?? '';
      const slVal = order.sl?.trim() ?? '';
      let tpSl = '';
      if (tpVal && slVal) tpSl = `${tpVal} / ${slVal}`;
      else if (tpVal) tpSl = `TP ${tpVal}`;
      else if (slVal) tpSl = `SL ${slVal}`;

      const inst = getInstrument(order.symbol);
      const isLots = /lot/i.test(unit);
      const scale = isLots ? order.lots * (inst?.contractSize ?? 1) : order.lots;
      positionScalesRef.current[id] = scale;
      entryPricesRef.current[id] = order.entryPrice;
      positionMarginsRef.current[id] = Math.max(
        0.01,
        (order.entryPrice * scale) / Math.max(inst?.leverageNum ?? 1000, 1)
      );

      const spreadCost = Math.max(
        0.05,
        Number((Math.abs((inst?.ask ?? order.entryPrice) - (inst?.bid ?? order.entryPrice)) * scale).toFixed(2))
      );
      const pnl = `-$${spreadCost.toFixed(2)}`;

      const nextPos: PortfolioPosition = {
        id,
        accountId: selectedAccount.id,
        symbol: order.symbol,
        iconKey: order.iconKey,
        quantityShort,
        quantityFull,
        direction: order.direction,
        pnl,
        pnlPositive: false,
        tpSl,
      };

      setAllPositions((prev) => [nextPos, ...prev]);
    },
    [selectedAccount.id, getInstrument]
  );

  const placePendingOrder = useCallback(
    (order: Omit<PendingOrderItem, 'id' | 'accountId' | 'createdAt'>) => {
      const next: PendingOrderItem = {
        ...order,
        id: `pend-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        accountId: selectedAccount.id,
        createdAt: formatNowTimestamp(),
      };
      setAllPendingOrders((prev) => [next, ...prev]);
    },
    [selectedAccount.id]
  );

  const cancelPendingOrder = useCallback((id: string) => {
    setAllPendingOrders((prev) => prev.filter((o) => o.id !== id));
  }, []);

  const closePosition = useCallback(
    (id: string) => {
      const target = positionsRef.current.find((p) => p.id === id);
      if (!target) return;

      positionsRef.current = positionsRef.current.filter((p) => p.id !== id);

      const openNum = entryPricesRef.current[id] ?? 100.0;
      const inst = getInstrument(target.symbol);
      const closeNum = inst
        ? target.direction === 'buy'
          ? inst.bid
          : inst.ask
        : openNum;

      const realizedPnl = parseCurrency(target.pnl);
      const targetAccountId = target.accountId || selectedAccount.id;

      delete entryPricesRef.current[id];
      delete positionScalesRef.current[id];
      delete positionMarginsRef.current[id];

      const closedEntry: ClosedPosition = {
        id: `closed-${target.id}-${Date.now()}`,
        symbol: target.symbol,
        iconKey: target.iconKey,
        direction: target.direction,
        quantity: target.quantityFull,
        openPrice: formatPriceNumber(openNum),
        closePrice: formatPriceNumber(closeNum),
        pnl: target.pnl,
        pnlPositive: target.pnlPositive,
        closedAt: formatNowTimestamp(),
      };

      if (realizedPnl !== 0) {
        setAccounts((prev) =>
          prev.map((acc) => {
            if (acc.id !== targetAccountId) return acc;
            const nextBal = Math.max(0, parseCurrency(acc.balance) + realizedPnl);
            const credit = parseCurrency(acc.credit);
            const eq = Math.max(0, nextBal + credit);
            const [intPart, decPart] = eq.toFixed(2).split('.');
            return {
              ...acc,
              balance: formatCurrency(nextBal),
              equityInt: `$${Number(intPart).toLocaleString('en-US')}`,
              equityDec: `.${decPart}`,
              pnlDisplay: '$0.00',
              pnlState: 'zero',
              pnlPositive: true,
              unrealizedPnl: '$0.00',
              margin: '$0.00',
              freeMargin: formatCurrency(eq),
              marginLevel: '-',
            };
          })
        );
      }

      setAllPositions((prev) => prev.filter((p) => p.id !== id));
      setClosedPositions((cPrev) => [closedEntry, ...cPrev]);
    },
    [getInstrument, selectedAccount.id]
  );

  const updatePositionTpSl = useCallback((id: string, tpSl: string) => {
    setAllPositions((prev) =>
      prev.map((p) => (p.id === id ? { ...p, tpSl: tpSl.trim() } : p))
    );
  }, []);

  const addPriceAlert = useCallback(
    (alert: Omit<PriceAlertItem, 'id' | 'createdAt'>) => {
      const next: PriceAlertItem = {
        ...alert,
        id: `alert-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        createdAt: formatNowTimestamp(),
      };
      setPriceAlerts((prev) => [next, ...prev]);
    },
    []
  );

  const removePriceAlert = useCallback((id: string) => {
    setPriceAlerts((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const getPositionEntryPrice = useCallback((positionId: string) => {
    return entryPricesRef.current[positionId];
  }, []);

  const toggleFavorite = useCallback((symbol: string) => {
    setFavorites((prev) =>
      prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol]
    );
  }, []);

  const addTransaction = useCallback((tx: Omit<TransactionItem, 'id' | 'date'>) => {
    const newTx: TransactionItem = {
      ...tx,
      id: `tx-${Date.now().toString().slice(-6)}`,
      date: formatNowTimestamp(),
    };
    setTransactions((prev) => [newTx, ...prev]);

    const amountNum = Math.abs(parseCurrency(tx.amount));
    if (
      amountNum > 0 &&
      tx.status === 'Completed' &&
      (tx.type === 'Deposit' || tx.type === 'Withdrawal')
    ) {
      const cleanAccId = tx.accountId.replace(/^#/, '');
      const delta = tx.type === 'Deposit' ? amountNum : -amountNum;
      setAccounts((prev) =>
        prev.map((a) => {
          if (a.id !== cleanAccId) return a;
          const nextBal = Math.max(0, parseCurrency(a.balance) + delta);
          const credit = parseCurrency(a.credit);
          const unrealized = parseCurrency(a.unrealizedPnl);
          const marginNum = parseCurrency(a.margin);
          const eq = Math.max(0, nextBal + credit + unrealized);
          const [intPart, decPart] = eq.toFixed(2).split('.');
          return {
            ...a,
            equityInt: `$${Number(intPart).toLocaleString('en-US')}`,
            equityDec: `.${decPart}`,
            balance: formatCurrency(nextBal),
            freeMargin: formatCurrency(Math.max(0, eq - marginNum)),
          };
        })
      );
    }
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => (n.read ? n : { ...n, read: true })));
  }, []);

  const markRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const dismissMarketsTour = useCallback(() => {
    setHasSeenMarketsTour(true);
  }, []);

  const openSupport = useCallback(() => {
    if (onOpenSupport) {
      onOpenSupport();
    } else {
      showToast('XM LiveChat Support is available 24/7.');
    }
  }, [onOpenSupport, showToast]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      activePage,
      navigate,
      leftDrawer,
      setLeftDrawer,
      toggleLeftDrawer,
      rightDrawer,
      setRightDrawer,
      toggleRightDrawer,
      selectedSymbol,
      setSelectedSymbol,
      accounts: liveAccounts,
      selectedAccount,
      setSelectedAccountId,
      isSwitchingAccount,
      updateDemoBalance,
      createRealAccount,
      createTradingAccount,
      masked,
      toggleMasked,
      positions,
      pendingOrders,
      closedPositions,
      priceAlerts,
      placeTrade,
      placePendingOrder,
      cancelPendingOrder,
      closePosition,
      updatePositionTpSl,
      addPriceAlert,
      removePriceAlert,
      getPositionEntryPrice,
      favorites,
      toggleFavorite,
      transactions,
      addTransaction,
      notifications,
      markAllRead,
      markRead,
      unreadCount,
      copiedStrategies,
      setCopiedStrategies,
      joinedCompetitions,
      setJoinedCompetitions,
      remindedCompetitionIds,
      setRemindedCompetitionIds,
      hasSeenMarketsTour,
      dismissMarketsTour,
      openSupport,
      showToast,
      toastMessage,
      dismissToast,
    }),
    [
      activePage,
      navigate,
      leftDrawer,
      setLeftDrawer,
      toggleLeftDrawer,
      rightDrawer,
      setRightDrawer,
      toggleRightDrawer,
      selectedSymbol,
      liveAccounts,
      selectedAccount,
      setSelectedAccountId,
      isSwitchingAccount,
      updateDemoBalance,
      createRealAccount,
      createTradingAccount,
      masked,
      toggleMasked,
      positions,
      pendingOrders,
      closedPositions,
      priceAlerts,
      placeTrade,
      placePendingOrder,
      cancelPendingOrder,
      closePosition,
      updatePositionTpSl,
      addPriceAlert,
      removePriceAlert,
      getPositionEntryPrice,
      favorites,
      toggleFavorite,
      transactions,
      addTransaction,
      notifications,
      markAllRead,
      markRead,
      unreadCount,
      copiedStrategies,
      setCopiedStrategies,
      joinedCompetitions,
      setJoinedCompetitions,
      remindedCompetitionIds,
      setRemindedCompetitionIds,
      hasSeenMarketsTour,
      dismissMarketsTour,
      openSupport,
      showToast,
      toastMessage,
      dismissToast,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return ctx;
}
