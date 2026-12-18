import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useAppState } from '../context/AppStateContext';
import { SparklineChart } from '../components/SparklineChart';
import {
  STRATEGY_ASSET_FILTERS,
  STRATEGY_MANAGERS,
  STRATEGY_SORT_OPTIONS,
  type AvatarVariant,
  type CopiedStrategy,
  type RiskLevel,
  type StrategyAssetFilter,
  type StrategyManager,
  type StrategySortOption,
} from '../data/socialCompData';

type CopyTradingTab = 'strategies' | 'portfolio' | 'manager';

/* ==========================================================================
   Responsive Chart.js Sparkline Wrapper (zero blank flash on mount)
   ========================================================================== */
const ResponsiveEquitySparkline: React.FC<{
  data: number[];
  isPositive?: boolean;
  height?: number;
}> = ({ data, isPositive = true, height = 46 }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState<number>(210);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const measure = () => {
      const next = Math.max(120, Math.min(480, Math.floor(el.clientWidth)));
      if (next > 0) {
        setWidth((prev) => (Math.abs(prev - next) >= 4 ? next : prev));
      }
    };

    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => measure());
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden"
      style={{ height: `${height}px` }}
    >
      <SparklineChart
        key={`${width}-${height}`}
        data={data}
        isPositive={isPositive}
        width={width}
        height={height}
      />
    </div>
  );
};

/* ==========================================================================
   Distinctive 40x40 Circular Avatars matching live my.xm.com screenshot
   ========================================================================== */
const StrategyAvatar: React.FC<{ variant: AvatarVariant; size?: number }> = ({
  variant,
  size = 40,
}) => {
  switch (variant) {
    case 'winbot':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className="rounded-full shrink-0 overflow-hidden"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="av-winbot-bg" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#38e8ff" />
              <stop offset="55%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0c2d5e" />
            </radialGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#av-winbot-bg)" />
          <circle
            cx="20"
            cy="20"
            r="17.5"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          <path
            d="M10.5 14.5L14.2 24.5L18.2 16.5L21.8 24.5L25.5 14.5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M25.5 14.5L29.5 16.5"
            fill="none"
            stroke="#bae6fd"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text
            x="20"
            y="31.5"
            textAnchor="middle"
            fill="#e0f2fe"
            fontSize="4.6"
            fontWeight="700"
            letterSpacing="0.5"
          >
            WINBOT
          </text>
        </svg>
      );

    case 'zonavip':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className="rounded-full shrink-0 overflow-hidden"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="av-zona-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="50%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
            <linearGradient id="av-zona-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="55%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#a16207" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#av-zona-bg)" />
          <circle
            cx="20"
            cy="20"
            r="18.5"
            fill="none"
            stroke="#334155"
            strokeWidth="1.2"
          />
          {/* Stylized golden wings + crown crest */}
          <path
            d="M11 16.5L15 19.5L17.5 13L20 17L22.5 13L25 19.5L29 16.5L26.5 23.5H13.5L11 16.5Z"
            fill="url(#av-zona-gold)"
          />
          <text
            x="20"
            y="30.5"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="5"
            fontWeight="700"
            letterSpacing="0.8"
          >
            TRADE
          </text>
        </svg>
      );

    case 'hcla3':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className="rounded-full shrink-0 overflow-hidden"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="20" fill="#182238" />
          {/* Isometric stacked banknotes matching real screenshot */}
          <g transform="translate(4, 5)">
            <polygon
              points="16,25 3,18 15,11 28,18"
              fill="#b91c1c"
              stroke="#7f1d1d"
              strokeWidth="0.7"
            />
            <polygon
              points="16,22 3,15 15,8 28,15"
              fill="#dc2626"
              stroke="#7f1d1d"
              strokeWidth="0.7"
            />
            <polygon
              points="16,19 3,12 15,5 28,12"
              fill="#ef4444"
              stroke="#991b1b"
              strokeWidth="0.7"
            />
            {/* Top note face */}
            <polygon
              points="16,16 3,9 15,2 28,9"
              fill="#f87171"
              stroke="#fef2f2"
              strokeWidth="0.7"
            />
            {/* Inner bill rectangle */}
            <polygon points="15.8,13.5 7,8.8 15.2,4.3 24,8.9" fill="#fee2e2" opacity="0.85" />
            {/* Gold currency band around stack */}
            <polygon points="11,13.5 16,16 21,13.2 21,22 16,24.8 11,22" fill="#f59e0b" opacity="0.92" />
            <ellipse cx="15.5" cy="9" rx="3.2" ry="1.8" fill="#dc2626" />
          </g>
        </svg>
      );

    case 'moonhorizon':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className="rounded-full shrink-0 overflow-hidden"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="20" fill="#f8fafc" />
          <defs>
            <linearGradient id="av-mh-gold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
          </defs>
          {/* Classic golden horizon/crest emblem on clean white circle */}
          <path
            d="M12 27.5H28V29.5H12V27.5ZM14 25.5L15.5 15.5H24.5L26 25.5H14Z"
            fill="url(#av-mh-gold)"
          />
          <circle cx="20" cy="12" r="3.6" fill="#b45309" />
          <path d="M16 17.5H24V23.5H16V17.5Z" fill="#fef3c7" opacity="0.7" />
          <path
            d="M12 26C15 22 25 22 28 26"
            fill="none"
            stroke="#92400e"
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'leigold':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className="rounded-full shrink-0 overflow-hidden"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="av-lei-bg" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#991b1b" />
              <stop offset="100%" stopColor="#2e0710" />
            </radialGradient>
            <linearGradient id="av-lei-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#av-lei-bg)" />
          {/* Ornate red & gold treasure chest overflowing with coins */}
          <rect
            x="9"
            y="18"
            width="22"
            height="13"
            rx="2.5"
            fill="#b91c1c"
            stroke="url(#av-lei-gold)"
            strokeWidth="2"
          />
          <path
            d="M9.5 18C10 12.5 14 10 20 10C26 10 30 12.5 30.5 18Z"
            fill="#dc2626"
            stroke="url(#av-lei-gold)"
            strokeWidth="1.8"
          />
          {/* Gold coins peeking */}
          <circle cx="15" cy="17.5" r="2.6" fill="#fde047" stroke="#b45309" strokeWidth="0.7" />
          <circle cx="20" cy="16.5" r="2.8" fill="#facc15" stroke="#b45309" strokeWidth="0.7" />
          <circle cx="25" cy="17.5" r="2.6" fill="#fde047" stroke="#b45309" strokeWidth="0.7" />
          {/* Center chest clasp */}
          <rect x="17.5" y="20.5" width="5" height="6" rx="1" fill="url(#av-lei-gold)" />
          <circle cx="20" cy="23.5" r="1" fill="#450a0a" />
        </svg>
      );

    case 'goldgod':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className="rounded-full shrink-0 overflow-hidden"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="20" fill="#f1f5f9" />
          {/* Stylized horned dark mascot matching bottom-right real screenshot */}
          <path d="M12 15L9.5 8.5L16 12Z" fill="#dc2626" />
          <path d="M28 15L30.5 8.5L24 12Z" fill="#dc2626" />
          <circle cx="20" cy="21" r="10.5" fill="#1e293b" />
          <path d="M11 31C12.5 26.5 27.5 26.5 29 31" fill="#334155" />
          {/* Eyes & gold headband */}
          <rect x="13" y="15.5" width="14" height="2.2" rx="1" fill="#ef4444" />
          <circle cx="16.2" cy="21.5" r="1.7" fill="#ffffff" />
          <circle cx="23.8" cy="21.5" r="1.7" fill="#ffffff" />
          <circle cx="16.2" cy="21.5" r="0.8" fill="#0f172a" />
          <circle cx="23.8" cy="21.5" r="0.8" fill="#0f172a" />
          <path d="M17.5 25.5Q20 27.2 22.5 25.5" fill="none" stroke="#f59e0b" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'quantumbtc':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className="rounded-full shrink-0 overflow-hidden"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="av-qbtc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f7931a" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#av-qbtc)" />
          <text
            x="20"
            y="26"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="18"
            fontWeight="800"
          >
            ₿
          </text>
        </svg>
      );

    case 'us500':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className="rounded-full shrink-0 overflow-hidden"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="av-us500" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#av-us500)" />
          <path
            d="M10 26L16 19L21 22L29 13"
            fill="none"
            stroke="#47cd89"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="13" r="2.2" fill="#47cd89" />
        </svg>
      );

    case 'cryptovelocity':
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 40 40"
          className="rounded-full shrink-0 overflow-hidden"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="av-cvel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#av-cvel)" />
          <path
            d="M21 10L13 21.5H19.5L18.5 30L27 18.5H20.5L21 10Z"
            fill="#ffffff"
          />
        </svg>
      );
  }
};

const getRiskPillClasses = (risk: RiskLevel): string => {
  switch (risk) {
    case 'Low Risk':
      return 'bg-[#123828] text-[#47cd89]';
    case 'Medium Risk':
      return 'bg-[#452c14] text-[#f59e0b]';
    case 'High Risk':
      return 'bg-[#451a22] text-[#f97066]';
  }
};

const formatDollar = (n: number): string =>
  `$${Math.round(n).toLocaleString('en-US')}`;

export const CopyTradingPage: React.FC = () => {
  const {
    navigate,
    selectedAccount,
    showToast,
    copiedStrategies,
    setCopiedStrategies,
  } = useAppState();

  const [activeTab, setActiveTab] = useState<CopyTradingTab>('strategies');

  // Toolbar controls
  const [sortOption, setSortOption] = useState<StrategySortOption>('Featured');
  const [assetFilter, setAssetFilter] = useState<StrategyAssetFilter>('All Assets');
  const [openDropdown, setOpenDropdown] = useState<'sort' | 'asset' | null>(null);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);
  const [riskFilter, setRiskFilter] = useState<'All' | RiskLevel>('All');
  const [maxFeeFilter, setMaxFeeFilter] = useState<number>(100);

  // Copy Strategy Drawer/Modal state
  const [selectedStrategy, setSelectedStrategy] = useState<StrategyManager | null>(null);
  const [investAmount, setInvestAmount] = useState<string>('1000');
  const [stopLossPct, setStopLossPct] = useState<number>(20);
  const [copyMode, setCopyMode] = useState<'Proportional' | 'Fixed Multiplier'>('Proportional');

  // Manager Area form state
  const [managerStrategyName, setManagerStrategyName] = useState<string>('');
  const [managerFeePct, setManagerFeePct] = useState<number>(20);
  const [managerMinInv, setManagerMinInv] = useState<string>('250');

  const toolbarRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  const strategyMap = useMemo(() => {
    const m = new Map<string, StrategyManager>();
    STRATEGY_MANAGERS.forEach((s) => m.set(s.id, s));
    return m;
  }, []);

  const hasAdvancedFilter = riskFilter !== 'All' || maxFeeFilter < 100;

  const filteredStrategies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STRATEGY_MANAGERS.filter((s) => {
      if (assetFilter !== 'All Assets' && s.assetClass !== assetFilter) {
        return false;
      }
      if (riskFilter !== 'All' && s.riskLevel !== riskFilter) {
        return false;
      }
      if (s.fee > maxFeeFilter) {
        return false;
      }
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.handle.toLowerCase().includes(q) ||
        s.assetClass.toLowerCase().includes(q) ||
        s.primaryInstruments.some((sym) => sym.toLowerCase().includes(q))
      );
    }).sort((a, b) => {
      switch (sortOption) {
        case 'Highest Return':
          return b.return1M - a.return1M;
        case 'Lowest Risk':
          return a.riskScore - b.riskScore || a.drawdown - b.drawdown;
        case 'Most Investors':
          return b.investors - a.investors;
        case 'Featured':
        default:
          return a.featuredRank - b.featuredRank;
      }
    });
  }, [assetFilter, riskFilter, maxFeeFilter, searchQuery, sortOption]);

  const totalInvested = useMemo(
    () => copiedStrategies.reduce((acc, item) => acc + item.allocatedAmount, 0),
    [copiedStrategies]
  );

  const totalFloatingPnl = useMemo(
    () => copiedStrategies.reduce((acc, item) => acc + item.currentPnl, 0),
    [copiedStrategies]
  );

  const openStrategyDrawer = (strategy: StrategyManager) => {
    setSelectedStrategy(strategy);
    setInvestAmount(String(strategy.minInvestment));
    setStopLossPct(strategy.riskLevel === 'Low Risk' ? 15 : 25);
    setCopyMode('Proportional');
  };

  const handleConfirmInvest = () => {
    if (!selectedStrategy) return;
    const numeric = Number(investAmount);
    if (Number.isNaN(numeric) || numeric < selectedStrategy.minInvestment) {
      showToast(
        `Minimum investment for ${selectedStrategy.name} is ${formatDollar(
          selectedStrategy.minInvestment
        )}.`
      );
      return;
    }

    const existing = copiedStrategies.find((c) => c.strategyId === selectedStrategy.id);
    if (existing) {
      setCopiedStrategies((prev) =>
        prev.map((c) =>
          c.strategyId === selectedStrategy.id
            ? {
                ...c,
                allocatedAmount: c.allocatedAmount + numeric,
                stopLossPercent: stopLossPct,
                copyMode,
                status: 'Active',
              }
            : c
        )
      );
      showToast(`Added ${formatDollar(numeric)} to ${selectedStrategy.name}.`);
    } else {
      const next: CopiedStrategy = {
        id: `copy-${Date.now()}`,
        strategyId: selectedStrategy.id,
        allocatedAmount: numeric,
        stopLossPercent: stopLossPct,
        copyMode,
        status: 'Active',
        currentPnl: 0,
        currentPnlPercent: 0,
        copiedSince: 'Just now',
        accountId: selectedAccount.id,
      };
      setCopiedStrategies((prev) => [next, ...prev]);
      showToast(`Now copying ${selectedStrategy.name} with ${formatDollar(numeric)}.`);
    }

    setSelectedStrategy(null);
    setActiveTab('portfolio');
  };

  const handleTogglePause = (id: string) => {
    const target = copiedStrategies.find((c) => c.id === id);
    if (!target) return;
    const strat = strategyMap.get(target.strategyId);
    const nextStatus = target.status === 'Active' ? 'Paused' : 'Active';
    setCopiedStrategies((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );
    showToast(
      nextStatus === 'Paused'
        ? `Paused copying ${strat?.name ?? 'strategy'}.`
        : `Resumed live mirroring for ${strat?.name ?? 'strategy'}.`
    );
  };

  const handleStopCopy = (id: string) => {
    const target = copiedStrategies.find((c) => c.id === id);
    if (!target) return;
    const strat = strategyMap.get(target.strategyId);
    setCopiedStrategies((prev) => prev.filter((item) => item.id !== id));
    showToast(
      `Stopped copying ${strat?.name ?? 'strategy'}. ${formatDollar(
        target.allocatedAmount
      )} returned to Investor Account.`
    );
  };

  const handleCreateManagerStrategy = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = managerStrategyName.trim();
    if (!trimmed) {
      showToast('Enter a strategy name to submit your Strategy Manager application.');
      return;
    }
    showToast(`Strategy "${trimmed}" submitted for XM Manager review (${managerFeePct}% fee).`);
    setManagerStrategyName('');
  };

  return (
    <div className="w-full max-w-[1150px] mx-auto px-4 desktop:px-0 pt-[16px] pb-[40px]">
      {/* Page Title */}
      <h1 className="text-[22px] font-bold text-white leading-[28px] tracking-[-0.01em] mb-[10px]">
        Copy Trading
      </h1>

      {/* Underline Tab Strip (matches live XM exact tab underline width & blue indicator) */}
      <div className="mb-[18px]">
        <div
          role="tablist"
          aria-label="Copy Trading Sections"
          className="inline-flex items-center gap-6 border-b border-[#1d263a]"
        >
          {(
            [
              { id: 'strategies', label: 'Strategies' },
              { id: 'portfolio', label: 'Portfolio' },
              { id: 'manager', label: 'Manager Area' },
            ] as const
          ).map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-[10px] -mb-[1px] text-[14px] transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-white font-semibold border-b-2 border-[#2e90fa]'
                    : 'text-[#8e9bb0] hover:text-white font-medium border-b-2 border-transparent'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
          TAB 1: STRATEGIES (1:1 Pixel Clone of my.xm.com/copy-trading/strategies)
          ==================================================================== */}
      {activeTab === 'strategies' && (
        <>
          {/* Filter Toolbar */}
          <div
            ref={toolbarRef}
            className="flex items-center justify-between gap-3 mb-[20px] flex-wrap"
          >
            {/* Left Dropdowns: Featured v | All Assets v */}
            <div className="flex items-center gap-[10px] flex-wrap">
              {/* Sort Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === 'sort' ? null : 'sort'))
                  }
                  aria-expanded={openDropdown === 'sort'}
                  className="h-[40px] px-4 rounded-[10px] border border-[#2a344a] bg-[#101729] hover:border-[#3c4b69] text-white text-[13.5px] font-medium flex items-center gap-3 transition-colors"
                >
                  <span>{sortOption}</span>
                  <svg
                    viewBox="0 0 16 16"
                    className={`w-[14px] h-[14px] text-[#cbd5e1] transition-transform ${
                      openDropdown === 'sort' ? 'rotate-180' : ''
                    }`}
                    fill="none"
                  >
                    <path
                      d="M4 6L8 10L12 6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {openDropdown === 'sort' && (
                  <div className="absolute left-0 top-[46px] z-30 min-w-[185px] rounded-[12px] bg-[#161e31] border border-[#2a344a] shadow-2xl py-1.5">
                    {STRATEGY_SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setSortOption(opt);
                          setOpenDropdown(null);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-[13px] flex items-center justify-between transition-colors ${
                          sortOption === opt
                            ? 'text-white font-semibold bg-[#222d47]'
                            : 'text-[#cbd5e1] hover:bg-[#1e273d] hover:text-white'
                        }`}
                      >
                        <span>{opt}</span>
                        {sortOption === opt && (
                          <span className="w-[6px] h-[6px] rounded-full bg-[#2e90fa]" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Asset Filter Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === 'asset' ? null : 'asset'))
                  }
                  aria-expanded={openDropdown === 'asset'}
                  className="h-[40px] px-4 rounded-[10px] border border-[#2a344a] bg-[#101729] hover:border-[#3c4b69] text-white text-[13.5px] font-medium flex items-center gap-3 transition-colors"
                >
                  <span>{assetFilter}</span>
                  <svg
                    viewBox="0 0 16 16"
                    className={`w-[14px] h-[14px] text-[#cbd5e1] transition-transform ${
                      openDropdown === 'asset' ? 'rotate-180' : ''
                    }`}
                    fill="none"
                  >
                    <path
                      d="M4 6L8 10L12 6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                {openDropdown === 'asset' && (
                  <div className="absolute left-0 top-[46px] z-30 min-w-[170px] rounded-[12px] bg-[#161e31] border border-[#2a344a] shadow-2xl py-1.5">
                    {STRATEGY_ASSET_FILTERS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setAssetFilter(opt);
                          setOpenDropdown(null);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-[13px] flex items-center justify-between transition-colors ${
                          assetFilter === opt
                            ? 'text-white font-semibold bg-[#222d47]'
                            : 'text-[#cbd5e1] hover:bg-[#1e273d] hover:text-white'
                        }`}
                      >
                        <span>{opt}</span>
                        {assetFilter === opt && (
                          <span className="w-[6px] h-[6px] rounded-full bg-[#2e90fa]" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Icons: Sliders Filter + Expandable Search */}
            <div className="flex items-center gap-[14px]">
              {searchOpen && (
                <div className="relative flex items-center">
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search strategy or @handle..."
                    aria-label="Search strategies"
                    className="h-[38px] w-[200px] sm:w-[240px] rounded-[10px] border border-[#2e90fa] bg-[#131a2c] pl-3 pr-8 text-[13px] text-white placeholder-[#64758b] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 text-[#8e9bb0] hover:text-white text-[12px]"
                    >
                      ✕
                    </button>
                  )}
                </div>
              )}

              {/* Sliders Icon */}
              <button
                type="button"
                onClick={() => setFiltersOpen((v) => !v)}
                aria-label="Toggle strategy filters"
                title="Filter by Risk & Fee"
                className={`relative w-[34px] h-[34px] rounded-[8px] flex items-center justify-center transition-colors ${
                  filtersOpen || hasAdvancedFilter
                    ? 'bg-[#1c263d] text-[#2e90fa]'
                    : 'text-white hover:bg-[#1a2236]'
                }`}
              >
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <path
                    d="M3 6.5H12.5M15.5 6.5H17M3 13.5H5.5M8.5 13.5H17"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <circle cx="14" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.6" />
                  <circle cx="7" cy="13.5" r="2" stroke="currentColor" strokeWidth="1.6" />
                </svg>
                {hasAdvancedFilter && (
                  <span className="absolute top-[5px] right-[5px] w-[6px] h-[6px] rounded-full bg-[#2e90fa]" />
                )}
              </button>

              {/* Search Magnifying Glass Icon */}
              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => {
                    if (prev) setSearchQuery('');
                    return !prev;
                  });
                }}
                aria-label="Search strategies"
                title="Search strategies"
                className={`w-[34px] h-[34px] rounded-[8px] flex items-center justify-center transition-colors ${
                  searchOpen
                    ? 'bg-[#1c263d] text-[#2e90fa]'
                    : 'text-white hover:bg-[#1a2236]'
                }`}
              >
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <circle cx="9" cy="9" r="5.8" stroke="currentColor" strokeWidth="1.7" />
                  <path
                    d="M13.5 13.5L17 17"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Optional Advanced Filter Bar (toggled via Sliders icon) */}
          {filtersOpen && (
            <div className="mb-[20px] rounded-[14px] bg-[#161e31] border border-[#232d45] px-4 py-3 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-[#8e9bb0] font-medium">Risk Level:</span>
                  {(['All', 'Low Risk', 'Medium Risk', 'High Risk'] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setRiskFilter(level)}
                      className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors ${
                        riskFilter === level
                          ? 'bg-[#2e90fa] text-white'
                          : 'bg-[#101729] text-[#cbd5e1] border border-[#232d45] hover:border-[#364669]'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[12px] text-[#8e9bb0] font-medium">Max Fee:</span>
                  {[
                    { label: 'Any', val: 100 },
                    { label: '≤ 15%', val: 15 },
                    { label: '≤ 20%', val: 20 },
                    { label: '≤ 30%', val: 30 },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setMaxFeeFilter(opt.val)}
                      className={`px-2.5 py-1 rounded-full text-[12px] font-medium transition-colors ${
                        maxFeeFilter === opt.val
                          ? 'bg-[#2e90fa] text-white'
                          : 'bg-[#101729] text-[#cbd5e1] border border-[#232d45] hover:border-[#364669]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {hasAdvancedFilter && (
                <button
                  type="button"
                  onClick={() => {
                    setRiskFilter('All');
                    setMaxFeeFilter(100);
                  }}
                  className="text-[12px] font-semibold text-[#2e90fa] hover:underline"
                >
                  Reset
                </button>
              )}
            </div>
          )}

          {/* 3-Column Strategy Cards Grid */}
          {filteredStrategies.length === 0 ? (
            <div className="rounded-[18px] bg-[#161e31] border border-[#232d45] p-10 text-center flex flex-col items-center gap-3">
              <div className="text-[15px] font-semibold text-white">
                No strategies found
              </div>
              <p className="text-[13px] text-[#8e9bb0] m-0">
                Try adjusting your asset filter, risk filter, or search term.
              </p>
              <button
                type="button"
                onClick={() => {
                  setAssetFilter('All Assets');
                  setRiskFilter('All');
                  setMaxFeeFilter(100);
                  setSearchQuery('');
                }}
                className="mt-1 h-[36px] px-5 rounded-[10px] bg-[#2e90fa] hover:bg-[#1570ef] text-white text-[13px] font-semibold transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <section
              aria-label="Copy Trading Strategies"
              className="grid grid-cols-1 md:grid-cols-2 desktop:grid-cols-3 gap-[18px]"
            >
              {filteredStrategies.map((strategy) => (
                <article
                  key={strategy.id}
                  onClick={() => openStrategyDrawer(strategy)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openStrategyDrawer(strategy);
                    }
                  }}
                  className="rounded-[18px] bg-[#161e31] border border-[#232d45] p-[18px] hover:border-[#364669] cursor-pointer transition-colors flex flex-col text-left focus:outline-none focus:border-[#2e90fa]"
                >
                  {/* Row 1: 40x40 Circular Avatar + Name & @handle + Risk Pill */}
                  <div className="flex items-start justify-between gap-[10px] min-h-[44px]">
                    <div className="flex items-start gap-[12px] min-w-0 flex-1">
                      <StrategyAvatar variant={strategy.avatarVariant} size={40} />
                      <div className="min-w-0 flex-1">
                        <h2 className="text-[14px] font-bold text-white leading-[19px] m-0 break-words">
                          {strategy.name}
                        </h2>
                        <div className="text-[11.5px] text-[#8e9bb0] leading-[16px] mt-[2px] truncate">
                          {strategy.handle}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 px-2.5 py-1 rounded-md text-[11px] font-semibold leading-none whitespace-nowrap mt-[2px] ${getRiskPillClasses(
                        strategy.riskLevel
                      )}`}
                    >
                      {strategy.riskLevel}
                    </span>
                  </div>

                  {/* Row 2: Smooth Green Chart.js Equity Curve + Return 1M */}
                  <div className="my-4 flex items-center justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <ResponsiveEquitySparkline
                        data={strategy.equityCurve}
                        isPositive
                        height={46}
                      />
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[11px] text-[#8e9bb0] leading-[15px]">
                        Return 1M
                      </div>
                      <div className="text-[17px] font-bold text-[#17b26a] leading-[22px] tabular-nums mt-[2px]">
                        {strategy.return1M.toFixed(2)}%
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Own Funds | Min. Investment */}
                  <div className="grid grid-cols-2 gap-[10px] mb-[10px]">
                    <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3 py-2.5">
                      <div className="text-[11px] text-[#8e9bb0] leading-[15px]">
                        Own Funds
                      </div>
                      <div className="text-[15px] font-bold text-white leading-[21px] tabular-nums mt-[3px]">
                        {formatDollar(strategy.ownFunds)}
                      </div>
                    </div>
                    <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3 py-2.5">
                      <div className="text-[11px] text-[#8e9bb0] leading-[15px]">
                        Min. Investment
                      </div>
                      <div className="text-[15px] font-bold text-white leading-[21px] tabular-nums mt-[3px]">
                        {formatDollar(strategy.minInvestment)}
                      </div>
                    </div>
                  </div>

                  {/* Row 4: Invested */}
                  <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3 py-2.5 mb-[16px]">
                    <div className="text-[11px] text-[#8e9bb0] leading-[15px]">
                      Invested
                    </div>
                    <div className="text-[15px] font-bold text-white leading-[21px] tabular-nums mt-[3px]">
                      {formatDollar(strategy.invested)}
                    </div>
                  </div>

                  {/* Row 5: Fee | Investors | Drawdown */}
                  <div className="grid grid-cols-3 gap-2 text-left mt-auto">
                    <div>
                      <div className="text-[11px] text-[#8e9bb0] leading-[15px]">Fee</div>
                      <div className="text-[14px] font-bold text-white leading-[20px] tabular-nums mt-[2px]">
                        {strategy.fee}%
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#8e9bb0] leading-[15px]">
                        Investors
                      </div>
                      <div className="text-[14px] font-bold text-white leading-[20px] tabular-nums mt-[2px]">
                        {strategy.investors.toLocaleString('en-US')}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-[#8e9bb0] leading-[15px]">
                        Drawdown
                      </div>
                      <div className="text-[14px] font-bold text-white leading-[20px] tabular-nums mt-[2px]">
                        {strategy.drawdown}%
                      </div>
                    </div>
                  </div>

                  {/* Full-width Blue Copy CTA matching sec_083 */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openStrategyDrawer(strategy);
                    }}
                    className="mt-[16px] w-full h-[40px] rounded-[10px] bg-[#1e74f5] hover:bg-[#2e85ff] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                  >
                    Copy
                  </button>
                </article>
              ))}
            </section>
          )}
        </>
      )}

      {/* ====================================================================
          TAB 2: PORTFOLIO (Active Copied Strategies)
          ==================================================================== */}
      {activeTab === 'portfolio' && (
        <section aria-label="Copy Trading Portfolio" className="flex flex-col gap-[18px]">
          {/* Portfolio KPI Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[14px]">
            <div className="rounded-[18px] bg-[#161e31] border border-[#232d45] p-[18px]">
              <div className="text-[12px] text-[#8e9bb0]">Total Invested</div>
              <div className="text-[22px] font-bold text-white tabular-nums mt-1">
                ${totalInvested.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
              <div className="text-[11.5px] text-[#64758b] mt-1">
                Investor Account #{selectedAccount.id}
              </div>
            </div>

            <div className="rounded-[18px] bg-[#161e31] border border-[#232d45] p-[18px]">
              <div className="text-[12px] text-[#8e9bb0]">Floating P/L</div>
              <div
                className={`text-[22px] font-bold tabular-nums mt-1 ${
                  totalFloatingPnl >= 0 ? 'text-[#17b26a]' : 'text-[#f97066]'
                }`}
              >
                {totalFloatingPnl >= 0 ? '+' : '-'}$
                {Math.abs(totalFloatingPnl).toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                })}
              </div>
              <div className="text-[11.5px] text-[#47cd89] tabular-nums mt-1">
                {totalInvested > 0
                  ? `+${((totalFloatingPnl / totalInvested) * 100).toFixed(2)}% net return`
                  : '0.00% net return'}
              </div>
            </div>

            <div className="rounded-[18px] bg-[#161e31] border border-[#232d45] p-[18px]">
              <div className="text-[12px] text-[#8e9bb0]">Active Subscriptions</div>
              <div className="text-[22px] font-bold text-white tabular-nums mt-1">
                {copiedStrategies.filter((c) => c.status === 'Active').length} /{' '}
                {copiedStrategies.length}
              </div>
              <div className="text-[11.5px] text-[#64758b] mt-1">
                Live trade mirroring enabled
              </div>
            </div>
          </div>

          {copiedStrategies.length === 0 ? (
            <div className="rounded-[18px] bg-[#161e31] border border-[#232d45] p-10 text-center flex flex-col items-center gap-3">
              <h2 className="text-[16px] font-bold text-white m-0">
                No Active Copied Strategies
              </h2>
              <p className="text-[13px] text-[#8e9bb0] max-w-[380px] m-0">
                Select any Strategy Manager from the Strategies tab to invest and start mirroring trades automatically.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('strategies')}
                className="mt-1 h-[38px] px-5 rounded-[10px] bg-[#2e90fa] hover:bg-[#1570ef] text-white text-[13px] font-semibold transition-colors"
              >
                Explore Strategies
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-[14px]">
              {copiedStrategies.map((item) => {
                const strat = strategyMap.get(item.strategyId);
                if (!strat) return null;
                const isPaused = item.status === 'Paused';

                return (
                  <div
                    key={item.id}
                    className="rounded-[18px] bg-[#161e31] border border-[#232d45] p-[18px] flex flex-col gap-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <StrategyAvatar variant={strat.avatarVariant} size={40} />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[14.5px] font-bold text-white truncate">
                              {strat.name}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                                isPaused
                                  ? 'bg-[#452c14] text-[#f59e0b]'
                                  : 'bg-[#123828] text-[#47cd89]'
                              }`}
                            >
                              {item.status}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${getRiskPillClasses(
                                strat.riskLevel
                              )}`}
                            >
                              {strat.riskLevel}
                            </span>
                          </div>
                          <div className="text-[12px] text-[#8e9bb0] mt-0.5">
                            {strat.handle} · {item.copyMode} · Since {item.copiedSince}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => openStrategyDrawer(strat)}
                          className="h-[34px] px-3.5 rounded-[10px] bg-[#222d47] hover:bg-[#2c3a59] text-white text-[12.5px] font-semibold transition-colors"
                        >
                          + Add Funds
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTogglePause(item.id)}
                          className={`h-[34px] px-3.5 rounded-[10px] text-[12.5px] font-semibold transition-colors ${
                            isPaused
                              ? 'bg-[#2e90fa] hover:bg-[#1570ef] text-white'
                              : 'bg-[#131a2c] border border-[#2a344a] hover:border-[#3d4d6e] text-[#cbd5e1]'
                          }`}
                        >
                          {isPaused ? 'Resume' : 'Pause'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStopCopy(item.id)}
                          className="h-[34px] px-3.5 rounded-[10px] bg-[#451a22] hover:bg-[#5c212c] text-[#f97066] text-[12.5px] font-semibold transition-colors"
                        >
                          Stop
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-[10px]">
                      <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3 py-2.5">
                        <div className="text-[11px] text-[#8e9bb0]">Invested</div>
                        <div className="text-[15px] font-bold text-white tabular-nums mt-0.5">
                          ${item.allocatedAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </div>
                      </div>
                      <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3 py-2.5">
                        <div className="text-[11px] text-[#8e9bb0]">Floating P/L</div>
                        <div
                          className={`text-[15px] font-bold tabular-nums mt-0.5 ${
                            item.currentPnl >= 0 ? 'text-[#17b26a]' : 'text-[#f97066]'
                          }`}
                        >
                          {item.currentPnl >= 0 ? '+' : '-'}$
                          {Math.abs(item.currentPnl).toFixed(2)}
                        </div>
                      </div>
                      <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3 py-2.5">
                        <div className="text-[11px] text-[#8e9bb0]">Return</div>
                        <div className="text-[15px] font-bold text-[#17b26a] tabular-nums mt-0.5">
                          +{item.currentPnlPercent.toFixed(2)}%
                        </div>
                      </div>
                      <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3 py-2.5">
                        <div className="text-[11px] text-[#8e9bb0]">Stop-Loss</div>
                        <div className="text-[15px] font-bold text-[#f59e0b] tabular-nums mt-0.5">
                          -{item.stopLossPercent}%
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* ====================================================================
          TAB 3: MANAGER AREA
          ==================================================================== */}
      {activeTab === 'manager' && (
        <section
          aria-label="Strategy Manager Area"
          className="grid grid-cols-1 desktop:grid-cols-12 gap-[18px]"
        >
          <div className="desktop:col-span-7 rounded-[18px] bg-[#161e31] border border-[#232d45] p-6 flex flex-col gap-5">
            <div>
              <span className="inline-flex px-2.5 py-1 rounded-md bg-[#123828] text-[#47cd89] text-[11px] font-semibold mb-2">
                Earn Up To 50% Performance Fee
              </span>
              <h2 className="text-[18px] font-bold text-white m-0">
                Become an XM Strategy Manager
              </h2>
              <p className="text-[13px] text-[#8e9bb0] mt-1.5 mb-0 leading-[20px]">
                Share your trading strategies with thousands of global XM investors and earn
                automated performance fees on every profitable cycle.
              </p>
            </div>

            <form onSubmit={handleCreateManagerStrategy} className="flex flex-col gap-4">
              <div>
                <label className="block text-[12px] font-medium text-[#cbd5e1] mb-1.5">
                  Strategy Name
                </label>
                <input
                  type="text"
                  value={managerStrategyName}
                  onChange={(e) => setManagerStrategyName(e.target.value)}
                  placeholder="e.g. Alpha Gold Precision"
                  className="w-full h-[42px] rounded-[10px] bg-[#131a2c] border border-[#2a344a] px-3.5 text-[13.5px] text-white placeholder-[#64758b] focus:outline-none focus:border-[#2e90fa]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-medium text-[#cbd5e1] mb-1.5">
                    Performance Fee ({managerFeePct}%)
                  </label>
                  <input
                    type="range"
                    min={5}
                    max={50}
                    step={5}
                    value={managerFeePct}
                    onChange={(e) => setManagerFeePct(Number(e.target.value))}
                    className="w-full accent-[#2e90fa]"
                  />
                  <div className="flex justify-between text-[11px] text-[#64758b] mt-1">
                    <span>5%</span>
                    <span>25%</span>
                    <span>50%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-[12px] font-medium text-[#cbd5e1] mb-1.5">
                    Min. Investment (USD)
                  </label>
                  <input
                    type="number"
                    min={50}
                    step={50}
                    value={managerMinInv}
                    onChange={(e) => setManagerMinInv(e.target.value)}
                    className="w-full h-[42px] rounded-[10px] bg-[#131a2c] border border-[#2a344a] px-3.5 text-[13.5px] text-white tabular-nums focus:outline-none focus:border-[#2e90fa]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="h-[42px] px-6 rounded-[10px] bg-[#2e90fa] hover:bg-[#1570ef] text-white text-[13.5px] font-semibold transition-colors self-start"
              >
                Create Strategy
              </button>
            </form>
          </div>

          <div className="desktop:col-span-5 rounded-[18px] bg-[#161e31] border border-[#232d45] p-6 flex flex-col gap-4">
            <h3 className="text-[15px] font-bold text-white m-0">
              Manager Requirements
            </h3>
            <div className="flex flex-col gap-3">
              {[
                {
                  title: 'Verified XM Real Account',
                  desc: 'Complete KYC verification and maintain at least $500 in Own Funds.',
                  status: 'Required',
                },
                {
                  title: 'Transparent Risk Score',
                  desc: 'Automated risk classification (Low / Medium / High) updated daily.',
                  status: 'Auto-Tracked',
                },
                {
                  title: 'Monthly Performance Payouts',
                  desc: 'Fees are automatically credited to your Strategy Manager wallet.',
                  status: 'Instant',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[12px] bg-[#131a2c] border border-[#222c42] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-white">
                      {item.title}
                    </span>
                    <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded bg-[#222d47] text-[#94a3b8]">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#8e9bb0] mt-1 mb-0 leading-[17px]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          STRATEGY DETAIL & INVEST DRAWER / MODAL
          ==================================================================== */}
      {selectedStrategy && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex items-center justify-end"
          onClick={() => setSelectedStrategy(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Copy ${selectedStrategy.name}`}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] h-full bg-[#101729] border-l border-[#232d45] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="px-6 py-4 border-b border-[#1d263a] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <StrategyAvatar variant={selectedStrategy.avatarVariant} size={42} />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-[16px] font-bold text-white truncate m-0">
                      {selectedStrategy.name}
                    </h2>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10.5px] font-semibold shrink-0 ${getRiskPillClasses(
                        selectedStrategy.riskLevel
                      )}`}
                    >
                      {selectedStrategy.riskLevel}
                    </span>
                  </div>
                  <div className="text-[12px] text-[#8e9bb0] mt-0.5">
                    {selectedStrategy.handle} · {selectedStrategy.assetClass} ·{' '}
                    {selectedStrategy.activeDays}d track record
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStrategy(null)}
                aria-label="Close strategy drawer"
                className="w-[32px] h-[32px] rounded-lg hover:bg-[#1a2236] text-[#8e9bb0] hover:text-white flex items-center justify-center transition-colors shrink-0"
              >
                ✕
              </button>
            </div>

            {/* Drawer Scroll Body */}
            <div className="flex-1 overflow-y-auto xm-scroll-container px-6 py-5 flex flex-col gap-5">
              {/* Return + Curve */}
              <div className="rounded-[16px] bg-[#161e31] border border-[#232d45] p-4">
                <div className="flex items-baseline justify-between mb-3">
                  <div>
                    <div className="text-[11px] text-[#8e9bb0]">Return 1M</div>
                    <div className="text-[24px] font-bold text-[#17b26a] tabular-nums">
                      {selectedStrategy.return1M.toFixed(2)}%
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] text-[#8e9bb0]">All-Time Return</div>
                    <div className="text-[15px] font-bold text-white tabular-nums">
                      +{selectedStrategy.returnAllTime.toFixed(1)}%
                    </div>
                  </div>
                </div>
                <ResponsiveEquitySparkline
                  data={selectedStrategy.equityCurve}
                  isPositive
                  height={68}
                />
              </div>

              {/* Description & Primary Markets */}
              <div>
                <p className="text-[12.5px] text-[#cbd5e1] leading-[19px] m-0">
                  {selectedStrategy.description}
                </p>
                <div className="flex items-center gap-1.5 flex-wrap mt-3">
                  {selectedStrategy.primaryInstruments.map((sym) => (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => {
                        setSelectedStrategy(null);
                        navigate('markets', { symbol: sym });
                      }}
                      className="px-2.5 py-1 rounded-md bg-[#161e31] border border-[#232d45] hover:border-[#2e90fa] text-[11.5px] font-medium text-[#cbd5e1] hover:text-white transition-colors"
                    >
                      {sym} ↗
                    </button>
                  ))}
                </div>
              </div>

              {/* Strategy Metrics Grid */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: 'Own Funds', value: formatDollar(selectedStrategy.ownFunds) },
                  { label: 'Min. Invest', value: formatDollar(selectedStrategy.minInvestment) },
                  { label: 'Invested', value: formatDollar(selectedStrategy.invested) },
                  { label: 'Fee', value: `${selectedStrategy.fee}%` },
                  { label: 'Investors', value: selectedStrategy.investors.toLocaleString('en-US') },
                  { label: 'Drawdown', value: `${selectedStrategy.drawdown}%` },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3 py-2.5"
                  >
                    <div className="text-[10.5px] text-[#8e9bb0]">{m.label}</div>
                    <div className="text-[14px] font-bold text-white tabular-nums mt-0.5">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Investment Configuration */}
              <div className="rounded-[16px] bg-[#161e31] border border-[#232d45] p-4 flex flex-col gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="copy-invest-amount"
                      className="text-[12px] font-semibold text-white"
                    >
                      Investment Amount (USD)
                    </label>
                    <span className="text-[11px] text-[#8e9bb0] tabular-nums">
                      Min {formatDollar(selectedStrategy.minInvestment)}
                    </span>
                  </div>
                  <input
                    id="copy-invest-amount"
                    type="number"
                    min={selectedStrategy.minInvestment}
                    step={50}
                    value={investAmount}
                    onChange={(e) => setInvestAmount(e.target.value)}
                    className="w-full h-[42px] rounded-[10px] bg-[#101729] border border-[#2a344a] px-3.5 text-[15px] font-bold text-white tabular-nums focus:outline-none focus:border-[#2e90fa]"
                  />
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    {[1, 2, 5, 10].map((mult) => {
                      const val = selectedStrategy.minInvestment * mult;
                      return (
                        <button
                          key={mult}
                          type="button"
                          onClick={() => setInvestAmount(String(val))}
                          className={`px-2.5 py-1 rounded-md text-[11.5px] font-semibold tabular-nums transition-colors ${
                            Number(investAmount) === val
                              ? 'bg-[#2e90fa] text-white'
                              : 'bg-[#101729] border border-[#232d45] text-[#cbd5e1] hover:border-[#364669]'
                          }`}
                        >
                          {formatDollar(val)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Copy Mode */}
                <div>
                  <div className="text-[12px] font-semibold text-white mb-1.5">Copy Mode</div>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Proportional', 'Fixed Multiplier'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setCopyMode(m)}
                        className={`h-[36px] rounded-[10px] text-[12px] font-semibold transition-colors ${
                          copyMode === m
                            ? 'bg-[#2e90fa] text-white'
                            : 'bg-[#101729] border border-[#232d45] text-[#8e9bb0] hover:text-white'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stop-Loss Protection */}
                <div>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="font-semibold text-white">Stop-Loss Protection</span>
                    <span className="font-bold text-[#f59e0b] tabular-nums">
                      -{stopLossPct}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={50}
                    step={5}
                    value={stopLossPct}
                    onChange={(e) => setStopLossPct(Number(e.target.value))}
                    className="w-full accent-[#2e90fa]"
                  />
                  <div className="flex items-center justify-between text-[11px] text-[#8e9bb0] mt-1 tabular-nums">
                    <span>Protected Equity Floor</span>
                    <span className="text-white font-medium">
                      {formatDollar(Math.max(0, (Number(investAmount) || 0) * (1 - stopLossPct / 100)))}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer CTA */}
            <div className="px-6 py-4 border-t border-[#1d263a] bg-[#101729] flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedStrategy(null)}
                className="h-[42px] px-4 rounded-[10px] bg-[#161e31] border border-[#2a344a] hover:bg-[#1e2840] text-white text-[13px] font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmInvest}
                className="flex-1 h-[42px] rounded-[10px] bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[13.5px] font-semibold transition-colors"
              >
                Invest &amp; Copy Strategy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
