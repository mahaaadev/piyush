import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAppState } from '../context/AppStateContext';
import { useLiveMarketFeed } from '../context/LiveMarketFeedContext';
import {
  WATCHLIST_CATEGORIES,
  formatDisplaySymbol,
  formatPrice,
  matchesWatchlistCategory,
  type WatchlistCategory,
} from '../data/marketsData';
import { MarketInstrumentIcon, TradingWorkspace } from '../components/TradingWorkspace';
import { MarketSearchModal } from '../components/MarketsToolPanels';

const CATEGORY_EMOJI: Record<string, string> = {
  Popular: '🔥',
  Forex: '💸',
  'Stocks CFDs': '📊',
  'Turbo Stocks': '⚡',
  'Equity Indices': '🌍',
  'Thematic Indices': '🧩',
  ETFs: '🧺',
  Commodities: '🛢️',
  Cryptocurrencies: '₿',
  'Top Gainers': '📈',
  'Top Losers': '📉',
  'My Watchlist': '⭐',
};

const WatchlistCategoryIcon: React.FC<{ category: string; size?: number }> = ({
  category,
  size = 20,
}) => {
  const emoji = CATEGORY_EMOJI[category];
  if (emoji === '₿') {
    return (
      <span
        style={{ width: size, height: size }}
        className="shrink-0 inline-flex items-center justify-center text-[15px] font-bold text-[#e2e8f0] leading-none"
      >
        ₿
      </span>
    );
  }
  if (emoji) {
    return (
      <span
        style={{ width: size, height: size, fontSize: Math.round(size * 0.85) }}
        className="shrink-0 inline-flex items-center justify-center leading-none select-none"
        aria-hidden="true"
      >
        {emoji}
      </span>
    );
  }
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} className="shrink-0 text-[#60a5fa]" fill="none">
      <rect x="3.5" y="4" width="13" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6.5 8H13.5M6.5 11.5H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
};

export const MarketsPage: React.FC = () => {
  const {
    selectedSymbol,
    setSelectedSymbol,
    selectedAccount,
    isSwitchingAccount,
    favorites,
    toggleFavorite,
    showToast,
  } = useAppState();
  const { instruments, getInstrument, tickDirections } = useLiveMarketFeed();

  const [category, setCategory] = useState<string>('Popular');
  const [customWatchlists, setCustomWatchlists] = useState<string[]>([]);
  const [creatingWatchlist, setCreatingWatchlist] = useState<boolean>(false);
  const [newWatchlistName, setNewWatchlistName] = useState<string>('');
  const [categoryOpen, setCategoryOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [watchlistCollapsed, setWatchlistCollapsed] = useState<boolean>(false);
  const [mobileView, setMobileView] = useState<'list' | 'chart'>('list');

  const categoryRef = useRef<HTMLDivElement | null>(null);
  const newWlInputRef = useRef<HTMLInputElement | null>(null);

  const activeInstrument = useMemo(
    () => getInstrument(selectedSymbol),
    [getInstrument, selectedSymbol]
  );

  useEffect(() => {
    if (creatingWatchlist) {
      newWlInputRef.current?.focus();
    }
  }, [creatingWatchlist]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) {
        setCategoryOpen(false);
        setCreatingWatchlist(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const filteredInstruments = useMemo(() => {
    const isBuiltIn = (WATCHLIST_CATEGORIES as readonly string[]).includes(category);
    if (isBuiltIn) {
      return instruments.filter((item) =>
        matchesWatchlistCategory(item, category as WatchlistCategory, favorites)
      );
    }
    return instruments.filter((item) => favorites.includes(item.symbol));
  }, [instruments, category, favorites]);

  const handleSelectInstrument = (symbol: string) => {
    setSelectedSymbol(symbol);
    setMobileView('chart');
  };

  const handleCreateWatchlist = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newWatchlistName.trim();
    if (!trimmed) return;
    if (!customWatchlists.includes(trimmed)) {
      setCustomWatchlists((prev) => [...prev, trimmed]);
    }
    setCategory(trimmed);
    setNewWatchlistName('');
    setCreatingWatchlist(false);
    setCategoryOpen(false);
    showToast(`Watchlist "${trimmed}" created`);
  };

  return (
    <div className="w-full h-full flex overflow-hidden bg-[#101729]">
      {/* === LEFT 319px WATCHLIST SIDEBAR (Exact live XM: 319px width, 76px header, 65px rows) === */}
      {!watchlistCollapsed && (
        <aside
          aria-label="Markets Watchlist"
          className={`${
            mobileView === 'list' ? 'flex' : 'hidden desktop:flex'
          } w-full desktop:w-[319px] h-full shrink-0 border-r border-[#1d263a] bg-[#101729] flex-col overflow-hidden select-none`}
        >
          {/* Top 76px Header (matches app-watchlists-header-desktop: 311x76) */}
          <div className="h-[76px] shrink-0 px-[16px] flex items-center justify-between gap-[8px] relative z-40">
            {/* Category Dropdown: 🔥 Popular v */}
            <div className="relative" ref={categoryRef}>
              <button
                type="button"
                aria-expanded={categoryOpen}
                onClick={() => {
                  setCategoryOpen((o) => !o);
                  setCreatingWatchlist(false);
                }}
                className="flex items-center gap-[10px] py-[4px] pr-[4px] rounded-[8px] hover:bg-white/[0.04] transition-colors cursor-pointer"
              >
                <WatchlistCategoryIcon category={category} size={20} />
                <span className="text-[16px] font-semibold leading-[24px] text-white truncate max-w-[156px]">
                  {category}
                </span>
                <svg
                  viewBox="0 0 16 16"
                  className={`w-[16px] h-[16px] text-[#94a3b8] transition-transform ${
                    categoryOpen ? 'rotate-180' : ''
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

              {categoryOpen && (
                <div
                  role="menu"
                  aria-label="Watchlist Categories"
                  className="absolute -left-[16px] top-[48px] w-[316px] rounded-[16px] bg-[#242d41] shadow-2xl overflow-hidden z-50"
                >
                  <div className="max-h-[624px] overflow-y-auto xm-scroll-container">
                    {[...WATCHLIST_CATEGORIES, ...customWatchlists].map((cat, idx) => {
                      const isSelected = category === cat;
                      return (
                        <div key={cat} className="relative">
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setCategory(cat);
                              setCategoryOpen(false);
                            }}
                            className={`w-full h-[48px] px-[16px] text-left text-[15px] leading-[22px] flex items-center gap-[12px] transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#313d56] text-white font-semibold'
                                : 'text-[#e2e8f0] hover:bg-white/[0.05] font-normal'
                            }`}
                          >
                            <WatchlistCategoryIcon category={cat} size={20} />
                            <span className="truncate">{cat}</span>
                          </button>
                          {idx < WATCHLIST_CATEGORIES.length + customWatchlists.length - 1 && (
                            <div className="ml-[48px] h-[1px] bg-white/[0.07]" />
                          )}
                        </div>
                      );
                    })}

                    <div className="h-[1px] bg-white/[0.08]" />

                    {/* + New Watchlist Action */}
                    {creatingWatchlist ? (
                      <form
                        onSubmit={handleCreateWatchlist}
                        className="p-[10px] bg-[#1a2338] flex items-center gap-[6px]"
                      >
                        <input
                          ref={newWlInputRef}
                          type="text"
                          value={newWatchlistName}
                          onChange={(e) => setNewWatchlistName(e.target.value)}
                          placeholder="Watchlist name..."
                          className="flex-1 h-[34px] rounded-[8px] bg-[#101729] border border-[#2e90fa] px-[10px] text-[13px] text-white placeholder-[#64758b] outline-none"
                        />
                        <button
                          type="submit"
                          className="h-[34px] px-[12px] rounded-[8px] bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[12px] font-semibold cursor-pointer"
                        >
                          Add
                        </button>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setCreatingWatchlist(true)}
                        className="w-full h-[48px] px-[16px] text-left text-[15px] font-medium text-white hover:bg-white/[0.05] flex items-center gap-[12px] transition-colors cursor-pointer"
                      >
                        <svg viewBox="0 0 20 20" className="w-[20px] h-[20px] text-[#cbd5e1] shrink-0" fill="none">
                          <path
                            d="M10 4.5V15.5M4.5 10H15.5"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span>New Watchlist</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Search + Close Icons (24x24 each, 16px gap) */}
            <div className="flex items-center gap-[16px] text-[#e2e8f0]">
              <button
                type="button"
                aria-label="Search watchlist"
                onClick={() => setSearchOpen(true)}
                className="w-[24px] h-[24px] rounded-full hover:bg-white/[0.06] flex items-center justify-center hover:text-white transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none">
                  <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M15.8 15.8L20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Collapse watchlist"
                onClick={() => setWatchlistCollapsed(true)}
                className="hidden desktop:flex w-[24px] h-[24px] rounded-full hover:bg-white/[0.06] items-center justify-center hover:text-white transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-[21px] h-[21px]" fill="none">
                  <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          {/* Scrollable Instrument Watchlist Rows (311px inner + 8px right scrollbar gutter, 65px row, inset hairline dividers) */}
          <div className="flex-1 overflow-y-auto xm-scroll-container pr-[2px]">
            {isSwitchingAccount ? (
              <div className="px-[16px] py-[6px] space-y-[10px]">
                {Array.from({ length: 11 }).map((_, idx) => (
                  <div key={idx} className="h-[55px] flex items-center justify-between gap-[12px] animate-pulse">
                    <div className="flex items-center gap-[12px] flex-1">
                      <div className="w-[32px] h-[32px] rounded-full bg-[#1a2338] shrink-0" />
                      <div className="flex-1 space-y-[7px]">
                        <div className="h-[13px] w-[86px] rounded bg-[#1a2338]" />
                        <div className="h-[11px] w-[112px] rounded bg-[#161e32]" />
                      </div>
                    </div>
                    <div className="space-y-[7px] flex flex-col items-end">
                      <div className="h-[13px] w-[62px] rounded bg-[#1a2338]" />
                      <div className="h-[11px] w-[42px] rounded bg-[#161e32]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredInstruments.length === 0 ? (
              <div className="px-[20px] py-[40px] text-center">
                <div className="text-[14px] font-semibold text-white">No instruments in {category}</div>
                <p className="text-[13px] text-[#64758b] mt-[6px]">
                  Add instruments using the search button or switch back to Popular.
                </p>
                <button
                  type="button"
                  onClick={() => setCategory('Popular')}
                  className="mt-[12px] px-[14px] py-[7px] rounded-full bg-white text-[#0f172a] text-[12px] font-semibold cursor-pointer"
                >
                  Show Popular
                </button>
              </div>
            ) : (
              filteredInstruments.map((item, idx) => {
                const isSelected = activeInstrument.id === item.id;
                const isPos = item.changePercent >= 0;
                const tickDir = tickDirections[item.id];
                const displaySym = formatDisplaySymbol(item.symbol, selectedAccount);

                const priceColor =
                  tickDir === 'up'
                    ? 'text-[#47cd89]'
                    : tickDir === 'down'
                      ? 'text-[#f97066]'
                      : 'text-white';
                const pctColor = isPos ? 'text-[#17b26a]' : 'text-[#f04438]';

                return (
                  <div key={item.id} className="relative">
                    <button
                      type="button"
                      onClick={() => handleSelectInstrument(item.symbol)}
                      className={`w-full h-[65px] px-[16px] flex items-center justify-between gap-[4px] text-left transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#1f283a]' : 'hover:bg-[#151e30]'
                      }`}
                    >
                      <div className="flex items-center gap-[12px] min-w-0 flex-1">
                        <MarketInstrumentIcon instrument={item} size={32} />
                        <div className="min-w-0 flex-1">
                          <div className="text-[16px] font-semibold text-white leading-[24px] truncate">
                            {displaySym}
                          </div>
                          <div className="text-[14px] font-normal text-[#64758b] leading-[20px] truncate">
                            {item.shortSubtitle ?? item.name}
                          </div>
                        </div>
                      </div>

                      <div className="text-right tabular-nums shrink-0 pl-[4px]">
                        <div
                          className={`text-[16px] font-semibold leading-[24px] transition-colors duration-200 ${priceColor}`}
                        >
                          {formatPrice(item.bid, item.decimals)}
                        </div>
                        <div className={`text-[14px] font-normal leading-[20px] ${pctColor}`}>
                          {item.changeLabel}
                        </div>
                      </div>
                    </button>
                    {/* Ionic text-aligned inset hairline divider starting under symbol text */}
                    {idx < filteredInstruments.length - 1 && !isSelected && (
                      <div className="ml-[60px] mr-[16px] h-[1px] bg-[#1b2438]" />
                    )}
                  </div>
                );
              })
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
          mobileBackLabel="Watchlist"
          onMobileBack={() => setMobileView('list')}
          leftPanelCollapsed={watchlistCollapsed}
          onExpandLeftPanel={() => setWatchlistCollapsed(false)}
          showOnboardingTour
        />
      </div>

      {/* === CENTERED MARKET SEARCH MODAL === */}
      {searchOpen && (
        <MarketSearchModal
          instruments={instruments}
          favorites={favorites}
          onToggleFavorite={(sym) => {
            const exists = favorites.includes(sym);
            const disp = formatDisplaySymbol(sym, selectedAccount);
            toggleFavorite(sym);
            showToast(
              exists ? `Removed ${disp} from My Watchlist` : `Added ${disp} to My Watchlist`
            );
          }}
          onSelectSymbol={handleSelectInstrument}
          onClose={() => setSearchOpen(false)}
          renderIcon={(inst, size) => <MarketInstrumentIcon instrument={inst} size={size} />}
        />
      )}
    </div>
  );
};
