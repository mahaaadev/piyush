import React, { useEffect, useRef, useState } from 'react';
import type { TradingAccount } from '../data/dashboardData';
import type { LeftDrawerId, PageId, RightDrawerId } from '../types/navigation';
import {
  XmLogoIcon,
  NavHomeIcon,
  NavMarketsIcon,
  NavTradeIcon,
  NavPortfolioIcon,
  NavCopyTradingIcon,
  NavCompetitionsIcon,
  NavMoreIcon,
  NavSupportIcon,
  HeaderBellIcon,
  HeaderWalletIcon,
  HeaderProfileIcon,
} from './Icons';

export type RailTabId =
  | 'home'
  | 'markets'
  | 'portfolio'
  | 'copy-trading'
  | 'competitions'
  | 'more';

export type MobileTabId = 'home' | 'markets' | 'trade' | 'portfolio' | 'more';

interface SidebarRailProps {
  activePage: PageId;
  leftDrawer: LeftDrawerId;
  onSelectTab: (tab: RailTabId) => void;
  onOpenSupport: () => void;
  hasOpenPositions?: boolean;
}

export const SidebarRail: React.FC<SidebarRailProps> = ({
  activePage,
  leftDrawer,
  onSelectTab,
  onOpenSupport,
  hasOpenPositions = true,
}) => {
  // Determine active rail icon: left drawer ('more'/'news') or 'traders-club' highlights 'more'
  const effectiveActive: RailTabId =
    leftDrawer === 'more' || leftDrawer === 'news'
      ? 'more'
      : activePage === 'traders-club'
        ? 'more'
        : activePage;

  const desktopTabs: {
    id: RailTabId;
    label: string;
    icon: (active: boolean) => React.ReactNode;
  }[] = [
    { id: 'home', label: 'Home', icon: (a) => <NavHomeIcon active={a} /> },
    { id: 'markets', label: 'Markets', icon: (a) => <NavMarketsIcon active={a} /> },
    {
      id: 'portfolio',
      label: 'Portfolio',
      icon: (a) => <NavPortfolioIcon active={a} hasDot={hasOpenPositions} />,
    },
    { id: 'copy-trading', label: 'Copy Trading', icon: (a) => <NavCopyTradingIcon active={a} /> },
    { id: 'competitions', label: 'Competitions', icon: (a) => <NavCompetitionsIcon active={a} /> },
    { id: 'more', label: 'More', icon: (a) => <NavMoreIcon active={a} /> },
  ];

  return (
    <aside
      aria-label="Primary Sidebar Navigation"
      className="hidden desktop:flex w-[81px] h-full shrink-0 bg-[#101729] border-r border-[#1d263a] flex-col items-center relative z-30 select-none"
    >
      {/* Top XM Logo — x=16, y=20 (48x28) */}
      <button
        type="button"
        onClick={() => onSelectTab('home')}
        aria-label="XM Home"
        className="mt-[20px] mb-[36px] w-[48px] h-[28px] flex items-center justify-center text-white hover:opacity-90 transition-opacity focus:outline-none cursor-pointer shrink-0"
      >
        <XmLogoIcon className="w-[48px] h-[28px] block" />
      </button>

      {/* 6 Primary Tabs: 40x40 each at 64px vertical pitch */}
      <nav role="tablist" className="flex flex-col items-center gap-[24px]">
        {desktopTabs.map((tab) => {
          const isActive = effectiveActive === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-label={tab.label}
              aria-selected={isActive}
              title={tab.label}
              onClick={() => onSelectTab(tab.id)}
              className="group relative w-[40px] h-[40px] rounded-full flex items-center justify-center transition-colors focus:outline-none cursor-pointer hover:bg-white/[0.04]"
            >
              {tab.icon(isActive)}
              <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-[56px] whitespace-nowrap rounded-[8px] bg-white px-[10px] py-[6px] text-[12px] font-semibold text-[#0f172a] shadow-xl z-50">
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Support Button — 40x40 at bottom 32px */}
      <div className="mt-auto mb-[32px]">
        <button
          type="button"
          aria-label="Support"
          title="LiveChat Support"
          onClick={onOpenSupport}
          className="group relative w-[40px] h-[40px] rounded-full bg-[#20283a] hover:bg-[#2a344c] flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
        >
          <NavSupportIcon />
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-[56px] whitespace-nowrap rounded-[8px] bg-white px-[10px] py-[6px] text-[12px] font-semibold text-[#0f172a] shadow-xl z-50">
            Support
          </span>
        </button>
      </div>
    </aside>
  );
};

interface HeaderAccountPillProps {
  accounts: TradingAccount[];
  selectedAccount: TradingAccount;
  onSelectAccount: (id: string) => void;
  masked?: boolean;
}

export const HeaderAccountPill: React.FC<HeaderAccountPillProps> = ({
  accounts,
  selectedAccount,
  onSelectAccount,
  masked = false,
}) => {
  const [open, setOpen] = useState(false);
  const pillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (pillRef.current && !pillRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const isDemo = selectedAccount.accountType === 'Demo';

  return (
    <div ref={pillRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Switch trading account"
        className="h-[38px] rounded-full bg-[#1a2134] hover:bg-[#212a40] border border-[#263047] pl-[8px] pr-[12px] inline-flex items-center gap-[8px] transition-colors cursor-pointer"
      >
        <span
          className={`px-[8px] py-[2px] rounded-full text-[11px] font-semibold leading-[16px] ${
            isDemo ? 'bg-[#523718] text-[#fdb022]' : 'bg-[#123828] text-[#47cd89]'
          }`}
        >
          {selectedAccount.accountType}
        </span>
        <span className="text-[13px] font-semibold text-white tabular-nums">
          {masked ? '••••••' : `${selectedAccount.equityInt}${selectedAccount.equityDec}`}
        </span>
        <span
          className={`text-[12.5px] font-semibold tabular-nums ${
            selectedAccount.pnlPositive ? 'text-[#17b26a]' : 'text-[#f04438]'
          }`}
        >
          {masked ? '••••' : selectedAccount.pnlDisplay}
        </span>
        <svg
          viewBox="0 0 16 16"
          className={`w-[14px] h-[14px] text-[#94a3b8] transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          fill="none"
        >
          <path
            d="M4 6L8 10L12 6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-[44px] w-[280px] rounded-[16px] bg-[#161f33] border border-[#2a3650] shadow-2xl p-1.5 z-50">
          {accounts.map((acc) => {
            const active = acc.id === selectedAccount.id;
            const accIsDemo = acc.accountType === 'Demo';
            return (
              <button
                key={acc.id}
                type="button"
                onClick={() => {
                  onSelectAccount(acc.id);
                  setOpen(false);
                }}
                className={`w-full px-3 py-2.5 rounded-[12px] flex items-center justify-between text-left transition-colors cursor-pointer ${
                  active ? 'bg-white/10' : 'hover:bg-white/5'
                }`}
              >
                <div className="min-w-0 pr-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                        accIsDemo ? 'bg-[#523718] text-[#fdb022]' : 'bg-[#123828] text-[#47cd89]'
                      }`}
                    >
                      {acc.accountType}
                    </span>
                    <span className="text-[12.5px] font-semibold text-white truncate">
                      #{acc.id}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#8e9bb0] truncate mt-0.5">{acc.platform}</div>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <div className="text-[12.5px] font-semibold text-white">
                    {acc.equityInt}
                    {acc.equityDec}
                  </div>
                  <div
                    className={`text-[11px] font-medium ${
                      acc.pnlPositive ? 'text-[#17b26a]' : 'text-[#f04438]'
                    }`}
                  >
                    {acc.pnlDisplay}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface TopHeaderProps {
  pageTitle: string;
  activePage: PageId;
  rightDrawer: RightDrawerId;
  unreadCount?: number;
  accounts: TradingAccount[];
  selectedAccount: TradingAccount;
  onSelectAccount: (id: string) => void;
  masked?: boolean;
  onInvestorAccountClick?: () => void;
  onHeaderAction: (action: 'notifications' | 'funding' | 'profile') => void;
  mobileOnly?: boolean;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  pageTitle,
  activePage,
  rightDrawer,
  unreadCount = 0,
  accounts,
  selectedAccount,
  onSelectAccount,
  masked = false,
  onInvestorAccountClick,
  onHeaderAction,
  mobileOnly = false,
}) => {
  const showDesktopBottomBorder =
    activePage === 'home' ||
    activePage === 'copy-trading' ||
    activePage === 'competitions' ||
    activePage === 'traders-club';

  return (
    <header
      className={`${
        mobileOnly ? 'flex desktop:hidden' : 'flex'
      } w-full h-[56px] desktop:h-[65px] shrink-0 bg-[#101729] ${
        showDesktopBottomBorder ? 'desktop:border-b desktop:border-[#1d263a]' : ''
      } items-center justify-between px-[16px] desktop:px-[28px] relative z-20`}
    >
      {/* Mobile Title (hidden on desktop >= 1025px) */}
      <h1 className="desktop:hidden text-[20px] leading-[24px] font-semibold tracking-[-0.01em] text-white truncate pr-3">
        {pageTitle}
      </h1>

      {/* Context-Sensitive Desktop Left Header Slot */}
      <div className="hidden desktop:flex items-center">
        {activePage === 'copy-trading' && (
          <button
            type="button"
            onClick={onInvestorAccountClick}
            className="h-[36px] px-[14px] rounded-[8px] border border-[#2a344a] hover:border-[#425274] bg-[#101729] hover:bg-[#182135] text-white text-[13px] font-medium inline-flex items-center gap-[8px] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 16 16" className="w-[14px] h-[14px]" fill="none">
              <path
                d="M8 3.25V12.75M3.25 8H12.75"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
            <span>Investor Account</span>
          </button>
        )}

        {activePage === 'traders-club' && (
          <HeaderAccountPill
            accounts={accounts}
            selectedAccount={selectedAccount}
            onSelectAccount={onSelectAccount}
            masked={masked}
          />
        )}
      </div>

      {/* Right-aligned 3 header icon buttons: 24x24, 16px mobile / 24px desktop gap */}
      <div className="flex items-center gap-[16px] desktop:gap-[24px] text-[#cbd5e1] shrink-0">
        <button
          type="button"
          id="notifications-button"
          aria-label="Notifications"
          data-has-unread-notifications={unreadCount > 0 ? 'true' : 'false'}
          onClick={() => onHeaderAction('notifications')}
          className={`relative w-[24px] h-[24px] flex items-center justify-center transition-colors cursor-pointer ${
            rightDrawer === 'notifications' ? 'text-[#45cb76]' : 'hover:text-white'
          }`}
        >
          <HeaderBellIcon />
          {unreadCount > 0 && (
            <span
              data-testid="unread-notifications-dot"
              aria-hidden="true"
              className="absolute -top-[1px] -right-[1px] w-[8px] h-[8px] rounded-full bg-[#f04438] ring-2 ring-[#101729]"
            />
          )}
        </button>
        <button
          type="button"
          aria-label="Wallet and Funding"
          onClick={() => onHeaderAction('funding')}
          className={`w-[24px] h-[24px] flex items-center justify-center transition-colors cursor-pointer ${
            rightDrawer === 'funding' ? 'text-[#45cb76]' : 'hover:text-white'
          }`}
        >
          <HeaderWalletIcon />
        </button>
        <button
          type="button"
          aria-label="Profile"
          onClick={() => onHeaderAction('profile')}
          className={`w-[24px] h-[24px] flex items-center justify-center transition-colors cursor-pointer ${
            rightDrawer === 'profile' ? 'text-[#45cb76]' : 'hover:text-white'
          }`}
        >
          <HeaderProfileIcon />
        </button>
      </div>
    </header>
  );
};

interface MobileBottomNavProps {
  activePage: PageId;
  leftDrawer: LeftDrawerId;
  onSelectTab: (tab: MobileTabId) => void;
  hasOpenPositions?: boolean;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activePage,
  leftDrawer,
  onSelectTab,
  hasOpenPositions = true,
}) => {
  const currentActive: MobileTabId =
    leftDrawer === 'more' || leftDrawer === 'news'
      ? 'more'
      : activePage === 'home' || activePage === 'markets' || activePage === 'portfolio'
        ? activePage
        : 'more';

  const mobileTabs: {
    id: MobileTabId;
    label: string;
    icon: (active: boolean) => React.ReactNode;
  }[] = [
    { id: 'home', label: 'Home', icon: (a) => <NavHomeIcon active={a} /> },
    { id: 'markets', label: 'Markets', icon: (a) => <NavMarketsIcon active={a} /> },
    { id: 'trade', label: 'Trade', icon: (a) => <NavTradeIcon active={a} /> },
    {
      id: 'portfolio',
      label: 'Portfolio',
      icon: (a) => <NavPortfolioIcon active={a} hasDot={hasOpenPositions} />,
    },
    { id: 'more', label: 'More', icon: (a) => <NavMoreIcon active={a} /> },
  ];

  return (
    <nav
      role="tablist"
      aria-label="Mobile Bottom Navigation"
      className="desktop:hidden w-full h-[65px] shrink-0 bg-[#101729] border-t border-[#1d263a] grid grid-cols-5 items-center z-30 select-none"
    >
      {mobileTabs.map((tab) => {
        const isActive = currentActive === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            aria-label={tab.label}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onSelectTab(tab.id)}
            className="flex flex-col items-center justify-center gap-[4px] h-full focus:outline-none cursor-pointer"
          >
            <div className="scale-[0.88]">{tab.icon(isActive)}</div>
            <span
              className={`text-[11px] leading-[14px] font-medium ${
                isActive ? 'text-white' : 'text-[#8e9bb0]'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
