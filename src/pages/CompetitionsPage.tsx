import React, { useEffect, useMemo, useState } from 'react';
import { useAppState } from '../context/AppStateContext';
import {
  COMPETITION_HISTORY,
  ENDED_COMPETITIONS,
  IN_PROGRESS_COMPETITIONS,
  LEADERBOARD_BY_COMPETITION,
  UPCOMING_COMPETITIONS,
  type CompetitionArtTheme,
  type CompetitionItem,
  type CompetitionStatusFilter,
  type JoinedCompetition,
} from '../data/socialCompData';

type MainCompetitionsTab = 'competitions' | 'hall-of-fame' | 'history';

const STATUS_PILLS: readonly CompetitionStatusFilter[] = [
  'Participating',
  'In Progress',
  'Upcoming',
  'Ended',
] as const;

const pad2 = (n: number): string => String(Math.max(0, Math.floor(n))).padStart(2, '0');

function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (days > 0) {
    return `${days}D ${pad2(hours)}H ${pad2(mins)}M ${pad2(secs)}S`;
  }
  return `${pad2(hours)}H ${pad2(mins)}M ${pad2(secs)}S`;
}

/* ==========================================================================
   HERO ARENA ARTWORK — Exact 3D Golden XM Trophy Cup + Podiums + Coin Stacks
   matching my.xm.com/competitions/list/in-progress (step_126_shot_1_competitions.png)
   ========================================================================== */
const HeroArenaTrophyVisual: React.FC = () => (
  <svg
    viewBox="0 0 560 260"
    className="w-full h-full object-cover select-none pointer-events-none"
    preserveAspectRatio="xMaxYMid slice"
    aria-hidden="true"
  >
    <defs>
      {/* Arena diagonal blue-silver spotlight */}
      <radialGradient id="arena-spot-main" cx="82%" cy="18%" r="72%">
        <stop offset="0%" stopColor="#6ea0ea" stopOpacity="0.68" />
        <stop offset="32%" stopColor="#26457d" stopOpacity="0.52" />
        <stop offset="68%" stopColor="#0a1630" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </radialGradient>
      {/* Left-side pure black fade so text side is pitch black */}
      <linearGradient id="arena-left-fade" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#000000" stopOpacity="1" />
        <stop offset="28%" stopColor="#000000" stopOpacity="0.92" />
        <stop offset="52%" stopColor="#000000" stopOpacity="0.25" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
      </linearGradient>
      {/* Spotlight beam cone from top-right */}
      <linearGradient id="arena-beam" x1="100%" y1="0%" x2="22%" y2="95%">
        <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.42" />
        <stop offset="45%" stopColor="#60a5fa" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
      </linearGradient>
      {/* Floor metallic sheen */}
      <linearGradient id="arena-floor" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#02040a" />
        <stop offset="45%" stopColor="#1b263b" />
        <stop offset="78%" stopColor="#475569" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.55" />
      </linearGradient>
      {/* Rich 3D brushed gold for trophy */}
      <linearGradient id="trophy-gold-cup" x1="0%" y1="0%" x2="100%" y2="12%">
        <stop offset="0%" stopColor="#854d0e" />
        <stop offset="22%" stopColor="#eab308" />
        <stop offset="46%" stopColor="#fef08a" />
        <stop offset="68%" stopColor="#d97706" />
        <stop offset="88%" stopColor="#92400e" />
        <stop offset="100%" stopColor="#fde047" />
      </linearGradient>
      <linearGradient id="trophy-gold-dark" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#facc15" />
        <stop offset="55%" stopColor="#b45309" />
        <stop offset="100%" stopColor="#713f12" />
      </linearGradient>
      <linearGradient id="trophy-coin-face" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef9c3" />
        <stop offset="45%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#92400e" />
      </linearGradient>
      <linearGradient id="podium-navy" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0f172a" />
        <stop offset="30%" stopColor="#263656" />
        <stop offset="62%" stopColor="#3b5079" />
        <stop offset="88%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0b1222" />
      </linearGradient>
      <linearGradient id="podium-top" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="50%" stopColor="#475d87" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
      <linearGradient id="xm-ribbon" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1e3a8a" />
        <stop offset="50%" stopColor="#0f172a" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
    </defs>

    {/* Spotlight Backdrop */}
    <rect x="0" y="0" width="560" height="260" fill="url(#arena-spot-main)" />

    {/* Curved Arena Horizontal Metallic Louver Lines */}
    <g stroke="#60a5fa" strokeOpacity="0.16" fill="none">
      {[28, 48, 68, 88, 108, 128, 148, 168, 188, 208].map((y, idx) => (
        <path
          key={y}
          d={`M 90 ${y + 18} Q 340 ${y - 6} 560 ${y - 18}`}
          strokeWidth={idx % 2 === 0 ? '1.3' : '0.8'}
        />
      ))}
    </g>

    {/* Diagonal Stadium Light Cone */}
    <polygon points="240,0 560,0 560,210 175,260" fill="url(#arena-beam)" />

    {/* Studio Floor Reflection */}
    <rect x="0" y="232" width="560" height="28" fill="url(#arena-floor)" />
    <line x1="120" y1="232" x2="560" y2="232" stroke="#94a3b8" strokeOpacity="0.22" strokeWidth="1" />

    {/* ================= LEFT PODIUM + GOLD COIN STACKS ================= */}
    <g transform="translate(238, 162)">
      {/* Coin Stack Back-Right */}
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={`lc1-${i}`} transform={`translate(56, ${48 - i * 4.2})`}>
          <ellipse cx="0" cy="2" rx="16" ry="4.4" fill="#92400e" />
          <ellipse cx="0" cy="0" rx="16" ry="4.4" fill="url(#trophy-coin-face)" />
        </g>
      ))}
      {/* Coin Stack Mid */}
      {Array.from({ length: 7 }).map((_, i) => (
        <g key={`lc2-${i}`} transform={`translate(34, ${53 - i * 4.2})`}>
          <ellipse cx="0" cy="2" rx="14.5" ry="4" fill="#854d0e" />
          <ellipse cx="0" cy="0" rx="14.5" ry="4" fill="url(#trophy-coin-face)" />
        </g>
      ))}
      {/* Coin Stack Front-Left */}
      {Array.from({ length: 4 }).map((_, i) => (
        <g key={`lc3-${i}`} transform={`translate(18, ${56 - i * 4.2})`}>
          <ellipse cx="0" cy="2" rx="12.5" ry="3.5" fill="#78350f" />
          <ellipse cx="0" cy="0" rx="12.5" ry="3.5" fill="url(#trophy-coin-face)" />
        </g>
      ))}
      {/* Cylindrical Left Podium */}
      <rect x="0" y="62" width="90" height="24" rx="2" fill="url(#podium-navy)" />
      <ellipse cx="45" cy="62" rx="45" ry="5.5" fill="url(#podium-top)" />
      <ellipse cx="45" cy="86" rx="45" ry="5.5" fill="#0b1222" />
    </g>

    {/* ================= RIGHT PODIUM + GOLD COIN STACKS ================= */}
    <g transform="translate(460, 178)">
      {/* Coin Stack Back */}
      {Array.from({ length: 10 }).map((_, i) => (
        <g key={`rc1-${i}`} transform={`translate(42, ${46 - i * 4.2})`}>
          <ellipse cx="0" cy="2" rx="15" ry="4.2" fill="#92400e" />
          <ellipse cx="0" cy="0" rx="15" ry="4.2" fill="url(#trophy-coin-face)" />
        </g>
      ))}
      {/* Coin Stack Front */}
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={`rc2-${i}`} transform={`translate(22, ${50 - i * 4.2})`}>
          <ellipse cx="0" cy="2" rx="13.5" ry="3.8" fill="#854d0e" />
          <ellipse cx="0" cy="0" rx="13.5" ry="3.8" fill="url(#trophy-coin-face)" />
        </g>
      ))}
      {/* Cylindrical Right Podium */}
      <rect x="0" y="54" width="76" height="16" rx="2" fill="url(#podium-navy)" />
      <ellipse cx="38" cy="54" rx="38" ry="4.8" fill="url(#podium-top)" />
      <ellipse cx="38" cy="70" rx="38" ry="4.8" fill="#0b1222" />
    </g>

    {/* ================= CENTER PODIUM + 3D GOLDEN XM TROPHY ================= */}
    <g transform="translate(316, 18)">
      {/* Golden Ambient Glow Behind Trophy */}
      <ellipse cx="80" cy="96" rx="76" ry="68" fill="#f59e0b" opacity="0.14" />

      {/* Center Tall Cylindrical Podium */}
      <rect x="14" y="196" width="132" height="36" rx="3" fill="url(#podium-navy)" />
      <ellipse cx="80" cy="196" rx="66" ry="7.5" fill="url(#podium-top)" />
      <ellipse cx="80" cy="232" rx="66" ry="7.5" fill="#09101f" />

      {/* Trophy Base Pedestal */}
      <ellipse cx="80" cy="194" rx="42" ry="6.5" fill="#78350f" />
      <rect x="42" y="179" width="76" height="15" rx="3" fill="url(#trophy-gold-cup)" />
      <ellipse cx="80" cy="179" rx="38" ry="5.2" fill="#fde047" />
      {/* Stem & Collar */}
      <path d="M62 178 C66 164 68 152 68 140 L92 140 C92 152 94 164 98 178 Z" fill="url(#trophy-gold-cup)" />
      <ellipse cx="80" cy="146" rx="18" ry="5" fill="url(#trophy-gold-dark)" />

      {/* Left Curved Handle */}
      <path
        d="M36 52 C8 50 6 92 26 116 C35 126 48 130 56 130 L56 118 C46 117 37 110 31 100 C21 84 22 65 37 64 Z"
        fill="url(#trophy-gold-cup)"
        stroke="#78350f"
        strokeWidth="0.8"
      />
      {/* Right Curved Handle */}
      <path
        d="M124 52 C152 50 154 92 134 116 C125 126 112 130 104 130 L104 118 C114 117 123 110 129 100 C139 84 138 65 123 64 Z"
        fill="url(#trophy-gold-cup)"
        stroke="#78350f"
        strokeWidth="0.8"
      />

      {/* Overflowing Gold Coins Inside Trophy Cup */}
      <circle cx="58" cy="34" r="14" fill="url(#trophy-coin-face)" stroke="#78350f" strokeWidth="1" />
      <circle cx="76" cy="28" r="16" fill="url(#trophy-coin-face)" stroke="#78350f" strokeWidth="1" />
      <circle cx="96" cy="33" r="15" fill="url(#trophy-coin-face)" stroke="#78350f" strokeWidth="1" />
      <circle cx="80" cy="40" r="15" fill="#fde047" stroke="#b45309" strokeWidth="1" />
      {/* Prominent angled coin perched on right rim */}
      <g transform="translate(103, 47) rotate(18)">
        <ellipse cx="0" cy="0" rx="14" ry="11.5" fill="url(#trophy-coin-face)" stroke="#78350f" strokeWidth="1.2" />
        <ellipse cx="0" cy="0" rx="10" ry="8" fill="none" stroke="#fef9c3" strokeWidth="0.9" strokeOpacity="0.8" />
        <text x="0" y="3.5" textAnchor="middle" fill="#78350f" fontSize="9" fontWeight="800">
          $
        </text>
      </g>

      {/* Main Trophy Cup Bowl */}
      <path
        d="M32 42 L128 42 C126 98 114 136 80 142 C46 136 34 98 32 42 Z"
        fill="url(#trophy-gold-cup)"
      />
      {/* Specular vertical highlight on cup */}
      <path
        d="M66 46 L82 46 C81 94 79 124 76 137 C68 128 66 96 66 46 Z"
        fill="#fef9c3"
        opacity="0.34"
      />
      {/* Top Cup Rim */}
      <ellipse cx="80" cy="42" rx="48" ry="8.5" fill="#92400e" />
      <ellipse cx="80" cy="41" rx="48" ry="7" fill="none" stroke="#fef08a" strokeWidth="2.4" />

      {/* Draped Navy-Silver XM Ribbon down Left Side of Cup */}
      <g>
        <path
          d="M44 42 C44 82 54 128 58 168 L74 164 C69 124 60 80 61 42 Z"
          fill="url(#xm-ribbon)"
          stroke="#93c5fd"
          strokeWidth="0.7"
          strokeOpacity="0.55"
        />
        <g fill="#f8fafc" fontSize="8.5" fontWeight="800" letterSpacing="0.8" opacity="0.92">
          <text transform="translate(55, 66) rotate(-83)">XM</text>
          <text transform="translate(59, 98) rotate(-83)">XM</text>
          <text transform="translate(63, 130) rotate(-83)">XM</text>
          <text transform="translate(66, 158) rotate(-83)">XM</text>
        </g>
      </g>
    </g>

    {/* Subtle Floating Light Particles */}
    <g fill="#fef9c3" opacity="0.55">
      <circle cx="486" cy="44" r="1.4" />
      <circle cx="515" cy="72" r="1.1" />
      <circle cx="458" cy="28" r="1" />
      <circle cx="310" cy="64" r="1.2" />
      <circle cx="534" cy="118" r="1.3" />
    </g>

    {/* Smooth Left Black Fade Overlay */}
    <rect x="0" y="0" width="260" height="260" fill="url(#arena-left-fade)" />
  </svg>
);

/* ==========================================================================
   GLOSSY 3D COMPETITION CARD ARTWORKS
   - demo-weekly: Purple glossy card with phone + golden trophy + "$25,000 / DEMO" spiral ribbon
   - daily-arena: Midnight obsidian-blue card with 3D metallic blue "24h" stopwatch + orbiting gold coins
   - monthly-pro / upcoming themes: Rich custom 3D vector graphics
   ========================================================================== */
const CompetitionCardArtwork: React.FC<{ theme: CompetitionArtTheme }> = ({ theme }) => {
  switch (theme) {
    case 'demo-weekly':
      return (
        <svg
          viewBox="0 0 380 220"
          className="w-full h-full object-cover select-none pointer-events-none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="dw-glow" cx="54%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.95" />
              <stop offset="48%" stopColor="#5b21b6" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#1e0b4b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="dw-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="48%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
            <linearGradient id="dw-ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#e9d5ff" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.32" />
            </linearGradient>
            <linearGradient id="dw-phone" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2e2359" />
              <stop offset="50%" stopColor="#140e2d" />
              <stop offset="100%" stopColor="#090617" />
            </linearGradient>
          </defs>

          <rect width="380" height="220" fill="url(#dw-glow)" />

          {/* Floating Purple Metallic $ Symbols & Confetti */}
          <g fill="#7c3aed" opacity="0.55" fontWeight="800">
            <text x="26" y="176" fontSize="54" transform="rotate(-18 26 176)">$</text>
            <text x="286" y="156" fontSize="46" transform="rotate(16 286 156)">$</text>
            <text x="90" y="64" fontSize="28" transform="rotate(-24 90 64)">$</text>
          </g>
          <g fill="#facc15" opacity="0.75">
            <circle cx="88" cy="24" r="3" />
            <circle cx="298" cy="36" r="2.5" />
            <rect x="44" y="114" width="7" height="4" rx="1" transform="rotate(35 44 114)" fill="#f59e0b" />
            <rect x="330" y="92" width="6" height="4" rx="1" transform="rotate(-28 330 92)" fill="#a855f7" />
          </g>

          {/* Tilted Dark Smartphone Platform */}
          <g transform="translate(194, 158) rotate(12)">
            <ellipse cx="0" cy="22" rx="130" ry="26" fill="#09031c" opacity="0.72" />
            <rect
              x="-124"
              y="-22"
              width="248"
              height="54"
              rx="18"
              fill="#3b2c70"
              transform="skewX(-34)"
            />
            <rect
              x="-120"
              y="-27"
              width="246"
              height="52"
              rx="16"
              fill="url(#dw-phone)"
              stroke="#7c6aa8"
              strokeWidth="1.3"
              transform="skewX(-34)"
            />
            {/* Glowing golden reflection pool on phone screen */}
            <ellipse cx="6" cy="-2" rx="58" ry="15" fill="#f59e0b" opacity="0.38" />
          </g>

          {/* Back Translucent Ribbon Loop */}
          <path
            d="M112 72 C120 42 268 42 284 72"
            fill="none"
            stroke="url(#dw-ribbon)"
            strokeWidth="22"
            strokeLinecap="round"
          />

          {/* 3D Golden Trophy Cup */}
          <g transform="translate(142, 18)">
            {/* Base */}
            <ellipse cx="62" cy="138" rx="34" ry="8" fill="#78350f" />
            <rect x="36" y="126" width="52" height="12" rx="3" fill="url(#dw-gold)" />
            <path d="M50 126 L54 96 L70 96 L74 126 Z" fill="url(#dw-gold)" />
            {/* Handles */}
            <path
              d="M28 24 C8 24 8 62 24 78 C32 86 42 88 48 88 L48 78 C39 77 32 71 28 62 C22 50 22 36 32 34 Z"
              fill="url(#dw-gold)"
            />
            <path
              d="M96 24 C116 24 116 62 100 78 C92 86 82 88 76 88 L76 78 C85 77 92 71 96 62 C102 50 102 36 92 34 Z"
              fill="url(#dw-gold)"
            />
            {/* Cup Body */}
            <path
              d="M24 20 L100 20 C98 66 88 94 62 100 C36 94 26 66 24 20 Z"
              fill="url(#dw-gold)"
            />
            <ellipse cx="62" cy="20" rx="38" ry="9" fill="#92400e" />
            <ellipse cx="62" cy="19" rx="38" ry="8" fill="none" stroke="#fef08a" strokeWidth="2.5" />
          </g>

          {/* Front Translucent Swirling "$25,000" & "DEMO" Ribbon Bands */}
          <g>
            {/* Upper Band: $25,000 */}
            <path
              d="M98 78 C118 110 264 114 290 78"
              fill="none"
              stroke="url(#dw-ribbon)"
              strokeWidth="26"
              strokeLinecap="round"
            />
            <path
              d="M98 78 C118 110 264 114 290 78"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
            <text
              x="194"
              y="102"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="17"
              fontWeight="800"
              letterSpacing="0.8"
              opacity="0.92"
            >
              $25,000 · $25,000
            </text>

            {/* Lower Band: DEMO */}
            <path
              d="M108 114 C132 142 254 146 276 116"
              fill="none"
              stroke="url(#dw-ribbon)"
              strokeWidth="23"
              strokeLinecap="round"
            />
            <text
              x="192"
              y="136"
              textAnchor="middle"
              fill="#f3e8ff"
              fontSize="15"
              fontWeight="800"
              letterSpacing="1.6"
              opacity="0.9"
            >
              DEMO   DEMO
            </text>
          </g>
        </svg>
      );

    case 'daily-arena':
      return (
        <svg
          viewBox="0 0 380 220"
          className="w-full h-full object-cover select-none pointer-events-none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="da-bg-glow" cx="50%" cy="54%" r="55%">
              <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.82" />
              <stop offset="52%" stopColor="#0f2557" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#04091a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="da-case-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="40%" stopColor="#2563eb" />
              <stop offset="80%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <radialGradient id="da-dial" cx="42%" cy="38%" r="64%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="72%" stopColor="#dbeafe" />
              <stop offset="100%" stopColor="#93c5fd" />
            </radialGradient>
            <linearGradient id="da-coin" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>

          <rect width="380" height="220" fill="url(#da-bg-glow)" />

          {/* Glowing Cyan Vortex Energy Trails around Stopwatch */}
          <g fill="none">
            <ellipse
              cx="190"
              cy="144"
              rx="156"
              ry="42"
              stroke="#38bdf8"
              strokeOpacity="0.45"
              strokeWidth="4"
            />
            <ellipse
              cx="190"
              cy="146"
              rx="136"
              ry="34"
              stroke="#93c5fd"
              strokeOpacity="0.35"
              strokeWidth="2"
            />
            <ellipse
              cx="190"
              cy="150"
              rx="116"
              ry="26"
              stroke="#2563eb"
              strokeOpacity="0.6"
              strokeWidth="6"
            />
          </g>

          {/* 3D Metallic Blue Stopwatch Tilted */}
          <g transform="translate(186, 122) rotate(-14)">
            {/* Top Crown & Side Pusher */}
            <rect x="-14" y="-88" width="28" height="20" rx="5" fill="url(#da-case-blue)" />
            <rect x="44" y="-70" width="18" height="16" rx="4" transform="rotate(34 53 -62)" fill="url(#da-case-blue)" />

            {/* Thick 3D Metallic Bezel Shadow */}
            <ellipse cx="4" cy="10" rx="78" ry="64" fill="#0b1f52" />
            <ellipse cx="0" cy="0" rx="78" ry="64" fill="url(#da-case-blue)" stroke="#93c5fd" strokeWidth="2" />

            {/* White-Ice Dial Face */}
            <ellipse cx="0" cy="0" rx="60" ry="48" fill="url(#da-dial)" stroke="#1d4ed8" strokeWidth="3" />

            {/* Dial Tick Marks */}
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = Math.cos(rad) * 46;
              const y1 = Math.sin(rad) * 36;
              const x2 = Math.cos(rad) * 53;
              const y2 = Math.sin(rad) * 42;
              return (
                <line
                  key={deg}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#1e3a8a"
                  strokeWidth={deg % 90 === 0 ? '3' : '1.6'}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Clock Hands */}
            <line x1="0" y1="0" x2="-18" y2="-22" stroke="#1e3a8a" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="0" y1="0" x2="26" y2="-16" stroke="#1d4ed8" strokeWidth="4.2" strokeLinecap="round" />
            <circle cx="0" cy="0" r="6" fill="#1e3a8a" />

            {/* Bold "24h" Label inside Dial */}
            <text
              x="0"
              y="32"
              textAnchor="middle"
              fill="#0f2557"
              fontSize="24"
              fontWeight="900"
              letterSpacing="-0.5"
            >
              24h
            </text>
          </g>

          {/* 4 Orbiting 3D Gold "$" Coins around Top-Right Rim */}
          {[
            { x: 162, y: 34, r: 16, rot: -18 },
            { x: 204, y: 36, r: 18, rot: -4 },
            { x: 248, y: 58, r: 21, rot: 14 },
            { x: 282, y: 92, r: 19, rot: 26 },
          ].map((c, idx) => (
            <g key={idx} transform={`translate(${c.x}, ${c.y}) rotate(${c.rot})`}>
              <circle cx="2" cy="3" r={c.r} fill="#78350f" />
              <circle cx="0" cy="0" r={c.r} fill="url(#da-coin)" stroke="#fef9c3" strokeWidth="1.2" />
              <circle
                cx="0"
                cy="0"
                r={c.r - 4}
                fill="none"
                stroke="#b45309"
                strokeWidth="1.1"
              />
              <text
                x="0"
                y="5"
                textAnchor="middle"
                fill="#92400e"
                fontSize={c.r * 0.9}
                fontWeight="900"
              >
                $
              </text>
            </g>
          ))}
        </svg>
      );

    case 'monthly-pro':
    case 'grand-fx':
      return (
        <svg
          viewBox="0 0 380 220"
          className="w-full h-full object-cover select-none pointer-events-none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="mp-glow" cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.62" />
              <stop offset="52%" stopColor="#064e3b" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#040d14" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="mp-gold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="45%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>
          <rect width="380" height="220" fill="url(#mp-glow)" />
          <ellipse cx="190" cy="146" rx="135" ry="30" fill="none" stroke="#34d399" strokeOpacity="0.35" strokeWidth="2.5" />
          <ellipse cx="190" cy="146" rx="95" ry="20" fill="none" stroke="#f59e0b" strokeOpacity="0.45" strokeWidth="2" />
          {/* 3D Championship Crown & Shield Emblem */}
          <g transform="translate(190, 96)">
            <polygon
              points="0,-54 48,-24 38,32 0,56 -38,32 -48,-24"
              fill="#0a2926"
              stroke="url(#mp-gold)"
              strokeWidth="4"
            />
            <path
              d="M-28 8 L-20 -18 L-6 -4 L0 -24 L6 -4 L20 -18 L28 8 Z"
              fill="url(#mp-gold)"
            />
            <rect x="-26" y="12" width="52" height="8" rx="3" fill="url(#mp-gold)" />
          </g>
          {/* Floating Gold Coins */}
          <circle cx="96" cy="64" r="14" fill="url(#mp-gold)" stroke="#fef9c3" strokeWidth="1" />
          <circle cx="288" cy="76" r="16" fill="url(#mp-gold)" stroke="#fef9c3" strokeWidth="1" />
          <circle cx="268" cy="136" r="11" fill="url(#mp-gold)" opacity="0.85" />
        </svg>
      );

    case 'gold-cup':
      return (
        <svg
          viewBox="0 0 380 220"
          className="w-full h-full object-cover select-none pointer-events-none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="gc-glow" cx="50%" cy="46%" r="55%">
              <stop offset="0%" stopColor="#d97706" stopOpacity="0.72" />
              <stop offset="55%" stopColor="#78350f" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#120904" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="gc-bar" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>
          <rect width="380" height="220" fill="url(#gc-glow)" />
          {/* Isometric Bullion Bars */}
          <g transform="translate(190, 114)">
            <polygon points="-76,12 -20,-18 76,-4 22,28" fill="url(#gc-bar)" stroke="#fef08a" strokeWidth="1.2" />
            <polygon points="-76,12 22,28 18,46 -80,28" fill="#b45309" />
            <polygon points="22,28 76,-4 72,14 18,46" fill="#78350f" />
            <polygon points="-50,-16 -6,-40 62,-28 20,-2" fill="url(#gc-bar)" stroke="#fef9c3" strokeWidth="1.2" />
            <text x="2" y="-14" textAnchor="middle" fill="#78350f" fontSize="13" fontWeight="900">
              999.9 GOLD
            </text>
          </g>
        </svg>
      );

    case 'crypto-sprint':
    default:
      return (
        <svg
          viewBox="0 0 380 220"
          className="w-full h-full object-cover select-none pointer-events-none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="cs-glow" cx="50%" cy="46%" r="55%">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.78" />
              <stop offset="55%" stopColor="#1e1b4b" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#070b1a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="cs-coin" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#f7931a" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
          <rect width="380" height="220" fill="url(#cs-glow)" />
          <circle cx="190" cy="102" r="50" fill="url(#cs-coin)" stroke="#fef9c3" strokeWidth="2.5" />
          <circle cx="190" cy="102" r="40" fill="none" stroke="#92400e" strokeWidth="1.5" />
          <text x="190" y="120" textAnchor="middle" fill="#ffffff" fontSize="50" fontWeight="900">
            ₿
          </text>
        </svg>
      );
  }
};

const getCardBackdropStyle = (theme: CompetitionArtTheme): string => {
  switch (theme) {
    case 'demo-weekly':
      return 'linear-gradient(180deg, #4b1d95 0%, #371376 44%, #1e0b4a 72%, #130833 100%)';
    case 'daily-arena':
      return 'linear-gradient(180deg, #04091b 0%, #071330 46%, #050b1c 74%, #030712 100%)';
    case 'monthly-pro':
    case 'grand-fx':
      return 'linear-gradient(180deg, #062122 0%, #092c2a 46%, #07191d 74%, #050d14 100%)';
    case 'gold-cup':
      return 'linear-gradient(180deg, #3b1905 0%, #2b1307 46%, #180b05 74%, #0e0704 100%)';
    case 'crypto-sprint':
    default:
      return 'linear-gradient(180deg, #0d1b4c 0%, #111c48 46%, #0b112c 74%, #060918 100%)';
  }
};

export const CompetitionsPage: React.FC = () => {
  const {
    navigate,
    selectedAccount,
    showToast,
    joinedCompetitions,
    setJoinedCompetitions,
    remindedCompetitionIds: remindedIds,
    setRemindedCompetitionIds: setRemindedIds,
  } = useAppState();

  const [mainTab, setMainTab] = useState<MainCompetitionsTab>('competitions');
  const [statusFilter, setStatusFilter] = useState<CompetitionStatusFilter>('In Progress');

  const [leaderboardId, setLeaderboardId] = useState<string>('demo-weekly');
  const [detailModalComp, setDetailModalComp] = useState<CompetitionItem | null>(null);

  // Live ticking seconds elapsed since page mount so every competition timer ticks live
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const joinedIdSet = useMemo(
    () => new Set(joinedCompetitions.map((j) => j.competitionId)),
    [joinedCompetitions]
  );

  const allCompById = useMemo(() => {
    const map = new Map<string, CompetitionItem>();
    [...IN_PROGRESS_COMPETITIONS, ...UPCOMING_COMPETITIONS, ...ENDED_COMPETITIONS].forEach(
      (c) => map.set(c.id, c)
    );
    return map;
  }, []);

  const handleJoinCompetition = (comp: CompetitionItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    if (joinedIdSet.has(comp.id)) {
      setStatusFilter('Participating');
      return;
    }

    const entry: JoinedCompetition = {
      competitionId: comp.id,
      joinedAt: 'Just now',
      rank: Math.max(12, Math.floor(comp.participants * 0.28)),
      returnPercent: 0.0,
      trades: 0,
      prizeEstimate: `Top ${comp.winnersCount} share ${comp.prizePool}`,
    };

    setJoinedCompetitions((prev) => [entry, ...prev]);
    showToast(
      `Joined ${comp.title}! Linked to ${selectedAccount.accountType} #${selectedAccount.id}.`
    );
    setDetailModalComp(null);
  };

  const handleLeaveCompetition = (compId: string) => {
    const comp = allCompById.get(compId);
    setJoinedCompetitions((prev) => prev.filter((j) => j.competitionId !== compId));
    showToast(`Withdrew from ${comp?.title ?? 'competition'}.`);
  };

  const handleToggleRemind = (comp: CompetitionItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const active = remindedIds.includes(comp.id);
    if (active) {
      setRemindedIds((prev) => prev.filter((id) => id !== comp.id));
      showToast(`Reminder removed for ${comp.title}.`);
    } else {
      setRemindedIds((prev) => [...prev, comp.id]);
      showToast(`Reminder set! We'll alert you when ${comp.title} goes live.`);
    }
  };

  const openHallOfFameFor = (compId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const mappedKey =
      compId in LEADERBOARD_BY_COMPETITION
        ? compId
        : compId.includes('daily')
        ? 'daily-arena-5k'
        : compId.includes('monthly') || compId.includes('october')
        ? 'top-trader-monthly'
        : 'demo-weekly';
    setLeaderboardId(mappedKey);
    setMainTab('hall-of-fame');
    setDetailModalComp(null);
  };

  const leaderboardEntries =
    LEADERBOARD_BY_COMPETITION[leaderboardId] ?? LEADERBOARD_BY_COMPETITION['demo-weekly'];
  const podiumTop3 = leaderboardEntries.slice(0, 3);

  /* Reusable Glossy Competition Card (matches step_126_shot_1_competitions.png 1:1) */
  const renderCompetitionCard = (comp: CompetitionItem) => {
    const isJoined = joinedIdSet.has(comp.id);
    const isReminded = remindedIds.includes(comp.id);
    const remainingSec = Math.max(0, comp.initialSecondsLeft - elapsedSec);
    const timerText =
      comp.countdownPrefix === 'ENDED'
        ? `ENDED ${comp.endedWinner?.endedDate ?? ''}`
        : `${comp.countdownPrefix} ${formatCountdown(remainingSec)}`;

    return (
      <article
        key={comp.id}
        onClick={() => setDetailModalComp(comp)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setDetailModalComp(comp);
          }
        }}
        style={{ background: getCardBackdropStyle(comp.theme) }}
        className="rounded-[20px] overflow-hidden border border-[#2a334c] hover:border-[#43547a] transition-all cursor-pointer flex flex-col relative group text-left"
      >
        {/* Top 3D Artwork Stage */}
        <div className="relative h-[206px] w-full overflow-hidden">
          <CompetitionCardArtwork theme={comp.theme} />
          {/* Bottom smooth gradient blend into card info area */}
          <div
            className="absolute inset-x-0 bottom-0 h-[72px] pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,12,24,0) 0%, rgba(10,12,24,0.72) 100%)',
            }}
          />
        </div>

        {/* Lower Info Body */}
        <div className="relative z-10 px-[18px] pb-[18px] -mt-[26px] flex flex-col flex-1">
          {/* Frosted Pill Badges Row: FREE ENTRY / ENTRY FEE $5 + ENDS IN ... */}
          <div className="flex items-center gap-[6px] flex-wrap mb-[12px]">
            <span className="inline-flex items-center gap-[5px] px-[9px] py-[4px] rounded-full bg-white/15 backdrop-blur-md border border-white/15 text-white text-[10px] font-semibold uppercase tracking-[0.03em] leading-none">
              <svg viewBox="0 0 14 14" className="w-[11px] h-[11px] shrink-0" fill="none">
                <rect
                  x="1.5"
                  y="3"
                  width="11"
                  height="8"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M4.5 7H9.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
              {comp.entryBadge}
            </span>

            <span className="inline-flex items-center gap-[5px] px-[9px] py-[4px] rounded-full bg-white/15 backdrop-blur-md border border-white/15 text-white text-[10px] font-semibold uppercase tracking-[0.03em] leading-none tabular-nums">
              <svg viewBox="0 0 14 14" className="w-[11px] h-[11px] shrink-0" fill="none">
                <circle cx="7" cy="7" r="5.2" stroke="currentColor" strokeWidth="1.2" />
                <path
                  d="M7 4.2V7.2L9 8.4"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
              {timerText}
            </span>
          </div>

          {/* Competition Bold Title */}
          <h2 className="text-[18px] font-bold text-white leading-[23px] tracking-[-0.01em] mb-[10px] m-0">
            {comp.title}
          </h2>

          {/* ✦ PRIZE POOL + Metallic Gold Prize Figure */}
          <div className="mb-[14px]">
            <div className="flex items-center gap-[5px] text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#cbd5e1]/85 mb-[2px]">
              <svg viewBox="0 0 14 14" className="w-[12px] h-[12px] text-[#eab308]" fill="currentColor">
                <path d="M7 0.8L8.4 5.2L12.8 6.6L8.4 8L7 12.4L5.6 8L1.2 6.6L5.6 5.2L7 0.8Z" />
              </svg>
              <span>PRIZE POOL</span>
            </div>
            <div className="text-[28px] font-extrabold leading-[32px] tabular-nums bg-gradient-to-b from-[#fef08a] via-[#f5b82e] to-[#d97706] bg-clip-text text-transparent">
              {comp.prizePool}
            </div>
          </div>

          {/* Ended Winner Strip (only for Ended tab) */}
          {comp.status === 'ended' && comp.endedWinner && (
            <div className="mb-[14px] rounded-[10px] bg-black/35 border border-white/10 px-3 py-2 flex items-center justify-between text-[12px]">
              <span className="text-[#cbd5e1]">
                🏆 {comp.endedWinner.countryFlag} {comp.endedWinner.trader}
              </span>
              <span className="font-bold text-[#47cd89] tabular-nums">
                +{comp.endedWinner.returnPercent.toFixed(1)}%
              </span>
            </div>
          )}

          {/* Footer: Participants + CTA */}
          <div className="mt-auto pt-[12px] border-t border-white/10 flex items-center justify-between gap-2">
            <div className="text-[11.5px] text-[#cbd5e1]/80 tabular-nums">
              <span className="text-white font-semibold">
                {(comp.participants + (isJoined ? 1 : 0)).toLocaleString('en-US')}
              </span>{' '}
              Traders · {comp.winnersCount} Winners
            </div>

            {comp.status === 'in-progress' && (
              <button
                type="button"
                onClick={(e) => handleJoinCompetition(comp, e)}
                className={`h-[34px] px-[18px] rounded-full text-[12.5px] font-bold transition-colors shrink-0 ${
                  isJoined
                    ? 'bg-[#17b26a] hover:bg-[#129356] text-white'
                    : 'bg-white hover:bg-slate-200 text-black'
                }`}
              >
                {isJoined ? 'Joined ✓' : 'Join'}
              </button>
            )}

            {comp.status === 'upcoming' && (
              <button
                type="button"
                onClick={(e) => handleToggleRemind(comp, e)}
                className={`h-[34px] px-[14px] rounded-full text-[12px] font-semibold transition-colors shrink-0 ${
                  isReminded
                    ? 'bg-[#2e90fa] text-white'
                    : 'bg-white/15 hover:bg-white/25 text-white border border-white/15'
                }`}
              >
                {isReminded ? 'Reminded ✓' : 'Remind Me'}
              </button>
            )}

            {comp.status === 'ended' && (
              <button
                type="button"
                onClick={(e) => openHallOfFameFor(comp.id, e)}
                className="h-[34px] px-[14px] rounded-full bg-white/15 hover:bg-white/25 border border-white/15 text-white text-[12px] font-semibold transition-colors shrink-0"
              >
                Results
              </button>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="w-full max-w-[1150px] mx-auto px-4 desktop:px-0 pt-[16px] pb-[40px]">
      {/* Page Title */}
      <h1 className="text-[22px] font-bold text-white leading-[28px] tracking-[-0.01em] mb-[10px]">
        Competitions
      </h1>

      {/* Underline Tab Strip: Competitions | Hall of Fame | History */}
      <div className="mb-[20px]">
        <div
          role="tablist"
          aria-label="Competitions Navigation"
          className="inline-flex items-center gap-6 border-b border-[#1d263a]"
        >
          {(
            [
              { id: 'competitions', label: 'Competitions' },
              { id: 'hall-of-fame', label: 'Hall of Fame' },
              { id: 'history', label: 'History' },
            ] as const
          ).map((tab) => {
            const active = mainTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMainTab(tab.id)}
                className={`pb-[10px] -mb-[1px] text-[14px] transition-colors whitespace-nowrap ${
                  active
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
          MAIN TAB 1: COMPETITIONS (1:1 Pixel Clone of step_126_shot_1_competitions.png)
          ==================================================================== */}
      {mainTab === 'competitions' && (
        <>
          {/* Dark Hero Banner */}
          <section
            aria-label="Enter the Competitions Arena"
            className="rounded-[20px] overflow-hidden min-h-[250px] bg-black relative flex flex-col md:flex-row items-center justify-between px-[28px] desktop:px-[36px] py-[32px] mb-[20px]"
          >
            {/* Left Text Block */}
            <div className="max-w-[480px] relative z-10">
              <div className="text-[11.5px] font-semibold tracking-[0.04em] text-[#eab308] uppercase mb-[10px]">
                DAILY BATTLES. REAL MARKETS. BIG REWARDS
              </div>
              <h2 className="text-[28px] desktop:text-[32px] font-bold leading-[1.15] text-white tracking-[-0.015em] mb-[12px] m-0">
                Enter the Competitions arena
              </h2>
              <p className="text-[14px] leading-[22px] text-[#cbd5e1] m-0">
                Battle traders worldwide to secure your place at the top of the leaderboard and
                win cash prizes.
              </p>
            </div>

            {/* Right 3D Trophy Arena Spotlight Visual */}
            <div className="w-full h-[200px] mt-4 md:mt-0 md:absolute md:right-0 md:top-0 md:bottom-0 md:h-full md:w-[560px]">
              <HeroArenaTrophyVisual />
            </div>
          </section>

          {/* 4 Status Filter Pills: Participating | In Progress | Upcoming | Ended */}
          <div
            role="tablist"
            aria-label="Competition Status Filter"
            className="flex items-center gap-2 flex-wrap mb-[20px]"
          >
            {STATUS_PILLS.map((pill) => {
              const isActive = statusFilter === pill;
              return (
                <button
                  key={pill}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setStatusFilter(pill)}
                  className={`rounded-full px-4 py-1.5 text-[12.5px] transition-colors ${
                    isActive
                      ? 'bg-white text-black font-semibold'
                      : 'bg-[#1e2639] hover:bg-[#27324b] text-[#cbd5e1] hover:text-white font-medium'
                  }`}
                >
                  {pill}
                </button>
              );
            })}
          </div>

          {/* IN PROGRESS GRID (Default) */}
          {statusFilter === 'In Progress' && (
            <section
              aria-label="In Progress Competitions"
              className="grid grid-cols-1 md:grid-cols-2 desktop:grid-cols-3 gap-[18px]"
            >
              {IN_PROGRESS_COMPETITIONS.map((comp) => renderCompetitionCard(comp))}
            </section>
          )}

          {/* PARTICIPATING VIEW */}
          {statusFilter === 'Participating' && (
            <section aria-label="Participating Competitions" className="flex flex-col gap-[16px]">
              {joinedCompetitions.length === 0 ? (
                <div className="rounded-[20px] bg-[#161e31] border border-[#232d45] p-10 text-center flex flex-col items-center gap-3">
                  <h3 className="text-[16px] font-bold text-white m-0">
                    Not participating in any active arena yet
                  </h3>
                  <p className="text-[13px] text-[#8e9bb0] max-w-[400px] m-0">
                    Join DEMO WEEKLY for free or enter the $5,000 Daily Arena to start competing
                    for real cash prizes.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatusFilter('In Progress')}
                    className="mt-1 h-[38px] px-5 rounded-full bg-white hover:bg-slate-200 text-black text-[13px] font-semibold transition-colors"
                  >
                    Browse In Progress
                  </button>
                </div>
              ) : (
                joinedCompetitions.map((entry) => {
                  const comp = allCompById.get(entry.competitionId);
                  if (!comp) return null;
                  const remainingSec = Math.max(0, comp.initialSecondsLeft - elapsedSec);

                  return (
                    <div
                      key={entry.competitionId}
                      className="rounded-[20px] bg-[#161e31] border border-[#232d45] p-5 flex flex-col gap-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-[17px] font-bold text-white m-0">{comp.title}</h3>
                            <span className="px-2.5 py-0.5 rounded-md bg-[#123828] text-[#47cd89] text-[11px] font-semibold">
                              Active Entry
                            </span>
                            <span className="px-2.5 py-0.5 rounded-md bg-[#222d47] text-[#cbd5e1] text-[11px] font-semibold tabular-nums">
                              ENDS IN {formatCountdown(remainingSec)}
                            </span>
                          </div>
                          <div className="text-[12px] text-[#8e9bb0] mt-1">
                            Joined {entry.joinedAt} · Account #{selectedAccount.id} · Prize Pool{' '}
                            <span className="text-[#f5b82e] font-bold">{comp.prizePool}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            onClick={() => navigate('markets', { symbol: comp.featuredSymbol })}
                            className="h-[36px] px-4 rounded-full bg-white hover:bg-slate-200 text-black text-[12.5px] font-bold transition-colors"
                          >
                            Trade Now
                          </button>
                          <button
                            type="button"
                            onClick={() => openHallOfFameFor(comp.id)}
                            className="h-[36px] px-4 rounded-full bg-[#222d47] hover:bg-[#2d3b5c] text-white text-[12.5px] font-semibold transition-colors"
                          >
                            Leaderboard
                          </button>
                          <button
                            type="button"
                            onClick={() => handleLeaveCompetition(comp.id)}
                            className="h-[36px] px-3.5 rounded-full bg-[#451a22] hover:bg-[#5c212c] text-[#f97066] text-[12.5px] font-semibold transition-colors"
                          >
                            Leave
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-[10px]">
                        <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3.5 py-2.5">
                          <div className="text-[11px] text-[#8e9bb0]">Current Rank</div>
                          <div className="text-[16px] font-bold text-white tabular-nums mt-0.5">
                            #{entry.rank.toLocaleString('en-US')}
                          </div>
                        </div>
                        <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3.5 py-2.5">
                          <div className="text-[11px] text-[#8e9bb0]">Competition Return</div>
                          <div className="text-[16px] font-bold text-[#17b26a] tabular-nums mt-0.5">
                            +{entry.returnPercent.toFixed(1)}%
                          </div>
                        </div>
                        <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3.5 py-2.5">
                          <div className="text-[11px] text-[#8e9bb0]">Closed Trades</div>
                          <div className="text-[16px] font-bold text-white tabular-nums mt-0.5">
                            {entry.trades}
                          </div>
                        </div>
                        <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3.5 py-2.5">
                          <div className="text-[11px] text-[#8e9bb0]">Payout Tier</div>
                          <div className="text-[13px] font-semibold text-[#f5b82e] mt-1 truncate">
                            {entry.prizeEstimate}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </section>
          )}

          {/* UPCOMING GRID */}
          {statusFilter === 'Upcoming' && (
            <section
              aria-label="Upcoming Competitions"
              className="grid grid-cols-1 md:grid-cols-2 desktop:grid-cols-3 gap-[18px]"
            >
              {UPCOMING_COMPETITIONS.map((comp) => renderCompetitionCard(comp))}
            </section>
          )}

          {/* ENDED GRID */}
          {statusFilter === 'Ended' && (
            <section
              aria-label="Ended Competitions"
              className="grid grid-cols-1 md:grid-cols-2 desktop:grid-cols-3 gap-[18px]"
            >
              {ENDED_COMPETITIONS.map((comp) => renderCompetitionCard(comp))}
            </section>
          )}
        </>
      )}

      {/* ====================================================================
          MAIN TAB 2: HALL OF FAME (Leaderboard & Champion Podium)
          ==================================================================== */}
      {mainTab === 'hall-of-fame' && (
        <section aria-label="Hall of Fame Leaderboard" className="flex flex-col gap-[20px]">
          {/* Arena Selector Pills */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { id: 'demo-weekly', label: 'DEMO WEEKLY ($25,000)' },
                { id: 'daily-arena-5k', label: '$5,000 Daily Arena' },
                { id: 'top-trader-monthly', label: '$50,000 Top Trader Monthly' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLeaderboardId(opt.id)}
                  className={`rounded-full px-4 py-1.5 text-[12.5px] transition-colors ${
                    leaderboardId === opt.id
                      ? 'bg-white text-black font-semibold'
                      : 'bg-[#1e2639] hover:bg-[#27324b] text-[#cbd5e1] font-medium'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <span className="text-[12px] text-[#8e9bb0]">
              Verified standings · Ranked by Net Return %
            </span>
          </div>

          {/* Top 3 Champion Podium */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[14px] items-end">
            {podiumTop3.map((entry) => {
              const isFirst = entry.rank === 1;
              const isSecond = entry.rank === 2;
              const orderClass = isFirst
                ? 'sm:order-2'
                : isSecond
                ? 'sm:order-1'
                : 'sm:order-3';

              return (
                <div
                  key={entry.rank}
                  className={`${orderClass} rounded-[18px] border p-5 flex flex-col items-center text-center gap-2 ${
                    isFirst
                      ? 'bg-gradient-to-b from-[#231d3c] to-[#161e31] border-[#eab308]/50 sm:py-6'
                      : 'bg-[#161e31] border-[#232d45]'
                  }`}
                >
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                      isFirst
                        ? 'bg-[#eab308] text-black'
                        : isSecond
                        ? 'bg-[#cbd5e1] text-black'
                        : 'bg-[#d97706] text-black'
                    }`}
                  >
                    #{entry.rank} {isFirst ? 'Champion' : isSecond ? 'Runner-Up' : '3rd Place'}
                  </span>
                  <div
                    className="w-[48px] h-[48px] rounded-full flex items-center justify-center text-[15px] font-bold text-white border-2 border-white/20 mt-1"
                    style={{ background: entry.avatarBg }}
                  >
                    {entry.initials}
                  </div>
                  <div>
                    <div className="text-[14.5px] font-bold text-white">{entry.trader}</div>
                    <div className="text-[12px] text-[#8e9bb0]">
                      {entry.flag} {entry.countryName} · {entry.handle}
                    </div>
                  </div>
                  <div className="text-[22px] font-bold text-[#17b26a] tabular-nums">
                    +{entry.returnPercent.toFixed(1)}%
                  </div>
                  <div className="w-full pt-2.5 mt-1 border-t border-white/10 flex items-center justify-between text-[12px]">
                    <span className="text-[#8e9bb0] tabular-nums">{entry.trades} trades</span>
                    <span className="font-bold text-[#f5b82e] tabular-nums">{entry.prize}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Full Leaderboard Table */}
          <div className="rounded-[18px] bg-[#161e31] border border-[#232d45] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#232d45] flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-white m-0">Top Ranked Traders</h2>
              <span className="text-[12px] text-[#8e9bb0]">Updated live every 5 min</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[580px]">
                <thead>
                  <tr className="h-[42px] bg-[#131a2c] text-[#8e9bb0] text-[12px]">
                    <th className="font-medium text-left px-5 w-[72px]">Rank</th>
                    <th className="font-medium text-left px-3">Trader</th>
                    <th className="font-medium text-left px-3">Country</th>
                    <th className="font-medium text-right px-3">Return %</th>
                    <th className="font-medium text-right px-3">Prize</th>
                    <th className="font-medium text-right px-5">Trades</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboardEntries.map((row) => (
                    <tr
                      key={row.rank}
                      className="h-[54px] border-t border-[#222c42] hover:bg-[#1b253c] transition-colors"
                    >
                      <td className="px-5">
                        <span
                          className={`inline-flex items-center justify-center w-[26px] h-[26px] rounded-full text-[12px] font-bold tabular-nums ${
                            row.rank === 1
                              ? 'bg-[#eab308] text-black'
                              : row.rank === 2
                              ? 'bg-[#cbd5e1] text-black'
                              : row.rank === 3
                              ? 'bg-[#d97706] text-black'
                              : 'bg-[#222d47] text-[#cbd5e1]'
                          }`}
                        >
                          {row.rank}
                        </span>
                      </td>
                      <td className="px-3">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                            style={{ background: row.avatarBg }}
                          >
                            {row.initials}
                          </div>
                          <div>
                            <div className="text-[13.5px] font-semibold text-white leading-[18px]">
                              {row.trader}
                            </div>
                            <div className="text-[11.5px] text-[#8e9bb0]">{row.handle}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 text-[13px] text-[#cbd5e1]">
                        <span className="mr-1.5">{row.flag}</span>
                        {row.countryName}
                      </td>
                      <td className="px-3 text-right">
                        <span className="text-[13.5px] font-bold text-[#17b26a] tabular-nums">
                          +{row.returnPercent.toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-3 text-right">
                        <span className="px-2.5 py-1 rounded-md bg-[#452c14] text-[#f5b82e] text-[12.5px] font-bold tabular-nums">
                          {row.prize}
                        </span>
                      </td>
                      <td className="px-5 text-right text-[13px] text-[#cbd5e1] tabular-nums">
                        {row.trades}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          MAIN TAB 3: HISTORY
          ==================================================================== */}
      {mainTab === 'history' && (
        <section aria-label="Competition History" className="flex flex-col gap-[18px]">
          {/* Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[14px]">
            <div className="rounded-[18px] bg-[#161e31] border border-[#232d45] p-[18px]">
              <div className="text-[12px] text-[#8e9bb0]">Competitions Completed</div>
              <div className="text-[22px] font-bold text-white tabular-nums mt-1">
                {COMPETITION_HISTORY.length}
              </div>
              <div className="text-[11.5px] text-[#64758b] mt-1">All verified XM arenas</div>
            </div>
            <div className="rounded-[18px] bg-[#161e31] border border-[#232d45] p-[18px]">
              <div className="text-[12px] text-[#8e9bb0]">Best Finish</div>
              <div className="text-[22px] font-bold text-[#47cd89] tabular-nums mt-1">#19</div>
              <div className="text-[11.5px] text-[#64758b] mt-1">
                $5,000 Daily Arena #110
              </div>
            </div>
            <div className="rounded-[18px] bg-[#161e31] border border-[#232d45] p-[18px]">
              <div className="text-[12px] text-[#8e9bb0]">Total Prizes Earned</div>
              <div className="text-[22px] font-bold text-[#f5b82e] tabular-nums mt-1">
                $555.00
              </div>
              <div className="text-[11.5px] text-[#47cd89] mt-1">Credited to XM Wallet</div>
            </div>
          </div>

          {/* History Table */}
          <div className="rounded-[18px] bg-[#161e31] border border-[#232d45] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#232d45] flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-white m-0">Past Entries</h2>
              <span className="text-[12px] text-[#8e9bb0]">
                Account #{selectedAccount.id}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[600px]">
                <thead>
                  <tr className="h-[42px] bg-[#131a2c] text-[#8e9bb0] text-[12px]">
                    <th className="font-medium text-left px-5">Competition</th>
                    <th className="font-medium text-left px-3">Period</th>
                    <th className="font-medium text-right px-3">Final Rank</th>
                    <th className="font-medium text-right px-3">Net Return</th>
                    <th className="font-medium text-right px-3">Prize</th>
                    <th className="font-medium text-right px-5">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPETITION_HISTORY.map((item) => (
                    <tr
                      key={item.id}
                      className="h-[54px] border-t border-[#222c42] hover:bg-[#1b253c] transition-colors"
                    >
                      <td className="px-5">
                        <div className="text-[13.5px] font-semibold text-white">
                          {item.competitionTitle}
                        </div>
                        <div className="text-[11.5px] text-[#8e9bb0]">{item.tier} Arena</div>
                      </td>
                      <td className="px-3 text-[13px] text-[#cbd5e1]">{item.dateRange}</td>
                      <td className="px-3 text-right text-[13px] font-semibold text-white tabular-nums">
                        #{item.finalRank}{' '}
                        <span className="text-[#64758b] font-normal">
                          / {item.totalParticipants.toLocaleString('en-US')}
                        </span>
                      </td>
                      <td className="px-3 text-right text-[13.5px] font-bold text-[#17b26a] tabular-nums">
                        +{item.returnPercent.toFixed(1)}%
                      </td>
                      <td className="px-3 text-right text-[13.5px] font-bold text-[#f5b82e] tabular-nums">
                        {item.prizeEarned}
                      </td>
                      <td className="px-5 text-right">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                            item.status === 'Prize Paid'
                              ? 'bg-[#123828] text-[#47cd89]'
                              : 'bg-[#222d47] text-[#cbd5e1]'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          COMPETITION DETAIL / JOIN MODAL
          ==================================================================== */}
      {detailModalComp && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setDetailModalComp(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={detailModalComp.title}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] rounded-[20px] bg-[#161e31] border border-[#2a344a] overflow-hidden shadow-2xl"
          >
            <div
              className="relative h-[160px] overflow-hidden"
              style={{ background: getCardBackdropStyle(detailModalComp.theme) }}
            >
              <CompetitionCardArtwork theme={detailModalComp.theme} />
              <button
                type="button"
                onClick={() => setDetailModalComp(null)}
                aria-label="Close modal"
                className="absolute top-3 right-3 w-[32px] h-[32px] rounded-full bg-black/50 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#222d47] text-white text-[10.5px] font-semibold uppercase">
                    {detailModalComp.entryBadge}
                  </span>
                  <span className="text-[11.5px] text-[#8e9bb0]">{detailModalComp.duration}</span>
                </div>
                <h3 className="text-[20px] font-bold text-white m-0">{detailModalComp.title}</h3>
                <p className="text-[13px] text-[#8e9bb0] mt-1 mb-0 leading-[19px]">
                  {detailModalComp.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3 py-2.5">
                  <div className="text-[11px] text-[#8e9bb0]">Prize Pool</div>
                  <div className="text-[18px] font-bold text-[#f5b82e] tabular-nums mt-0.5">
                    {detailModalComp.prizePool}
                  </div>
                </div>
                <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3 py-2.5">
                  <div className="text-[11px] text-[#8e9bb0]">1st Place Prize</div>
                  <div className="text-[18px] font-bold text-white tabular-nums mt-0.5">
                    {detailModalComp.topPrize}
                  </div>
                </div>
                <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3 py-2.5">
                  <div className="text-[11px] text-[#8e9bb0]">Starting Capital</div>
                  <div className="text-[13.5px] font-semibold text-white mt-0.5">
                    {detailModalComp.startingBalance}
                  </div>
                </div>
                <div className="rounded-[12px] bg-[#131a2c] border border-[#222c42] px-3 py-2.5">
                  <div className="text-[11px] text-[#8e9bb0]">Paid Winners</div>
                  <div className="text-[13.5px] font-semibold text-white tabular-nums mt-0.5">
                    Top {detailModalComp.winnersCount}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => openHallOfFameFor(detailModalComp.id)}
                  className="h-[40px] px-4 rounded-full bg-[#222d47] hover:bg-[#2d3b5c] text-white text-[13px] font-semibold transition-colors"
                >
                  Hall of Fame
                </button>
                {detailModalComp.status === 'in-progress' ? (
                  <button
                    type="button"
                    onClick={() => handleJoinCompetition(detailModalComp)}
                    className={`flex-1 h-[40px] rounded-full text-[13.5px] font-bold transition-colors ${
                      joinedIdSet.has(detailModalComp.id)
                        ? 'bg-[#17b26a] hover:bg-[#129356] text-white'
                        : 'bg-white hover:bg-slate-200 text-black'
                    }`}
                  >
                    {joinedIdSet.has(detailModalComp.id)
                      ? 'View My Entry ✓'
                      : `Join (${detailModalComp.entryBadge})`}
                  </button>
                ) : detailModalComp.status === 'upcoming' ? (
                  <button
                    type="button"
                    onClick={() => handleToggleRemind(detailModalComp)}
                    className="flex-1 h-[40px] rounded-full bg-[#2e90fa] hover:bg-[#1570ef] text-white text-[13.5px] font-semibold transition-colors"
                  >
                    {remindedIds.includes(detailModalComp.id)
                      ? 'Reminder Active ✓'
                      : 'Remind Me When Live'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => openHallOfFameFor(detailModalComp.id)}
                    className="flex-1 h-[40px] rounded-full bg-white hover:bg-slate-200 text-black text-[13.5px] font-bold transition-colors"
                  >
                    View Final Standings
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
