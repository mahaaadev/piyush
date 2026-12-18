import React, { useCallback, useEffect, useState } from 'react';
import { TOP_STORIES } from './data/dashboardData';
import { PAGE_TITLES } from './types/navigation';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { LiveMarketFeedProvider } from './context/LiveMarketFeedContext';
import {
  SidebarRail,
  TopHeader,
  MobileBottomNav,
  type MobileTabId,
  type RailTabId,
} from './components/AppShell';
import { AccountHeroRow } from './components/AccountHeroRow';
import { QuickActionsAndPromos } from './components/QuickActionsAndPromos';
import { PortfolioWidget } from './components/PortfolioWidget';
import { TradersClubWidget } from './components/TradersClubWidget';
import { MarketsOverviewWidget } from './components/MarketsOverviewWidget';
import { TopStoriesWidget } from './components/TopStoriesWidget';
import { DashboardModal, type ModalState } from './components/DashboardModal';

import { MarketsPage } from './pages/MarketsPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { CopyTradingPage } from './pages/CopyTradingPage';
import { CompetitionsPage } from './pages/CompetitionsPage';
import { TradersClubPage } from './pages/TradersClubPage';

import { MoreDrawer } from './components/drawers/MoreDrawer';
import { NewsDrawer } from './components/drawers/NewsDrawer';
import { NotificationsDrawer } from './components/drawers/NotificationsDrawer';
import { ProfileDrawer } from './components/drawers/ProfileDrawer';
import { FundingDrawer } from './components/drawers/FundingDrawer';
import { CreateAccountDrawer } from './components/drawers/CreateAccountDrawer';

interface AppShellContentProps {
  modal: ModalState;
  setModal: React.Dispatch<React.SetStateAction<ModalState>>;
}

const AppShellContent: React.FC<AppShellContentProps> = ({ modal, setModal }) => {
  const {
    activePage,
    navigate,
    leftDrawer,
    setLeftDrawer,
    toggleLeftDrawer,
    rightDrawer,
    setRightDrawer,
    toggleRightDrawer,
    selectedSymbol,
    accounts,
    selectedAccount,
    setSelectedAccountId,
    isSwitchingAccount,
    updateDemoBalance,
    masked,
    toggleMasked,
    positions,
    unreadCount,
    openSupport,
    showToast,
    toastMessage,
    dismissToast,
  } = useAppState();

  const isTerminalPage = activePage === 'markets' || activePage === 'portfolio';

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (modal) return;
      if (rightDrawer) {
        setRightDrawer(null);
      } else if (leftDrawer) {
        setLeftDrawer(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [leftDrawer, modal, rightDrawer, setLeftDrawer, setRightDrawer]);

  const handleRailSelect = useCallback(
    (tab: RailTabId) => {
      if (tab === 'more') {
        toggleLeftDrawer('more');
        return;
      }
      navigate(tab);
    },
    [navigate, toggleLeftDrawer]
  );

  const handleMobileSelect = useCallback(
    (tab: MobileTabId) => {
      if (tab === 'more') {
        toggleLeftDrawer('more');
        return;
      }
      if (tab === 'trade') {
        navigate('markets', { symbol: selectedSymbol });
        return;
      }
      navigate(tab);
    },
    [navigate, selectedSymbol, toggleLeftDrawer]
  );

  const renderPageContent = () => {
    switch (activePage) {
      case 'markets':
        return <MarketsPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'copy-trading':
        return <CopyTradingPage />;
      case 'competitions':
        return <CompetitionsPage />;
      case 'traders-club':
        return <TradersClubPage />;
      case 'home':
      default:
        return (
          /* Centered 664px Single-Column Dashboard Feed with Strict 24px Vertical Rhythm */
          <div className="w-full max-w-[664px] mx-auto px-[16px] desktop:px-0 pt-[16px] desktop:pt-[24px] pb-[28px] desktop:pb-[36px] flex flex-col gap-[24px]">
            <AccountHeroRow
              accounts={accounts}
              selectedAccount={selectedAccount}
              onSelectAccount={(acc) => setSelectedAccountId(acc.id)}
              isSwitchingAccount={isSwitchingAccount}
              masked={masked}
              onToggleMasked={toggleMasked}
              onCreateAccount={() => setRightDrawer('create-account')}
              onOpenModal={(kind) => {
                if (kind === 'deposit') {
                  setRightDrawer('funding');
                } else if (kind === 'open-account') {
                  setRightDrawer('create-account');
                } else if (kind === 'manage') {
                  setModal({ type: 'manage', account: selectedAccount });
                } else if (kind === 'set-balance') {
                  setModal({ type: 'set-balance', account: selectedAccount });
                }
              }}
            />

            <QuickActionsAndPromos
              accountType={selectedAccount.accountType}
              onNavigate={(page) => navigate(page)}
              onOpenMore={() => toggleLeftDrawer('more')}
              onOpenFunding={() => setRightDrawer('funding')}
            />

            <PortfolioWidget
              positions={positions}
              masked={masked}
              onOpenPortfolio={() => navigate('portfolio')}
              onTradeNow={() => navigate('markets')}
            />

            <TradersClubWidget onOpenClub={() => navigate('traders-club')} />

            <MarketsOverviewWidget
              onSelectInstrument={(item) => navigate('markets', { symbol: item.symbol })}
            />

            <TopStoriesWidget
              stories={TOP_STORIES}
              onOpenAiSummary={(story) => setModal({ type: 'ai-summary', story })}
              onSeeAll={() => toggleLeftDrawer('news')}
              onSelectSymbol={(symbol) => navigate('markets', { symbol })}
            />
          </div>
        );
    }
  };

  return (
    <div className="h-full w-full flex bg-[#101729] text-white overflow-hidden relative">
      {/* Desktop Left Navigation Rail (81px wide) */}
      <SidebarRail
        activePage={activePage}
        leftDrawer={leftDrawer}
        onSelectTab={handleRailSelect}
        onOpenSupport={openSupport}
        hasOpenPositions={positions.length > 0}
      />

      {/* Left 320px Push Drawer Slot (More / News — pushes main column right on desktop) */}
      {leftDrawer && (
        <div className="fixed inset-0 bottom-[65px] z-40 desktop:static desktop:inset-auto desktop:bottom-auto desktop:z-20 desktop:h-full desktop:shrink-0">
          {leftDrawer === 'more' && <MoreDrawer />}
          {leftDrawer === 'news' && <NewsDrawer />}
        </div>
      )}

      {/* Right Main Column */}
      <div className="flex-1 min-w-0 h-full flex flex-col overflow-hidden bg-[#101729]">
        {/* Context-Sensitive Top Header (mobileOnly on markets & portfolio where TradingWorkspace renders desktop 65px header) */}
        <TopHeader
          pageTitle={PAGE_TITLES[activePage]}
          activePage={activePage}
          rightDrawer={rightDrawer}
          unreadCount={unreadCount}
          accounts={accounts}
          selectedAccount={selectedAccount}
          onSelectAccount={setSelectedAccountId}
          masked={masked}
          mobileOnly={isTerminalPage}
          onInvestorAccountClick={() =>
            setModal({
              type: 'info',
              title: 'Create Investor Account',
              subtitle:
                'Open an XM Copy Trading Investor Account to follow verified Strategy Managers with automatic proportional execution and customizable stop-loss protection.',
            })
          }
          onHeaderAction={(action) => toggleRightDrawer(action)}
        />

        {/* Main Content Area: Full-bleed non-scrolling terminal for Markets/Portfolio, scrollable ion-content for others */}
        <main
          role="main"
          className={
            isTerminalPage
              ? 'flex-1 min-h-0 overflow-hidden relative'
              : 'flex-1 min-h-0 xm-scroll-container relative'
          }
        >
          {renderPageContent()}
        </main>

        {/* Mobile Bottom 5-Tab Navigation Bar (h=65px) */}
        <MobileBottomNav
          activePage={activePage}
          leftDrawer={leftDrawer}
          onSelectTab={handleMobileSelect}
          hasOpenPositions={positions.length > 0}
        />
      </div>

      {/* Right 375px Overlay Drawer Slot + Dark Scrim */}
      {rightDrawer && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setRightDrawer(null)}
            className="fixed inset-0 bg-black/45 z-40"
          />
          {rightDrawer === 'notifications' && <NotificationsDrawer />}
          {rightDrawer === 'profile' && <ProfileDrawer />}
          {rightDrawer === 'funding' && <FundingDrawer />}
          {rightDrawer === 'create-account' && <CreateAccountDrawer />}
        </>
      )}

      {/* Light/White Global XM Toast Notification Card (Matches sec_164 / sec_185, never occludes modals) */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-[16px] right-[20px] z-[95] max-w-[360px] rounded-[12px] bg-[#f1f5f9] border border-slate-200/80 shadow-2xl px-[14px] py-[12px] flex items-center gap-[10px] text-[13px] font-medium text-[#0f172a]"
        >
          <span className="w-[20px] h-[20px] rounded-[5px] border-[1.75px] border-[#17b26a] text-[#17b26a] flex items-center justify-center shrink-0">
            <svg viewBox="0 0 16 16" className="w-[12px] h-[12px]" fill="none">
              <path
                d="M3.5 8.5L6.5 11.5L12.5 5"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="flex-1 leading-[18px]">{toastMessage}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={dismissToast}
            className="text-slate-500 hover:text-slate-900 text-[14px] leading-none shrink-0 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Interactive Modal / Bottom Sheet */}
      <DashboardModal
        modal={modal}
        onClose={() => setModal(null)}
        onUpdateDemoBalance={(val) => {
          updateDemoBalance(val);
          showToast(`Demo balance updated to $${val.toLocaleString('en-US')}`);
        }}
      />
    </div>
  );
};

export function App() {
  const [modal, setModal] = useState<ModalState>(null);

  const handleOpenSupport = useCallback(() => {
    setModal({
      type: 'info',
      title: 'XM LiveChat Support',
      subtitle:
        '24/7 multilingual client support launcher (matches <livechat-widget> on my.xm.com). Our specialists are ready to help with trading, deposits, and verification.',
    });
  }, []);

  return (
    <LiveMarketFeedProvider>
      <AppStateProvider onOpenSupport={handleOpenSupport}>
        <AppShellContent modal={modal} setModal={setModal} />
      </AppStateProvider>
    </LiveMarketFeedProvider>
  );
}

export default App;
