import React, { useId } from 'react';
import type { InstrumentIconKey } from '../data/dashboardData';

/* Exact XM Logo SVG extracted verbatim from live DOM (viewBox="0 0 48 28") */
export const XmLogoIcon: React.FC<{ className?: string }> = ({ className = 'w-12 h-7' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 28" fill="none" className={className}>
    <path d="M41.8706 24H47.9975V6.28528L41.8706 14.1588V24Z" fill="currentColor" />
    <path
      d="M48.0001 4V4.56418L37.2019 18.3962L32.5158 12.4074V24H26.3889V4.00606L32.8406 4L37.1949 9.583L41.5407 4H47.9992H48.0001Z"
      fill="currentColor"
    />
    <path
      d="M26.389 4.00598H19.4649L15.1476 9.55437H15.1468L11.6856 14.0012L3.90625 23.9991H10.8304L15.1485 18.4507L19.3396 23.8372L19.4657 23.9991H26.3899L18.6106 14.0021L26.389 4.00598Z"
      fill="currentColor"
    />
    <path d="M0 4.00598V23.9991L7.7793 14.0021L0 4.00598Z" fill="#FF0000" />
    <path
      d="M10.8289 4.00598H3.90479L11.0311 13.103L14.4992 8.6631L10.8289 4.00598Z"
      fill="currentColor"
    />
  </svg>
);

/* --- Navigation Rail / Bottom Bar 30x30 Stroke Icons --- */
export const NavHomeIcon: React.FC<{ active?: boolean }> = ({ active }) => {
  const gradId = useId();
  const strokeColor = active ? `url(#${gradId})` : '#8e9bb0';
  return (
    <svg viewBox="0 0 30 30" className="w-[26px] h-[26px]" fill="none">
      <defs>
        <linearGradient id={gradId} x1="15" y1="4" x2="15" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#30b5a0" />
          <stop offset="100%" stopColor="#45cb76" />
        </linearGradient>
      </defs>
      <path
        d="M5.25 13.35L13.55 6.45C14.39 5.75 15.61 5.75 16.45 6.45L24.75 13.35C25.13 13.66 25.35 14.13 25.35 14.62V22.4C25.35 23.84 24.19 25 22.75 25H7.25C5.81 25 4.65 23.84 4.65 22.4V14.62C4.65 14.13 4.87 13.66 5.25 13.35Z"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 20.6H19"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const NavMarketsIcon: React.FC<{ active?: boolean }> = ({ active }) => {
  const gradId = useId();
  const strokeColor = active ? `url(#${gradId})` : '#8e9bb0';
  return (
    <svg viewBox="0 0 30 30" className="w-[26px] h-[26px]" fill="none">
      <defs>
        <linearGradient id={gradId} x1="15" y1="5" x2="15" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#30b5a0" />
          <stop offset="100%" stopColor="#45cb76" />
        </linearGradient>
      </defs>
      <rect
        x="5"
        y="6.25"
        width="20"
        height="17.5"
        rx="4"
        stroke={strokeColor}
        strokeWidth="2"
      />
      <path
        d="M9.2 18.2L13.1 13.4L16.4 16.1L20.8 11.4"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const NavTradeIcon: React.FC<{ active?: boolean }> = ({ active }) => {
  const gradId = useId();
  const strokeColor = active ? `url(#${gradId})` : '#8e9bb0';
  return (
    <svg viewBox="0 0 30 30" className="w-[26px] h-[26px]" fill="none">
      <defs>
        <linearGradient id={gradId} x1="15" y1="4" x2="15" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#30b5a0" />
          <stop offset="100%" stopColor="#45cb76" />
        </linearGradient>
      </defs>
      {/* Left candlestick */}
      <path d="M8.5 7.5V10.5M8.5 18.5V22.5" stroke={strokeColor} strokeWidth="1.9" strokeLinecap="round" />
      <rect x="6.75" y="10.5" width="3.5" height="8" rx="1.1" stroke={strokeColor} strokeWidth="1.8" />
      {/* Center candlestick */}
      <path d="M15 5.5V8.5M15 17.5V21" stroke={strokeColor} strokeWidth="1.9" strokeLinecap="round" />
      <rect x="13.25" y="8.5" width="3.5" height="9" rx="1.1" stroke={strokeColor} strokeWidth="1.8" />
      {/* Right candlestick */}
      <path d="M21.5 9.5V12.5M21.5 21V24.5" stroke={strokeColor} strokeWidth="1.9" strokeLinecap="round" />
      <rect x="19.75" y="12.5" width="3.5" height="8.5" rx="1.1" stroke={strokeColor} strokeWidth="1.8" />
    </svg>
  );
};

export const NavPortfolioIcon: React.FC<{ active?: boolean; hasDot?: boolean }> = ({
  active,
  hasDot = true,
}) => {
  const gradId = useId();
  const strokeColor = active ? `url(#${gradId})` : '#8e9bb0';
  return (
    <div className="relative flex items-center justify-center">
      <svg viewBox="0 0 30 30" className="w-[26px] h-[26px]" fill="none">
        <defs>
          <linearGradient id={gradId} x1="15" y1="5" x2="15" y2="25" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#30b5a0" />
            <stop offset="100%" stopColor="#45cb76" />
          </linearGradient>
        </defs>
        <rect
          x="4.75"
          y="9.75"
          width="20.5"
          height="14.5"
          rx="3.5"
          stroke={strokeColor}
          strokeWidth="2"
        />
        <path
          d="M11 9.75V7.9C11 6.75 11.9 5.85 13.05 5.85H16.95C18.1 5.85 19 6.75 19 7.9V9.75"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      {hasDot && (
        <span className="absolute -top-[1px] -right-[4px] w-[7px] h-[7px] rounded-full bg-[#e04f4f]" />
      )}
    </div>
  );
};

export const NavCopyTradingIcon: React.FC<{ active?: boolean; size?: number }> = ({
  active,
  size = 26,
}) => {
  const gradId = useId();
  const strokeColor = active ? `url(#${gradId})` : '#8e9bb0';
  return (
    <svg viewBox="0 0 30 30" width={size} height={size} fill="none">
      <defs>
        <linearGradient id={gradId} x1="15" y1="5" x2="15" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#30b5a0" />
          <stop offset="100%" stopColor="#45cb76" />
        </linearGradient>
      </defs>
      {/* Front solid rounded square */}
      <rect
        x="5.5"
        y="11"
        width="13"
        height="13"
        rx="3"
        stroke={strokeColor}
        strokeWidth="2"
      />
      {/* Back dashed overlapping rounded square */}
      <path
        d="M12 8.2V7.6C12 6.3 13.05 5.25 14.35 5.25H21.9C23.2 5.25 24.25 6.3 24.25 7.6V15.15C24.25 16.45 23.2 17.5 21.9 17.5H21.2"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="3.3 2.9"
      />
    </svg>
  );
};

export const NavCompetitionsIcon: React.FC<{ active?: boolean; size?: number }> = ({
  active,
  size = 26,
}) => {
  const gradId = useId();
  const strokeColor = active ? `url(#${gradId})` : '#8e9bb0';
  return (
    <svg viewBox="0 0 30 30" width={size} height={size} fill="none">
      <defs>
        <linearGradient id={gradId} x1="15" y1="5" x2="15" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#30b5a0" />
          <stop offset="100%" stopColor="#45cb76" />
        </linearGradient>
      </defs>
      {/* Trophy bowl */}
      <path
        d="M9.75 6.25H20.25V12.8C20.25 16.05 17.9 18.65 15 18.65C12.1 18.65 9.75 16.05 9.75 12.8V6.25Z"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Left & Right detached curved ear handles */}
      <path
        d="M7.3 8.4C5.95 8.55 5.35 9.5 5.65 11.15C5.95 12.65 6.9 13.6 8.15 13.95"
        stroke={strokeColor}
        strokeWidth="1.95"
        strokeLinecap="round"
      />
      <path
        d="M22.7 8.4C24.05 8.55 24.65 9.5 24.35 11.15C24.05 12.65 23.1 13.6 21.85 13.95"
        stroke={strokeColor}
        strokeWidth="1.95"
        strokeLinecap="round"
      />
      {/* Stem & pedestal base */}
      <path
        d="M15 18.65V23.25M10.75 23.75H19.25"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

export const NavMoreIcon: React.FC<{ active?: boolean }> = ({ active }) => {
  const gradId = useId();
  const strokeColor = active ? `url(#${gradId})` : '#8e9bb0';
  return (
    <svg viewBox="0 0 30 30" className="w-[26px] h-[26px]" fill="none">
      <defs>
        <linearGradient id={gradId} x1="15" y1="5" x2="15" y2="25" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#30b5a0" />
          <stop offset="100%" stopColor="#45cb76" />
        </linearGradient>
      </defs>
      {/* Top-left, bottom-left, bottom-right rounded squares */}
      <rect x="6" y="6.25" width="7.25" height="7.25" rx="2" stroke={strokeColor} strokeWidth="2" />
      <rect x="6" y="16.5" width="7.25" height="7.25" rx="2" stroke={strokeColor} strokeWidth="2" />
      <rect x="16.5" y="16.5" width="7.25" height="7.25" rx="2" stroke={strokeColor} strokeWidth="2" />
      {/* Top-right clean circle matching live XM More rail icon */}
      <circle cx="20.15" cy="9.9" r="3.6" stroke={strokeColor} strokeWidth="2" />
    </svg>
  );
};

export const NavSupportIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
    <path
      d="M5.2 12.6V11.6C5.2 7.8 8.24 4.75 12 4.75C15.76 4.75 18.8 7.8 18.8 11.6V12.6"
      stroke="#cbd5e1"
      strokeWidth="1.85"
      strokeLinecap="round"
    />
    <rect x="3.8" y="11.6" width="3.5" height="6.2" rx="1.75" fill="#cbd5e1" />
    <rect x="16.7" y="11.6" width="3.5" height="6.2" rx="1.75" fill="#cbd5e1" />
    <path
      d="M18.2 17.5C17.7 19.3 16.2 20.4 14.2 20.4H13.1"
      stroke="#cbd5e1"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <rect x="10.8" y="19.3" width="3" height="2.2" rx="1.1" fill="#cbd5e1" />
  </svg>
);

/* --- Top Header 24x24 Icons --- */
export const HeaderBellIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
    <path
      d="M12 3.25V4.6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M18.6 15.9C17.75 14.7 17.25 13.15 17.25 10.6C17.25 7.6 14.9 5.15 12 5.15C9.1 5.15 6.75 7.6 6.75 10.6C6.75 13.15 6.25 14.7 5.4 15.9C5.02 16.44 5.4 17.2 6.06 17.2H17.94C18.6 17.2 18.98 16.44 18.6 15.9Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.9 19.3C10.35 20.15 11.12 20.7 12 20.7C12.88 20.7 13.65 20.15 14.1 19.3"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

export const HeaderWalletIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
    <path
      d="M20.25 14.75V16.2C20.25 17.85 18.9 19.2 17.25 19.2H6.5C4.85 19.2 3.5 17.85 3.5 16.2V7.8C3.5 6.15 4.85 4.8 6.5 4.8H17.25C18.9 4.8 20.25 6.15 20.25 7.8V9.25"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20.75 9.75H16.2C15 9.75 14 10.75 14 12C14 13.25 15 14.25 16.2 14.25H20.75C21.15 14.25 21.45 13.95 21.45 13.55V10.45C21.45 10.05 21.15 9.75 20.75 9.75Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <circle cx="16.4" cy="12" r="0.95" fill="currentColor" />
  </svg>
);

export const HeaderProfileIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
    <circle cx="12" cy="12" r="9.1" stroke="currentColor" strokeWidth="1.75" />
    <circle cx="12" cy="9.25" r="2.85" stroke="currentColor" strokeWidth="1.75" />
    <path
      d="M6.35 18.85C7.6 16.35 9.65 15.1 12 15.1C14.35 15.1 16.4 16.35 17.65 18.85"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

/* --- Banner, Account & Quick Actions Icons --- */
export const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path
      d="M12 2.85L4.6 5.95C4.25 6.1 4 6.45 4 6.84V11.8C4 16.55 7.45 20.55 11.72 21.9C11.9 21.96 12.1 21.96 12.28 21.9C16.55 20.55 20 16.55 20 11.8V6.84C20 6.45 19.75 6.1 19.4 5.95L12 2.85Z"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    <path
      d="M8.85 12.1L10.95 14.2L15.35 9.8"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DiamondIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
    <path
      d="M6.4 4.5H17.6L21.2 9.6L12 20.2L2.8 9.6L6.4 4.5Z"
      stroke="#ffffff"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <path
      d="M2.8 9.6H21.2"
      stroke="#ffffff"
      strokeWidth="1.55"
      strokeLinecap="round"
    />
    <path
      d="M12 4.5L8.2 9.6L12 20.2L15.8 9.6L12 4.5Z"
      stroke="#ffffff"
      strokeWidth="1.55"
      strokeLinejoin="round"
    />
  </svg>
);

export const QuickStartIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
    {/* Stopwatch body */}
    <circle cx="13.7" cy="13.4" r="6.35" stroke="#ffffff" strokeWidth="1.75" />
    {/* Clock hands */}
    <path
      d="M13.7 10.1V13.4L16.1 12"
      stroke="#ffffff"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Top crown stem & push button */}
    <path d="M11.6 4.4H15.8M13.7 4.4V7" stroke="#ffffff" strokeWidth="1.75" strokeLinecap="round" />
    {/* Angled side stopwatch pusher */}
    <path d="M18.4 8.5L19.6 7.3" stroke="#ffffff" strokeWidth="1.75" strokeLinecap="round" />
    {/* 3 speed lines on left */}
    <path
      d="M4.2 10.6H6.2M2.6 13.4H5.4M4.4 16.2H6.4"
      stroke="#ffffff"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

export const SlidersIcon: React.FC = () => (
  <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill="none">
    <path
      d="M3 6.5H10.5M14.7 6.5H17M3 13.5H5.8M10 13.5H17"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="12.6" cy="6.5" r="2.1" stroke="currentColor" strokeWidth="1.75" />
    <circle cx="7.9" cy="13.5" r="2.1" stroke="currentColor" strokeWidth="1.75" />
  </svg>
);

export const SetBalanceIcon: React.FC = () => (
  <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill="none">
    <path
      d="M10 12.6V4.4M10 4.4L6.75 7.65M10 4.4L13.25 7.65"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3.5 12.6V14.3C3.5 15.4 4.4 16.3 5.5 16.3H14.5C15.6 16.3 16.5 15.4 16.5 14.3V12.6"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
    />
  </svg>
);

export const EyeIcon: React.FC<{ hidden?: boolean }> = ({ hidden }) => (
  <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]" fill="none">
    <path
      d="M2.4 12C4.55 7.75 8 5.75 12 5.75C16 5.75 19.45 7.75 21.6 12C19.45 16.25 16 18.25 12 18.25C8 18.25 4.55 16.25 2.4 12Z"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="2.8" stroke="currentColor" strokeWidth="1.85" />
    {hidden && <path d="M4 20L20 4" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" />}
  </svg>
);

export const AiSummaryIcon: React.FC = () => {
  const sparkGradId = useId();
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
      <defs>
        <linearGradient id={sparkGradId} x1="15" y1="2.5" x2="21.5" y2="9.5" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e879f9" />
          <stop offset="55%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      {/* Document outline notched cleanly at top-right around the AI sparkle */}
      <path
        d="M13.5 5.2H7.2C5.98 5.2 5 6.18 5 7.4V17.4C5 18.62 5.98 19.6 7.2 19.6H15.8C17.02 19.6 18 18.62 18 17.4V11"
        stroke="#cbd5e1"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.3 9.7H12.7M8.3 12.9H14.7M8.3 16.1H12.3"
        stroke="#cbd5e1"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Vivid violet 4-point AI sparkle */}
      <path
        d="M18.1 2.4L19.05 5.05L21.7 6L19.05 6.95L18.1 9.6L17.15 6.95L14.5 6L17.15 5.05L18.1 2.4Z"
        fill={`url(#${sparkGradId})`}
      />
    </svg>
  );
};

export const ReutersLogoIcon: React.FC = () => {
  const outerDots = Array.from({ length: 12 }, (_, i) => {
    const rad = ((i * 30 - 15) * Math.PI) / 180;
    return { cx: 12 + Math.cos(rad) * 8.6, cy: 12 + Math.sin(rad) * 8.6, r: 1.15 };
  });
  const midDots = Array.from({ length: 12 }, (_, i) => {
    const rad = ((i * 30 + 3) * Math.PI) / 180;
    return { cx: 12 + Math.cos(rad) * 6.0, cy: 12 + Math.sin(rad) * 6.0, r: 0.92 };
  });
  const innerDots = Array.from({ length: 9 }, (_, i) => {
    const rad = ((i * 40 + 14) * Math.PI) / 180;
    return { cx: 12 + Math.cos(rad) * 3.7, cy: 12 + Math.sin(rad) * 3.7, r: 0.68 };
  });

  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none">
      {outerDots.map((d, i) => (
        <circle key={`o-${i}`} cx={d.cx} cy={d.cy} r={d.r} fill="#ff8000" />
      ))}
      {midDots.map((d, i) => (
        <circle key={`m-${i}`} cx={d.cx} cy={d.cy} r={d.r} fill="#f97316" />
      ))}
      {innerDots.map((d, i) => (
        <circle key={`in-${i}`} cx={d.cx} cy={d.cy} r={d.r} fill="#ea580c" />
      ))}
    </svg>
  );
};

/* --- Circular Flag Helpers (using React.useId() to prevent clipPath collisions) --- */
export const UsFlagCircle: React.FC<{ size?: number }> = ({ size = 24 }) => {
  const clipId = useId();
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="rounded-full shrink-0 block">
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="24" height="24" fill="#ffffff" />
        {[0, 3.7, 7.4, 11.1, 14.8, 18.5, 22.2].map((y) => (
          <rect key={y} y={y} width="24" height="1.95" fill="#dc2626" />
        ))}
        <rect width="12.6" height="12.8" fill="#1e3a8a" />
        {[
          [2.3, 2.3], [5.1, 2.3], [7.9, 2.3], [10.6, 2.3],
          [3.7, 4.6], [6.5, 4.6], [9.3, 4.6],
          [2.3, 6.9], [5.1, 6.9], [7.9, 6.9], [10.6, 6.9],
          [3.7, 9.2], [6.5, 9.2], [9.3, 9.2],
          [2.3, 11.4], [5.1, 11.4], [7.9, 11.4], [10.6, 11.4],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="0.68" fill="#ffffff" />
        ))}
      </g>
    </svg>
  );
};

const ZaFlagCircle: React.FC<{ size: number }> = ({ size }) => {
  const clipId = useId();
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="rounded-full shrink-0 block">
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="24" height="12" fill="#dc2626" />
        <rect y="12" width="24" height="12" fill="#1d4ed8" />
        <path d="M0 0L11 12L0 24H3.5L13 13.8H24V10.2H13L3.5 0H0Z" fill="#ffffff" />
        <path d="M0 1.8L9.6 12L0 22.2H2.2L11.8 12.9H24V11.1H11.8L2.2 1.8H0Z" fill="#16a34a" />
        <path d="M0 4.2L7.3 12L0 19.8Z" fill="#facc15" />
        <path d="M0 6.1L5.6 12L0 17.9Z" fill="#111827" />
      </g>
    </svg>
  );
};

const MxFlagCircle: React.FC<{ size: number }> = ({ size }) => {
  const clipId = useId();
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className="rounded-full shrink-0 block">
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="8" height="24" fill="#006847" />
        <rect x="8" width="8" height="24" fill="#ffffff" />
        <rect x="16" width="8" height="24" fill="#ce1126" />
        {/* Stylized Mexican coat of arms */}
        <circle cx="12" cy="12.2" r="2.3" fill="#92400e" />
        <path d="M10.2 13.5C11 14.5 13 14.5 13.8 13.5" stroke="#15803d" strokeWidth="1" strokeLinecap="round" fill="none" />
        <circle cx="12" cy="11.4" r="0.9" fill="#d97706" />
      </g>
    </svg>
  );
};

const EuFlagCircle: React.FC<{ size: number }> = ({ size }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className="rounded-full shrink-0 block">
    <circle cx="12" cy="12" r="12" fill="#003399" />
    {Array.from({ length: 12 }, (_, i) => {
      const rad = (i * 30 * Math.PI) / 180;
      return (
        <circle
          key={i}
          cx={12 + Math.cos(rad) * 7}
          cy={12 + Math.sin(rad) * 7}
          r="1"
          fill="#ffcc00"
        />
      );
    })}
  </svg>
);

const UkFlagCircle: React.FC<{ size: number }> = ({ size }) => {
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

/* --- Crisp Overlapping Pair Wrapper (Left circle intact in front, right circle behind) --- */
const PairBadgeShell: React.FC<{
  left: React.ReactNode;
  right: React.ReactNode;
  size: number;
}> = ({ left, right, size }) => {
  const circleSize = Math.round(size * 0.62);
  const overlap = Math.round(circleSize * 0.34);
  return (
    <div
      className="relative shrink-0 flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <div
        className="relative z-10 rounded-full overflow-hidden shrink-0"
        style={{ width: circleSize, height: circleSize }}
      >
        {left}
      </div>
      <div
        className="relative z-0 rounded-full overflow-hidden shrink-0"
        style={{
          width: circleSize,
          height: circleSize,
          marginLeft: -overlap,
        }}
      >
        {right}
      </div>
    </div>
  );
};

/* --- Instrument Icons (40x40 & 24x24 crisp dark-mode vector badges) --- */
export const InstrumentIcon: React.FC<{ iconKey: InstrumentIconKey; size?: number }> = ({
  iconKey,
  size = 40,
}) => {
  const uid = useId();
  const circleSize = Math.round(size * 0.62);

  switch (iconKey) {
    case 'btcusd':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#f7931a" />
              <g transform="rotate(13 12 12)">
                <path
                  d="M10.1 6.2V7.9H8.3V9.5H9.4V14.5H8.3V16.1H10.1V17.8H11.5V16.1H12.7V17.8H14.1V16C15.9 15.8 16.9 14.8 16.9 13.3C16.9 12.2 16.2 11.4 15.1 11.1C15.9 10.7 16.4 10 16.4 9.1C16.4 7.7 15.3 6.9 13.7 6.8V5.4H12.3V6.8H11.5V5.4H10.1V6.2ZM11.3 8.8H13.2C14.1 8.8 14.6 9.1 14.6 9.8C14.6 10.5 14.1 10.8 13.2 10.8H11.3V8.8ZM11.3 12.2H13.5C14.5 12.2 15 12.6 15 13.35C15 14.1 14.4 14.5 13.5 14.5H11.3V12.2Z"
                  fill="#ffffff"
                />
              </g>
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'fetusd':
      /* Fetch.ai signature dot-matrix constellation logo on dark navy circle */
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#1b243b" />
              {/* Row 1 */}
              <circle cx="7.5" cy="7.5" r="1.25" fill="#f8fafc" />
              <circle cx="10.8" cy="7.5" r="1.15" fill="#e2e8f0" />
              <circle cx="14.1" cy="7.5" r="1.0" fill="#cbd5e1" />
              <circle cx="17.2" cy="7.5" r="0.8" fill="#94a3b8" />
              {/* Row 2 */}
              <circle cx="7.5" cy="10.8" r="1.15" fill="#e2e8f0" />
              <circle cx="10.8" cy="10.8" r="1.0" fill="#cbd5e1" />
              <circle cx="14.1" cy="10.8" r="0.8" fill="#94a3b8" />
              {/* Row 3 */}
              <circle cx="7.5" cy="14.1" r="1.0" fill="#cbd5e1" />
              <circle cx="10.8" cy="14.1" r="0.8" fill="#94a3b8" />
              <circle cx="14.1" cy="14.1" r="0.6" fill="#64748b" />
              {/* Row 4 */}
              <circle cx="7.5" cy="17.2" r="0.8" fill="#94a3b8" />
              <circle cx="10.8" cy="17.2" r="0.6" fill="#64748b" />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'lrcusd':
      /* Loopring white circle with authentic blue origami pyramid chevron */
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#ffffff" />
              <polygon points="11.6,5.2 5.4,14.5 11.6,19.1 11.6,15.3 8.8,13.6" fill="#1c60ff" />
              <polygon points="12.5,11.6 19.2,11.6 12.5,19.1 12.5,15.1 15.5,13.3 12.5,13.3" fill="#1c60ff" />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'sandusd':
      /* The Sandbox vibrant cyan-blue circle with chunky pixel-block white S */
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <defs>
                <linearGradient id={`${uid}-sand`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#00d2ff" />
                  <stop offset="100%" stopColor="#0084ff" />
                </linearGradient>
              </defs>
              <circle cx="12" cy="12" r="12" fill={`url(#${uid}-sand)`} />
              <path
                d="M8.4 6.5H15.8L17 7.7V10.1H14.2V8.9H10.4V10.8H15.6L17 12.2V16.1L15.6 17.5H8.4L7 16.1V13.6H9.8V15H13.8V13H8.4L7 11.6V7.9L8.4 6.5Z"
                fill="#ffffff"
              />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'zecusd':
      /* Zcash warm yellow-gold circle with bold white Z + top/bottom ticks */
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#f4b728" />
              <path
                d="M11 5.4H13V7.4H16.2V9.3L11.1 14.8H16.2V16.8H13V18.8H11V16.8H7.8V14.9L12.9 9.4H7.8V7.4H11V5.4Z"
                fill="#ffffff"
              />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'atomusd':
      /* Cosmos ATOM dark slate circle with 3 crisp crossing orbital ellipses */
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#1e253b" />
              <ellipse cx="12" cy="12" rx="7.6" ry="2.9" stroke="#e2e8f0" strokeWidth="1.05" fill="none" />
              <ellipse
                cx="12"
                cy="12"
                rx="7.6"
                ry="2.9"
                stroke="#cbd5e1"
                strokeWidth="1.05"
                fill="none"
                transform="rotate(60 12 12)"
              />
              <ellipse
                cx="12"
                cy="12"
                rx="7.6"
                ry="2.9"
                stroke="#cbd5e1"
                strokeWidth="1.05"
                fill="none"
                transform="rotate(120 12 12)"
              />
              <circle cx="12" cy="12" r="1.55" fill="#ffffff" />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'ethusd':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#f8fafc" />
              <polygon points="12,4.4 16.6,12.1 12,14.8 7.4,12.1" fill="#1e293b" />
              <polygon points="12,16.1 16.6,13.4 12,19.7 7.4,13.4" fill="#334155" />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'solusd':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <defs>
                <linearGradient id={`${uid}-sol`} x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#9945ff" />
                  <stop offset="50%" stopColor="#43b4ca" />
                  <stop offset="100%" stopColor="#14f195" />
                </linearGradient>
              </defs>
              <circle cx="12" cy="12" r="12" fill="#12182b" />
              <path d="M7.4 15.2L9 13.6H17.2L15.6 15.2H7.4Z" fill={`url(#${uid}-sol)`} />
              <path d="M7.4 8.8L9 7.2H17.2L15.6 8.8H7.4Z" fill={`url(#${uid}-sol)`} />
              <path d="M15.6 12L17.2 10.4H9L7.4 12H15.6Z" fill={`url(#${uid}-sol)`} />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'eurusd':
      return (
        <PairBadgeShell
          size={size}
          left={<EuFlagCircle size={circleSize} />}
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'aptusd':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#0d1321" />
              <path d="M5.5 8.2H18.5M7 12H17M5.5 15.8H18.5" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M10.5 8.2L12.5 6.4M13.5 12L15.2 10.4M9 15.8L10.8 14.2" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'bchusd':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#0ac18e" />
              <g transform="rotate(-14 12 12)">
                <path
                  d="M10 6.5V8H8.5V9.5H9.6V14.5H8.5V16H10V17.5H11.4V16H12.5V17.5H13.9V15.9C15.6 15.7 16.5 14.7 16.5 13.3C16.5 12.2 15.9 11.4 14.8 11.1C15.6 10.7 16 10 16 9.1C16 7.8 15 7 13.5 6.9V5.6H12.1V6.9H11.4V5.6H10V6.5ZM11.3 8.9H13C13.9 8.9 14.3 9.2 14.3 9.8C14.3 10.4 13.8 10.8 13 10.8H11.3V8.9ZM11.3 12.2H13.3C14.2 12.2 14.7 12.6 14.7 13.3C14.7 14 14.2 14.4 13.3 14.4H11.3V12.2Z"
                  fill="#ffffff"
                />
              </g>
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'dogeusd':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#c2a633" />
              <path d="M8.5 7H12.8C15.8 7 17.5 8.9 17.5 12C17.5 15.1 15.8 17 12.8 17H8.5V7Z" fill="none" stroke="#ffffff" strokeWidth="2.1" />
              <path d="M7 12H13.5" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'aaveusd':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <defs>
                <linearGradient id={`${uid}-aave`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#b6509e" />
                  <stop offset="100%" stopColor="#2ebac6" />
                </linearGradient>
              </defs>
              <circle cx="12" cy="12" r="12" fill={`url(#${uid}-aave)`} />
              <path d="M7.5 17L12 6.8L16.5 17M9.6 13.2H14.4" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'manausd':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <defs>
                <linearGradient id={`${uid}-mana`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#ff2d55" />
                  <stop offset="100%" stopColor="#ffbc5b" />
                </linearGradient>
              </defs>
              <circle cx="12" cy="12" r="12" fill={`url(#${uid}-mana)`} />
              <polygon points="5,18 10.5,10 16,18" fill="#ffe4b5" />
              <polygon points="11,18 15.5,12 20,18" fill="#ffffff" />
              <circle cx="15.5" cy="7.5" r="2.2" fill="#ffe082" />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'arbusd':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#213147" />
              <polygon points="12,4.5 18.5,8.2 18.5,15.8 12,19.5 5.5,15.8 5.5,8.2" fill="#28a0f0" fillOpacity="0.3" stroke="#96bedc" strokeWidth="1.3" />
              <path d="M9.5 15.8L12.5 8.5L15.5 15.8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <path d="M12.5 12.2L14.5 16.5" stroke="#28a0f0" strokeWidth="2" strokeLinecap="round" />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'ethgbp':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#ffffff" />
              <polygon points="12,4.5 12,10.2 16.8,12.3" fill="#334155" fillOpacity="0.7" />
              <polygon points="12,4.5 7.2,12.3 12,10.2" fill="#0f172a" />
              <polygon points="12,15.8 12,19.5 16.8,13.2" fill="#334155" fillOpacity="0.7" />
              <polygon points="12,19.5 12,15.8 7.2,13.2" fill="#0f172a" />
            </svg>
          }
          right={<UkFlagCircle size={circleSize} />}
        />
      );

    case 'etheur':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#ffffff" />
              <polygon points="12,4.5 12,10.2 16.8,12.3" fill="#334155" fillOpacity="0.7" />
              <polygon points="12,4.5 7.2,12.3 12,10.2" fill="#0f172a" />
              <polygon points="12,15.8 12,19.5 16.8,13.2" fill="#334155" fillOpacity="0.7" />
              <polygon points="12,19.5 12,15.8 7.2,13.2" fill="#0f172a" />
            </svg>
          }
          right={<EuFlagCircle size={circleSize} />}
        />
      );

    case 'algousd':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#0f172a" />
              <path d="M7 17L12.2 6.8L14.2 11.2L16.5 17M11 17L14.2 11.2" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'crvusd':
      return (
        <PairBadgeShell
          size={size}
          left={
            <svg viewBox="0 0 24 24" width={circleSize} height={circleSize} className="block">
              <circle cx="12" cy="12" r="12" fill="#ffffff" />
              <circle cx="12" cy="12" r="7" fill="none" stroke="#ef4444" strokeWidth="2.4" strokeDasharray="11 33" />
              <circle cx="12" cy="12" r="7" fill="none" stroke="#eab308" strokeWidth="2.4" strokeDasharray="11 33" strokeDashoffset="-11" />
              <circle cx="12" cy="12" r="7" fill="none" stroke="#22c55e" strokeWidth="2.4" strokeDasharray="11 33" strokeDashoffset="-22" />
              <circle cx="12" cy="12" r="7" fill="none" stroke="#3b82f6" strokeWidth="2.4" strokeDasharray="11 33" strokeDashoffset="-33" />
            </svg>
          }
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'gbpusd':
      return (
        <PairBadgeShell
          size={size}
          left={<UkFlagCircle size={circleSize} />}
          right={<UsFlagCircle size={circleSize} />}
        />
      );

    case 'usdzar':
      return (
        <PairBadgeShell
          size={size}
          left={<UsFlagCircle size={circleSize} />}
          right={<ZaFlagCircle size={circleSize} />}
        />
      );

    case 'usdmxn':
      return (
        <PairBadgeShell
          size={size}
          left={<UsFlagCircle size={circleSize} />}
          right={<MxFlagCircle size={circleSize} />}
        />
      );

    case 'vix':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} className="shrink-0 block">
          <defs>
            <radialGradient id={`${uid}-vix`} cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#3b1852" />
              <stop offset="100%" stopColor="#220f31" />
            </radialGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill={`url(#${uid}-vix)`} />
          <text
            x="20"
            y="24.5"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12.5"
            fontWeight="600"
            fontFamily="Poppins, sans-serif"
            letterSpacing="0.02em"
          >
            VIX
          </text>
        </svg>
      );

    case 'netflix':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} className="shrink-0 block">
          <circle cx="20" cy="20" r="19.5" fill="#111111" stroke="rgba(255,255,255,0.1)" />
          {/* Authentic two-tone red Netflix ribbon N */}
          <rect x="13" y="10" width="4.4" height="20" fill="#b20710" />
          <rect x="22.6" y="10" width="4.4" height="20" fill="#b20710" />
          <polygon points="13,10 17.4,10 27,30 22.6,30" fill="#e50914" />
        </svg>
      );

    case 'intel':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} className="shrink-0 block">
          <circle cx="20" cy="20" r="20" fill="#0068b5" />
          <rect x="8.6" y="14.6" width="2.1" height="2.1" rx="0.3" fill="#38bdf8" />
          <text
            x="20.5"
            y="24"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="Poppins, sans-serif"
            letterSpacing="-0.02em"
          >
            intel
          </text>
        </svg>
      );

    case 'nvidia':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} className="shrink-0 block">
          <circle cx="20" cy="20" r="20" fill="#76b900" />
          {/* Stylized Nvidia eye spiral */}
          <path
            d="M8.5 20C11 14.5 15.8 12.2 21.2 12.8C25.8 13.3 29.4 16 31.2 19.6C28.8 24.4 24.1 26.8 18.8 26.2C14.5 25.7 11.4 23.1 10.2 20.1C12.2 16.7 16 15.1 20.2 15.6C23.4 16 26 17.8 27.1 20C25.4 22.8 22.2 24.1 18.8 23.6C16.2 23.2 14.4 21.7 14 20C15.5 18.2 17.8 17.5 20.1 18C21.8 18.3 23 19.3 23.4 20.3C22.1 21.4 20.4 21.8 18.8 21.4"
            stroke="#ffffff"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );

    case 'apple':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} className="shrink-0 block">
          <circle cx="20" cy="20" r="20" fill="#f1f5f9" />
          <path
            d="M23.5 10.2C24.4 9.1 25 7.6 24.8 6.1C23.4 6.2 21.8 7 20.9 8.1C20.1 9.1 19.4 10.6 19.6 12C21.1 12.1 22.6 11.2 23.5 10.2ZM26.6 20.5C26.6 17.6 28.9 16.2 29 16.1C27.7 14.2 25.6 13.9 24.9 13.8C23.1 13.6 21.4 14.9 20.5 14.9C19.6 14.9 18.2 13.8 16.7 13.8C14.8 13.8 13 14.9 12 16.7C10 20.2 11.5 25.3 13.4 28.1C14.4 29.5 15.5 31 17 30.9C18.4 30.8 19 30 20.7 30C22.4 30 22.9 30.9 24.4 30.9C26 30.9 27 29.5 27.9 28.1C29 26.5 29.4 24.9 29.5 24.8C29.4 24.7 26.6 23.6 26.6 20.5Z"
            fill="#0f172a"
          />
        </svg>
      );

    case 'tesla':
      return (
        <svg viewBox="0 0 40 40" width={size} height={size} className="shrink-0 block">
          <circle cx="20" cy="20" r="20" fill="#cc0000" />
          <path
            d="M10 13.5C13.2 12 16.6 11.4 20 11.4C23.4 11.4 26.8 12 30 13.5L29 15.4C26.2 14.2 23.2 13.7 20 13.7C16.8 13.7 13.8 14.2 11 15.4L10 13.5ZM12.2 16.6C14.8 15.7 17.2 15.4 18.6 15.4L20 17.5L21.4 15.4C22.8 15.4 25.2 15.7 27.8 16.6L26.9 18.2C25 17.5 23.4 17.3 22 17.3L20 29.6L18 17.3C16.6 17.3 15 17.5 13.1 18.2L12.2 16.6Z"
            fill="#ffffff"
          />
        </svg>
      );

    case 'hsbc':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0 block">
          <circle cx="12" cy="12" r="12" fill="#ffffff" />
          <polygon points="3.5,12 8,7.5 8,16.5" fill="#db0011" />
          <polygon points="20.5,12 16,7.5 16,16.5" fill="#db0011" />
          <polygon points="8,7.5 16,7.5 12,11.5" fill="#db0011" />
          <polygon points="8,16.5 16,16.5 12,12.5" fill="#db0011" />
        </svg>
      );

    case 'gold':
    case 'gold247':
      /* Exact XM flat #F2C94C circle + 3 smooth rounded white ingots */
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0 block" fill="none">
          <circle fill="#F2C94C" r="12" cx="12" cy="12" />
          <path
            fill="#ffffff"
            d="M3.9175 12.9504C4.01265 12.3618 4.52088 11.9291 5.11721 11.9291H9.91293C10.5093 11.9291 11.0175 12.3618 11.1126 12.9504L11.4424 14.9908C11.5619 15.7298 10.9913 16.4 10.2427 16.4H4.78743C4.03887 16.4 3.46828 15.7298 3.58772 14.9908L3.9175 12.9504Z"
          />
          <path
            fill="#ffffff"
            d="M13.3673 12.9504C13.4624 12.3618 13.9707 11.9291 14.567 11.9291H19.3627C19.9591 11.9291 20.4673 12.3618 20.5624 12.9504L20.8922 14.9908C21.0117 15.7298 20.4411 16.4 19.6925 16.4H14.2372C13.4887 16.4 12.9181 15.7298 13.0375 14.9908L13.3673 12.9504Z"
          />
          <path
            fill="#ffffff"
            d="M8.82039 7.42139C8.91554 6.8327 9.42377 6.40002 10.0201 6.40002H14.8158C15.4122 6.40002 15.9204 6.8327 16.0155 7.42139L16.3453 9.46173C16.4647 10.2007 15.8942 10.8709 15.1456 10.8709H9.69032C8.94177 10.8709 8.37118 10.2007 8.49061 9.46174L8.82039 7.42139Z"
          />
        </svg>
      );

    case 'silver':
      /* Exact XM flat #BDBDBD circle + 3 smooth rounded white ingots */
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0 block" fill="none">
          <circle fill="#BDBDBD" r="12" cx="12" cy="12" />
          <path
            fill="#ffffff"
            d="M3.9175 12.9504C4.01265 12.3618 4.52088 11.9291 5.11721 11.9291H9.91293C10.5093 11.9291 11.0175 12.3618 11.1126 12.9504L11.4424 14.9908C11.5619 15.7298 10.9913 16.4 10.2427 16.4H4.78743C4.03887 16.4 3.46828 15.7298 3.58772 14.9908L3.9175 12.9504Z"
          />
          <path
            fill="#ffffff"
            d="M13.3673 12.9504C13.4624 12.3618 13.9707 11.9291 14.567 11.9291H19.3627C19.9591 11.9291 20.4673 12.3618 20.5624 12.9504L20.8922 14.9908C21.0117 15.7298 20.4411 16.4 19.6925 16.4H14.2372C13.4887 16.4 12.9181 15.7298 13.0375 14.9908L13.3673 12.9504Z"
          />
          <path
            fill="#ffffff"
            d="M8.82039 7.42139C8.91554 6.8327 9.42377 6.40002 10.0201 6.40002H14.8158C15.4122 6.40002 15.9204 6.8327 16.0155 7.42139L16.3453 9.46173C16.4647 10.2007 15.8942 10.8709 15.1456 10.8709H9.69032C8.94177 10.8709 8.37118 10.2007 8.49061 9.46174L8.82039 7.42139Z"
          />
        </svg>
      );

    case 'metals':
      /* Precious Metals Index vibrant blue circle + matching smooth rounded white ingots */
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className="shrink-0 block" fill="none">
          <circle fill="#2563EB" r="12" cx="12" cy="12" />
          <path
            fill="#ffffff"
            d="M3.9175 12.9504C4.01265 12.3618 4.52088 11.9291 5.11721 11.9291H9.91293C10.5093 11.9291 11.0175 12.3618 11.1126 12.9504L11.4424 14.9908C11.5619 15.7298 10.9913 16.4 10.2427 16.4H4.78743C4.03887 16.4 3.46828 15.7298 3.58772 14.9908L3.9175 12.9504Z"
          />
          <path
            fill="#ffffff"
            d="M13.3673 12.9504C13.4624 12.3618 13.9707 11.9291 14.567 11.9291H19.3627C19.9591 11.9291 20.4673 12.3618 20.5624 12.9504L20.8922 14.9908C21.0117 15.7298 20.4411 16.4 19.6925 16.4H14.2372C13.4887 16.4 12.9181 15.7298 13.0375 14.9908L13.3673 12.9504Z"
          />
          <path
            fill="#ffffff"
            d="M8.82039 7.42139C8.91554 6.8327 9.42377 6.40002 10.0201 6.40002H14.8158C15.4122 6.40002 15.9204 6.8327 16.0155 7.42139L16.3453 9.46173C16.4647 10.2007 15.8942 10.8709 15.1456 10.8709H9.69032C8.94177 10.8709 8.37118 10.2007 8.49061 9.46174L8.82039 7.42139Z"
          />
        </svg>
      );
  }
};

/* --- High-Craft Glossy 3D Vector Artworks for Promo Cards & XM Traders Club --- */
export const CompetitionsArtwork: React.FC = () => {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 124 100"
      className="w-[108px] h-[88px] shrink-0 select-none pointer-events-none"
      fill="none"
    >
      <defs>
        <radialGradient id={`${uid}-aura`} cx="52%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
          <stop offset="45%" stopColor="#a855f7" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#3b0764" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-screen-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.95" />
          <stop offset="48%" stopColor="#f59e0b" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-phone-body`} x1="18" y1="68" x2="108" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4338ca" />
          <stop offset="45%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#090d1f" />
        </linearGradient>
        <linearGradient id={`${uid}-phone-edge`} x1="18" y1="74" x2="108" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a5b4fc" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#312e81" />
        </linearGradient>
        <linearGradient id={`${uid}-cup-gold`} x1="42" y1="18" x2="86" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="22%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="78%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <linearGradient id={`${uid}-cup-rim`} x1="44" y1="14" x2="86" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="55%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id={`${uid}-ribbon`} x1="26" y1="44" x2="96" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.3" />
          <stop offset="28%" stopColor="#f8fafc" stopOpacity="0.95" />
          <stop offset="58%" stopColor="#fde68a" stopOpacity="0.92" />
          <stop offset="85%" stopColor="#e2e8f0" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id={`${uid}-coin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
        <linearGradient id={`${uid}-violet-coin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c4b5fd" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#4c1d95" />
        </linearGradient>
      </defs>

      {/* Ambient radial stage glow */}
      <ellipse cx="64" cy="54" rx="54" ry="40" fill={`url(#${uid}-aura)`} />

      {/* Ground reflection under isometric smartphone */}
      <ellipse cx="62" cy="88" rx="40" ry="9" fill="#1e1b4b" opacity="0.65" />

      {/* Isometric 3D Smartphone Base */}
      <g>
        {/* Lower extruded chassis thickness */}
        <path
          d="M19 72.5L54 55.5C56.2 54.4 58.9 54.4 61.1 55.4L104 74.5C106.4 75.6 106.4 78.9 104 80L68.5 94.5C66 95.5 63.1 95.5 60.6 94.4L19 77.5C16.8 76.6 16.8 73.5 19 72.5Z"
          fill="#0b1026"
          stroke={`url(#${uid}-phone-edge)`}
          strokeWidth="1.2"
        />
        {/* Upper glossy glass face */}
        <path
          d="M20 70.5L54.5 53.8C56.5 52.8 58.9 52.8 60.9 53.7L103 72.4C105 73.3 105 76.1 103 77L68 91.2C65.8 92.1 63.2 92.1 61 91.1L20 74.5C18.1 73.7 18.1 71.4 20 70.5Z"
          fill={`url(#${uid}-phone-body)`}
          stroke="#818cf8"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        {/* Screen inner bezel highlight */}
        <ellipse cx="62" cy="72" rx="26" ry="11" fill={`url(#${uid}-screen-glow)`} />
      </g>

      {/* Back half of metallic holographic swirl ribbon (behind trophy) */}
      <path
        d="M34 52C36 42 50 38 66 39C82 40 94 46 93 53"
        stroke="#c4b5fd"
        strokeOpacity="0.45"
        strokeWidth="6.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* 3D Golden Trophy Cup (slightly tilted dynamically like live XM) */}
      <g transform="rotate(9 64 46)">
        {/* Pedestal base */}
        <ellipse cx="64" cy="71" rx="16.5" ry="5.5" fill="#78350f" />
        <ellipse cx="64" cy="68.5" rx="15.5" ry="5" fill={`url(#${uid}-cup-gold)`} stroke="#fef08a" strokeWidth="0.6" />
        <ellipse cx="64" cy="66.2" rx="10.5" ry="3.2" fill="#f59e0b" />
        {/* Stem */}
        <path d="M59.5 55.5H68.5L70 66.2H58L59.5 55.5Z" fill={`url(#${uid}-cup-gold)`} />
        <ellipse cx="64" cy="56.5" rx="6.2" ry="2.2" fill="#fde047" />

        {/* Left & Right Sculpted Trophy Handles */}
        <path
          d="M47.5 26C38 26.5 36.5 39 46.5 45C49 46.4 51.5 46.5 52.5 45"
          stroke={`url(#${uid}-cup-gold)`}
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M80.5 26C90 26.5 91.5 39 81.5 45C79 46.4 76.5 46.5 75.5 45"
          stroke={`url(#${uid}-cup-gold)`}
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Cup Body */}
        <path
          d="M45 20H83L78.5 46C77.2 52.8 71.4 57 64 57C56.6 57 50.8 52.8 49.5 46L45 20Z"
          fill={`url(#${uid}-cup-gold)`}
        />
        {/* Specular vertical highlight band on cup */}
        <path
          d="M52 22.5L55 48.5C55.8 52 57.5 54 59.5 55L57 22.5H52Z"
          fill="#fef9c3"
          opacity="0.58"
        />
        {/* Cup top opening rim */}
        <ellipse cx="64" cy="20" rx="19" ry="5.2" fill={`url(#${uid}-cup-rim)`} stroke="#fef9c3" strokeWidth="0.8" />
        <ellipse cx="64" cy="20.4" rx="15" ry="3.4" fill="#92400e" />
        <ellipse cx="64" cy="21" rx="13" ry="2.2" fill="#78350f" />
      </g>

      {/* Front holographic ribbon swirl wrapping in front of trophy */}
      <path
        d="M32 51C36 61 52 66 71 64C86 62.5 96 56.5 94 49"
        stroke={`url(#${uid}-ribbon)`}
        strokeWidth="8.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M36 53C43 60.5 56 63.5 71 62C82 60.8 90 57 92.5 52"
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <text
        x="63"
        y="61.5"
        textAnchor="middle"
        fill="#451a03"
        fontSize="6.5"
        fontWeight="800"
        fontFamily="Poppins, sans-serif"
        transform="rotate(4 63 61.5)"
        opacity="0.72"
      >
        $25,000
      </text>

      {/* Floating 3D coins & celebratory shards */}
      <g transform="rotate(-18 98 63)">
        <ellipse cx="98" cy="63" rx="6.2" ry="7.2" fill={`url(#${uid}-violet-coin)`} stroke="#ddd6fe" strokeWidth="0.8" />
        <text x="98" y="66" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700">$</text>
      </g>
      <ellipse cx="32" cy="36" rx="4.2" ry="3.2" fill={`url(#${uid}-coin)`} transform="rotate(-24 32 36)" />
      <ellipse cx="98" cy="32" rx="4.5" ry="3.2" fill={`url(#${uid}-coin)`} transform="rotate(22 98 32)" />
      <ellipse cx="109" cy="18" rx="3.2" ry="4.5" fill="#facc15" transform="rotate(18 109 18)" />

      {/* Confetti flecks & 4-point star sparkles */}
      <rect x="24" y="21" width="5" height="2.4" rx="1.2" fill="#e879f9" transform="rotate(-32 24 21)" />
      <rect x="85" y="13" width="5.2" height="2.4" rx="1.2" fill="#fde047" transform="rotate(28 85 13)" />
      <rect x="104" y="47" width="4.5" height="2.2" rx="1" fill="#818cf8" transform="rotate(-18 104 47)" />
      <circle cx="22" cy="50" r="1.7" fill="#c084fc" />
      <circle cx="107" cy="39" r="1.6" fill="#fde047" />
      <path d="M39 14L40.3 17.5L43.8 18.8L40.3 20.1L39 23.6L37.7 20.1L34.2 18.8L37.7 17.5L39 14Z" fill="#fef08a" />
      <path d="M97 19L98 21.5L100.5 22.5L98 23.5L97 26L96 23.5L93.5 22.5L96 21.5L97 19Z" fill="#ffffff" opacity="0.9" />
    </svg>
  );
};

export const UltraLowArtwork: React.FC = () => {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 112 96"
      className="w-[98px] h-[86px] shrink-0 select-none pointer-events-none"
      fill="none"
    >
      <defs>
        {/* Soft pink ambient glow behind magnet */}
        <radialGradient id={`${uid}-mglow`} cx="54%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff94e3" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#d81b7e" stopOpacity="0" />
        </radialGradient>
        {/* 3D Liquid Chrome outer rim gradient */}
        <linearGradient id={`${uid}-chrome-side`} x1="26" y1="10" x2="84" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="28%" stopColor="#334155" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="82%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <linearGradient id={`${uid}-chrome-face`} x1="30" y1="10" x2="80" y2="86" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="18%" stopColor="#e2e8f0" />
          <stop offset="42%" stopColor="#94a3b8" />
          <stop offset="62%" stopColor="#f8fafc" />
          <stop offset="84%" stopColor="#475569" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        {/* Coin gradients */}
        <linearGradient id={`${uid}-c1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="55%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
        <linearGradient id={`${uid}-c2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f9a8d4" />
          <stop offset="55%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#9d174d" />
        </linearGradient>
        <linearGradient id={`${uid}-c3`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fdba74" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
        <linearGradient id={`${uid}-c4`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ddd6fe" />
          <stop offset="55%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#5b21b6" />
        </linearGradient>
        {/* Hollow racetrack/capsule cutout mask so real card gradient shows through cleanly */}
        <mask id={`${uid}-ring-mask`}>
          <rect width="112" height="96" fill="#ffffff" />
          <rect x="47" y="24" width="18" height="48" rx="9" fill="#000000" />
        </mask>
      </defs>

      <ellipse cx="58" cy="48" rx="46" ry="38" fill={`url(#${uid}-mglow)`} />
      {/* Soft cast shadow */}
      <ellipse cx="55" cy="87" rx="25" ry="5" fill="#4a042e" opacity="0.45" />

      {/* 3D Extruded Chrome Magnet Loop (hollow via SVG mask — NO flat pink patch!) */}
      <g transform="rotate(11 56 48)">
        {/* Back extruded 3D side depth wall */}
        <g mask={`url(#${uid}-ring-mask)`} transform="translate(4.5, 2.5)">
          <rect x="33" y="10" width="46" height="76" rx="23" fill={`url(#${uid}-chrome-side)`} />
        </g>

        {/* Front polished chrome face */}
        <g mask={`url(#${uid}-ring-mask)`}>
          <rect
            x="33"
            y="10"
            width="46"
            height="76"
            rx="23"
            fill={`url(#${uid}-chrome-face)`}
            stroke="#ffffff"
            strokeWidth="1.2"
          />
          {/* Specular chrome reflection sheen */}
          <path
            d="M36 30C36 18 45 12 56 12C64 12 71 16 74 22"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.72"
            fill="none"
          />
          {/* Magenta bounce reflection on bottom edge */}
          <path
            d="M38 68C40 78 48 84 58 84C67 84 74 78 76 70"
            stroke="#f472b6"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.55"
            fill="none"
          />
        </g>

        {/* Inner rim bevel highlight */}
        <rect
          x="46.5"
          y="23.5"
          width="19"
          height="49"
          rx="9.5"
          stroke="#e2e8f0"
          strokeOpacity="0.75"
          strokeWidth="1.1"
          fill="none"
        />

        {/* 3D Floating Currency Coins attracted along right side of chrome magnet */}
        {/* $ Cyan Coin */}
        <g transform="translate(68, 22)">
          <ellipse cx="1.2" cy="1.2" rx="7.2" ry="7.2" fill="#075985" />
          <circle cx="0" cy="0" r="7" fill={`url(#${uid}-c1)`} stroke="#e0f2fe" strokeWidth="1" />
          <text x="0" y="3.2" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700" fontFamily="Poppins, sans-serif">$</text>
        </g>

        {/* € Pink Coin */}
        <g transform="translate(73, 37)">
          <ellipse cx="1.2" cy="1.2" rx="7.2" ry="7.2" fill="#831843" />
          <circle cx="0" cy="0" r="7" fill={`url(#${uid}-c2)`} stroke="#fce7f3" strokeWidth="1" />
          <text x="0" y="3.2" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700" fontFamily="Poppins, sans-serif">€</text>
        </g>

        {/* £ Violet Coin */}
        <g transform="translate(71, 53)">
          <ellipse cx="1.2" cy="1.2" rx="7.2" ry="7.2" fill="#4c1d95" />
          <circle cx="0" cy="0" r="7" fill={`url(#${uid}-c4)`} stroke="#ede9fe" strokeWidth="1" />
          <text x="0" y="3.2" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="700" fontFamily="Poppins, sans-serif">£</text>
        </g>

        {/* ¥ Warm Coral-Gold Coin */}
        <g transform="translate(64, 67)">
          <ellipse cx="1.2" cy="1.2" rx="6.6" ry="6.6" fill="#7c2d12" />
          <circle cx="0" cy="0" r="6.5" fill={`url(#${uid}-c3)`} stroke="#ffedd5" strokeWidth="1" />
          <text x="0" y="3" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="700" fontFamily="Poppins, sans-serif">¥</text>
        </g>
      </g>

      {/* Subtle floating sparkle */}
      <path d="M22 24L23 26.5L25.5 27.5L23 28.5L22 31L21 28.5L18.5 27.5L21 26.5L22 24Z" fill="#ffffff" opacity="0.8" />
    </svg>
  );
};

export const XmcCoinArtwork: React.FC = () => {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 64 64"
      className="w-[56px] h-[56px] shrink-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
      fill="none"
    >
      <defs>
        {/* Outer beveled chrome-silver rim */}
        <linearGradient id={`${uid}-rim`} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="22%" stopColor="#cbd5e1" />
          <stop offset="48%" stopColor="#64748b" />
          <stop offset="72%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        {/* Brushed silver inner face */}
        <linearGradient id={`${uid}-face`} x1="12" y1="10" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="35%" stopColor="#cbd5e1" />
          <stop offset="70%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        {/* Inner groove bevel */}
        <linearGradient id={`${uid}-groove`} x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="50%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
      </defs>

      {/* Subtle 3D bottom coin thickness edge */}
      <circle cx="32" cy="33.2" r="29.5" fill="#1e293b" />
      {/* Outer polished silver rim */}
      <circle cx="32" cy="31.5" r="29.5" fill={`url(#${uid}-rim)`} />
      {/* Subtle top-left rim specular highlight */}
      <circle cx="32" cy="31.5" r="28.6" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.9" />
      {/* Recessed groove ring */}
      <circle cx="32" cy="31.5" r="24.2" fill={`url(#${uid}-face)`} stroke={`url(#${uid}-groove)`} strokeWidth="1.6" />
      {/* Fine minted inner detail ring */}
      <circle cx="32" cy="31.5" r="21.5" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.65" />

      {/* Embossed Authentic XM Vector Logo centered on coin (matches step_26_shot_1.png!) */}
      <g transform="translate(14.5, 22.2) scale(0.73)">
        {/* Subtle bottom-right light highlight for embossed 3D depth */}
        <g transform="translate(0.7, 0.9)" opacity="0.55">
          <path d="M41.8706 24H47.9975V6.28528L41.8706 14.1588V24Z" fill="#ffffff" />
          <path
            d="M48.0001 4V4.56418L37.2019 18.3962L32.5158 12.4074V24H26.3889V4.00606L32.8406 4L37.1949 9.583L41.5407 4H47.9992H48.0001Z"
            fill="#ffffff"
          />
          <path
            d="M26.389 4.00598H19.4649L15.1476 9.55437H15.1468L11.6856 14.0012L3.90625 23.9991H10.8304L15.1485 18.4507L19.3396 23.8372L19.4657 23.9991H26.3899L18.6106 14.0021L26.389 4.00598Z"
            fill="#ffffff"
          />
          <path d="M0 4.00598V23.9991L7.7793 14.0021L0 4.00598Z" fill="#ffffff" />
          <path d="M10.8289 4.00598H3.90479L11.0311 13.103L14.4992 8.6631L10.8289 4.00598Z" fill="#ffffff" />
        </g>
        {/* Main dark gunmetal embossed XM mark */}
        <path d="M41.8706 24H47.9975V6.28528L41.8706 14.1588V24Z" fill="#293548" />
        <path
          d="M48.0001 4V4.56418L37.2019 18.3962L32.5158 12.4074V24H26.3889V4.00606L32.8406 4L37.1949 9.583L41.5407 4H47.9992H48.0001Z"
          fill="#293548"
        />
        <path
          d="M26.389 4.00598H19.4649L15.1476 9.55437H15.1468L11.6856 14.0012L3.90625 23.9991H10.8304L15.1485 18.4507L19.3396 23.8372L19.4657 23.9991H26.3899L18.6106 14.0021L26.389 4.00598Z"
          fill="#293548"
        />
        <path d="M0 4.00598V23.9991L7.7793 14.0021L0 4.00598Z" fill="#526075" />
        <path d="M10.8289 4.00598H3.90479L11.0311 13.103L14.4992 8.6631L10.8289 4.00598Z" fill="#293548" />
      </g>
    </svg>
  );
};

export const TierMedalArtwork: React.FC<{
  tier: 'bronze' | 'silver';
  className?: string;
}> = ({ tier, className = 'w-[68px] h-[86px]' }) => {
  const uid = useId();
  const isBronze = tier === 'bronze';

  /* Smooth 10-lobe sculpted cushion crest path (matches step_26_shot_1.png plush metallic rosette) */
  const rosettePath =
    'M40 5.5C44.5 5.5 47.5 9.2 51.5 10.6C55.5 12 60.4 10.8 63.6 14.1C66.8 17.4 66 22.3 68 26.2C70 30.1 74.2 32.8 74.2 37.5C74.2 42.2 70 44.9 68 48.8C66 52.7 66.8 57.6 63.6 60.9C60.4 64.2 55.5 63 51.5 64.4C47.5 65.8 44.5 69.5 40 69.5C35.5 69.5 32.5 65.8 28.5 64.4C24.5 63 19.6 64.2 16.4 60.9C13.2 57.6 14 52.7 12 48.8C10 44.9 5.8 42.2 5.8 37.5C5.8 32.8 10 30.1 12 26.2C14 22.3 13.2 17.4 16.4 14.1C19.6 10.8 24.5 12 28.5 10.6C32.5 9.2 35.5 5.5 40 5.5Z';

  return (
    <svg
      viewBox="0 0 80 100"
      className={`${className} shrink-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]`}
      fill="none"
    >
      <defs>
        {/* Main sculpted crest metallic sheen */}
        <linearGradient id={`${uid}-crest`} x1="12" y1="8" x2="68" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isBronze ? '#ffead6' : '#ffffff'} />
          <stop offset="22%" stopColor={isBronze ? '#e2a37d' : '#e2e8f0'} />
          <stop offset="52%" stopColor={isBronze ? '#a6603b' : '#94a3b8'} />
          <stop offset="78%" stopColor={isBronze ? '#6b3319' : '#475569'} />
          <stop offset="100%" stopColor={isBronze ? '#c57f57' : '#cbd5e1'} />
        </linearGradient>
        {/* Inner dish metallic radial depth */}
        <radialGradient id={`${uid}-dish`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor={isBronze ? '#f5c7a3' : '#f8fafc'} />
          <stop offset="48%" stopColor={isBronze ? '#a85f3a' : '#94a3b8'} />
          <stop offset="100%" stopColor={isBronze ? '#451d0c' : '#334155'} />
        </radialGradient>
        {/* Twin ribbon gradients */}
        <linearGradient id={`${uid}-rib-l`} x1="20" y1="62" x2="36" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isBronze ? '#6e3419' : '#475569'} />
          <stop offset="45%" stopColor={isBronze ? '#c67d53' : '#cbd5e1'} />
          <stop offset="100%" stopColor={isBronze ? '#5a2812' : '#334155'} />
        </linearGradient>
        <linearGradient id={`${uid}-rib-r`} x1="44" y1="62" x2="60" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={isBronze ? '#5a2812' : '#334155'} />
          <stop offset="50%" stopColor={isBronze ? '#b36b43' : '#94a3b8'} />
          <stop offset="100%" stopColor={isBronze ? '#451d0c' : '#1e293b'} />
        </linearGradient>
        {/* Dark 3D faceted obsidian center star */}
        <linearGradient id={`${uid}-star-dark`} x1="24" y1="20" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="40%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
      </defs>

      {/* Twin folded 3D ribbons hanging behind crest */}
      <path d="M25 60L18.5 94.5L30.5 87.5L38 94L39.5 64Z" fill={`url(#${uid}-rib-l)`} stroke={isBronze ? '#e8b08c' : '#e2e8f0'} strokeWidth="0.6" strokeOpacity="0.6" />
      <path d="M55 60L61.5 94.5L49.5 87.5L42 94L40.5 64Z" fill={`url(#${uid}-rib-r)`} stroke={isBronze ? '#e8b08c' : '#e2e8f0'} strokeWidth="0.6" strokeOpacity="0.6" />
      {/* Subtle ribbon fold highlight */}
      <path d="M30.5 87.5L32.5 65" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1" />
      <path d="M49.5 87.5L47.5 65" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" />

      {/* Cast shadow of crest onto ribbons */}
      <ellipse cx="40" cy="65" rx="18" ry="6" fill="#000000" opacity="0.35" />

      {/* Outer plush 3D sculpted rosette crest */}
      <path
        d={rosettePath}
        fill={`url(#${uid}-crest)`}
        stroke={isBronze ? '#ffead6' : '#f8fafc'}
        strokeOpacity="0.75"
        strokeWidth="1.2"
      />

      {/* Raised inner metallic bezel ring */}
      <circle
        cx="40"
        cy="37.5"
        r="22.5"
        fill={`url(#${uid}-dish)`}
        stroke={isBronze ? '#ffd9bc' : '#f1f5f9'}
        strokeOpacity="0.7"
        strokeWidth="1.5"
      />
      <circle
        cx="40"
        cy="37.5"
        r="19.5"
        stroke={isBronze ? '#522410' : '#334155'}
        strokeOpacity="0.55"
        strokeWidth="1"
      />

      {/* Bold 3D Faceted Dark Center 5-Point Star */}
      <g>
        {/* Star outer metallic rim glow */}
        <polygon
          points="40,18.5 45.4,30.2 58.2,31.6 48.6,40.3 51.3,53 40,46.4 28.7,53 31.4,40.3 21.8,31.6 34.6,30.2"
          fill={`url(#${uid}-star-dark)`}
          stroke={isBronze ? '#fcd5b5' : '#f1f5f9'}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        {/* Upper-left specular facet on dark star for crisp 3D depth */}
        <polygon
          points="40,18.5 40,37.5 34.6,30.2"
          fill="#64748b"
          opacity="0.48"
        />
        <polygon
          points="21.8,31.6 40,37.5 34.6,30.2"
          fill="#94a3b8"
          opacity="0.32"
        />
        <polygon
          points="58.2,31.6 40,37.5 45.4,30.2"
          fill="#334155"
          opacity="0.5"
        />
      </g>
    </svg>
  );
};

/* --- Real Account Quick Action & Deposit Icons --- */
export const ReferFriendIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[24px] h-[24px]" fill="none">
    <circle cx="9.5" cy="8.5" r="3.2" stroke="#ffffff" strokeWidth="1.75" />
    <path
      d="M4 18.5C4.8 15.6 6.9 14.2 9.5 14.2C12.1 14.2 14.2 15.6 15 18.5"
      stroke="#ffffff"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <path d="M18 9.5V14.5M15.5 12H20.5" stroke="#ffffff" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

export const BonusesGiftIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-[24px] h-[24px]" fill="none">
    <rect x="4" y="9.5" width="16" height="3.5" rx="1" stroke="#ffffff" strokeWidth="1.75" />
    <path d="M5.5 13V19C5.5 19.8 6.2 20.5 7 20.5H17C17.8 20.5 18.5 19.8 18.5 19V13" stroke="#ffffff" strokeWidth="1.75" />
    <path d="M12 9.5V20.5" stroke="#ffffff" strokeWidth="1.75" />
    <path
      d="M12 9.5H9.2C7.9 9.5 7 8.6 7 7.4C7 6.3 7.9 5.5 9 5.5C10.8 5.5 12 7.5 12 9.5ZM12 9.5H14.8C16.1 9.5 17 8.6 17 7.4C17 6.3 16.1 5.5 15 5.5C13.2 5.5 12 7.5 12 9.5Z"
      stroke="#ffffff"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
  </svg>
);

export const DepositArrowIcon: React.FC = () => (
  <svg viewBox="0 0 20 20" className="w-[17px] h-[17px]" fill="none">
    <path
      d="M10 15.5V4.5M10 4.5L5.8 8.7M10 4.5L14.2 8.7"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* --- 3D Gift Box Promo Artwork (Get a 100% Deposit Bonus) --- */
export const DepositBonusArtwork: React.FC = () => {
  const uid = useId();
  return (
    <svg viewBox="0 0 110 96" className="w-[104px] h-[90px] shrink-0 select-none pointer-events-none" fill="none">
      <defs>
        <linearGradient id={`${uid}-box-l`} x1="20" y1="40" x2="62" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#091326" />
        </linearGradient>
        <linearGradient id={`${uid}-box-r`} x1="62" y1="36" x2="96" y2="82" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#334e73" />
          <stop offset="100%" stopColor="#0f1d36" />
        </linearGradient>
        <linearGradient id={`${uid}-rib`} x1="28" y1="16" x2="88" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>
      <ellipse cx="58" cy="83" rx="34" ry="8" fill="#000000" opacity="0.32" />
      {/* Isometric 3D Gift Box */}
      <polygon points="24,42 58,56 58,86 24,72" fill={`url(#${uid}-box-l)`} stroke="#475569" strokeWidth="0.8" />
      <polygon points="58,56 92,40 92,70 58,86" fill={`url(#${uid}-box-r)`} stroke="#475569" strokeWidth="0.8" />
      {/* Box Lid */}
      <polygon points="20,36 58,20 96,34 58,50" fill="#294366" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="0.9" />
      <polygon points="20,36 58,50 58,58 20,44" fill="#172c4a" />
      <polygon points="58,50 96,34 96,42 58,58" fill="#233b5c" />
      {/* Metallic Silver Ribbon Straps */}
      <polygon points="36,42 46,46 46,81 36,77" fill={`url(#${uid}-rib)`} />
      <polygon points="71,44 80,40 80,75 71,79" fill={`url(#${uid}-rib)`} />
      <polygon points="36,29 79,43 71,47 28,33" fill={`url(#${uid}-rib)`} />
      <polygon points="37,43 78,27 86,30 45,46" fill={`url(#${uid}-rib)`} />
      {/* Glossy Ribbon Bow */}
      <path d="M58 34C46 28 38 14 48 12C54 11 58 23 58 34Z" fill={`url(#${uid}-rib)`} stroke="#ffffff" strokeWidth="0.8" />
      <path d="M58 34C70 28 78 14 68 12C62 11 58 23 58 34Z" fill={`url(#${uid}-rib)`} stroke="#ffffff" strokeWidth="0.8" />
      <circle cx="58" cy="33" r="4.5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />
    </svg>
  );
};

/* --- 3D Blue Referral Promo Artwork (Refer a Friend) --- */
export const ReferFriendPromoArtwork: React.FC = () => {
  const uid = useId();
  return (
    <svg viewBox="0 0 100 92" className="w-[96px] h-[88px] shrink-0 select-none pointer-events-none" fill="none">
      <defs>
        <linearGradient id={`${uid}-coin`} x1="24" y1="16" x2="82" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="45%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <circle cx="56" cy="48" r="32" fill={`url(#${uid}-coin)`} stroke="#bfdbfe" strokeWidth="1.4" />
      <circle cx="56" cy="48" r="24" fill="#1d4ed8" stroke="#93c5fd" strokeOpacity="0.6" strokeWidth="1.2" />
      <text x="56" y="55" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="800" fontFamily="Poppins, sans-serif">
        $80
      </text>
      <circle cx="24" cy="26" r="3" fill="#93c5fd" />
      <circle cx="88" cy="24" r="2.2" fill="#e0f2fe" />
      <circle cx="26" cy="72" r="2.5" fill="#60a5fa" />
    </svg>
  );
};

/* --- Dark Stylized Stacked-Cards Illustration (Portfolio Empty State) --- */
export const PortfolioEmptyArtwork: React.FC = () => (
  <svg viewBox="0 0 180 86" className="w-[152px] h-[74px] shrink-0 select-none" fill="none">
    {/* Back stacked muted card */}
    <rect x="26" y="42" width="128" height="32" rx="8" fill="#141b2c" stroke="#232d45" strokeWidth="1" />
    {/* Middle card */}
    <rect x="18" y="26" width="144" height="36" rx="10" fill="#172033" stroke="#27324b" strokeWidth="1" />
    {/* Top foreground stylized trade skeleton card */}
    <rect x="10" y="10" width="160" height="44" rx="12" fill="#131b2c" stroke="#2d3954" strokeWidth="1.2" />
    <circle cx="29" cy="32" r="8" fill="#2d3a54" />
    <rect x="45" y="24" width="46" height="6" rx="3" fill="#2d3a54" />
    <rect x="45" y="34" width="64" height="4.5" rx="2.25" fill="#222c42" />
    <rect x="128" y="26" width="28" height="5.5" rx="2.75" fill="#29354f" />
    <rect x="134" y="35" width="22" height="4" rx="2" fill="#1f2940" />
  </svg>
);
