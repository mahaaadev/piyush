import React from 'react';
import { ShieldCheckIcon } from './Icons';

interface VerificationBannerProps {
  variant: 'desktop' | 'mobile';
  onVerify: () => void;
}

export const VerificationBanner: React.FC<VerificationBannerProps> = ({ variant, onVerify }) => {
  if (variant === 'desktop') {
    return (
      <div className="hidden desktop:flex sticky top-0 z-20 w-full h-[56px] bg-[#fdb022] text-black items-center justify-center gap-[10px] px-[24px] shrink-0">
        <ShieldCheckIcon className="w-[24px] h-[24px] shrink-0 text-black" />
        <p className="text-[14px] font-semibold leading-[20px] text-black m-0">
          Complete your profile to unlock low spreads and reduced fees.
        </p>
        <button
          type="button"
          onClick={onVerify}
          className="ml-[4px] h-[32px] px-[12px] rounded-full bg-black text-[#fdb022] text-[12px] font-semibold leading-none inline-flex items-center justify-center hover:bg-neutral-900 transition-colors cursor-pointer shrink-0"
        >
          Verify Account
        </button>
      </div>
    );
  }

  /* Mobile (<1025px): sticky bottom directly above 65px tab bar, h=48px, 2-line wrap, no CTA pill */
  return (
    <button
      type="button"
      onClick={onVerify}
      className="desktop:hidden w-full h-[48px] bg-[#fdb022] text-black flex items-center gap-[10px] px-[16px] text-left shrink-0 z-20"
    >
      <ShieldCheckIcon className="w-[22px] h-[22px] shrink-0 text-black" />
      <span className="text-[12px] font-semibold leading-[16px] text-black">
        Complete your profile to unlock low spreads and reduced fees.
      </span>
    </button>
  );
};
