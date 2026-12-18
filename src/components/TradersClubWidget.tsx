import React from 'react';
import { XmcCoinArtwork, TierMedalArtwork } from './Icons';

interface TradersClubWidgetProps {
  onOpenClub: () => void;
}

export const TradersClubWidget: React.FC<TradersClubWidgetProps> = ({ onOpenClub }) => {
  return (
    <section aria-label="XM Traders Club" className="w-full flex flex-col gap-[12px]">
      {/* Section Header */}
      <button
        type="button"
        onClick={onOpenClub}
        className="w-full h-[32px] flex items-center justify-between desktop:justify-start desktop:gap-[10px] text-left group cursor-pointer focus:outline-none"
      >
        <h2 className="text-[20px] font-semibold leading-[28px] text-white m-0">
          XM Traders Club
        </h2>
        <svg
          viewBox="0 0 16 16"
          className="w-[18px] h-[18px] desktop:w-[14px] desktop:h-[14px] text-white desktop:text-[#94a3b8] group-hover:text-white group-hover:translate-x-0.5 transition-all"
          fill="none"
        >
          <path
            d="M6 3.5L10.5 8L6 12.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Outer Card (664x250 -> total widget 294px) */}
      <div
        onClick={onOpenClub}
        className="w-full rounded-[24px] bg-[#1a2134] p-[20px] desktop:p-[24px] flex flex-col desktop:flex-row items-stretch gap-[20px] desktop:gap-[24px] cursor-pointer hover:bg-[#1e263c] transition-colors"
      >
        {/* Left Balance Sub-card: 264x202, #364154 (top-aligned matching step_26_shot_1.png) */}
        <div className="w-full desktop:w-[264px] h-[144px] desktop:h-[202px] shrink-0 rounded-[20px] bg-[#364154] p-[16px] flex flex-col justify-start">
          <XmcCoinArtwork />
          <div className="mt-[18px] flex flex-col gap-[3px]">
            <span className="text-[13px] text-[#94a3b8] font-normal leading-[18px]">Balance</span>
            <div className="flex items-baseline gap-[5px]">
              <span className="text-[22px] font-bold text-white leading-[26px] tabular-nums">
                0
              </span>
              <span className="text-[13px] font-medium text-[#cbd5e1] leading-[18px]">XMC</span>
            </div>
          </div>
        </div>

        {/* Right Tier Status & Volume Progress */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          {/* Top Status & Bronze Medal */}
          <div className="flex items-start justify-between gap-2">
            <div className="pt-[2px]">
              <div className="text-[13px] text-[#94a3b8] leading-[18px]">Your Status in</div>
              <div className="text-[14px] font-semibold text-white leading-[20px] mt-[2px]">
                XM Traders Club
              </div>
              <div className="text-[30px] font-bold text-white leading-[36px] mt-[12px] tracking-[-0.015em]">
                Bronze
              </div>
            </div>
            <TierMedalArtwork tier="bronze" className="w-[68px] h-[86px]" />
          </div>

          {/* Progress Bar with Bronze -> Silver Milestone Medallions (0% fill at $0) */}
          <div className="my-[10px] flex items-center">
            <div className="relative z-10 -mr-[6px]">
              <TierMedalArtwork tier="bronze" className="w-[26px] h-[30px]" />
            </div>
            <div className="flex-1 h-[8px] rounded-full bg-[#21293e] overflow-hidden relative">
              <div
                className="h-full rounded-full"
                style={{
                  width: '0%',
                  background: 'var(--progress-bar-color)',
                }}
              />
            </div>
            <div className="relative z-10 -ml-[6px]">
              <TierMedalArtwork tier="silver" className="w-[26px] h-[30px]" />
            </div>
          </div>

          {/* Current vs Target Trading Volume */}
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-[11.5px] text-[#8e9bb0] leading-[16px]">
                Current Trading Volume
              </div>
              <div className="text-[17px] font-bold text-white leading-[22px] mt-[2px] tabular-nums">
                $0
              </div>
            </div>
            <div className="text-right">
              <div className="text-[11.5px] text-[#8e9bb0] leading-[16px]">
                Target Trading Volume
              </div>
              <div className="text-[17px] font-bold text-white leading-[22px] mt-[2px] tabular-nums">
                $1,000,000
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
