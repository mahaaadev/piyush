import React, { useId, useMemo, useState } from 'react';
import { useAppState } from '../context/AppStateContext';
import { XmcCoinArtwork, TierMedalArtwork } from '../components/Icons';
import {
  LOYALTY_TIERS,
  XMC_REWARDS,
  type LoyaltyTier,
  type LoyaltyTierId,
  type XmcRewardItem,
} from '../data/accountHubData';

type TradersClubTab = 'home' | 'dashboard' | 'how-it-works' | 'redeem';

/* Crisp 14px circular ? tooltip icon matching step_134_shot_1_traders_club.png */
const QuestionCircleIcon: React.FC<{ className?: string }> = ({
  className = 'w-[14px] h-[14px]',
}) => (
  <svg viewBox="0 0 16 16" className={className} fill="none">
    <circle cx="8" cy="8" r="6.6" stroke="currentColor" strokeWidth="1.25" />
    <path
      d="M6.2 6.35C6.35 5.45 7.05 4.9 8.05 4.9C9.05 4.9 9.75 5.5 9.75 6.35C9.75 7.05 9.3 7.5 8.55 7.95C8.1 8.2 7.95 8.45 7.95 9"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    <circle cx="8" cy="11.15" r="0.75" fill="currentColor" />
  </svg>
);

/* Crisp 15px circular (i) info icon shown on Platinum & Elite journey cards */
const InfoDotIcon: React.FC<{ className?: string }> = ({ className = 'w-[15px] h-[15px]' }) => (
  <svg viewBox="0 0 16 16" className={className} fill="none">
    <circle cx="8" cy="8" r="6.6" stroke="currentColor" strokeWidth="1.15" />
    <path d="M8 7.3V11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="8" cy="5.1" r="0.75" fill="currentColor" />
  </svg>
);

/* Gold Rosette Medal Artwork (matching Bronze & Silver sculpted rosette geometry) */
const GoldMedalArtwork: React.FC<{ className?: string }> = ({
  className = 'w-[46px] h-[56px]',
}) => {
  const uid = useId();
  const rosettePath =
    'M40 5.5C44.5 5.5 47.5 9.2 51.5 10.6C55.5 12 60.4 10.8 63.6 14.1C66.8 17.4 66 22.3 68 26.2C70 30.1 74.2 32.8 74.2 37.5C74.2 42.2 70 44.9 68 48.8C66 52.7 66.8 57.6 63.6 60.9C60.4 64.2 55.5 63 51.5 64.4C47.5 65.8 44.5 69.5 40 69.5C35.5 69.5 32.5 65.8 28.5 64.4C24.5 63 19.6 64.2 16.4 60.9C13.2 57.6 14 52.7 12 48.8C10 44.9 5.8 42.2 5.8 37.5C5.8 32.8 10 30.1 12 26.2C14 22.3 13.2 17.4 16.4 14.1C19.6 10.8 24.5 12 28.5 10.6C32.5 9.2 35.5 5.5 40 5.5Z';

  return (
    <svg
      viewBox="0 0 80 100"
      className={`${className} shrink-0 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]`}
      fill="none"
    >
      <defs>
        <linearGradient id={`${uid}-g-crest`} x1="12" y1="8" x2="68" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="25%" stopColor="#f3e0b5" />
          <stop offset="55%" stopColor="#c9a86a" />
          <stop offset="82%" stopColor="#7c6334" />
          <stop offset="100%" stopColor="#e5cf9c" />
        </linearGradient>
        <radialGradient id={`${uid}-g-dish`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="52%" stopColor="#bfa065" />
          <stop offset="100%" stopColor="#5a451f" />
        </radialGradient>
        <linearGradient id={`${uid}-g-rib`} x1="20" y1="62" x2="58" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7a6232" />
          <stop offset="50%" stopColor="#d9be83" />
          <stop offset="100%" stopColor="#5e4921" />
        </linearGradient>
        <linearGradient id={`${uid}-g-star`} x1="24" y1="20" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="42%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
      </defs>
      <path d="M25 60L18.5 94.5L30.5 87.5L38 94L39.5 64Z" fill={`url(#${uid}-g-rib)`} stroke="#f3e0b5" strokeWidth="0.6" strokeOpacity="0.6" />
      <path d="M55 60L61.5 94.5L49.5 87.5L42 94L40.5 64Z" fill={`url(#${uid}-g-rib)`} stroke="#f3e0b5" strokeWidth="0.6" strokeOpacity="0.6" />
      <ellipse cx="40" cy="65" rx="18" ry="6" fill="#000000" opacity="0.35" />
      <path d={rosettePath} fill={`url(#${uid}-g-crest)`} stroke="#fef3c7" strokeOpacity="0.8" strokeWidth="1.2" />
      <circle cx="40" cy="37.5" r="22.5" fill={`url(#${uid}-g-dish)`} stroke="#fef3c7" strokeOpacity="0.7" strokeWidth="1.4" />
      <polygon
        points="40,18.5 45.4,30.2 58.2,31.6 48.6,40.3 51.3,53 40,46.4 28.7,53 31.4,40.3 21.8,31.6 34.6,30.2"
        fill={`url(#${uid}-g-star)`}
        stroke="#fef3c7"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <polygon points="40,18.5 40,37.5 34.6,30.2" fill="#64748b" opacity="0.45" />
    </svg>
  );
};

/* 3D Faceted Brilliant-Cut Diamond Artwork for Platinum (silver-blue) & Elite (obsidian charcoal) */
const TierDiamondArtwork: React.FC<{
  variant: 'platinum' | 'elite';
  className?: string;
}> = ({ variant, className = 'w-[48px] h-[44px]' }) => {
  const uid = useId();
  const isPlatinum = variant === 'platinum';

  return (
    <svg
      viewBox="0 0 64 56"
      className={`${className} shrink-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]`}
      fill="none"
    >
      <defs>
        <linearGradient id={`${uid}-top`} x1="16" y1="6" x2="48" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isPlatinum ? '#f8fafc' : '#cbd5e1'} />
          <stop offset="50%" stopColor={isPlatinum ? '#cbd5e1' : '#64748b'} />
          <stop offset="100%" stopColor={isPlatinum ? '#94a3b8' : '#334155'} />
        </linearGradient>
        <linearGradient id={`${uid}-left`} x1="6" y1="18" x2="32" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isPlatinum ? '#e2e8f0' : '#475569'} />
          <stop offset="100%" stopColor={isPlatinum ? '#64748b' : '#0f172a'} />
        </linearGradient>
        <linearGradient id={`${uid}-center`} x1="20" y1="20" x2="44" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isPlatinum ? '#94a3b8' : '#334155'} />
          <stop offset="55%" stopColor={isPlatinum ? '#475569' : '#1e293b'} />
          <stop offset="100%" stopColor={isPlatinum ? '#1e293b' : '#020617'} />
        </linearGradient>
        <linearGradient id={`${uid}-right`} x1="42" y1="18" x2="58" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isPlatinum ? '#cbd5e1' : '#64748b'} />
          <stop offset="100%" stopColor={isPlatinum ? '#334155' : '#090d16'} />
        </linearGradient>
      </defs>

      {/* Crown Table & Side Facets */}
      <polygon points="18,8 46,8 57,21 7,21" fill={`url(#${uid}-top)`} />
      <polygon points="18,8 25,21 7,21" fill={isPlatinum ? '#cbd5e1' : '#94a3b8'} opacity="0.8" />
      <polygon points="46,8 57,21 39,21" fill={isPlatinum ? '#64748b' : '#1e293b'} opacity="0.85" />
      <polygon points="18,8 46,8 39,21 25,21" fill={isPlatinum ? '#f1f5f9' : '#94a3b8'} opacity="0.92" />

      {/* Pavilion Lower Facets */}
      <polygon points="7,21 25,21 32,51" fill={`url(#${uid}-left)`} />
      <polygon points="25,21 39,21 32,51" fill={`url(#${uid}-center)`} />
      <polygon points="39,21 57,21 32,51" fill={`url(#${uid}-right)`} />

      {/* Crisp Specular Bevel Edges */}
      <path
        d="M18 8H46L57 21L32 51L7 21L18 8Z"
        stroke={isPlatinum ? '#e2e8f0' : '#94a3b8'}
        strokeOpacity={isPlatinum ? '0.65' : '0.45'}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M7 21H57M18 8L25 21L32 51L39 21L46 8"
        stroke="#ffffff"
        strokeOpacity={isPlatinum ? '0.35' : '0.22'}
        strokeWidth="0.75"
      />
    </svg>
  );
};

const JourneyTierArtwork: React.FC<{ tierId: LoyaltyTierId; size?: 'sm' | 'md' }> = ({
  tierId,
  size = 'md',
}) => {
  const medalClass = size === 'sm' ? 'w-[38px] h-[46px]' : 'w-[44px] h-[54px]';
  const diamondClass = size === 'sm' ? 'w-[40px] h-[36px]' : 'w-[46px] h-[42px]';

  if (tierId === 'bronze') return <TierMedalArtwork tier="bronze" className={medalClass} />;
  if (tierId === 'silver') return <TierMedalArtwork tier="silver" className={medalClass} />;
  if (tierId === 'gold') return <GoldMedalArtwork className={medalClass} />;
  if (tierId === 'platinum') return <TierDiamondArtwork variant="platinum" className={diamondClass} />;
  return <TierDiamondArtwork variant="elite" className={diamondClass} />;
};

export const TradersClubPage: React.FC = () => {
  const { navigate, selectedAccount, showToast } = useAppState();
  const [activeTab, setActiveTab] = useState<TradersClubTab>('home');
  const [inspectedTierId, setInspectedTierId] = useState<LoyaltyTierId | null>(null);
  const [dashboardTierId, setDashboardTierId] = useState<LoyaltyTierId>('bronze');
  const [rewardFilter, setRewardFilter] = useState<'All' | XmcRewardItem['category']>('All');
  const [previewRewardId, setPreviewRewardId] = useState<string | null>(null);
  const [calcLots, setCalcLots] = useState<number>(25);
  const [activeTooltip, setActiveTooltip] = useState<'balance' | 'current' | 'target' | null>(null);

  const xmcBalance = 0;
  const currentVolume = 0;
  const targetVolume = 1_000_000;

  const inspectedTier: LoyaltyTier | null = useMemo(
    () => (inspectedTierId ? LOYALTY_TIERS.find((t) => t.id === inspectedTierId) ?? null : null),
    [inspectedTierId]
  );

  const dashboardTier = useMemo(
    () => LOYALTY_TIERS.find((t) => t.id === dashboardTierId) ?? LOYALTY_TIERS[0],
    [dashboardTierId]
  );

  const filteredRewards = useMemo(
    () =>
      rewardFilter === 'All'
        ? XMC_REWARDS
        : XMC_REWARDS.filter((item) => item.category === rewardFilter),
    [rewardFilter]
  );

  const estimatedXmc = calcLots * dashboardTier.xmcPerLot;
  const estimatedCash = (estimatedXmc / 3).toFixed(2);
  const estimatedCredit = (estimatedXmc / 1.5).toFixed(2);

  const handleRedeem = (reward: XmcRewardItem) => {
    if (xmcBalance < reward.xmcCost) {
      showToast(
        `You need ${reward.xmcCost} XMC to redeem ${reward.title}. Trade on a Real account to earn XMC.`
      );
      return;
    }
    showToast(`${reward.title} redeemed for ${reward.xmcCost} XMC!`);
  };

  const tabs: { id: TradersClubTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'redeem', label: 'Redeem Now' },
  ];

  return (
    <div className="w-full max-w-[960px] mx-auto px-[16px] desktop:px-0 pt-[16px] pb-[48px]">
      {/* Page Heading */}
      <h1 className="text-[22px] font-bold leading-[30px] tracking-[-0.015em] text-white m-0">
        XM Traders Club
      </h1>

      {/* 4 Underline Tabs (exact live XM my.xm.com Traders Club strip) */}
      <div
        role="tablist"
        aria-label="XM Traders Club navigation"
        className="mt-[12px] inline-flex items-center gap-[22px] border-b border-[#1d263a] overflow-x-auto no-scrollbar max-w-full"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 pb-[10px] text-[13px] transition-colors cursor-pointer border-b-2 -mb-[1px] ${
                active
                  ? 'text-white font-semibold border-[#2e90fa]'
                  : 'text-[#8e9bb0] hover:text-white font-medium border-transparent'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ===================================================================
          TAB 1: HOME (1:1 Pixel Match to step_134_shot_1_traders_club.png)
         =================================================================== */}
      {activeTab === 'home' && (
        <div className="mt-[20px]">
          {/* Intro Copy */}
          <h2 className="text-[15px] font-semibold leading-[22px] text-white m-0">
            The more you trade, the more you earn
          </h2>
          <p className="mt-[10px] mb-0 text-[13px] leading-[20px] text-[#cbd5e1] max-w-[770px]">
            Welcome to XM Traders Club! Earn XM Coins (XMC) with every trade and redeem them for
            withdrawable cash, trading bonuses, or exclusive Marketplace rewards.
          </p>

          {/* 2-Column Hero Row */}
          <div className="mt-[20px] grid grid-cols-1 desktop:grid-cols-12 gap-[16px]">
            {/* Left Balance Card (desktop:col-span-4, #364154) */}
            <div className="desktop:col-span-4 rounded-[24px] bg-[#364154] p-[22px] flex flex-col justify-between min-h-[246px] relative">
              <div>
                <XmcCoinArtwork />

                <div className="mt-[14px]">
                  <div className="flex items-center gap-[5px] relative">
                    <span className="text-[12.5px] font-normal text-[#cbd5e1] leading-[18px]">
                      Balance
                    </span>
                    <button
                      type="button"
                      aria-label="About XMC Balance"
                      onClick={() =>
                        setActiveTooltip((prev) => (prev === 'balance' ? null : 'balance'))
                      }
                      className="text-[#cbd5e1]/80 hover:text-white transition-colors cursor-pointer"
                    >
                      <QuestionCircleIcon />
                    </button>
                    {activeTooltip === 'balance' && (
                      <div className="absolute left-0 top-[22px] z-30 w-[220px] rounded-[10px] bg-[#101729] border border-[#2a3650] px-[10px] py-[8px] text-[11px] leading-[16px] text-[#cbd5e1] shadow-xl">
                        XM Coins (XMC) accumulate automatically on closed qualifying Real account
                        trades.
                      </div>
                    )}
                  </div>

                  <div className="mt-[4px] flex items-baseline gap-[6px]">
                    <span className="text-[28px] font-bold text-white leading-none tabular-nums">
                      {xmcBalance}
                    </span>
                    <span className="text-[12.5px] font-medium text-[#cbd5e1]">XMC</span>
                  </div>
                </div>
              </div>

              <div className="mt-[16px]">
                <div className="text-[11.5px] text-[#94a3b8] mb-[10px]">
                  Redeem for cash or bonus
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('redeem')}
                  className="w-full h-[42px] rounded-[10px] bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
                >
                  Redeem Now
                </button>
              </div>
            </div>

            {/* Right Warm Metallic Bronze Hero Card (desktop:col-span-8) */}
            <div
              className="desktop:col-span-8 rounded-[24px] p-[24px] desktop:px-[28px] desktop:py-[24px] relative overflow-hidden flex items-center justify-between gap-[16px] min-h-[246px]"
              style={{
                background:
                  'radial-gradient(circle at 82% 50%, rgba(212, 152, 114, 0.24) 0%, rgba(153, 101, 71, 0) 54%), linear-gradient(125deg, #3c2b21 0%, #6d4732 45%, #996547 100%)',
              }}
            >
              {/* Left Status + Bronze->Silver Progress Column */}
              <div className="flex-1 min-w-0 max-w-[385px] flex flex-col justify-between self-stretch z-10">
                <div>
                  <div className="text-[12.5px] text-[#e5d5cb] leading-[18px]">Your Status in</div>
                  <div className="text-[13.5px] font-semibold text-white leading-[20px] mt-[1px]">
                    XM Traders Club
                  </div>
                  <div className="text-[30px] font-bold text-white leading-[36px] mt-[8px] tracking-[-0.015em]">
                    Bronze
                  </div>
                </div>

                {/* Progress Bar with Bronze -> Silver Medallions */}
                <div className="my-[16px] flex items-center">
                  <div className="relative z-10 -mr-[6px]">
                    <TierMedalArtwork tier="bronze" className="w-[28px] h-[34px]" />
                  </div>
                  <div className="flex-1 h-[7px] rounded-full bg-[#2a1d17]/55 overflow-hidden relative">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: '0%',
                        background: 'linear-gradient(90deg, #dea485 0%, #a6b6ca 100%)',
                      }}
                    />
                  </div>
                  <div className="relative z-10 -ml-[6px]">
                    <TierMedalArtwork tier="silver" className="w-[28px] h-[34px]" />
                  </div>
                </div>

                {/* Current vs Target Trading Volume */}
                <div className="flex items-end justify-between gap-[12px]">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveTooltip((prev) => (prev === 'current' ? null : 'current'))
                      }
                      className="flex items-center gap-[5px] text-[11px] text-[#e5d5cb]/85 hover:text-white transition-colors cursor-pointer"
                    >
                      <QuestionCircleIcon className="w-[13px] h-[13px] shrink-0" />
                      <span>Current Trading Volume</span>
                    </button>
                    {activeTooltip === 'current' && (
                      <div className="absolute left-0 bottom-[46px] z-30 w-[210px] rounded-[10px] bg-[#101729] border border-[#2a3650] px-[10px] py-[8px] text-[11px] leading-[15px] text-[#cbd5e1] shadow-xl">
                        Rolling 90-day qualifying USD notional volume across your Real accounts.
                      </div>
                    )}
                    <div className="text-[16px] font-bold text-white leading-[22px] mt-[4px] tabular-nums">
                      ${currentVolume.toLocaleString('en-US')}
                    </div>
                  </div>

                  <div className="text-right relative">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveTooltip((prev) => (prev === 'target' ? null : 'target'))
                      }
                      className="flex items-center justify-end gap-[5px] text-[11px] text-[#e5d5cb]/85 hover:text-white transition-colors cursor-pointer ml-auto"
                    >
                      <span>Target Trading Volume</span>
                      <QuestionCircleIcon className="w-[13px] h-[13px] shrink-0" />
                    </button>
                    {activeTooltip === 'target' && (
                      <div className="absolute right-0 bottom-[46px] z-30 w-[210px] rounded-[10px] bg-[#101729] border border-[#2a3650] px-[10px] py-[8px] text-[11px] leading-[15px] text-[#cbd5e1] shadow-xl text-left">
                        Reach $1,000,000 in notional volume to unlock Silver tier (+30% XMC earn
                        rate).
                      </div>
                    )}
                    <div className="text-[16px] font-bold text-white leading-[22px] mt-[4px] tabular-nums">
                      ${targetVolume.toLocaleString('en-US')}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Huge 3D Bronze Medal */}
              <div className="shrink-0 z-10 hidden sm:flex items-center justify-center pr-[4px]">
                <TierMedalArtwork
                  tier="bronze"
                  className="w-[140px] h-[165px] drop-shadow-[0_14px_24px_rgba(0,0,0,0.45)]"
                />
              </div>
            </div>
          </div>

          {/* Your XM Traders Club Journey Card */}
          <section
            aria-label="Your XM Traders Club Journey"
            className="mt-[18px] rounded-[24px] bg-[#161e31] p-[22px] desktop:p-[24px]"
          >
            <div className="flex items-center justify-between gap-[12px]">
              <h3 className="text-[14.5px] font-semibold text-white m-0">
                Your XM Traders Club Journey
              </h3>
              <button
                type="button"
                onClick={() => setActiveTab('how-it-works')}
                className="h-[36px] px-[16px] rounded-[8px] bg-[#253048] hover:bg-[#313f5e] text-white text-[12.5px] font-semibold transition-colors cursor-pointer shrink-0"
              >
                How It Works
              </button>
            </div>

            {/* Desktop 5 Connected Tier Cards with Horizontal Connector Bars */}
            <div className="hidden sm:flex items-center mt-[20px]">
              {LOYALTY_TIERS.map((tier, idx) => {
                const isBronzeActive = tier.id === 'bronze';
                const isInspected = inspectedTierId === tier.id;
                const isDiamond = tier.iconStyle === 'diamond';

                return (
                  <React.Fragment key={tier.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setInspectedTierId((prev) => (prev === tier.id ? null : tier.id))
                      }
                      className={`relative flex-1 min-w-0 h-[152px] rounded-[18px] px-[10px] py-[16px] flex flex-col items-center justify-center transition-all cursor-pointer ${
                        isBronzeActive
                          ? 'bg-[#1d2538] border-2 border-[#dea485]'
                          : isInspected
                            ? 'bg-[#222c44] border-2 border-[#2e90fa]'
                            : 'bg-[#1d2538] border border-transparent hover:bg-[#232d45] hover:border-[#344260]'
                      }`}
                    >
                      {tier.hasInfoDot && (
                        <span
                          className="absolute top-[11px] right-[11px] text-[#64758b]"
                          title={`${tier.name} Tier Requirements`}
                        >
                          <InfoDotIcon />
                        </span>
                      )}

                      <div className="h-[56px] flex items-center justify-center">
                        <JourneyTierArtwork tierId={tier.id} />
                      </div>

                      <span
                        className={`mt-[8px] text-[14px] font-semibold leading-[20px] ${
                          isBronzeActive ? 'text-white' : 'text-[#8e9bb0]'
                        } ${
                          isDiamond
                            ? 'underline decoration-[#64758b]/60 underline-offset-[4px]'
                            : ''
                        }`}
                      >
                        {tier.name}
                      </span>

                      {tier.shortVolumeLabel ? (
                        <span className="mt-[3px] text-[11px] font-medium text-[#64758b] tabular-nums">
                          {tier.shortVolumeLabel}
                        </span>
                      ) : (
                        <span className="mt-[3px] h-[16px]" aria-hidden="true" />
                      )}
                    </button>

                    {idx < LOYALTY_TIERS.length - 1 && (
                      <div
                        className="w-[24px] desktop:w-[44px] h-[5px] rounded-full bg-[#36435a] shrink-0 mx-[4px]"
                        aria-hidden="true"
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Mobile 2-Col Fallback Grid */}
            <div className="sm:hidden grid grid-cols-2 gap-[10px] mt-[16px]">
              {LOYALTY_TIERS.map((tier) => {
                const isBronzeActive = tier.id === 'bronze';
                const isInspected = inspectedTierId === tier.id;
                return (
                  <button
                    key={`mob-${tier.id}`}
                    type="button"
                    onClick={() =>
                      setInspectedTierId((prev) => (prev === tier.id ? null : tier.id))
                    }
                    className={`relative h-[132px] rounded-[16px] p-[12px] flex flex-col items-center justify-center transition-all cursor-pointer ${
                      isBronzeActive
                        ? 'bg-[#1d2538] border-2 border-[#dea485]'
                        : isInspected
                          ? 'bg-[#222c44] border-2 border-[#2e90fa]'
                          : 'bg-[#1d2538] border border-white/[0.04]'
                    }`}
                  >
                    {tier.hasInfoDot && (
                      <span className="absolute top-[9px] right-[9px] text-[#64758b]">
                        <InfoDotIcon className="w-[14px] h-[14px]" />
                      </span>
                    )}
                    <JourneyTierArtwork tierId={tier.id} size="sm" />
                    <span
                      className={`mt-[6px] text-[13.5px] font-semibold ${
                        isBronzeActive ? 'text-white' : 'text-[#8e9bb0]'
                      }`}
                    >
                      {tier.name}
                    </span>
                    {tier.shortVolumeLabel && (
                      <span className="text-[11px] text-[#64758b] tabular-nums">
                        {tier.shortVolumeLabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* On-demand Tier Details Strip (only appears when user clicks a tier card) */}
            {inspectedTier && (
              <div className="mt-[16px] rounded-[16px] bg-[#101729] border border-[#26324d] p-[16px] flex flex-col gap-[12px]">
                <div className="flex flex-wrap items-center justify-between gap-[10px]">
                  <div className="flex items-center gap-[10px]">
                    <span className="text-[15px] font-bold text-white">
                      {inspectedTier.name} Tier
                    </span>
                    <span
                      className="px-[9px] py-[2px] rounded-full text-[11px] font-semibold"
                      style={{
                        backgroundColor: inspectedTier.badgeBg,
                        color: inspectedTier.badgeText,
                      }}
                    >
                      {inspectedTier.xmcPerLot} XMC / lot · {inspectedTier.boostLabel}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setInspectedTierId(null)}
                    className="text-[12px] text-[#94a3b8] hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                </div>
                <p className="text-[12.5px] text-[#94a3b8] m-0">{inspectedTier.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[8px]">
                  {inspectedTier.perks.map((perk) => (
                    <div
                      key={perk.label}
                      className="flex items-center gap-[8px] text-[12px] text-[#e2e8f0] bg-[#161e31] rounded-[10px] px-[10px] py-[8px]"
                    >
                      <span className="w-[6px] h-[6px] rounded-full bg-[#47cd89] shrink-0" />
                      <span>{perk.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Bottom 2-Column History Cards */}
          <div className="mt-[18px] grid grid-cols-1 desktop:grid-cols-2 gap-[16px]">
            {/* XMC History */}
            <div className="rounded-[20px] bg-[#161e31] p-[20px] flex flex-col justify-between min-h-[154px]">
              <div className="flex items-center justify-between gap-[12px]">
                <h3 className="text-[14.5px] font-semibold text-white m-0">XMC History</h3>
                <span className="text-[12px] text-[#8e9bb0]">Last 7 days</span>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center py-[22px] text-center">
                <p className="text-[12.5px] text-[#8e9bb0] m-0">
                  No XMC earned in the last 7 days.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('markets')}
                  className="mt-[10px] text-[12px] font-semibold text-[#2e90fa] hover:text-[#53b1fd] cursor-pointer"
                >
                  Explore Markets to earn XMC →
                </button>
              </div>
            </div>

            {/* Transaction History */}
            <div className="rounded-[20px] bg-[#161e31] p-[20px] flex flex-col justify-between min-h-[154px]">
              <div className="flex items-center justify-between gap-[12px]">
                <h3 className="text-[14.5px] font-semibold text-white m-0">Transaction History</h3>
                <span className="text-[12px] text-[#8e9bb0]">Last 7 days</span>
              </div>
              <div className="flex-1 flex flex-col items-center justify-center py-[22px] text-center">
                <p className="text-[12.5px] text-[#8e9bb0] m-0">
                  No XMC redemptions recorded in the last 7 days.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('redeem')}
                  className="mt-[10px] text-[12px] font-semibold text-[#2e90fa] hover:text-[#53b1fd] cursor-pointer"
                >
                  View Redeemable Rewards →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          TAB 2: DASHBOARD (Interactive XMC Earn Estimator + Account Status)
         =================================================================== */}
      {activeTab === 'dashboard' && (
        <div className="mt-[22px] flex flex-col gap-[18px]">
          {/* Active Account Status Bar */}
          <div className="rounded-[20px] bg-[#161e31] border border-[#232d45] p-[18px] flex flex-col sm:flex-row sm:items-center justify-between gap-[12px]">
            <div className="flex items-center gap-[10px] flex-wrap">
              <span
                className={`px-[10px] py-[3px] rounded-full text-[11.5px] font-semibold ${
                  selectedAccount.accountType === 'Real'
                    ? 'bg-[#17b26a]/20 text-[#47cd89]'
                    : 'bg-[#fdb022]/20 text-[#fdb022]'
                }`}
              >
                {selectedAccount.accountType}
              </span>
              <span className="text-[14px] font-semibold text-white">
                {selectedAccount.platform}
              </span>
              <span className="text-[13px] text-[#8e9bb0] tabular-nums">#{selectedAccount.id}</span>
            </div>
            <span className="text-[12.5px] text-[#94a3b8]">
              {selectedAccount.accountType === 'Real'
                ? 'Active for automatic XMC accumulation'
                : 'Switch to a Real account to accumulate XMC on closed trades'}
            </span>
          </div>

          {/* 3 KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[14px]">
            <div className="rounded-[20px] bg-[#161e31] p-[18px]">
              <div className="text-[12px] text-[#8e9bb0]">Current Tier</div>
              <div className="text-[22px] font-bold text-white mt-[4px]">Bronze</div>
              <div className="text-[12px] text-[#dea485] mt-[4px]">10 XMC per qualifying lot</div>
            </div>
            <div className="rounded-[20px] bg-[#161e31] p-[18px]">
              <div className="text-[12px] text-[#8e9bb0]">Available XMC</div>
              <div className="text-[22px] font-bold text-white mt-[4px] tabular-nums">0 XMC</div>
              <div className="text-[12px] text-[#94a3b8] mt-[4px]">Cash equiv: $0.00</div>
            </div>
            <div className="rounded-[20px] bg-[#161e31] p-[18px]">
              <div className="text-[12px] text-[#8e9bb0]">Volume to Silver</div>
              <div className="text-[22px] font-bold text-white mt-[4px] tabular-nums">
                $1,000,000
              </div>
              <div className="text-[12px] text-[#94a3b8] mt-[4px]">0% completed</div>
            </div>
          </div>

          {/* Interactive XMC Earn Estimator */}
          <div className="rounded-[22px] bg-[#161e31] border border-[#232d45] p-[22px] flex flex-col gap-[16px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[10px]">
              <div>
                <h3 className="text-[16px] font-semibold text-white m-0">XMC Earn Simulator</h3>
                <p className="text-[12.5px] text-[#94a3b8] mt-[3px] mb-0">
                  Preview how much XMC, cash, and bonus credit you earn across tiers
                </p>
              </div>
              <div className="flex items-center gap-[6px] flex-wrap">
                {LOYALTY_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setDashboardTierId(tier.id)}
                    className={`h-[30px] px-[12px] rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                      dashboardTierId === tier.id
                        ? 'bg-white text-[#0f172a]'
                        : 'bg-[#253048] text-[#cbd5e1] hover:text-white'
                    }`}
                  >
                    {tier.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-[16px] bg-[#101729] rounded-[16px] p-[16px] border border-[#1d263a]">
              <div className="flex-1 flex flex-col gap-[10px]">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-[#94a3b8]">Monthly Standard Lots</span>
                  <span className="text-white font-bold tabular-nums">{calcLots} lots</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={500}
                  value={calcLots}
                  onChange={(e) => setCalcLots(Number(e.target.value))}
                  aria-label="Estimated standard lots"
                  className="w-full accent-[#2e90fa] cursor-pointer"
                />
                <div className="flex items-center gap-[6px] flex-wrap">
                  {[5, 25, 100, 250].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCalcLots(preset)}
                      className={`h-[26px] px-[10px] rounded-full text-[11px] font-semibold cursor-pointer ${
                        calcLots === preset
                          ? 'bg-[#1570ef] text-white'
                          : 'bg-[#1a2236] text-[#94a3b8] hover:text-white'
                      }`}
                    >
                      {preset} lots
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-[12px] sm:border-l sm:border-[#1d263a] sm:pl-[18px] shrink-0">
                <div>
                  <div className="text-[11px] text-[#8e9bb0]">Projected XMC</div>
                  <div className="text-[18px] font-bold text-[#47cd89] tabular-nums mt-[2px]">
                    {estimatedXmc.toLocaleString('en-US')}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#8e9bb0]">Cash Value</div>
                  <div className="text-[18px] font-bold text-white tabular-nums mt-[2px]">
                    ${estimatedCash}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#8e9bb0]">Bonus Value</div>
                  <div className="text-[18px] font-bold text-[#53b1fd] tabular-nums mt-[2px]">
                    ${estimatedCredit}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          TAB 3: HOW IT WORKS (3-Step Program Guide + 5-Tier Comparison)
         =================================================================== */}
      {activeTab === 'how-it-works' && (
        <div className="mt-[22px] flex flex-col gap-[20px]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[14px]">
            {[
              {
                step: '01',
                title: 'Trade Qualifying Markets',
                body: 'Every round-turn lot closed on Forex, Gold, Silver, Crypto, and Indices automatically earns XM Coins (XMC).',
              },
              {
                step: '02',
                title: 'Unlock Higher Tiers',
                body: 'Progress from Bronze to Silver ($1M), Gold ($10M), Platinum ($50M), and Elite ($200M) for up to 2.5× XMC earn rates.',
              },
              {
                step: '03',
                title: 'Redeem Anytime',
                body: 'Convert your XMC into withdrawable cash, trading credit bonuses, Equinix VPS hosting, or Marketplace exclusives.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-[20px] bg-[#161e31] border border-[#232d45] p-[20px] flex flex-col gap-[8px]"
              >
                <span className="inline-flex w-[32px] h-[32px] rounded-[10px] bg-[#1570ef]/20 text-[#53b1fd] text-[13px] font-bold items-center justify-center">
                  {item.step}
                </span>
                <h3 className="text-[15px] font-semibold text-white m-0 mt-[4px]">{item.title}</h3>
                <p className="text-[12.5px] leading-[19px] text-[#94a3b8] m-0">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="rounded-[22px] bg-[#161e31] border border-[#232d45] overflow-hidden">
            <div className="px-[20px] py-[16px] border-b border-[#232d45] flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-white m-0">Tier Comparison</h3>
              <button
                type="button"
                onClick={() => navigate('markets')}
                className="h-[34px] px-[14px] rounded-[8px] bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[12px] font-semibold cursor-pointer"
              >
                Start Trading
              </button>
            </div>
            <div className="divide-y divide-[#1f2940]">
              {LOYALTY_TIERS.map((tier) => (
                <div
                  key={`cmp-${tier.id}`}
                  className="px-[20px] py-[14px] flex flex-col sm:flex-row sm:items-center justify-between gap-[12px]"
                >
                  <div className="flex items-center gap-[14px]">
                    <JourneyTierArtwork tierId={tier.id} size="sm" />
                    <div>
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[14.5px] font-bold text-white">{tier.name}</span>
                        <span className="text-[12px] text-[#8e9bb0] tabular-nums">
                          {tier.volumeLabel}
                        </span>
                      </div>
                      <p className="text-[12px] text-[#94a3b8] m-0 mt-[2px]">{tier.summary}</p>
                    </div>
                  </div>
                  <span
                    className="self-start sm:self-center shrink-0 px-[12px] py-[5px] rounded-full text-[12px] font-semibold tabular-nums"
                    style={{ backgroundColor: tier.badgeBg, color: tier.badgeText }}
                  >
                    {tier.xmcPerLot} XMC / lot
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          TAB 4: REDEEM NOW (Interactive Rewards Redemption Catalog)
         =================================================================== */}
      {activeTab === 'redeem' && (
        <div className="mt-[22px] flex flex-col gap-[18px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[12px]">
            <div className="flex items-center gap-[12px]">
              <XmcCoinArtwork />
              <div>
                <div className="text-[12px] text-[#94a3b8]">Available XMC Balance</div>
                <div className="text-[22px] font-bold text-white tabular-nums">0 XMC</div>
              </div>
            </div>

            <div className="flex items-center gap-[6px] flex-wrap">
              {(['All', 'Cash', 'Bonus', 'Perks', 'Tools'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setRewardFilter(cat)}
                  className={`h-[32px] px-[14px] rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                    rewardFilter === cat
                      ? 'bg-white text-[#0f172a]'
                      : 'bg-[#1a2236] text-[#94a3b8] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            {filteredRewards.map((reward) => {
              const isPreviewOpen = previewRewardId === reward.id;
              return (
                <div
                  key={reward.id}
                  className="rounded-[20px] bg-[#161e31] border border-[#232d45] p-[20px] flex flex-col justify-between gap-[14px]"
                >
                  <div className="flex flex-col gap-[8px]">
                    <div className="flex items-center justify-between gap-[8px]">
                      <span
                        className="px-[10px] py-[3px] rounded-full text-[11px] font-semibold"
                        style={{ backgroundColor: reward.badgeColor, color: reward.accent }}
                      >
                        {reward.category}
                      </span>
                      <span className="px-[10px] py-[3px] rounded-full bg-[#253048] text-white text-[12px] font-bold tabular-nums">
                        {reward.xmcCost} XMC
                      </span>
                    </div>

                    <h3 className="text-[16px] font-semibold text-white m-0 mt-[2px]">
                      {reward.title}
                    </h3>
                    <div className="text-[13px] font-semibold" style={{ color: reward.accent }}>
                      {reward.valueLabel}
                    </div>
                    <p className="text-[12.5px] leading-[19px] text-[#94a3b8] m-0">
                      {reward.description}
                    </p>
                    <div className="text-[11.5px] text-[#64758b] pt-[6px] border-t border-[#1f2940] flex items-center justify-between">
                      <span>{reward.conversionNote}</span>
                      <span className="text-[#cbd5e1] font-medium">{reward.minTier}</span>
                    </div>

                    {isPreviewOpen && (
                      <div className="rounded-[12px] bg-[#101729] border border-[#2e90fa]/30 p-[12px] text-[12px] flex flex-col gap-[5px]">
                        <div className="flex items-center justify-between">
                          <span className="text-[#94a3b8]">Required XMC</span>
                          <span className="text-white font-semibold tabular-nums">
                            {reward.xmcCost} XMC
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#94a3b8]">Shortfall</span>
                          <span className="text-[#fdb022] font-semibold tabular-nums">
                            {reward.xmcCost - xmcBalance} XMC needed
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-[10px]">
                    <button
                      type="button"
                      onClick={() => setPreviewRewardId(isPreviewOpen ? null : reward.id)}
                      className="flex-1 h-[38px] rounded-[10px] bg-[#253048] hover:bg-[#313f5e] text-white text-[12.5px] font-semibold cursor-pointer"
                    >
                      {isPreviewOpen ? 'Hide Details' : 'Details'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRedeem(reward)}
                      className="flex-1 h-[38px] rounded-[10px] bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[12.5px] font-semibold cursor-pointer"
                    >
                      Redeem
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
