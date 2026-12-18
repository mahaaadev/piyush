import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useAppState } from '../context/AppStateContext';
import { applyAccountSpread, useLiveMarketFeed } from '../context/LiveMarketFeedContext';
import {
  HeaderBellIcon,
  HeaderProfileIcon,
  HeaderWalletIcon,
  InstrumentIcon,
  UsFlagCircle,
} from './Icons';
import { TradingViewRealChart } from './TradingViewRealChart';
import {
  AskAiPanel,
  InsightsPanel,
  NewsAnalysisPanel,
  PriceAlertDrawer,
  SymbolInfoModal,
  TradeIdeasPanel,
  UpcomingEventsPanel,
  type RightToolPanelId,
} from './MarketsToolPanels';
import {
  formatDisplaySymbol,
  formatPrice,
  type MarketInstrument,
} from '../data/marketsData';

/* ==========================================================================
   Shared Helpers
   ========================================================================== */

export function parseCurrencyNum(val: string): number {
  const num = Number(val.replace(/[^0-9.-]/g, ''));
  return Number.isFinite(num) ? num : 0;
}

export function formatSignedUsd(value: number): string {
  const abs = Math.abs(value).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  if (value > 0) return `+$${abs}`;
  if (value < 0) return `-$${abs}`;
  return `$${abs}`;
}

export function formatUsd(value: number): string {
  return `$${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/* ==========================================================================
   Crisp Instrument Badge Icons (Matches Live XM Watchlist & Video Frames)
   ========================================================================== */

const JpFlagCircle: React.FC<{ size: number }> = ({ size }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className="rounded-full shrink-0 block">
    <circle cx="12" cy="12" r="12" fill="#ffffff" />
    <circle cx="12" cy="12" r="5.6" fill="#bc002d" />
  </svg>
);

const DeFlagCircle: React.FC<{ size: number }> = ({ size }) => {
  const clipId = useId();
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="rounded-full shrink-0 block">
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="24" height="8" fill="#111827" />
        <rect x="0" y="8" width="24" height="8" fill="#dc2626" />
        <rect x="0" y="16" width="24" height="8" fill="#facc15" />
      </g>
    </svg>
  );
};

const UkFlagCircleLocal: React.FC<{ size: number }> = ({ size }) => {
  const clipId = useId();
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="rounded-full shrink-0 block">
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="24" height="24" fill="#012169" />
        <path d="M0 0L24 24M24 0L0 24" stroke="#ffffff" strokeWidth="4.2" />
        <path d="M0 0L24 24M24 0L0 24" stroke="#c8102e" strokeWidth="1.8" />
        <path d="M12 0V24M0 12H24" stroke="#ffffff" strokeWidth="6.4" />
        <path d="M12 0V24M0 12H24" stroke="#c8102e" strokeWidth="3.6" />
      </g>
    </svg>
  );
};

export const MarketInstrumentIcon: React.FC<{
  instrument: MarketInstrument;
  size?: number;
}> = ({ instrument, size = 32 }) => {
  const half = Math.round(size * 0.62);
  const overlap = Math.round(half * 0.34);

  if (instrument.customIcon === 'usdjpy') {
    return (
      <div
        className="relative shrink-0 flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <div
          className="relative z-10 rounded-full overflow-hidden shrink-0"
          style={{ width: half, height: half }}
        >
          <UsFlagCircle size={half} />
        </div>
        <div
          className="relative z-0 rounded-full overflow-hidden shrink-0"
          style={{ width: half, height: half, marginLeft: -overlap }}
        >
          <JpFlagCircle size={half} />
        </div>
      </div>
    );
  }

  if (instrument.customIcon === 'gbpjpy') {
    return (
      <div
        className="relative shrink-0 flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <div
          className="relative z-10 rounded-full overflow-hidden shrink-0"
          style={{ width: half, height: half }}
        >
          <UkFlagCircleLocal size={half} />
        </div>
        <div
          className="relative z-0 rounded-full overflow-hidden shrink-0"
          style={{ width: half, height: half, marginLeft: -overlap }}
        >
          <JpFlagCircle size={half} />
        </div>
      </div>
    );
  }

  if (instrument.customIcon === 'jp225') {
    return (
      <div
        className="relative shrink-0 flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <JpFlagCircle size={size} />
        <span className="absolute -bottom-[1px] left-1/2 -translate-x-1/2 px-[3px] py-[1px] rounded-[2px] bg-[#3b414e] text-[7px] font-bold text-white leading-none tracking-tight">
          JP225
        </span>
      </div>
    );
  }

  if (instrument.customIcon === 'ger40') {
    return (
      <div
        className="relative shrink-0 flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <DeFlagCircle size={size} />
        <span className="absolute -bottom-[1px] left-1/2 -translate-x-1/2 px-[3px] py-[1px] rounded-[2px] bg-[#3b414e] text-[7px] font-bold text-white leading-none tracking-tight">
          GER40
        </span>
      </div>
    );
  }

  if (
    instrument.customIcon === 'us100' ||
    instrument.customIcon === 'us30' ||
    instrument.customIcon === 'us500'
  ) {
    const tag =
      instrument.customIcon === 'us100'
        ? 'US100'
        : instrument.customIcon === 'us30'
          ? 'US30'
          : 'US500';
    return (
      <div
        className="relative shrink-0 flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <UsFlagCircle size={size} />
        <span className="absolute -bottom-[1px] left-1/2 -translate-x-1/2 px-[3px] py-[1px] rounded-[2px] bg-[#3b414e] text-[7px] font-bold text-white leading-none tracking-tight">
          {tag}
        </span>
      </div>
    );
  }

  if (instrument.customIcon === 'oil' || instrument.customIcon === 'usoil') {
    return (
      <div
        className="rounded-full flex items-center justify-center shrink-0 bg-[#404856]"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 24 24" className="w-[64%] h-[64%]" fill="none">
          <path
            d="M12 2.8C12 2.8 5.8 9.8 5.8 14.6C5.8 18.2 8.6 21 12 21C15.4 21 18.2 18.2 18.2 14.6C18.2 9.8 12 2.8 12 2.8Z"
            fill="#f8fafc"
          />
        </svg>
      </div>
    );
  }

  if (instrument.customIcon === 'brent') {
    return (
      <div
        className="rounded-full flex items-center justify-center shrink-0 bg-[#404856]"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]" fill="none">
          <rect x="6.5" y="4.2" width="11" height="15.6" rx="2" fill="#f8fafc" />
          <path d="M5.5 8.5H18.5M5.5 15.5H18.5" stroke="#404856" strokeWidth="1.5" />
          <path
            d="M12 9.6C12 9.6 10.1 11.7 10.1 12.9C10.1 13.9 10.95 14.7 12 14.7C13.05 14.7 13.9 13.9 13.9 12.9C13.9 11.7 12 9.6 12 9.6Z"
            fill="#404856"
          />
        </svg>
      </div>
    );
  }

  if (instrument.iconKey === 'ethusd') {
    return (
      <div
        className="relative shrink-0 flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <div
          className="relative z-10 rounded-full overflow-hidden shrink-0"
          style={{ width: half, height: half }}
        >
          <svg viewBox="0 0 24 24" width={half} height={half} className="block">
            <circle cx="12" cy="12" r="12" fill="#f8fafc" />
            <polygon points="12,4.4 16.6,12.1 12,14.8 7.4,12.1" fill="#1e293b" />
            <polygon points="12,16.1 16.6,13.4 12,19.7 7.4,13.4" fill="#334155" />
          </svg>
        </div>
        <div
          className="relative z-0 rounded-full overflow-hidden shrink-0"
          style={{ width: half, height: half, marginLeft: -overlap }}
        >
          <UsFlagCircle size={half} />
        </div>
      </div>
    );
  }

  return <InstrumentIcon iconKey={instrument.iconKey} size={size} />;
};

/* ==========================================================================
   Exact XM Toggle Switch (xm-ion-toggle: 36x20, 12x12 white knob)
   ========================================================================== */

const MiniSwitch: React.FC<{
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
}> = ({ checked, onChange, ariaLabel }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    onClick={() => onChange(!checked)}
    className={`relative w-[36px] h-[20px] rounded-full transition-colors cursor-pointer shrink-0 ${
      checked ? 'bg-[#45cb76]' : 'bg-white/[0.16]'
    }`}
  >
    <span
      className={`absolute top-[4px] left-[4px] w-[12px] h-[12px] rounded-full bg-white shadow transition-transform ${
        checked ? 'translate-x-[16px]' : 'translate-x-0'
      }`}
    />
  </button>
);

export interface TradingWorkspaceProps {
  mobileBackLabel?: string;
  onMobileBack?: () => void;
  onExpandLeftPanel?: () => void;
  leftPanelCollapsed?: boolean;
  showOnboardingTour?: boolean;
}

const MOBILE_TOOL_TABS: { id: RightToolPanelId; label: string }[] = [
  { id: 'order', label: 'Trade' },
  { id: 'ask-ai', label: 'Ask AI' },
  { id: 'trade-ideas', label: 'Ideas' },
  { id: 'insights', label: 'Insights' },
  { id: 'events', label: 'Events' },
  { id: 'news-analysis', label: 'News' },
];

export const TradingWorkspace: React.FC<TradingWorkspaceProps> = ({
  mobileBackLabel,
  onMobileBack,
  onExpandLeftPanel,
  leftPanelCollapsed = false,
  showOnboardingTour = false,
}) => {
  const {
    selectedSymbol,
    accounts,
    selectedAccount,
    setSelectedAccountId,
    positions,
    placeTrade,
    placePendingOrder,
    addPriceAlert,
    getPositionEntryPrice,
    favorites,
    toggleFavorite,
    unreadCount,
    toggleRightDrawer,
    setRightDrawer,
    hasSeenMarketsTour,
    dismissMarketsTour,
    navigate,
    showToast,
  } = useAppState();

  const { getInstrument, tickDirections } = useLiveMarketFeed();
  const instrument = useMemo(
    () => applyAccountSpread(getInstrument(selectedSymbol), selectedAccount),
    [getInstrument, selectedSymbol, selectedAccount]
  );

  const displaySym = useMemo(
    () => formatDisplaySymbol(instrument.symbol, selectedAccount),
    [instrument.symbol, selectedAccount]
  );

  // Panel, popover & modal state
  const [ticketCollapsed, setTicketCollapsed] = useState<boolean>(false);
  const [rightToolPanel, setRightToolPanel] = useState<RightToolPanelId>('order');
  const [symbolInfoOpen, setSymbolInfoOpen] = useState<boolean>(false);
  const [priceAlertOpen, setPriceAlertOpen] = useState<boolean>(false);
  const [accountPopoverOpen, setAccountPopoverOpen] = useState<boolean>(false);
  const [selectAccountModalOpen, setSelectAccountModalOpen] = useState<boolean>(false);
  const [oneClickConfirmOpen, setOneClickConfirmOpen] = useState<boolean>(false);
  const [hoveredStripTool, setHoveredStripTool] = useState<string | null>(null);

  const accountPopoverRef = useRef<HTMLDivElement | null>(null);

  // Order ticket state
  const [oneClickOrder, setOneClickOrder] = useState<boolean>(false);
  const [direction, setDirection] = useState<'buy' | 'sell'>('buy');
  const [sizeMode, setSizeMode] = useState<'quantity' | 'lots'>('quantity');
  const [amountInput, setAmountInput] = useState<string>(String(instrument.defaultQty));
  const [limitOrderEnabled, setLimitOrderEnabled] = useState<boolean>(false);
  const [triggerPriceInput, setTriggerPriceInput] = useState<string>(
    formatPrice(instrument.ask, instrument.decimals)
  );
  const [triggerEdited, setTriggerEdited] = useState<boolean>(false);
  const [gtcEnabled, setGtcEnabled] = useState<boolean>(false);
  const [cancelDate, setCancelDate] = useState<string>('18/12/2026');
  const [cancelTime, setCancelTime] = useState<string>('1:30 AM');
  const [tpSlEnabled, setTpSlEnabled] = useState<boolean>(false);
  const [tpSlMode, setTpSlMode] = useState<'price' | 'amount'>('price');
  const [tpInput, setTpInput] = useState<string>('');
  const [slInput, setSlInput] = useState<string>('');

  // Reset form inputs when switching instruments
  useEffect(() => {
    setAmountInput(String(instrument.defaultQty));
    setTriggerPriceInput(formatPrice(instrument.ask, instrument.decimals));
    setTriggerEdited(false);
    setTpInput('');
    setSlInput('');
  }, [instrument.id, instrument.defaultQty, instrument.decimals]);

  // Keep default trigger price synced with live quote while user hasn't manually edited it
  useEffect(() => {
    if (!triggerEdited && !limitOrderEnabled) {
      setTriggerPriceInput(
        formatPrice(direction === 'buy' ? instrument.ask : instrument.bid, instrument.decimals)
      );
    }
  }, [instrument.ask, instrument.bid, instrument.decimals, direction, triggerEdited, limitOrderEnabled]);

  // Close popovers/modals on outside click or Escape
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (accountPopoverRef.current && !accountPopoverRef.current.contains(e.target as Node)) {
        setAccountPopoverOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAccountPopoverOpen(false);
        setSelectAccountModalOpen(false);
        setOneClickConfirmOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // Live synchronized account & symbol position metrics
  const openPnlTotal = useMemo(
    () => positions.reduce((sum, p) => sum + parseCurrencyNum(p.pnl), 0),
    [positions]
  );

  const symbolPositions = useMemo(
    () =>
      positions.filter(
        (p) =>
          p.symbol.toLowerCase() === instrument.symbol.toLowerCase() ||
          p.symbol.toLowerCase().replace(/(\.i)?#$/, '') ===
            instrument.symbol.toLowerCase().replace(/(\.i)?#$/, '')
      ),
    [positions, instrument.symbol]
  );

  const symbolPnlTotal = useMemo(
    () => symbolPositions.reduce((sum, p) => sum + parseCurrencyNum(p.pnl), 0),
    [symbolPositions]
  );

  const positionOverlay = useMemo(() => {
    if (symbolPositions.length === 0) return undefined;
    const first = symbolPositions[0];
    const entryPrice = getPositionEntryPrice(first.id) ?? instrument.bid;
    return {
      entryPrice,
      label: `${first.direction === 'buy' ? 'BUY' : 'SELL'} ${first.quantityShort} · ${first.pnl}`,
      isProfit: first.pnlPositive,
    };
  }, [symbolPositions, getPositionEntryPrice, instrument.bid]);

  const accountMetrics = useMemo(() => {
    const balanceNum = parseCurrencyNum(selectedAccount.balance);
    const creditNum = parseCurrencyNum(selectedAccount.credit);
    const equityNum = Math.max(0, balanceNum + creditNum + openPnlTotal);

    // Sum real notional margin across all open positions
    let marginNum = 0;
    if (positions.length === 0) {
      marginNum = parseCurrencyNum(selectedAccount.margin);
    } else {
      for (const pos of positions) {
        const posInst = getInstrument(pos.symbol);
        const qtyMatch = pos.quantityFull.match(/([\d.]+)/);
        const qty = qtyMatch ? parseFloat(qtyMatch[1]) : posInst.defaultQty;
        const isLot = /lot/i.test(pos.quantityFull);
        const mult = isLot ? posInst.contractSize : 1;
        const price = pos.direction === 'buy' ? posInst.ask : posInst.bid;
        marginNum += Math.max(0.01, (qty * mult * price) / Math.max(posInst.leverageNum, 1));
      }
      marginNum = Number(marginNum.toFixed(2));
    }

    const freeMarginNum = Math.max(0, equityNum - marginNum);
    const marginLevelVal = marginNum > 0 ? (equityNum / marginNum) * 100 : 0;
    const showPnlInHeader = positions.length > 0 || selectedAccount.pnlState !== 'zero';

    return {
      balance: formatUsd(balanceNum),
      credit: formatUsd(creditNum),
      equity: formatUsd(equityNum),
      pnlDisplay: positions.length > 0 ? formatSignedUsd(openPnlTotal) : selectedAccount.pnlDisplay,
      pnlPositive: positions.length > 0 ? openPnlTotal >= 0 : selectedAccount.pnlPositive,
      unrealizedPnl: positions.length > 0 ? formatSignedUsd(openPnlTotal) : '$0.00',
      margin: marginNum > 0 ? formatUsd(marginNum) : '-',
      marginPopover: formatUsd(marginNum),
      freeMargin: formatUsd(freeMarginNum),
      marginLevel:
        marginNum > 0
          ? `${marginLevelVal.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}%`
          : '-',
      equityNum,
      freeMarginNum,
      marginNum,
      showPnlInHeader,
    };
  }, [selectedAccount, openPnlTotal, positions, getInstrument]);

  const numericQty = useMemo(() => {
    const parsed = parseFloat(amountInput);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }, [amountInput]);

  const activePrice = direction === 'buy' ? instrument.ask : instrument.bid;

  const computedMargin = useMemo(() => {
    if (numericQty <= 0) return 0;
    const multiplier = sizeMode === 'lots' ? instrument.contractSize : 1;
    const raw = (numericQty * multiplier * activePrice) / Math.max(instrument.leverageNum, 1);
    return Math.max(0.01, raw);
  }, [numericQty, sizeMode, instrument.contractSize, instrument.leverageNum, activePrice]);

  const insufficientMargin = !limitOrderEnabled && accountMetrics.freeMarginNum < computedMargin;

  const marginPercent = useMemo(() => {
    if (accountMetrics.equityNum <= 0) return 0;
    return Math.min(100, (computedMargin / accountMetrics.equityNum) * 100);
  }, [computedMargin, accountMetrics.equityNum]);

  const sliderValue = useMemo(() => {
    if (accountMetrics.equityNum <= 0) return 0;
    return Math.min(100, Math.max(0, Number(marginPercent.toFixed(2))));
  }, [marginPercent, accountMetrics.equityNum]);

  const handleSliderChange = (nextPct: number) => {
    if (accountMetrics.equityNum <= 0) return;
    const targetMargin = (accountMetrics.equityNum * Math.max(0.006, nextPct)) / 100;
    const multiplier = sizeMode === 'lots' ? instrument.contractSize : 1;
    const nextQty =
      (targetMargin * instrument.leverageNum) / Math.max(activePrice * multiplier, 0.0001);
    const formatted =
      nextQty >= 10
        ? nextQty.toFixed(1)
        : nextQty >= 1
          ? nextQty.toFixed(2)
          : Math.max(0.01, nextQty).toFixed(2);
    setAmountInput(formatted);
  };

  const adjustQtyStep = (delta: number) => {
    const step = sizeMode === 'lots' ? 0.01 : instrument.defaultQty >= 1 ? 1 : 0.01;
    const next = Math.max(step, Number(((numericQty || step) + delta * step).toFixed(2)));
    setAmountInput(String(next));
  };

  const isFav = favorites.includes(instrument.symbol);
  const activeTickDir = tickDirections[instrument.id];

  const handlePlaceOrder = (overrideDir?: 'buy' | 'sell') => {
    if (!limitOrderEnabled && accountMetrics.freeMarginNum < computedMargin) {
      showToast("You don't have enough margin to place this order.");
      return;
    }

    const execDir = overrideDir ?? direction;
    const execPrice = execDir === 'buy' ? instrument.ask : instrument.bid;
    const qty = Math.max(0.01, numericQty || instrument.defaultQty);
    const unitLbl = sizeMode === 'lots' ? 'Lot(s)' : instrument.unitLabel;

    if (limitOrderEnabled) {
      const targetStr = triggerPriceInput.trim() || formatPrice(execPrice, instrument.decimals);
      const parsedTarget = Number(targetStr.replace(/,/g, '')) || execPrice;
      const orderType =
        execDir === 'buy'
          ? parsedTarget < execPrice
            ? 'Buy Limit'
            : 'Buy Stop'
          : parsedTarget > execPrice
            ? 'Sell Limit'
            : 'Sell Stop';

      placePendingOrder({
        symbol: instrument.symbol,
        iconKey: instrument.iconKey,
        direction: execDir,
        quantityFull: `${qty} ${unitLbl}`,
        triggerPrice: targetStr,
        gtc: gtcEnabled,
        expiryLabel: gtcEnabled ? 'GTC' : `${cancelDate} ${cancelTime}`,
      });

      showToast(`${orderType} placed: ${qty} ${unitLbl} ${displaySym} @ ${targetStr}`);
      return;
    }

    placeTrade({
      symbol: instrument.symbol,
      iconKey: instrument.iconKey,
      direction: execDir,
      lots: qty,
      entryPrice: execPrice,
      tp: tpSlEnabled ? tpInput : undefined,
      sl: tpSlEnabled ? slInput : undefined,
      unitLabel: unitLbl,
    });

    showToast(
      `${execDir === 'buy' ? 'Buy' : 'Sell'} ${qty} ${unitLbl} ${displaySym} @ ${formatPrice(
        execPrice,
        instrument.decimals
      )}`
    );
  };

  const handleSideClick = (nextDir: 'buy' | 'sell') => {
    setDirection(nextDir);
    if (oneClickOrder) {
      handlePlaceOrder(nextDir);
    }
  };

  const handleQuickOverlayOrder = (side: 'buy' | 'sell') => {
    setDirection(side);
    if (!oneClickOrder) {
      setRightToolPanel('order');
      setTicketCollapsed(false);
      showToast(`Prepared ${side.toUpperCase()} ticket for ${displaySym} — enable One Click Order for instant execution`);
      return;
    }
    if (accountMetrics.freeMarginNum < computedMargin) {
      setRightToolPanel('order');
      setTicketCollapsed(false);
      showToast("You don't have enough margin to place this order.");
      return;
    }
    handlePlaceOrder(side);
  };

  const toggleToolPanel = (panel: Exclude<RightToolPanelId, 'order'>) => {
    if (!ticketCollapsed && rightToolPanel === panel) {
      setRightToolPanel('order');
    } else {
      setRightToolPanel(panel);
      setTicketCollapsed(false);
    }
  };

  const handleCopyAccountId = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(selectedAccount.id).catch(() => {});
    }
    showToast(`Copied account #${selectedAccount.id}`);
  };

  return (
    <div className="flex-1 min-w-0 h-full flex flex-col bg-[#101729] overflow-hidden relative">
      {/* === DESKTOP TOP 65px TRADING HEADER (Exact live XM: 65px h, 24px inset, 38px pill) === */}
      <header className="hidden desktop:flex h-[65px] shrink-0 border-b border-[#1d263a] px-[24px] items-center justify-between bg-[#101729] relative z-30">
        <div className="flex items-center gap-[10px]" ref={accountPopoverRef}>
          {leftPanelCollapsed && onExpandLeftPanel && (
            <button
              type="button"
              onClick={onExpandLeftPanel}
              aria-label="Expand sidebar panel"
              className="h-[34px] px-[10px] rounded-full bg-[#192235] hover:bg-[#232f48] border border-[#253048] text-[12px] font-medium text-[#cbd5e1] flex items-center gap-[6px] cursor-pointer transition-colors"
            >
              <svg viewBox="0 0 16 16" className="w-[14px] h-[14px]" fill="none">
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Panel</span>
            </button>
          )}

          {/* Account Pill -> Opens Anchored Account Summary Popover (sec_126 / sec_173) */}
          <button
            type="button"
            aria-expanded={accountPopoverOpen}
            onClick={() => setAccountPopoverOpen((o) => !o)}
            className="h-[38px] rounded-[24px] bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] px-[8px] pr-[12px] flex items-center gap-[8px] transition-colors cursor-pointer"
          >
            <span
              className={`h-[20px] px-[8px] rounded-[6px] text-[12px] font-semibold leading-none inline-flex items-center ${
                selectedAccount.accountType === 'Demo'
                  ? 'bg-[#4f3618] text-[#fdb022]'
                  : 'bg-[#123828] text-[#47cd89]'
              }`}
            >
              {selectedAccount.accountType}
            </span>
            <span className="text-[14px] font-semibold leading-[20px] text-white tabular-nums">
              {accountMetrics.equity}
            </span>
            {accountMetrics.showPnlInHeader && (
              <span
                className={`text-[12px] font-bold leading-[16px] tabular-nums ${
                  accountMetrics.pnlPositive ? 'text-[#47cd89]' : 'text-[#f97066]'
                }`}
              >
                {accountMetrics.pnlDisplay}
              </span>
            )}
            <svg
              viewBox="0 0 16 16"
              className={`w-[16px] h-[16px] text-[#94a3b8] transition-transform ${
                accountPopoverOpen ? 'rotate-180' : ''
              }`}
              fill="none"
            >
              <path
                d="M4.2 6.2L8 10L11.8 6.2"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Anchored Account Summary Popover (Exact sec_126 & sec_173) */}
          {accountPopoverOpen && (
            <div
              role="dialog"
              aria-label="Account Summary"
              className="absolute top-[56px] left-[24px] w-[280px] rounded-[16px] bg-[#212b40] border border-white/[0.07] p-[18px] shadow-2xl z-50"
            >
              <div className="flex items-start justify-between gap-[8px]">
                <div className="flex items-center gap-[6px] flex-wrap pt-[2px]">
                  <span
                    className={`px-[7px] py-[2px] rounded-[5px] text-[11px] font-semibold border ${
                      selectedAccount.accountType === 'Real'
                        ? 'border-[#17b26a]/60 bg-[#17b26a]/10 text-[#47cd89]'
                        : 'border-[#fdb022]/60 bg-[#fdb022]/10 text-[#fdb022]'
                    }`}
                  >
                    {selectedAccount.accountType}
                  </span>
                  <span className="px-[7px] py-[2px] rounded-[5px] text-[11px] font-medium border border-white/[0.14] text-[#cbd5e1]">
                    {selectedAccount.platform}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close Account Summary"
                  onClick={() => setAccountPopoverOpen(false)}
                  className="w-[24px] h-[24px] rounded-md hover:bg-white/10 text-[#cbd5e1] flex items-center justify-center cursor-pointer shrink-0"
                >
                  <svg viewBox="0 0 16 16" className="w-[14px] h-[14px]" fill="none">
                    <path
                      d="M4 4L12 12M12 4L4 12"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="mt-[10px] text-[15px] font-bold text-white leading-[20px]">
                {selectedAccount.fullLabel}
              </div>
              <button
                type="button"
                onClick={handleCopyAccountId}
                className="mt-[3px] inline-flex items-center gap-[5px] text-[12px] text-[#8e9bb0] hover:text-white tabular-nums cursor-pointer"
              >
                <span>#{selectedAccount.id}</span>
                <svg viewBox="0 0 16 16" className="w-[12px] h-[12px]" fill="none">
                  <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.4" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M10.5 5.5V4C10.5 3.45 10.05 3 9.5 3H4C3.45 3 3 3.45 3 4V9.5C3 10.05 3.45 10.5 4 10.5H5.5" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>

              <div className="my-[14px] h-[1px] bg-white/[0.07]" />

              <div className="space-y-[7px] text-[12.5px] tabular-nums">
                {[
                  { label: 'Equity', value: accountMetrics.equity },
                  { label: 'Unrealized P/L', value: accountMetrics.unrealizedPnl },
                  { label: 'Balance', value: accountMetrics.balance },
                  { label: 'Margin', value: accountMetrics.marginPopover },
                  { label: 'Free Margin', value: accountMetrics.freeMargin },
                  { label: 'Margin Level', value: accountMetrics.marginLevel },
                  { label: 'Credit', value: accountMetrics.credit },
                  { label: 'Leverage', value: selectedAccount.leverage },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between">
                    <span className="text-[#8e9bb0]">{row.label}</span>
                    <span className="text-white font-semibold">{row.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-[16px] flex flex-col gap-[8px]">
                <button
                  type="button"
                  onClick={() => {
                    setAccountPopoverOpen(false);
                    navigate('home');
                  }}
                  className="w-full h-[38px] rounded-[8px] bg-white hover:bg-[#f1f5f9] text-[#0f172a] text-[13px] font-semibold flex items-center justify-center gap-[7px] transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 18 18" className="w-[15px] h-[15px]" fill="none">
                    <path
                      d="M3 6H9.5M13.5 6H15M3 12H5.5M9.5 12H15"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    <circle cx="11.5" cy="6" r="1.8" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="7.5" cy="12" r="1.8" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <span>Manage</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAccountPopoverOpen(false);
                    setSelectAccountModalOpen(true);
                  }}
                  className="w-full h-[38px] rounded-[8px] border border-white/[0.16] hover:bg-white/[0.06] text-white text-[13px] font-semibold flex items-center justify-center gap-[7px] transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 18 18" className="w-[15px] h-[15px]" fill="none">
                    <path
                      d="M4.5 6.5H13.5M13.5 6.5L11 4M13.5 6.5L11 9M13.5 11.5H4.5M4.5 11.5L7 9M4.5 11.5L7 14"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Switch Account</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAccountPopoverOpen(false);
                    setRightDrawer('create-account');
                  }}
                  className="w-full pt-[4px] text-center text-[13px] font-semibold text-[#2e90fa] hover:text-[#53b1fd] transition-colors cursor-pointer"
                >
                  Create New Account
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right 3 Header Icons (Bell, Wallet, Profile: 24x24, 24px gap) */}
        <div className="flex items-center gap-[24px] text-[#94a3b8] shrink-0">
          <button
            type="button"
            aria-label="Notifications"
            onClick={() => toggleRightDrawer('notifications')}
            className="relative w-[24px] h-[24px] flex items-center justify-center hover:text-white transition-colors cursor-pointer"
          >
            <HeaderBellIcon />
            {unreadCount > 0 && (
              <span className="absolute -top-[1px] -right-[1px] w-[7.5px] h-[7.5px] rounded-full bg-[#f04438] ring-2 ring-[#101729]" />
            )}
          </button>
          <button
            type="button"
            aria-label="Wallet and Funding"
            onClick={() => toggleRightDrawer('funding')}
            className="w-[24px] h-[24px] flex items-center justify-center hover:text-white transition-colors cursor-pointer"
          >
            <HeaderWalletIcon />
          </button>
          <button
            type="button"
            aria-label="Profile"
            onClick={() => toggleRightDrawer('profile')}
            className="w-[24px] h-[24px] flex items-center justify-center hover:text-white transition-colors cursor-pointer"
          >
            <HeaderProfileIcon />
          </button>
        </div>
      </header>

      {/* === MOBILE COMPACT SUB-HEADER (<1025px) === */}
      <div className="desktop:hidden h-[46px] shrink-0 border-b border-[#1d263a] px-[12px] flex items-center justify-between gap-[8px] bg-[#101729]">
        {onMobileBack ? (
          <button
            type="button"
            onClick={onMobileBack}
            className="flex items-center gap-[5px] text-[13px] font-semibold text-[#cbd5e1] hover:text-white cursor-pointer"
          >
            <svg viewBox="0 0 16 16" className="w-[15px] h-[15px]" fill="none">
              <path
                d="M10 3.5L5.5 8L10 12.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{mobileBackLabel ?? 'Back'}</span>
          </button>
        ) : (
          <span className="text-[14px] font-semibold text-white">{displaySym}</span>
        )}
        <button
          type="button"
          onClick={() => setSelectAccountModalOpen(true)}
          className="flex items-center gap-[6px] h-[30px] rounded-full bg-[#192134] border border-[#263149] pl-[5px] pr-[10px] cursor-pointer"
        >
          <span
            className={`px-[6px] py-[1px] rounded-[6px] text-[10px] font-semibold ${
              selectedAccount.accountType === 'Demo'
                ? 'bg-[#4f3618] text-[#fdb022]'
                : 'bg-[#123828] text-[#47cd89]'
            }`}
          >
            {selectedAccount.accountType}
          </span>
          <span className="text-[12px] font-semibold text-white tabular-nums">
            {accountMetrics.equity}
          </span>
          {accountMetrics.showPnlInHeader && (
            <span
              className={`text-[11px] font-bold tabular-nums ${
                accountMetrics.pnlPositive ? 'text-[#47cd89]' : 'text-[#f97066]'
              }`}
            >
              {accountMetrics.pnlDisplay}
            </span>
          )}
        </button>
      </div>

      {/* === MIDDLE WORKSPACE SPLIT (Chart Column + Right Order Ticket/Tool Drawer + Far-Right 48px Strip) === */}
      <div className="flex-1 min-h-0 flex flex-col desktop:flex-row overflow-y-auto desktop:overflow-hidden">
        {/* CENTER CHART COLUMN */}
        <div className="flex-1 min-w-0 min-h-[420px] desktop:min-h-0 flex flex-col overflow-hidden">
          {/* 1. Instrument Strip (Exact live XM: 57px h, 24px px, 32px icon, 5 action icons) */}
          <div className="h-[57px] shrink-0 border-b border-[#1d263a] px-[16px] desktop:px-[24px] flex items-center justify-between gap-[10px] bg-[#101729]">
            <div className="flex items-center gap-[8px] min-w-0">
              <MarketInstrumentIcon instrument={instrument} size={32} />
              <div className="min-w-0">
                <div className="text-[16px] font-semibold text-white leading-[24px] truncate">
                  {displaySym}
                </div>
                <div className="flex items-center gap-[4px] text-[11px] font-medium tabular-nums leading-[12px] whitespace-nowrap">
                  <span className={instrument.hourPositive ? 'text-[#17b26a]' : 'text-[#f04438]'}>
                    {instrument.hourChangeAbs} {instrument.hourPositive ? '↗' : '↘'}{' '}
                    {instrument.hourChangePct}
                  </span>
                  <span className="text-[#94a3b8]">· 1 Hour</span>
                </div>
              </div>

              {/* Open Position Pill (borderless #20283a, ml-16px) */}
              {symbolPositions.length > 0 && (
                <button
                  type="button"
                  onClick={() => navigate('portfolio')}
                  title="View open positions in Trades"
                  className="ml-[12px] desktop:ml-[16px] h-[36px] rounded-full bg-[#20283a] hover:bg-[#28334a] pl-[8px] pr-[12px] flex items-center gap-[8px] transition-colors cursor-pointer shrink-0"
                >
                  <span className="h-[20px] min-w-[20px] px-[6px] rounded-[6px] bg-[#2e90fa] text-white text-[12px] font-semibold flex items-center justify-center tabular-nums">
                    {symbolPositions.length}
                  </span>
                  <span
                    className={`text-[12px] font-semibold tabular-nums ${
                      symbolPnlTotal >= 0 ? 'text-[#17b26a]' : 'text-[#f04438]'
                    }`}
                  >
                    {formatSignedUsd(symbolPnlTotal)}
                  </span>
                </button>
              )}
            </div>

            {/* Right 5 Instrument Action Icons (Info, Alert, Watchlist, Focus Chart, Fullscreen matching sec_041/sec_126) */}
            <div className="flex items-center gap-[14px] text-[#cbd5e1] shrink-0">
              <button
                type="button"
                aria-label="Instrument Specifications"
                title="Instrument Information"
                onClick={() => setSymbolInfoOpen(true)}
                className={`w-[24px] h-[24px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  symbolInfoOpen ? 'text-white bg-[#232e46]' : 'hover:text-white'
                }`}
              >
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M10 9V13.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="10" cy="6.6" r="1" fill="currentColor" />
                </svg>
              </button>

              <button
                type="button"
                aria-label="Create Price Alert"
                title="Price Alert"
                onClick={() => setPriceAlertOpen(true)}
                className={`w-[24px] h-[24px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  priceAlertOpen ? 'text-white bg-[#232e46]' : 'hover:text-white'
                }`}
              >
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <circle cx="10" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M10 8V11.2L12.2 12.4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.2 5.4L6.6 3.6M15.8 5.4L13.4 3.6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                aria-label={isFav ? 'Remove from Watchlist' : 'Add to Watchlist'}
                title={isFav ? 'In Watchlist' : 'Add to Watchlist'}
                onClick={() => {
                  toggleFavorite(instrument.symbol);
                  showToast(
                    isFav
                      ? `Removed ${displaySym} from My Watchlist`
                      : `Added ${displaySym} to My Watchlist`
                  );
                }}
                className={`w-[24px] h-[24px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isFav ? 'text-[#45cb76]' : 'hover:text-white'
                }`}
              >
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
                  {isFav ? (
                    <path
                      d="M6.8 10.2L9 12.4L13.5 7.8"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <path
                      d="M10 6.5V13.5M6.5 10H13.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  )}
                </svg>
              </button>

              {/* 4th Icon: Focus / Chart Tour Sparkle Scatter (matching sec_041 / sec_126) */}
              <button
                type="button"
                aria-label="Focus Chart Mode"
                title="Focus Chart Mode"
                onClick={() => {
                  setTicketCollapsed((c) => !c);
                  showToast(ticketCollapsed ? 'Restored side panels' : 'Focus Chart mode enabled');
                }}
                className={`hidden desktop:flex ml-[8px] w-[24px] h-[24px] rounded-full items-center justify-center transition-colors cursor-pointer ${
                  ticketCollapsed ? 'text-[#2e90fa]' : 'hover:text-white'
                }`}
              >
                <svg viewBox="0 0 20 20" className="w-[19px] h-[19px]" fill="none">
                  <path
                    d="M4 7V4H7M13 4H16V7M16 13V16H13M7 16H4V13"
                    stroke="currentColor"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 6.5L11 9L13.5 10L11 11L10 13.5L9 11L6.5 10L9 9L10 6.5Z"
                    fill="currentColor"
                  />
                </svg>
              </button>

              {/* 5th Icon: Fullscreen Chart */}
              <button
                type="button"
                aria-label="Toggle Fullscreen Chart"
                title={ticketCollapsed ? 'Show Order Panel' : 'Fullscreen Chart'}
                onClick={() => setTicketCollapsed((c) => !c)}
                className={`hidden desktop:flex w-[24px] h-[24px] rounded-full items-center justify-center transition-colors cursor-pointer ${
                  ticketCollapsed ? 'text-[#2e90fa]' : 'hover:text-white'
                }`}
              >
                <svg viewBox="0 0 20 20" className="w-[19px] h-[19px]" fill="none">
                  <path
                    d="M3.5 7.2V4.5C3.5 3.95 3.95 3.5 4.5 3.5H7.2M12.8 3.5H15.5C16.05 3.5 16.5 3.95 16.5 4.5V7.2M16.5 12.8V15.5C16.5 16.05 16.05 16.5 15.5 16.5H12.8M7.2 16.5H4.5C3.95 16.5 3.5 16.05 3.5 15.5V12.8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* 2. Seamless #101729 Live Multi-Chart Lightweight-Charts Terminal */}
          <div className="flex-1 min-h-[360px] desktop:min-h-0 relative overflow-hidden bg-[#101729]">
            <TradingViewRealChart
              instrument={instrument}
              showQuickOverlay={rightToolPanel !== 'order' || ticketCollapsed}
              onQuickOrder={handleQuickOverlayOrder}
              positionOverlay={positionOverlay}
              onToast={showToast}
            />
          </div>
        </div>

        {/* === MOBILE TOOL-PANEL SWITCHER BAR (<1025px) === */}
        <div className="desktop:hidden shrink-0 border-t border-[#1d263a] bg-[#101729] px-[10px] py-[8px] flex items-center justify-between gap-[4px] overflow-x-auto no-scrollbar">
          {MOBILE_TOOL_TABS.map((tab) => {
            const active = !ticketCollapsed && rightToolPanel === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setRightToolPanel(tab.id);
                  setTicketCollapsed(false);
                }}
                className={`h-[28px] px-[9px] rounded-full text-[11.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#0f172a]'
                    : 'bg-[#1a2338] text-[#94a3b8] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* === RIGHT ORDER TICKET (257px w, 208px inner, scrollable body + pinned Place Order CTA) === */}
        {!ticketCollapsed && rightToolPanel === 'order' && (
          <aside className="relative w-full desktop:w-[257px] shrink-0 border-t desktop:border-t-0 desktop:border-l border-[#1d263a] bg-[#101729] flex flex-col desktop:h-full overflow-hidden">
            {/* Scrollable Body */}
            <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-[24px] py-[16px] flex flex-col gap-[16px]">
              {/* One Click Order Row + Anchored Confirmation Popover (sec_192) */}
              <div className="relative">
                <div className="h-[20px] flex items-center justify-between">
                  <span className="text-[12px] font-medium leading-[16px] text-[#e2e8f0]">
                    One Click Order
                  </span>
                  <MiniSwitch
                    checked={oneClickOrder || oneClickConfirmOpen}
                    onChange={(next) => {
                      if (next && !oneClickOrder) {
                        setOneClickConfirmOpen(true);
                      } else {
                        setOneClickOrder(false);
                        setOneClickConfirmOpen(false);
                        showToast('One Click Order disabled');
                      }
                    }}
                    ariaLabel="One Click Order"
                  />
                </div>
              </div>

              {/* Split SELL / Spread / BUY Selector */}
              <div className="relative h-[52px] p-[5px] rounded-[12px] border border-white/[0.08] bg-[#182135]/70 flex items-center gap-[4px]">
                <button
                  type="button"
                  onClick={() => handleSideClick('sell')}
                  className={`flex-1 h-[42px] px-[8px] py-[6px] rounded-[8px] flex flex-col justify-center items-start transition-colors cursor-pointer ${
                    direction === 'sell'
                      ? 'bg-[#f04438] text-white'
                      : 'bg-transparent hover:bg-white/[0.05] text-[#94a3b8]'
                  }`}
                >
                  <span className="text-[10px] font-medium leading-[14px] uppercase tracking-[0.02em] opacity-90">
                    SELL
                  </span>
                  <span
                    className={`text-[12px] font-semibold leading-[16px] tabular-nums transition-colors duration-200 ${
                      direction === 'sell'
                        ? 'text-white'
                        : activeTickDir === 'down'
                          ? 'text-[#f97066]'
                          : activeTickDir === 'up'
                            ? 'text-[#47cd89]'
                            : 'text-[#e2e8f0]'
                    }`}
                  >
                    {formatPrice(instrument.bid, instrument.decimals)}
                  </span>
                </button>

                {/* Floating Center Frosted Spread Pill (Exact live XM app-spread-badge: h-20px, px-4px, #f6f8fb/82 + blur-8px, auto-fit width) */}
                <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-[20px] px-[5px] rounded-[4px] bg-[#f6f8fb]/[0.85] backdrop-blur-[8px] border border-white/[0.15] text-black text-[12px] font-semibold flex items-center justify-center shadow-sm tabular-nums leading-[18px]">
                  {instrument.spreadInt}
                </span>

                <button
                  type="button"
                  onClick={() => handleSideClick('buy')}
                  className={`flex-1 h-[42px] px-[8px] py-[6px] rounded-[8px] flex flex-col justify-center items-end transition-colors cursor-pointer ${
                    direction === 'buy'
                      ? 'bg-[#47cd89] text-white'
                      : 'bg-transparent hover:bg-white/[0.05] text-[#94a3b8]'
                  }`}
                >
                  <span className="text-[10px] font-medium leading-[14px] uppercase tracking-[0.02em] opacity-90">
                    BUY
                  </span>
                  <span
                    className={`text-[12px] font-semibold leading-[16px] tabular-nums transition-colors duration-200 ${
                      direction === 'buy'
                        ? 'text-white'
                        : activeTickDir === 'up'
                          ? 'text-[#47cd89]'
                          : activeTickDir === 'down'
                            ? 'text-[#f97066]'
                            : 'text-[#e2e8f0]'
                    }`}
                  >
                    {formatPrice(instrument.ask, instrument.decimals)}
                  </span>
                </button>
              </div>

              {/* Paired Group: Quantity/Lots + Amount + Margin (8px tight internal gaps matching XM) */}
              <div className="flex flex-col gap-[8px]">
                {/* Quantity / Lots Segmented Tabs */}
                <div className="h-[30px] rounded-[8px] bg-[#151e31] border border-white/[0.1] p-[1px] grid grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setSizeMode('quantity')}
                    className={`h-[26px] rounded-[7px] text-[12px] leading-[16px] transition-colors cursor-pointer ${
                      sizeMode === 'quantity'
                        ? 'bg-[#253048] text-white font-semibold'
                        : 'text-[#94a3b8] hover:text-white font-medium'
                    }`}
                  >
                    Quantity
                  </button>
                  <button
                    type="button"
                    onClick={() => setSizeMode('lots')}
                    className={`h-[26px] rounded-[7px] text-[12px] leading-[16px] transition-colors cursor-pointer ${
                      sizeMode === 'lots'
                        ? 'bg-[#253048] text-white font-semibold'
                        : 'text-[#94a3b8] hover:text-white font-medium'
                    }`}
                  >
                    Lots
                  </button>
                </div>

                {/* Unified Amount Input Box with flush unit & hover/focus steppers */}
                <div className="group h-[56px] rounded-[12px] border border-[#2d3a54] focus-within:border-[#2e90fa] bg-[#182135]/60 px-[12px] flex items-center justify-between gap-[6px] transition-colors">
                  <div className="min-w-0 flex-1 flex flex-col justify-center">
                    <div className="text-[11px] text-[#64758b] leading-[14px]">Amount</div>
                    <div className="flex items-baseline gap-[4px] mt-[2px]">
                      <input
                        type="number"
                        step="0.01"
                        min="0.01"
                        aria-label="Order Amount"
                        value={amountInput}
                        onChange={(e) => setAmountInput(e.target.value)}
                        style={{
                          width: `${Math.max(2, Math.min(8, amountInput.length + 0.5))}ch`,
                        }}
                        className="bg-transparent border-0 outline-none text-[16px] font-semibold leading-[22px] text-white tabular-nums shrink-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <span className="text-[15px] font-medium text-white/95 select-none truncate">
                        {sizeMode === 'lots' ? 'Lot(s)' : instrument.unitLabel}
                      </span>
                    </div>
                  </div>
                  <div className="hidden group-hover:flex group-focus-within:flex items-center gap-[3px] shrink-0">
                    <button
                      type="button"
                      aria-label="Decrease amount"
                      onClick={() => adjustQtyStep(-1)}
                      className="w-[20px] h-[20px] rounded-[5px] bg-[#253048] hover:bg-[#31405e] text-white text-[13px] font-bold flex items-center justify-center cursor-pointer"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      aria-label="Increase amount"
                      onClick={() => adjustQtyStep(1)}
                      className="w-[20px] h-[20px] rounded-[5px] bg-[#253048] hover:bg-[#31405e] text-white text-[13px] font-bold flex items-center justify-center cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Insufficient Margin Warning OR Exact Proportional Required Margin Bar */}
                {insufficientMargin ? (
                  <div className="text-[12px] leading-[16px] text-[#f04438] font-medium pt-[2px]">
                    You don&apos;t have enough margin to place this order.
                  </div>
                ) : (
                  <div className="flex flex-col gap-[6px] pt-[2px]">
                    <div className="text-[12px] font-medium leading-[16px] text-[#64758b] tabular-nums">
                      Required Margin{' '}
                      <span className="text-[#e2e8f0] font-semibold">
                        {formatUsd(computedMargin)}
                      </span>
                    </div>
                    <div className="flex items-center gap-[10px]">
                      <div className="relative flex-1 h-[8px] rounded-[4px] bg-[#b9c9df]/[0.32] overflow-hidden">
                        <div
                          className="h-full rounded-[4px] bg-[#1570ef] transition-all duration-150"
                          style={{ width: `${sliderValue}%` }}
                        />
                        <input
                          type="range"
                          min="0"
                          max="100"
                          step="0.01"
                          aria-label="Margin Percentage"
                          value={sliderValue}
                          onChange={(e) => handleSliderChange(parseFloat(e.target.value))}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </div>
                      <span className="text-[14px] font-medium leading-[20px] text-[#e2e8f0] tabular-nums w-[46px] text-right shrink-0">
                        {accountMetrics.equityNum <= 0 ? '0%' : `${marginPercent.toFixed(2)}%`}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Paired Borderless Toggle Cards (8px gap, #20283a, 48px collapsed) */}
              <div className="flex flex-col gap-[8px]">
                {/* Toggle Card 1: Buy/Sell When Price is */}
                <div className="rounded-[12px] bg-[#20283a] px-[16px] py-[14px] flex flex-col gap-[10px]">
                  <div className="flex items-center justify-between gap-[6px]">
                    <span className="text-[12px] font-medium leading-[16px] text-[#e2e8f0]">
                      {direction === 'buy' ? 'Buy' : 'Sell'} When Price is
                    </span>
                    <MiniSwitch
                      checked={limitOrderEnabled}
                      onChange={setLimitOrderEnabled}
                      ariaLabel="Pending order trigger price"
                    />
                  </div>
                  {limitOrderEnabled && (
                    <>
                      <div className="rounded-[10px] border border-[#2d3a54] focus-within:border-[#2e90fa] bg-[#141c2f] px-[12px] py-[7px]">
                        <div className="text-[10.5px] text-[#64758b] leading-[14px]">Price</div>
                        <input
                          type="text"
                          aria-label="Trigger Price"
                          value={triggerPriceInput}
                          onChange={(e) => {
                            setTriggerEdited(true);
                            setTriggerPriceInput(e.target.value);
                          }}
                          className="w-full bg-transparent border-0 outline-none text-[14px] font-semibold text-white tabular-nums mt-[1px]"
                        />
                      </div>

                      <div className="text-[11px] text-[#94a3b8] tabular-nums">
                        Current {direction === 'buy' ? 'Buy' : 'Sell'} Price:{' '}
                        <span className="text-white font-medium">
                          {formatPrice(activePrice, instrument.decimals)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-[2px]">
                        <span className="text-[12px] font-medium leading-[16px] text-[#e2e8f0]">
                          Good Until Cancelled
                        </span>
                        <MiniSwitch
                          checked={gtcEnabled}
                          onChange={setGtcEnabled}
                          ariaLabel="Good Until Cancelled"
                        />
                      </div>

                      {!gtcEnabled && (
                        <div className="flex flex-col gap-[8px]">
                          <div className="rounded-[10px] border border-[#2d3a54] focus-within:border-[#2e90fa] bg-[#141c2f] px-[12px] py-[7px]">
                            <div className="text-[10.5px] text-[#64758b] leading-[14px]">
                              Cancellation Date
                            </div>
                            <input
                              type="text"
                              aria-label="Cancellation Date"
                              value={cancelDate}
                              onChange={(e) => setCancelDate(e.target.value)}
                              className="w-full bg-transparent border-0 outline-none text-[13px] font-semibold text-white tabular-nums mt-[1px]"
                            />
                          </div>
                          <div className="rounded-[10px] border border-[#2d3a54] focus-within:border-[#2e90fa] bg-[#141c2f] px-[12px] py-[7px]">
                            <div className="text-[10.5px] text-[#64758b] leading-[14px]">Time</div>
                            <input
                              type="text"
                              aria-label="Cancellation Time"
                              value={cancelTime}
                              onChange={(e) => setCancelTime(e.target.value)}
                              className="w-full bg-transparent border-0 outline-none text-[13px] font-semibold text-white tabular-nums mt-[1px]"
                            />
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Toggle Card 2: TP/SL (taller 52px inputs matching live XM) */}
                <div className="rounded-[12px] bg-[#20283a] px-[16px] py-[14px] flex flex-col gap-[10px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium leading-[16px] text-[#e2e8f0]">
                      TP/SL
                    </span>
                    <MiniSwitch
                      checked={tpSlEnabled}
                      onChange={setTpSlEnabled}
                      ariaLabel="Enable Take Profit and Stop Loss"
                    />
                  </div>
                  {tpSlEnabled && (
                    <>
                      <div className="h-[30px] rounded-[8px] bg-[#101729] border border-white/[0.1] p-[1px] grid grid-cols-2">
                        <button
                          type="button"
                          onClick={() => setTpSlMode('price')}
                          className={`rounded-[6px] text-[12px] transition-colors cursor-pointer ${
                            tpSlMode === 'price'
                              ? 'bg-[#253048] text-white font-semibold'
                              : 'text-[#94a3b8] hover:text-white font-medium'
                          }`}
                        >
                          Price
                        </button>
                        <button
                          type="button"
                          onClick={() => setTpSlMode('amount')}
                          className={`rounded-[6px] text-[12px] transition-colors cursor-pointer ${
                            tpSlMode === 'amount'
                              ? 'bg-[#253048] text-white font-semibold'
                              : 'text-[#94a3b8] hover:text-white font-medium'
                          }`}
                        >
                          Amount
                        </button>
                      </div>

                      <p className="text-[11px] leading-[15px] text-[#94a3b8] m-0">
                        Final amounts may differ from the input values.
                      </p>

                      <div className="flex flex-col gap-[8px]">
                        <input
                          type="text"
                          value={tpInput}
                          onChange={(e) => setTpInput(e.target.value)}
                          placeholder={
                            tpSlMode === 'price' ? 'Take Profit Level' : 'Take Profit Amount ($)'
                          }
                          aria-label="Take Profit Level"
                          className="w-full h-[52px] rounded-[10px] bg-[#141c2f] border border-[#2d3a54] focus:border-[#17b26a] px-[12px] text-[13px] text-white placeholder-[#64758b] tabular-nums outline-none"
                        />
                        <input
                          type="text"
                          value={slInput}
                          onChange={(e) => setSlInput(e.target.value)}
                          placeholder={
                            tpSlMode === 'price' ? 'Stop Loss Level' : 'Stop Loss Amount ($)'
                          }
                          aria-label="Stop Loss Level"
                          className="w-full h-[52px] rounded-[10px] bg-[#141c2f] border border-[#2d3a54] focus:border-[#f04438] px-[12px] text-[13px] text-white placeholder-[#64758b] tabular-nums outline-none"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Sticky Pinned Footer CTA (NEVER clips off-screen when both toggle cards expand) */}
            <div className="shrink-0 px-[24px] pb-[16px] pt-[8px] bg-[#101729]">
              <button
                type="button"
                disabled={insufficientMargin}
                onClick={() => handlePlaceOrder()}
                className={`w-full h-[60px] rounded-[12px] px-[16px] py-[9px] flex items-center justify-between transition-all shadow-sm ${
                  insufficientMargin
                    ? direction === 'buy'
                      ? 'bg-[#224738] text-white/35 cursor-not-allowed'
                      : 'bg-[#4f262a] text-white/35 cursor-not-allowed'
                    : direction === 'buy'
                      ? 'bg-[#47cd89] hover:bg-[#17b26a] text-white cursor-pointer active:scale-[0.99]'
                      : 'bg-[#f04438] hover:bg-[#d92d20] text-white cursor-pointer active:scale-[0.99]'
                }`}
              >
                <div className="flex flex-col items-start">
                  <span
                    className={`text-[12px] font-medium leading-[16px] ${
                      insufficientMargin ? 'text-white/35' : 'text-white/95'
                    }`}
                  >
                    Place Order at
                  </span>
                  <span
                    className={`text-[16px] font-semibold leading-[24px] tabular-nums ${
                      insufficientMargin ? 'text-white/40' : 'text-white'
                    }`}
                  >
                    {limitOrderEnabled && triggerPriceInput.trim()
                      ? triggerPriceInput.trim()
                      : formatPrice(activePrice, instrument.decimals)}
                  </span>
                </div>
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px] shrink-0" fill="none">
                  {direction === 'buy' ? (
                    <path
                      d="M5.5 14.5L14.5 5.5M14.5 5.5H7.5M14.5 5.5V12.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <path
                      d="M5.5 5.5L14.5 14.5M14.5 14.5H7.5M14.5 14.5V7.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </svg>
              </button>
            </div>
          </aside>
        )}

        {/* === RIGHT TOOL DRAWER (375px) === */}
        {!ticketCollapsed && rightToolPanel !== 'order' && (
          <aside className="w-full desktop:w-[375px] shrink-0 border-t desktop:border-t-0 desktop:border-l border-[#1d263a] bg-[#101729] overflow-hidden">
            {rightToolPanel === 'ask-ai' && (
              <AskAiPanel
                instrument={instrument}
                onClose={() => setRightToolPanel('order')}
                onVerifyAccount={() => setRightDrawer('profile')}
              />
            )}
            {rightToolPanel === 'trade-ideas' && (
              <TradeIdeasPanel
                instrument={instrument}
                renderIcon={(inst, size) => <MarketInstrumentIcon instrument={inst} size={size} />}
                onClose={() => setRightToolPanel('order')}
                onSelectIdea={(text) => showToast(text)}
              />
            )}
            {rightToolPanel === 'insights' && (
              <InsightsPanel
                instrument={instrument}
                onClose={() => setRightToolPanel('order')}
              />
            )}
            {rightToolPanel === 'events' && (
              <UpcomingEventsPanel
                instrument={instrument}
                onClose={() => setRightToolPanel('order')}
              />
            )}
            {rightToolPanel === 'news-analysis' && (
              <NewsAnalysisPanel
                instrument={instrument}
                onClose={() => setRightToolPanel('order')}
              />
            )}
          </aside>
        )}

        {/* === FAR-RIGHT 48px TOOL STRIP with Crisp White Floating Hover Tooltips (sec_198) === */}
        <div className="hidden desktop:flex w-[48px] shrink-0 border-l border-[#1d263a] bg-[#101729] flex-col items-center text-[#94a3b8] relative z-30">
          {[
            {
              id: 'order',
              label: ticketCollapsed ? 'Open Order Panel' : 'Trade',
              isActive: !ticketCollapsed && rightToolPanel === 'order',
              onClick: () => {
                if (!ticketCollapsed && rightToolPanel !== 'order') {
                  setRightToolPanel('order');
                } else {
                  setTicketCollapsed((c) => !c);
                }
              },
              icon: (
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <path
                    d="M12.5 4.5H15.5V7.5M15.5 4.5L11.5 8.5M7.5 15.5H4.5V12.5M4.5 15.5L8.5 11.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
            },
            {
              id: 'ask-ai',
              label: 'Ask AI',
              isActive: !ticketCollapsed && rightToolPanel === 'ask-ai',
              isAi: true,
              onClick: () => toggleToolPanel('ask-ai'),
              icon: (
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <path
                    d="M10 2.5L11.7 7.6L16.8 9.3L11.7 11L10 16.1L8.3 11L3.2 9.3L8.3 7.6L10 2.5Z"
                    fill={!ticketCollapsed && rightToolPanel === 'ask-ai' ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="1.45"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
            },
            {
              id: 'trade-ideas',
              label: 'Trade Ideas',
              isActive: !ticketCollapsed && rightToolPanel === 'trade-ideas',
              onClick: () => toggleToolPanel('trade-ideas'),
              icon: (
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <circle cx="10" cy="10" r="1.3" fill="currentColor" />
                  <path
                    d="M7.2 7.2C5.8 8.7 5.8 11.3 7.2 12.8M12.8 7.2C14.2 8.7 14.2 11.3 12.8 12.8"
                    stroke="currentColor"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4.8 4.8C2.4 7.6 2.4 12.4 4.8 15.2M15.2 4.8C17.6 7.6 17.6 12.4 15.2 15.2"
                    stroke="currentColor"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                  />
                </svg>
              ),
            },
            {
              id: 'insights',
              label: 'Insights',
              isActive: !ticketCollapsed && rightToolPanel === 'insights',
              onClick: () => toggleToolPanel('insights'),
              icon: (
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <rect x="3.5" y="4.2" width="13" height="11.6" rx="2" stroke="currentColor" strokeWidth="1.45" />
                  <path
                    d="M6.2 12.5L8.8 9.6L11 11.4L13.8 8.2"
                    stroke="currentColor"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
            },
            {
              id: 'events',
              label: 'Upcoming Events',
              isActive: !ticketCollapsed && rightToolPanel === 'events',
              onClick: () => toggleToolPanel('events'),
              icon: (
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <rect x="3.5" y="4.8" width="13" height="11.5" rx="2" stroke="currentColor" strokeWidth="1.45" />
                  <path
                    d="M3.5 8.5H16.5M7 3.2V5.5M13 3.2V5.5"
                    stroke="currentColor"
                    strokeWidth="1.45"
                    strokeLinecap="round"
                  />
                </svg>
              ),
            },
            {
              id: 'news-analysis',
              label: 'News & Analysis',
              isActive: !ticketCollapsed && rightToolPanel === 'news-analysis',
              onClick: () => toggleToolPanel('news-analysis'),
              icon: (
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <circle cx="9.2" cy="9.2" r="5.4" stroke="currentColor" strokeWidth="1.45" />
                  <path
                    d="M13.4 13.4L16.8 16.8M7.5 10.5V8.5M9.5 10.5V7.5M11.5 10.5V9.2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              ),
            },
          ].map((tool) => (
            <div
              key={tool.id}
              className="relative w-full h-[48px] flex items-center justify-center"
              onMouseEnter={() => setHoveredStripTool(tool.id)}
              onMouseLeave={() => setHoveredStripTool((curr) => (curr === tool.id ? null : curr))}
            >
              <button
                type="button"
                aria-label={tool.label}
                onClick={tool.onClick}
                className="w-full h-full flex items-center justify-center hover:text-white transition-colors cursor-pointer"
              >
                <span
                  style={
                    tool.isAi && tool.isActive
                      ? {
                          background:
                            'linear-gradient(135deg, #a855f7 0%, #6366f1 55%, #38bdf8 100%)',
                        }
                      : undefined
                  }
                  className={`w-[32px] h-[32px] flex items-center justify-center transition-all ${
                    tool.isAi && tool.isActive
                      ? 'rounded-full text-white shadow-lg'
                      : tool.isActive
                        ? 'rounded-[8px] bg-[#253048] text-white'
                        : 'rounded-[8px] hover:bg-white/[0.05]'
                  }`}
                >
                  {tool.icon}
                </span>
              </button>

              {hoveredStripTool === tool.id && (
                <div
                  role="tooltip"
                  className="pointer-events-none absolute right-[54px] top-1/2 -translate-y-1/2 px-[10px] py-[6px] rounded-[8px] bg-white text-[#0f172a] text-[12px] font-semibold leading-[16px] whitespace-nowrap shadow-xl z-[75]"
                >
                  {tool.label}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* === BOTTOM 25px ACCOUNT STATUS BAR (Exact live XM: 8px gap between label and value) === */}
      <footer className="hidden desktop:flex h-[25px] shrink-0 border-t border-[#1d263a] bg-[#101729] px-[16px] items-center justify-end gap-[16px] text-[11px] leading-[12px] text-[#94a3b8] tabular-nums select-none whitespace-nowrap overflow-hidden">
        <span>
          Balance:
          <strong className="ml-[8px] text-white font-semibold">{accountMetrics.balance}</strong>
        </span>
        <span>
          Equity:
          <strong className="ml-[8px] text-white font-semibold">{accountMetrics.equity}</strong>
        </span>
        <span>
          Free Margin:
          <strong className="ml-[8px] text-white font-semibold">{accountMetrics.freeMargin}</strong>
        </span>
        <span>
          Margin:
          <strong className="ml-[8px] text-white font-semibold">{accountMetrics.margin}</strong>
        </span>
        <span>
          Margin Level:
          <strong className="ml-[8px] text-white font-semibold">{accountMetrics.marginLevel}</strong>
        </span>
      </footer>

      {/* === ONE CLICK ORDER CONFIRMATION POPOVER (Matches sec_192) === */}
      {oneClickConfirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="One Click Order confirmation"
          onClick={() => setOneClickConfirmOpen(false)}
          className="fixed inset-0 z-[75] bg-black/45"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed top-[116px] right-[58px] w-[248px] rounded-[14px] bg-[#232d42] border border-white/[0.08] p-[16px] shadow-2xl"
          >
            <h3 className="text-[15px] font-bold text-white m-0 leading-[20px]">
              One Click Order
            </h3>
            <p className="mt-[8px] text-[12.5px] leading-[18px] text-[#cbd5e1] m-0">
              If you activate one-click trading, you&apos;ll skip confirmations and place orders
              instantly with one click.
            </p>
            <div className="mt-[14px] flex flex-col gap-[8px]">
              <button
                type="button"
                onClick={() => {
                  setOneClickOrder(true);
                  setOneClickConfirmOpen(false);
                  showToast('One Click Order activated');
                }}
                className="w-full h-[38px] rounded-[8px] bg-[#1f75fe] hover:bg-[#2e85ff] text-white text-[13px] font-semibold transition-colors cursor-pointer"
              >
                Activate
              </button>
              <button
                type="button"
                onClick={() => setOneClickConfirmOpen(false)}
                className="w-full h-[38px] rounded-[8px] border border-white/[0.16] hover:bg-white/[0.06] text-white text-[13px] font-semibold transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* === WHITE ONBOARDING MODAL: POWERFUL NEW FEATURES (Matches sec_041) === */}
      {showOnboardingTour && !hasSeenMarketsTour && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Powerful New Features"
          onClick={dismissMarketsTour}
          className="fixed inset-0 z-[72] flex items-center justify-center bg-black/45 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[392px] rounded-[20px] bg-white px-[24px] pb-[24px] pt-[18px] shadow-2xl text-center relative"
          >
            <div className="flex justify-end">
              <button
                type="button"
                aria-label="Close Powerful New Features"
                onClick={dismissMarketsTour}
                className="w-[28px] h-[28px] rounded-lg hover:bg-slate-100 text-[#1e293b] flex items-center justify-center cursor-pointer"
              >
                <svg viewBox="0 0 16 16" className="w-[16px] h-[16px]" fill="none">
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <h2 className="mt-[26px] text-[18px] font-bold text-[#0f172a] leading-[24px] m-0">
              Powerful New Features
            </h2>
            <p className="mt-[10px] text-[13.5px] leading-[20px] text-[#475569] m-0 px-[4px]">
              See how you can build your perfect setup for advanced chart analysis and multi-symbol
              tracking.
            </p>

            <div className="mt-[22px] flex flex-col gap-[10px]">
              <button
                type="button"
                onClick={() => {
                  dismissMarketsTour();
                  showToast('Tip: Use the top chart toolbar to add fx Indicators or split into Multi-Chart layouts');
                }}
                className="w-full h-[44px] rounded-[10px] bg-[#1e74f5] hover:bg-[#1563d8] text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Start the tour
              </button>
              <button
                type="button"
                onClick={dismissMarketsTour}
                className="w-full h-[44px] rounded-[10px] bg-white hover:bg-slate-50 border border-[#e2e8f0] text-[#0f172a] text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Skip
              </button>
            </div>
          </div>
        </div>
      )}

      {/* === CENTERED SYMBOL INFORMATION MODAL === */}
      {symbolInfoOpen && (
        <SymbolInfoModal
          instrument={instrument}
          isFav={isFav}
          onToggleFav={() => {
            toggleFavorite(instrument.symbol);
            showToast(
              isFav
                ? `Removed ${displaySym} from My Watchlist`
                : `Added ${displaySym} to My Watchlist`
            );
          }}
          onClose={() => setSymbolInfoOpen(false)}
          renderIcon={(inst, size) => <MarketInstrumentIcon instrument={inst} size={size} />}
        />
      )}

      {/* === NEW PRICE ALERT 320px RIGHT DRAWER === */}
      {priceAlertOpen && (
        <PriceAlertDrawer
          instrument={instrument}
          onClose={() => setPriceAlertOpen(false)}
          onSetAlert={(targetPrice, side) => {
            addPriceAlert({
              symbol: instrument.symbol,
              iconKey: instrument.iconKey,
              side,
              targetPrice,
            });
            showToast(
              `Price alert set for ${displaySym} (${side.toUpperCase()}) at ${targetPrice}`
            );
          }}
          renderIcon={(inst, size) => <MarketInstrumentIcon instrument={inst} size={size} />}
        />
      )}

      {/* === CENTERED SELECT ACCOUNT MODAL (Exact sec_129: 480px, #202a3e, Strategy Manager badge) === */}
      {selectAccountModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Select Account"
          onClick={() => setSelectAccountModalOpen(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] rounded-[20px] bg-[#202a3e] p-[24px] shadow-2xl"
          >
            <h2 className="text-center text-[16px] font-semibold leading-[24px] text-white mb-[18px]">
              Select Account
            </h2>

            <div className="flex flex-col gap-[8px] max-h-[360px] overflow-y-auto xm-scroll-container">
              {accounts.map((acc) => {
                const active = acc.id === selectedAccount.id;
                const accIsReal = acc.accountType === 'Real';
                return (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => {
                      setSelectedAccountId(acc.id);
                      setSelectAccountModalOpen(false);
                      showToast(`Switched to ${acc.accountType} ${acc.fullLabel} #${acc.id}`);
                    }}
                    className={`w-full rounded-[14px] p-[16px] flex items-start justify-between text-left transition-colors cursor-pointer ${
                      active ? 'bg-[#2c384f]' : 'bg-transparent hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="min-w-0 pr-3">
                      <div className="text-[14px] font-semibold leading-[20px] text-white">
                        {acc.fullLabel}
                      </div>
                      <div className="text-[19px] font-bold leading-[26px] text-white tabular-nums mt-[4px]">
                        {acc.equityInt}
                        {acc.equityDec}
                      </div>
                      <div className="text-[12px] leading-[16px] text-[#8e9bb0] mt-[6px] tabular-nums">
                        #{acc.id}, {acc.accountSubtitle}
                      </div>
                    </div>

                    <div className="flex items-center gap-[6px] shrink-0 flex-wrap justify-end">
                      <span
                        className={`px-[8px] py-[2px] rounded-[6px] text-[11.5px] font-semibold border ${
                          accIsReal
                            ? 'border-[#17b26a]/70 text-[#47cd89] bg-[#17b26a]/10'
                            : 'border-[#fdb022]/70 text-[#fdb022] bg-[#fdb022]/10'
                        }`}
                      >
                        {acc.accountType}
                      </span>
                      {acc.roleBadge && (
                        <span className="px-[8px] py-[2px] rounded-[6px] text-[11.5px] font-semibold bg-[#542228] text-[#f97066]">
                          {acc.roleBadge}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectAccountModalOpen(false);
                setRightDrawer('create-account');
              }}
              className="mt-[18px] w-full h-[46px] rounded-[12px] bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[14px] font-semibold flex items-center justify-center gap-[8px] transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 18 18" className="w-[16px] h-[16px]" fill="none">
                <path
                  d="M9 3.5V14.5M3.5 9H14.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span>Create New Account</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
