import React, { useRef, useState, useEffect, useCallback } from 'react';
import type { PageId } from '../types/navigation';
import {
  NavCopyTradingIcon,
  NavCompetitionsIcon,
  ReferFriendIcon,
  BonusesGiftIcon,
  CompetitionsArtwork,
  DepositBonusArtwork,
  UltraLowArtwork,
  ReferFriendPromoArtwork,
} from './Icons';

interface QuickActionsAndPromosProps {
  accountType?: 'Real' | 'Demo';
  onActionClick?: (label: string) => void;
  onNavigate?: (page: PageId) => void;
  onOpenMore?: () => void;
  onOpenFunding?: () => void;
}

const EndOfYearBonusArtwork: React.FC = () => (
  <svg viewBox="0 0 92 78" className="w-[88px] h-[74px] block" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="eoy-silver" x1="10" y1="8" x2="80" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="45%" stopColor="#d4dce8" />
        <stop offset="100%" stopColor="#6b7280" />
      </linearGradient>
      <linearGradient id="eoy-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fde047" />
        <stop offset="100%" stopColor="#b45309" />
      </linearGradient>
    </defs>
    {/* Subtle floating gold coins */}
    <ellipse cx="14" cy="54" rx="8" ry="5" transform="rotate(-18 14 54)" fill="url(#eoy-gold)" />
    <ellipse cx="14" cy="52" rx="8" ry="5" transform="rotate(-18 14 52)" fill="#facc15" />
    <ellipse cx="78" cy="58" rx="9" ry="5.5" transform="rotate(16 78 58)" fill="url(#eoy-gold)" />
    <ellipse cx="78" cy="56" rx="9" ry="5.5" transform="rotate(16 78 56)" fill="#fde047" />
    {/* 3D Metallic 100% */}
    <g transform="rotate(-12 46 39)">
      <text
        x="48"
        y="50"
        textAnchor="middle"
        fill="#0f172a"
        fillOpacity="0.45"
        fontSize="29"
        fontWeight="900"
        fontFamily="Poppins, sans-serif"
      >
        100%
      </text>
      <text
        x="46"
        y="48"
        textAnchor="middle"
        fill="url(#eoy-silver)"
        stroke="#ffffff"
        strokeWidth="0.6"
        fontSize="29"
        fontWeight="900"
        fontFamily="Poppins, sans-serif"
      >
        100%
      </text>
    </g>
    {/* Sparkle dots */}
    <circle cx="24" cy="18" r="2" fill="#fde047" />
    <circle cx="72" cy="16" r="1.6" fill="#e2e8f0" />
  </svg>
);

const FiftyBonusArtwork: React.FC = () => (
  <svg viewBox="0 0 84 80" className="w-[82px] h-[78px] block" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="coin-dark" x1="12" y1="14" x2="72" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#64748b" />
        <stop offset="50%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="ribbon-blue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
    </defs>
    {/* Stacked dark metallic coins matching sec_175 */}
    {[56, 46, 36, 26].map((cy, idx) => (
      <g key={cy}>
        <ellipse cx="44" cy={cy + 4} rx="24" ry="8.5" fill="#0b1220" />
        <rect x="20" y={cy} width="48" height="4.5" fill="url(#coin-dark)" />
        <ellipse
          cx="44"
          cy={cy}
          rx="24"
          ry="8.5"
          fill={idx === 3 ? '#475569' : '#334155'}
          stroke="#94a3b8"
          strokeOpacity="0.45"
          strokeWidth="0.8"
        />
      </g>
    ))}
    {/* Blue glossy gift ribbon wrapped around coin stack */}
    <rect x="40" y="21" width="8" height="44" rx="2" fill="url(#ribbon-blue)" />
    <path
      d="M21 43C29 49 59 49 67 43V49C59 55 29 55 21 49V43Z"
      fill="url(#ribbon-blue)"
    />
    {/* Top bow */}
    <ellipse cx="38" cy="20" rx="6" ry="3.5" transform="rotate(-18 38 20)" fill="#93c5fd" />
    <ellipse cx="50" cy="20" rx="6" ry="3.5" transform="rotate(18 50 20)" fill="#60a5fa" />
  </svg>
);

export const QuickActionsAndPromos: React.FC<QuickActionsAndPromosProps> = ({
  accountType = 'Real',
  onActionClick,
  onNavigate,
  onOpenMore,
  onOpenFunding,
}) => {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const syncCarouselArrows = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    syncCarouselArrows();
    window.addEventListener('resize', syncCarouselArrows);
    return () => window.removeEventListener('resize', syncCarouselArrows);
  }, [syncCarouselArrows, accountType]);

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  const handleSelect = (label: string, target: PageId | 'more' | 'funding') => {
    if (target === 'funding') {
      if (onOpenFunding) {
        onOpenFunding();
      } else if (onActionClick) {
        onActionClick(label);
      }
      return;
    }
    if (target === 'more') {
      if (onOpenMore) {
        onOpenMore();
      } else if (onActionClick) {
        onActionClick(label);
      }
      return;
    }
    if (onNavigate) {
      onNavigate(target);
    } else if (onActionClick) {
      onActionClick(label);
    }
  };

  // Unified 4 Quick Actions on BOTH Real & Demo matching sec_005 & sec_175
  const shortcuts: {
    id: string;
    targetPage: PageId | 'more' | 'funding';
    label: string;
    mobileLabel: string;
    icon: React.ReactNode;
    hasBadgeDot?: boolean;
  }[] = [
    {
      id: 'refer-a-friend',
      targetPage: 'more',
      label: 'Refer a Friend',
      mobileLabel: 'Refer a Fri...',
      icon: <ReferFriendIcon />,
      hasBadgeDot: accountType === 'Real',
    },
    {
      id: 'bonuses',
      targetPage: 'funding',
      label: 'Bonuses',
      mobileLabel: 'Bonuses',
      icon: <BonusesGiftIcon />,
    },
    {
      id: 'copy-trading',
      targetPage: 'copy-trading',
      label: 'Copy Trading',
      mobileLabel: 'Copy Trading',
      icon: <NavCopyTradingIcon size={24} />,
    },
    {
      id: 'competitions',
      targetPage: 'competitions',
      label: 'Competitions',
      mobileLabel: 'Competitions',
      icon: <NavCompetitionsIcon size={24} />,
    },
  ];

  const isReal = accountType === 'Real';

  return (
    <>
      {/* Quick Actions Bar — 664x132 rounded-[32px] container on desktop */}
      <section
        aria-label="Quick Actions"
        className="w-full desktop:h-[132px] desktop:rounded-[32px] desktop:bg-[#1a2134] desktop:px-[24px] desktop:py-[24px] grid grid-cols-4 gap-[8px] desktop:gap-[24px]"
      >
        {shortcuts.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelect(item.label, item.targetPage)}
            className="group flex flex-col items-center justify-center gap-[8px] h-[78px] desktop:h-[84px] focus:outline-none cursor-pointer"
          >
            <div className="relative w-[56px] h-[56px] rounded-full bg-[#20283a] desktop:bg-[#293144] group-hover:bg-[#323d56] flex items-center justify-center transition-colors text-white shrink-0">
              <div className="[&_path]:stroke-white [&_rect]:stroke-white [&_circle]:stroke-white">
                {item.icon}
              </div>
              {item.hasBadgeDot && (
                <span className="absolute top-[1px] right-[1px] w-[11px] h-[11px] rounded-full bg-[#2e90fa] ring-2 ring-[#101729] desktop:ring-[#1a2134]" />
              )}
            </div>
            <span className="hidden desktop:inline text-[14px] leading-[20px] font-medium text-white whitespace-nowrap">
              {item.label}
            </span>
            <span className="desktop:hidden inline text-[11px] leading-[14px] font-medium text-white whitespace-nowrap truncate max-w-full">
              {item.mobileLabel}
            </span>
          </button>
        ))}
      </section>

      {/* Featured Promo Carousel — matches sec_005 (Real) & sec_175 (Demo) */}
      <section aria-label="Featured Promotions" className="w-full relative group/promo">
        {canScrollPrev && (
          <button
            type="button"
            aria-label="Previous promotion"
            onClick={() => scrollCarousel(-1)}
            className="hidden desktop:flex absolute left-[10px] top-1/2 -translate-y-1/2 z-20 w-[32px] h-[32px] rounded-full bg-white/25 hover:bg-white/40 backdrop-blur-sm text-white items-center justify-center shadow-lg transition-all cursor-pointer"
          >
            <svg viewBox="0 0 16 16" className="w-[15px] h-[15px]" fill="none">
              <path
                d="M10 3.5L5.5 8L10 12.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}

        {canScrollNext && (
          <button
            type="button"
            aria-label="Next promotion"
            onClick={() => scrollCarousel(1)}
            className="hidden desktop:flex absolute right-[10px] top-1/2 -translate-y-1/2 z-20 w-[32px] h-[32px] rounded-full bg-white/25 hover:bg-white/40 backdrop-blur-sm text-white items-center justify-center shadow-lg transition-all cursor-pointer"
          >
            <svg viewBox="0 0 16 16" className="w-[15px] h-[15px]" fill="none">
              <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}

        <div
          ref={carouselRef}
          onScroll={syncCarouselArrows}
          className="-mx-[16px] px-[16px] desktop:mx-0 desktop:px-0 flex items-center gap-[16px] overflow-x-auto no-scrollbar scroll-smooth"
        >
          {/* Real Card 1: End-of-Year Deposit Bonus (sec_005) */}
          {isReal && (
            <button
              type="button"
              onClick={() => handleSelect('End-of-Year Deposit Bonus', 'funding')}
              className="w-[304px] h-[108px] shrink-0 rounded-[16px] overflow-hidden pl-[16px] pr-[6px] py-[14px] flex items-start justify-between text-left relative group transition-transform active:scale-[0.99] cursor-pointer"
              style={{
                background:
                  'radial-gradient(circle at 82% 52%, rgba(226, 232, 240, 0.22) 0%, rgba(24, 29, 39, 0) 58%), linear-gradient(102deg, #1b1f27 0%, #242934 56%, #2f3542 100%)',
              }}
            >
              <div className="flex flex-col justify-start gap-[6px] z-10 max-w-[196px]">
                <div className="text-[14px] font-semibold leading-[19px] text-white">
                  End-of-Year Deposit Bonus
                </div>
                <div className="text-[11.5px] leading-[15.5px] text-white/85 font-normal">
                  Claim your 100% Deposit Bonus up to $500 before 4 January
                </div>
              </div>
              <div className="absolute right-[4px] top-1/2 -translate-y-1/2 z-10 group-hover:scale-105 transition-transform duration-300 pointer-events-none">
                <EndOfYearBonusArtwork />
              </div>
            </button>
          )}

          {/* XM Competitions (Card 2 on Real, Card 1 on Demo) */}
          <button
            type="button"
            onClick={() => handleSelect('XM Competitions', 'competitions')}
            className="w-[304px] h-[108px] shrink-0 rounded-[16px] overflow-hidden pl-[16px] pr-[6px] py-[14px] flex items-start justify-between text-left relative group transition-transform active:scale-[0.99] cursor-pointer"
            style={{
              background:
                'radial-gradient(circle at 80% 48%, rgba(124, 58, 237, 0.52) 0%, rgba(17, 2, 71, 0) 56%), linear-gradient(68deg, #110247 0%, #1d085a 44%, #311278 76%, #4a1c9a 100%)',
            }}
          >
            <div className="flex flex-col justify-start gap-[10px] z-10 max-w-[196px]">
              <div className="text-[14px] font-semibold leading-[20px] text-white">
                XM Competitions
              </div>
              <div className="text-[11.5px] leading-[16px] text-white/90 font-normal">
                100 winners each week.
                <br />
                $25,000 guaranteed prize pool.
              </div>
            </div>
            <div className="absolute right-[4px] top-1/2 -translate-y-1/2 z-10 group-hover:scale-105 transition-transform duration-300 pointer-events-none">
              <CompetitionsArtwork />
            </div>
          </button>

          {/* Demo Card 2: Get a $50 Bonus (sec_175) */}
          {!isReal && (
            <button
              type="button"
              onClick={() => handleSelect('Get a $50 Bonus', 'funding')}
              className="w-[304px] h-[108px] shrink-0 rounded-[16px] overflow-hidden pl-[16px] pr-[6px] py-[14px] flex items-start justify-between text-left relative group transition-transform active:scale-[0.99] cursor-pointer"
              style={{
                background:
                  'radial-gradient(circle at 82% 50%, rgba(96, 165, 250, 0.55) 0%, rgba(11, 60, 156, 0) 58%), linear-gradient(102deg, #0b3c9c 0%, #155eef 52%, #2e90fa 100%)',
              }}
            >
              <div className="flex flex-col justify-start gap-[10px] z-10 max-w-[196px]">
                <div className="text-[14px] font-semibold leading-[20px] text-white">
                  Get a $50 Bonus
                </div>
                <div className="text-[11.5px] leading-[16px] text-white/95 font-normal">
                  Trade with our funds and
                  <br />
                  withdraw your profits
                </div>
              </div>
              <div className="absolute right-[8px] top-1/2 -translate-y-1/2 z-10 group-hover:scale-105 transition-transform duration-300 pointer-events-none">
                <FiftyBonusArtwork />
              </div>
            </button>
          )}

          {/* Get a 100% Deposit Bonus (Red peeking card) */}
          <button
            type="button"
            onClick={() => handleSelect('Get a 100% Deposit Bonus', 'funding')}
            className="w-[304px] h-[108px] shrink-0 rounded-[16px] overflow-hidden pl-[16px] pr-[6px] py-[14px] flex items-start justify-between text-left relative group transition-transform active:scale-[0.99] cursor-pointer"
            style={{
              background:
                'radial-gradient(circle at 82% 52%, rgba(255, 118, 92, 0.58) 0%, rgba(220, 24, 12, 0) 58%), linear-gradient(102deg, #dc1a0c 0%, #f12412 52%, #ff4d3d 100%)',
            }}
          >
            <div className="flex flex-col justify-start gap-[10px] z-10 max-w-[192px]">
              <div className="text-[14px] font-semibold leading-[20px] text-white">
                Get a 100% Deposit Bonus
              </div>
              <div className="text-[11.5px] leading-[16px] text-white/95 font-normal">
                Claim up to $100 in extra
                <br />
                trading capital
              </div>
            </div>
            <div className="absolute right-[4px] top-1/2 -translate-y-1/2 z-10 group-hover:scale-105 transition-transform duration-300 pointer-events-none">
              <DepositBonusArtwork />
            </div>
          </button>

          {/* Ultra Low Account */}
          <button
            type="button"
            onClick={() => handleSelect('Ultra Low Account', 'more')}
            className="w-[304px] h-[108px] shrink-0 rounded-[16px] overflow-hidden pl-[16px] pr-[8px] py-[14px] flex items-start justify-between text-left relative group transition-transform active:scale-[0.99] cursor-pointer"
            style={{
              background:
                'radial-gradient(circle at 84% 48%, rgba(244, 63, 206, 0.58) 0%, rgba(149, 27, 80, 0) 56%), linear-gradient(68deg, #911a4d 0%, #b52473 46%, #d62da2 78%, #ef34c8 100%)',
            }}
          >
            <div className="flex flex-col justify-start gap-[10px] z-10 max-w-[190px]">
              <div className="text-[14px] font-semibold leading-[20px] text-white">
                Ultra Low Account
              </div>
              <div className="text-[11.5px] leading-[16px] text-white/95 font-normal">
                Benefit from some of the
                <br />
                lowest trading costs on the..
              </div>
            </div>
            <div className="absolute right-[8px] top-1/2 -translate-y-1/2 z-10 group-hover:scale-105 transition-transform duration-300 pointer-events-none">
              <UltraLowArtwork />
            </div>
          </button>

          {/* Refer a Friend */}
          <button
            type="button"
            onClick={() => handleSelect('Refer a Friend', 'more')}
            className="w-[304px] h-[108px] shrink-0 rounded-[16px] overflow-hidden pl-[16px] pr-[8px] py-[14px] flex items-start justify-between text-left relative group transition-transform active:scale-[0.99] cursor-pointer"
            style={{
              background:
                'radial-gradient(circle at 84% 48%, rgba(83, 177, 253, 0.52) 0%, rgba(11, 60, 156, 0) 56%), linear-gradient(102deg, #0b3c9c 0%, #155eef 58%, #2e90fa 100%)',
            }}
          >
            <div className="flex flex-col justify-start gap-[10px] z-10 max-w-[190px]">
              <div className="text-[14px] font-semibold leading-[20px] text-white">
                Refer a Friend
              </div>
              <div className="text-[11.5px] leading-[16px] text-white/95 font-normal">
                Earn $80 for every
                <br />
                successful referral
              </div>
            </div>
            <div className="absolute right-[8px] top-1/2 -translate-y-1/2 z-10 group-hover:scale-105 transition-transform duration-300 pointer-events-none">
              <ReferFriendPromoArtwork />
            </div>
          </button>
        </div>
      </section>
    </>
  );
};
