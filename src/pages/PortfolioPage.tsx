import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAppState } from '../context/AppStateContext';
import { findInstrumentBySymbol, formatDisplaySymbol } from '../data/marketsData';
import type { PortfolioPosition } from '../data/dashboardData';
import {
  MarketInstrumentIcon,
  TradingWorkspace,
  formatSignedUsd,
  parseCurrencyNum,
} from '../components/TradingWorkspace';

type BlotterTab = 'open' | 'pending' | 'history' | 'alerts';
type HistoryPeriod = 'All History' | 'Today' | 'Last 7 days' | 'Last 30 days' | 'Custom Period';

const HISTORY_PERIODS: HistoryPeriod[] = [
  'All History',
  'Today',
  'Last 7 days',
  'Last 30 days',
  'Custom Period',
];

const EmptyBlotterState: React.FC<{
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ subtitle, actionLabel, onAction }) => (
  <div className="flex-1 flex flex-col items-center justify-center text-center py-[64px] px-[20px]">
    <div className="w-[74px] h-[74px] rounded-full bg-[#151e33]/75 flex items-center justify-center">
      <div className="w-[52px] h-[52px] rounded-full bg-[#1b253c] border border-white/[0.06] flex items-center justify-center">
        <div className="w-[30px] h-[30px] rounded-full border-2 border-[#64758b] flex items-center justify-center text-[#94a3b8]">
          <svg viewBox="0 0 16 16" className="w-[14px] h-[14px]" fill="none">
            <path
              d="M8 3.5V12.5M3.5 8H12.5"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
    <div className="mt-[14px] text-[13px] font-medium text-[#7b89a0]">Nothing here yet!</div>
    {subtitle && (
      <p className="mt-[6px] text-[11.5px] leading-[16px] text-[#64758b] max-w-[230px] m-0">
        {subtitle}
      </p>
    )}
    {actionLabel && onAction && (
      <button
        type="button"
        onClick={onAction}
        className="mt-[16px] h-[36px] px-[18px] rounded-[8px] border border-white/[0.18] hover:bg-white/[0.06] text-[13px] font-semibold text-white transition-colors cursor-pointer"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

export const PortfolioPage: React.FC = () => {
  const {
    selectedSymbol,
    setSelectedSymbol,
    selectedAccount,
    positions,
    pendingOrders,
    closedPositions,
    priceAlerts,
    closePosition,
    cancelPendingOrder,
    removePriceAlert,
    navigate,
    showToast,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<BlotterTab>('open');
  const [sortAsc, setSortAsc] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [blotterCollapsed, setBlotterCollapsed] = useState<boolean>(false);
  const [mobileView, setMobileView] = useState<'blotter' | 'chart'>('blotter');

  // History filters (matches sec_092)
  const [historyPeriod, setHistoryPeriod] = useState<HistoryPeriod>('Today');
  const [periodPopoverOpen, setPeriodPopoverOpen] = useState<boolean>(false);
  const [historyInstrumentFilter, setHistoryInstrumentFilter] = useState<string>('All');
  const [instrumentFilterOpen, setInstrumentFilterOpen] = useState<boolean>(false);

  const menuRef = useRef<HTMLDivElement | null>(null);
  const periodRef = useRef<HTMLDivElement | null>(null);
  const instFilterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (menuRef.current && !menuRef.current.contains(t)) setMenuOpen(false);
      if (periodRef.current && !periodRef.current.contains(t)) setPeriodPopoverOpen(false);
      if (instFilterRef.current && !instFilterRef.current.contains(t)) setInstrumentFilterOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const totalOpenPnl = useMemo(
    () => positions.reduce((sum, p) => sum + parseCurrencyNum(p.pnl), 0),
    [positions]
  );

  const sortedPositions = useMemo(() => {
    if (!sortAsc) return positions;
    return [...positions].sort((a, b) => parseCurrencyNum(b.pnl) - parseCurrencyNum(a.pnl));
  }, [positions, sortAsc]);

  const historySymbols = useMemo(() => {
    const set = new Set<string>();
    closedPositions.forEach((c) => set.add(formatDisplaySymbol(c.symbol, selectedAccount)));
    return Array.from(set);
  }, [closedPositions, selectedAccount]);

  const filteredHistory = useMemo(() => {
    return closedPositions.filter((item) => {
      if (historyInstrumentFilter !== 'All') {
        const disp = formatDisplaySymbol(item.symbol, selectedAccount);
        if (disp !== historyInstrumentFilter) return false;
      }
      if (historyPeriod === 'Today') {
        const now = new Date();
        const dd = String(now.getDate()).padStart(2, '0');
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const todayPrefix = `${dd}/${mm}/`;
        return item.closedAt.startsWith(todayPrefix);
      }
      return true;
    });
  }, [closedPositions, historyInstrumentFilter, historyPeriod, selectedAccount]);

  const handleClosePosition = (e: React.MouseEvent, pos: PortfolioPosition) => {
    e.stopPropagation();
    const disp = formatDisplaySymbol(pos.symbol, selectedAccount);
    closePosition(pos.id);
    showToast(`Closed ${disp} (${pos.quantityFull}) · Realized ${pos.pnl}`);
  };

  const handleCloseAll = () => {
    if (positions.length === 0) return;
    const count = positions.length;
    [...positions].forEach((p) => closePosition(p.id));
    setMenuOpen(false);
    showToast(`Closed all ${count} open position${count > 1 ? 's' : ''}`);
  };

  const handleSelectPositionCard = (symbol: string) => {
    setSelectedSymbol(symbol);
    setMobileView('chart');
  };

  return (
    <div className="w-full h-full flex overflow-hidden bg-[#101729]">
      {/* === LEFT 319px TRADES BLOTTER SIDEBAR (Matches sec_075, sec_079, sec_092) === */}
      {!blotterCollapsed && (
        <aside
          aria-label="Trades Blotter"
          className={`${
            mobileView === 'blotter' ? 'flex' : 'hidden desktop:flex'
          } w-full desktop:w-[319px] h-full shrink-0 border-r border-[#1d263a] bg-[#101729] flex-col overflow-hidden select-none`}
        >
          {/* Top Header: Trades + Filter Sliders + Close X */}
          <div className="px-[16px] pt-[16px] pb-[12px] flex items-center justify-between shrink-0">
            <h1 className="text-[20px] font-bold text-white leading-[26px] tracking-[-0.015em] m-0">
              Trades
            </h1>
            <div className="flex items-center gap-[14px] text-[#cbd5e1]">
              <button
                type="button"
                aria-label="Toggle History filter"
                title={activeTab === 'history' ? 'Back to Open Positions' : 'View Closed History'}
                onClick={() => setActiveTab((t) => (t === 'history' ? 'open' : 'history'))}
                className={`w-[26px] h-[26px] rounded-full hover:bg-white/[0.06] flex items-center justify-center transition-colors cursor-pointer ${
                  activeTab === 'history' ? 'text-[#3b82f6]' : 'hover:text-white'
                }`}
              >
                <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill="none">
                  <path
                    d="M3 6.5H10.5M14.7 6.5H17M3 13.5H5.8M10 13.5H17"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <circle cx="12.6" cy="6.5" r="2.1" stroke="currentColor" strokeWidth="1.7" />
                  <circle cx="7.9" cy="13.5" r="2.1" stroke="currentColor" strokeWidth="1.7" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Collapse Trades panel"
                onClick={() => setBlotterCollapsed(true)}
                className="hidden desktop:flex w-[26px] h-[26px] rounded-full hover:bg-white/[0.06] items-center justify-center hover:text-white transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 18 18" className="w-[17px] h-[17px]" fill="none">
                  <path
                    d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* 4 Horizontally Scrollable Pill Tabs (Open Positions | Pending Orders | History | Price Alerts) */}
          <div className="px-[14px] pb-[12px] flex items-center gap-[6px] border-b border-[#1d263a] shrink-0 overflow-x-auto no-scrollbar">
            {[
              { id: 'open' as BlotterTab, label: 'Open Positions', count: positions.length },
              { id: 'pending' as BlotterTab, label: 'Pending Orders', count: pendingOrders.length },
              { id: 'history' as BlotterTab, label: 'History', count: 0 },
              { id: 'alerts' as BlotterTab, label: 'Price Alerts', count: priceAlerts.length },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`h-[32px] px-[13px] rounded-full text-[12px] inline-flex items-center gap-[6px] whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                    active
                      ? 'bg-[#e2e8f0] text-[#0f172a] font-semibold'
                      : 'bg-transparent hover:bg-[#1a2236] text-[#94a3b8] hover:text-white font-medium'
                  }`}
                >
                  <span>{tab.label}</span>
                  {tab.count > 0 && (
                    <span className="min-w-[18px] h-[18px] px-[5px] rounded-full bg-[#e68a2e] text-white text-[10.5px] font-bold inline-flex items-center justify-center tabular-nums">
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Aggregate PnL Header Row (only when Open Positions has trades) */}
          {activeTab === 'open' && positions.length > 0 && (
            <div className="px-[14px] py-[12px] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-[10px]">
                <button
                  type="button"
                  aria-label="Sort positions by PnL"
                  title="Sort by PnL"
                  onClick={() => setSortAsc((s) => !s)}
                  className={`w-[32px] h-[32px] rounded-[8px] border flex items-center justify-center transition-colors cursor-pointer ${
                    sortAsc
                      ? 'border-[#3b82f6] bg-[#1a243b] text-[#60a5fa]'
                      : 'border-[#263149] bg-[#101729] hover:bg-[#182135] text-[#94a3b8]'
                  }`}
                >
                  <svg viewBox="0 0 18 18" className="w-[15px] h-[15px]" fill="none">
                    <path
                      d="M6.2 4.5V13.5M6.2 4.5L4 6.7M6.2 4.5L8.4 6.7M11.8 13.5V4.5M11.8 13.5L9.6 11.3M11.8 13.5L14 11.3"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <div className="flex flex-col leading-tight">
                  <span className="text-[10.5px] text-[#7b89a0]">PnL</span>
                  <span
                    className={`text-[14px] font-bold tabular-nums mt-[1px] ${
                      totalOpenPnl >= 0 ? 'text-[#17b26a]' : 'text-[#f04438]'
                    }`}
                  >
                    {formatSignedUsd(totalOpenPnl)}
                  </span>
                </div>
              </div>

              {/* Vertical 3-Dots Action Menu */}
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  aria-label="Position options"
                  onClick={() => setMenuOpen((o) => !o)}
                  className="w-[32px] h-[32px] rounded-[8px] border border-[#263149] bg-[#101729] hover:bg-[#182135] text-[#cbd5e1] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 18 18" className="w-[15px] h-[15px]" fill="currentColor">
                    <circle cx="9" cy="4.5" r="1.2" />
                    <circle cx="9" cy="9" r="1.2" />
                    <circle cx="9" cy="13.5" r="1.2" />
                  </svg>
                </button>

                {menuOpen && (
                  <div className="absolute right-0 top-[38px] w-[196px] rounded-[12px] bg-[#1e273c] border border-white/[0.1] shadow-2xl p-[5px] z-50 text-[12.5px]">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('history');
                        setMenuOpen(false);
                      }}
                      className="w-full px-[10px] py-[8px] rounded-[8px] text-left text-[#cbd5e1] hover:bg-white/[0.06] flex items-center justify-between cursor-pointer"
                    >
                      <span>Closed History</span>
                      <span className="text-[11px] text-[#8e9bb0] tabular-nums">
                        {closedPositions.length}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCloseAll}
                      className="w-full px-[10px] py-[8px] rounded-[8px] text-left text-[#f97066] hover:bg-[#f04438]/15 cursor-pointer"
                    >
                      Close All Positions
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* History Filter Bar: Today v | Instruments v (Matches sec_092) */}
          {activeTab === 'history' && (
            <div className="px-[16px] py-[10px] flex items-center gap-[14px] shrink-0 relative z-30">
              {/* Period Popover Trigger */}
              <div className="relative" ref={periodRef}>
                <button
                  type="button"
                  aria-expanded={periodPopoverOpen}
                  onClick={() => {
                    setPeriodPopoverOpen((o) => !o);
                    setInstrumentFilterOpen(false);
                  }}
                  className="inline-flex items-center gap-[5px] text-[12.5px] font-medium text-[#cbd5e1] hover:text-white cursor-pointer"
                >
                  <span>{historyPeriod}</span>
                  <svg
                    viewBox="0 0 16 16"
                    className={`w-[13px] h-[13px] text-[#94a3b8] transition-transform ${
                      periodPopoverOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                  >
                    <path
                      d="M4.2 6.2L8 10L11.8 6.2"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {periodPopoverOpen && (
                  <div
                    role="dialog"
                    aria-label="Period"
                    className="absolute left-0 top-[28px] w-[244px] rounded-[14px] bg-[#232d42] border border-white/[0.08] shadow-2xl p-[14px] z-50"
                  >
                    <div className="flex items-center justify-between pb-[10px]">
                      <span className="text-[14px] font-semibold text-white">Period</span>
                      <button
                        type="button"
                        aria-label="Close Period menu"
                        onClick={() => setPeriodPopoverOpen(false)}
                        className="w-[24px] h-[24px] rounded-md hover:bg-white/10 text-[#cbd5e1] flex items-center justify-center cursor-pointer"
                      >
                        <svg viewBox="0 0 16 16" className="w-[14px] h-[14px]" fill="none">
                          <path
                            d="M4 4L12 12M12 4L4 12"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                    </div>
                    <div className="divide-y divide-white/[0.06]">
                      {HISTORY_PERIODS.map((p) => {
                        const selected = historyPeriod === p;
                        return (
                          <button
                            key={p}
                            type="button"
                            onClick={() => {
                              setHistoryPeriod(p);
                              setPeriodPopoverOpen(false);
                            }}
                            className="w-full py-[10px] text-left text-[13px] text-white hover:text-[#60a5fa] flex items-center gap-[10px] transition-colors cursor-pointer"
                          >
                            <span>{p}</span>
                            {selected && (
                              <svg viewBox="0 0 16 16" className="w-[14px] h-[14px] text-[#17b26a]" fill="none">
                                <path
                                  d="M3.5 8.5L6.5 11.5L12.5 5"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Instruments Dropdown Trigger */}
              <div className="relative" ref={instFilterRef}>
                <button
                  type="button"
                  aria-expanded={instrumentFilterOpen}
                  onClick={() => {
                    setInstrumentFilterOpen((o) => !o);
                    setPeriodPopoverOpen(false);
                  }}
                  className="inline-flex items-center gap-[5px] text-[12.5px] font-medium text-[#cbd5e1] hover:text-white cursor-pointer"
                >
                  <span>
                    {historyInstrumentFilter === 'All' ? 'Instruments' : historyInstrumentFilter}
                  </span>
                  <svg
                    viewBox="0 0 16 16"
                    className={`w-[13px] h-[13px] text-[#94a3b8] transition-transform ${
                      instrumentFilterOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                  >
                    <path
                      d="M4.2 6.2L8 10L11.8 6.2"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {instrumentFilterOpen && (
                  <div className="absolute left-0 top-[28px] w-[196px] rounded-[12px] bg-[#232d42] border border-white/[0.08] shadow-2xl p-[8px] z-50">
                    {['All', ...historySymbols].map((sym) => (
                      <button
                        key={sym}
                        type="button"
                        onClick={() => {
                          setHistoryInstrumentFilter(sym);
                          setInstrumentFilterOpen(false);
                        }}
                        className={`w-full px-[10px] py-[8px] rounded-[8px] text-left text-[12.5px] flex items-center justify-between cursor-pointer ${
                          historyInstrumentFilter === sym
                            ? 'bg-white/[0.08] text-white font-semibold'
                            : 'text-[#cbd5e1] hover:bg-white/[0.04]'
                        }`}
                      >
                        <span>{sym === 'All' ? 'All Instruments' : sym}</span>
                        {historyInstrumentFilter === sym && (
                          <span className="text-[#17b26a] text-[12px]">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB BODY */}
          <div className="flex-1 overflow-y-auto xm-scroll-container px-[14px] pb-[16px] flex flex-col">
            {/* 1. OPEN POSITIONS */}
            {activeTab === 'open' && (
              <>
                {sortedPositions.length === 0 ? (
                  <EmptyBlotterState
                    actionLabel="Open a position"
                    onAction={() => navigate('markets')}
                  />
                ) : (
                  <div className="space-y-[8px]">
                    {sortedPositions.map((pos) => {
                      const inst = findInstrumentBySymbol(pos.symbol);
                      const disp = formatDisplaySymbol(pos.symbol, selectedAccount);
                      const isSelected =
                        selectedSymbol.toLowerCase() === pos.symbol.toLowerCase();
                      const isBuy = pos.direction === 'buy';
                      return (
                        <div
                          key={pos.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => handleSelectPositionCard(pos.symbol)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleSelectPositionCard(pos.symbol);
                            }
                          }}
                          className={`rounded-[14px] bg-[#182135] hover:bg-[#1e2942] border px-[14px] py-[13px] flex items-center justify-between gap-[10px] transition-colors cursor-pointer ${
                            isSelected ? 'border-[#2c3b5a]' : 'border-transparent'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-[7px]">
                              <MarketInstrumentIcon instrument={inst} size={22} />
                              <span className="text-[13px] font-bold text-[#e2e8f0] truncate">
                                {disp}
                              </span>
                            </div>
                            <div className="mt-[5px] flex items-center gap-[5px] text-[11.5px] text-[#8e9bb0] tabular-nums">
                              <span className={isBuy ? 'text-[#28b978]' : 'text-[#f04438]'}>
                                {isBuy ? '↗' : '↘'}
                              </span>
                              <span>{pos.quantityFull}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-[12px] shrink-0">
                            <span
                              className={`text-[13px] font-semibold tabular-nums ${
                                pos.pnlPositive ? 'text-[#17b26a]' : 'text-[#f04438]'
                              }`}
                            >
                              {pos.pnl}
                            </span>
                            <button
                              type="button"
                              aria-label={`Close ${disp} position`}
                              title="Close position"
                              onClick={(e) => handleClosePosition(e, pos)}
                              className="w-[32px] h-[32px] rounded-full bg-[#242f47] hover:bg-[#f04438] text-[#cbd5e1] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <svg viewBox="0 0 16 16" className="w-[13px] h-[13px]" fill="none">
                                <path
                                  d="M4.2 4.2L11.8 11.8M11.8 4.2L4.2 11.8"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                />
                              </svg>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {/* 2. PENDING ORDERS */}
            {activeTab === 'pending' && (
              <>
                {pendingOrders.length === 0 ? (
                  <EmptyBlotterState subtitle='Enable "Buy/Sell When Price is" on the Order Ticket to schedule a pending order.' />
                ) : (
                  <div className="pt-[10px] space-y-[8px]">
                    {pendingOrders.map((ord) => {
                      const inst = findInstrumentBySymbol(ord.symbol);
                      const disp = formatDisplaySymbol(ord.symbol, selectedAccount);
                      const isBuy = ord.direction === 'buy';
                      return (
                        <div
                          key={ord.id}
                          onClick={() => handleSelectPositionCard(ord.symbol)}
                          className="rounded-[14px] bg-[#182135] hover:bg-[#1e2942] px-[14px] py-[12px] flex items-center justify-between gap-[10px] cursor-pointer transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-[7px]">
                              <MarketInstrumentIcon instrument={inst} size={22} />
                              <span className="text-[13px] font-bold text-white truncate">
                                {disp}
                              </span>
                              <span
                                className={`px-[6px] py-[1px] rounded-[5px] text-[10px] font-semibold ${
                                  isBuy
                                    ? 'bg-[#123828] text-[#47cd89]'
                                    : 'bg-[#4f2424] text-[#f97066]'
                                }`}
                              >
                                {isBuy ? 'Buy Pending' : 'Sell Pending'}
                              </span>
                            </div>
                            <div className="mt-[4px] text-[11.5px] text-[#8e9bb0] tabular-nums">
                              {ord.quantityFull} @{' '}
                              <span className="text-white font-semibold">{ord.triggerPrice}</span>
                            </div>
                            <div className="mt-[2px] text-[10.5px] text-[#64758b]">
                              {ord.gtc ? 'GTC' : `Expires ${ord.expiryLabel}`}
                            </div>
                          </div>

                          <button
                            type="button"
                            aria-label={`Cancel pending order ${disp}`}
                            title="Cancel pending order"
                            onClick={(e) => {
                              e.stopPropagation();
                              cancelPendingOrder(ord.id);
                              showToast(`Cancelled pending ${isBuy ? 'Buy' : 'Sell'} order on ${disp}`);
                            }}
                            className="w-[30px] h-[30px] rounded-full bg-[#242f47] hover:bg-[#f04438] text-[#cbd5e1] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                          >
                            <svg viewBox="0 0 16 16" className="w-[12px] h-[12px]" fill="none">
                              <path
                                d="M4.2 4.2L11.8 11.8M11.8 4.2L4.2 11.8"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                              />
                            </svg>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {/* 3. CLOSED HISTORY */}
            {activeTab === 'history' && (
              <>
                {filteredHistory.length === 0 ? (
                  <EmptyBlotterState
                    subtitle={
                      historyPeriod === 'Today'
                        ? 'No closed trades recorded today. Switch Period to All History to view past trades.'
                        : undefined
                    }
                    actionLabel={historyPeriod === 'Today' ? 'Show All History' : undefined}
                    onAction={
                      historyPeriod === 'Today' ? () => setHistoryPeriod('All History') : undefined
                    }
                  />
                ) : (
                  <div className="space-y-[8px]">
                    {filteredHistory.map((item) => {
                      const inst = findInstrumentBySymbol(item.symbol);
                      const disp = formatDisplaySymbol(item.symbol, selectedAccount);
                      return (
                        <div
                          key={item.id}
                          onClick={() => handleSelectPositionCard(item.symbol)}
                          className="rounded-[14px] bg-[#182135] hover:bg-[#1e2942] px-[14px] py-[12px] flex items-center justify-between gap-[10px] cursor-pointer transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-[7px]">
                              <MarketInstrumentIcon instrument={inst} size={22} />
                              <span className="text-[13px] font-bold text-white truncate">
                                {disp}
                              </span>
                            </div>
                            <div className="mt-[4px] text-[11px] text-[#8e9bb0] tabular-nums">
                              <span
                                className={
                                  item.direction === 'buy' ? 'text-[#28b978]' : 'text-[#f04438]'
                                }
                              >
                                {item.direction === 'buy' ? '↗' : '↘'}
                              </span>{' '}
                              {item.quantity} · {item.closedAt}
                            </div>
                          </div>
                          <div className="text-right tabular-nums shrink-0">
                            <div
                              className={`text-[13px] font-semibold ${
                                item.pnlPositive ? 'text-[#17b26a]' : 'text-[#f04438]'
                              }`}
                            >
                              {item.pnl}
                            </div>
                            <div className="text-[10.5px] text-[#7b89a0]">
                              {item.openPrice} → {item.closePrice}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

            {/* 4. PRICE ALERTS */}
            {activeTab === 'alerts' && (
              <>
                {priceAlerts.length === 0 ? (
                  <EmptyBlotterState subtitle="Click the alarm clock icon above the chart to create a live price alert." />
                ) : (
                  <div className="pt-[10px] space-y-[8px]">
                    {priceAlerts.map((al) => {
                      const inst = findInstrumentBySymbol(al.symbol);
                      const disp = formatDisplaySymbol(al.symbol, selectedAccount);
                      return (
                        <div
                          key={al.id}
                          onClick={() => handleSelectPositionCard(al.symbol)}
                          className="rounded-[14px] bg-[#182135] hover:bg-[#1e2942] px-[14px] py-[12px] flex items-center justify-between gap-[10px] cursor-pointer transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-[7px]">
                              <MarketInstrumentIcon instrument={inst} size={22} />
                              <span className="text-[13px] font-bold text-white truncate">
                                {disp}
                              </span>
                              <span
                                className={`px-[6px] py-[1px] rounded-[5px] text-[10px] font-semibold uppercase ${
                                  al.side === 'buy'
                                    ? 'bg-[#123828] text-[#47cd89]'
                                    : 'bg-[#4f2424] text-[#f97066]'
                                }`}
                              >
                                {al.side}
                              </span>
                            </div>
                            <div className="mt-[4px] text-[12px] text-[#8e9bb0] tabular-nums">
                              Target:{' '}
                              <span className="text-white font-semibold">{al.targetPrice}</span>
                            </div>
                            <div className="mt-[2px] text-[10.5px] text-[#64758b]">
                              Created {al.createdAt}
                            </div>
                          </div>

                          <button
                            type="button"
                            aria-label={`Delete alert for ${disp}`}
                            title="Delete alert"
                            onClick={(e) => {
                              e.stopPropagation();
                              removePriceAlert(al.id);
                              showToast(`Removed price alert on ${disp}`);
                            }}
                            className="w-[30px] h-[30px] rounded-full bg-[#242f47] hover:bg-[#f04438] text-[#cbd5e1] hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                          >
                            <svg viewBox="0 0 16 16" className="w-[12px] h-[12px]" fill="none">
                              <path
                                d="M4.2 4.2L11.8 11.8M11.8 4.2L4.2 11.8"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                              />
                            </svg>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </aside>
      )}

      {/* === RIGHT FULL LIVE CHART WORKSPACE === */}
      <div
        className={`${
          mobileView === 'chart' ? 'flex' : 'hidden desktop:flex'
        } flex-1 min-w-0 h-full`}
      >
        <TradingWorkspace
          mobileBackLabel="Trades"
          onMobileBack={() => setMobileView('blotter')}
          leftPanelCollapsed={blotterCollapsed}
          onExpandLeftPanel={() => setBlotterCollapsed(false)}
        />
      </div>
    </div>
  );
};
