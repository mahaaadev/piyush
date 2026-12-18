import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  MARKET_INSTRUMENTS,
  SEARCH_MODAL_CATEGORIES,
  formatDisplaySymbol,
  formatPrice,
  getInstrumentBadgeCategory,
  matchesSearchCategory,
  type MarketInstrument,
  type SearchModalCategory,
} from '../data/marketsData';
import type { InstrumentIconKey } from '../data/dashboardData';
import { useAppState } from '../context/AppStateContext';
import { AiSummaryIcon, InstrumentIcon, ReutersLogoIcon, UsFlagCircle } from './Icons';

export type RightToolPanelId =
  | 'order'
  | 'ask-ai'
  | 'trade-ideas'
  | 'insights'
  | 'events'
  | 'news-analysis';

interface PanelHeaderProps {
  title: string;
  onClose: () => void;
}

const RightPanelHeader: React.FC<PanelHeaderProps> = ({ title, onClose }) => (
  <div className="h-[57px] shrink-0 px-[20px] flex items-center justify-between border-b border-[#1d263a]">
    <h3 className="text-[18px] font-semibold leading-[28px] text-white m-0">{title}</h3>
    <button
      type="button"
      aria-label={`Close ${title}`}
      onClick={onClose}
      className="w-[28px] h-[28px] rounded-lg hover:bg-white/[0.06] text-[#94a3b8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
    >
      <svg viewBox="0 0 16 16" className="w-[15px] h-[15px]" fill="none">
        <path
          d="M4 4L12 12M12 4L4 12"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    </button>
  </div>
);

const XmResearchIcon: React.FC = () => (
  <svg viewBox="0 0 20 20" className="w-[16px] h-[16px] shrink-0" fill="none">
    <rect width="20" height="20" rx="4" fill="#1570ef" />
    <path
      d="M5 13.5L8.2 9.2L10.8 11.4L14.8 6.5"
      stroke="#ffffff"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="14.8" cy="6.5" r="1.4" fill="#ffffff" />
  </svg>
);

/* ==========================================================================
   1. ASK AI PANEL
   ========================================================================== */
export const AskAiPanel: React.FC<{
  instrument: MarketInstrument;
  onClose: () => void;
  onVerifyAccount: () => void;
}> = ({ instrument, onClose, onVerifyAccount }) => {
  const { selectedAccount } = useAppState();
  const displaySym = formatDisplaySymbol(instrument.symbol, selectedAccount);
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);

  const prompts = [
    `How does a strong dollar affect ${displaySym} momentum today?`,
    `Is ${displaySym} seeing institutional inflows during this session?`,
  ];

  return (
    <div className="w-full h-full flex flex-col bg-[#101729] overflow-hidden">
      <RightPanelHeader title="Ask AI" onClose={onClose} />

      <div className="flex-1 min-h-0 flex flex-col justify-between p-[16px] overflow-y-auto no-scrollbar">
        {/* Center Hero Star (~58px) */}
        <div className="flex-1 flex flex-col items-center justify-center text-center py-[24px]">
          <svg viewBox="0 0 64 64" className="w-[58px] h-[58px] mb-[16px]" fill="none">
            <defs>
              <linearGradient
                id="xm-ask-ai-star"
                x1="8"
                y1="8"
                x2="56"
                y2="56"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="55%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
            <path
              d="M28 7L33.8 22.2L49 28L33.8 33.8L28 49L22.2 33.8L7 28L22.2 22.2L28 7Z"
              fill="url(#xm-ask-ai-star)"
            />
            <path
              d="M47.5 9.5L49.7 14.8L55 17L49.7 19.2L47.5 24.5L45.3 19.2L40 17L45.3 14.8L47.5 9.5Z"
              fill="#c084fc"
            />
          </svg>
          <div className="text-[19px] font-bold text-white leading-[26px]">
            What can I help with?
          </div>

          {selectedPrompt && (
            <div className="mt-[16px] w-full rounded-[14px] bg-[#1a2338] p-[13px] text-left">
              <div className="text-[11px] font-semibold text-[#a78bfa] mb-[4px]">
                XM AI · {displaySym}
              </div>
              <p className="text-[12.5px] leading-[18px] text-[#cbd5e1] m-0">
                {displaySym} currently shows {instrument.sentiment.buyPercent}% buyer sentiment (
                {instrument.changeLabel} today). Price action is reacting to cross-asset USD
                liquidity and session momentum.
              </p>
            </div>
          )}
        </div>

        {/* Bottom Prompt Suggestions & Unlock CTA */}
        <div className="flex flex-col gap-[12px]">
          <div className="flex gap-[8px] overflow-x-auto no-scrollbar pb-[2px]">
            {prompts.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setSelectedPrompt(p)}
                className="w-[180px] shrink-0 rounded-[14px] bg-[#1a2338] hover:bg-[#232f4a] px-[14px] py-[13px] text-center text-[12px] leading-[17px] text-[#cbd5e1] hover:text-white transition-colors cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onVerifyAccount}
            className="w-full h-[46px] rounded-full bg-[#151e32] hover:bg-[#1b2740] border border-[#2a3856] px-[14px] text-[12.5px] font-medium text-[#94a3b8] transition-colors cursor-pointer"
          >
            <span className="text-[#3b82f6] font-semibold">Verify your account</span> to unlock XM AI
          </button>

          <div className="flex items-center justify-between text-[11.5px] text-[#7b89a0] px-[2px]">
            <span className="w-[16px] h-[16px] rounded-full border border-[#3b82f6]/60 text-[#3b82f6] inline-flex items-center justify-center text-[10px]">
              ?
            </span>
            <span className="inline-flex items-center gap-[5px] tabular-nums">
              <svg viewBox="0 0 16 16" className="w-[13px] h-[13px] text-[#7b89a0]" fill="none">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
                <path
                  d="M8 4.8V8.2L10.3 9.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Daily Questions:</span>
              <span className="text-[#3b82f6] font-semibold">0/0</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   2. TRADE IDEAS PANEL
   ========================================================================== */
export const TradeIdeasPanel: React.FC<{
  instrument: MarketInstrument;
  renderIcon: (inst: MarketInstrument, size: number) => React.ReactNode;
  onClose: () => void;
  onSelectIdea: (text: string) => void;
}> = ({ instrument, renderIcon, onClose, onSelectIdea }) => {
  const { selectedAccount } = useAppState();
  const displaySym = formatDisplaySymbol(instrument.symbol, selectedAccount);
  const signals = [
    {
      id: 'sig-1',
      horizon: '30 mins',
      bias: 'Bullish' as const,
      status: 'In Progress',
      expired: false,
    },
    {
      id: 'sig-2',
      horizon: '15 mins',
      bias: 'Bearish' as const,
      status: '23:59',
      expired: false,
    },
    {
      id: 'sig-3',
      horizon: '4 hours',
      bias: 'Bearish' as const,
      status: '23:59',
      expired: false,
    },
    {
      id: 'sig-4',
      horizon: '30 mins',
      bias: 'Bullish' as const,
      status: 'Expired',
      expired: true,
    },
  ];

  return (
    <div className="w-full h-full flex flex-col bg-[#101729] overflow-hidden">
      <RightPanelHeader title="Trade Ideas" onClose={onClose} />

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar p-[14px] flex flex-col gap-[10px]">
        {signals.map((sig) => (
          <button
            key={sig.id}
            type="button"
            onClick={() =>
              onSelectIdea(`${displaySym} · ${sig.horizon} ${sig.bias} Signal (${sig.status})`)
            }
            className={`w-full rounded-[14px] border p-[14px] text-left transition-colors cursor-pointer ${
              sig.expired
                ? 'bg-[#151d30]/75 border-[#1e2840] opacity-55'
                : 'bg-[#172034] hover:bg-[#1e2942] border-[#232f48]'
            }`}
          >
            <div className="flex items-center justify-between gap-[6px]">
              <div className="flex items-center gap-[8px]">
                <div className={sig.expired ? 'grayscale' : ''}>{renderIcon(instrument, 22)}</div>
                <span className="text-[13px] font-bold text-white">{displaySym}</span>
              </div>
              {sig.status === 'In Progress' ? (
                <span className="px-[8px] py-[2px] rounded-[6px] bg-[#4a2e16] text-[#f59e0b] text-[11px] font-semibold">
                  In Progress
                </span>
              ) : (
                <span className="text-[11.5px] text-[#8e9bb0] tabular-nums">{sig.status}</span>
              )}
            </div>

            <div className="mt-[10px] flex items-center justify-between">
              <div className="text-[12.5px] text-[#cbd5e1]">
                {sig.horizon}{' '}
                <span
                  className={
                    sig.expired
                      ? 'text-[#94a3b8]'
                      : sig.bias === 'Bullish'
                        ? 'text-[#17b26a] font-medium'
                        : 'text-[#f04438] font-medium'
                  }
                >
                  {sig.bias}
                </span>{' '}
                Signal
              </div>
              <span
                className={`w-[24px] h-[24px] rounded-full flex items-center justify-center shrink-0 ${
                  sig.expired
                    ? 'bg-[#2c3549] text-[#94a3b8]'
                    : sig.bias === 'Bullish'
                      ? 'bg-[#45cb76] text-[#0f172a]'
                      : 'bg-[#e14b4b] text-white'
                }`}
              >
                <svg viewBox="0 0 16 16" className="w-[12px] h-[12px]" fill="none">
                  {sig.bias === 'Bullish' ? (
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H6.5M11.5 4.5V9.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <path
                      d="M4.5 4.5L11.5 11.5M11.5 11.5H6.5M11.5 11.5V6.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </svg>
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

/* ==========================================================================
   3. INSIGHTS PANEL
   ========================================================================== */
export const InsightsPanel: React.FC<{
  instrument: MarketInstrument;
  onClose: () => void;
}> = ({ instrument, onClose }) => {
  const { selectedAccount } = useAppState();
  const displaySym = formatDisplaySymbol(instrument.symbol, selectedAccount);
  const isBullish = instrument.changePercent >= 0;
  const rangeSpan = Math.max(instrument.high24h - instrument.low24h, 0.0001);
  const openEstimate = instrument.bid / (1 + instrument.changePercent / 100);
  const openPosPct = Math.min(
    90,
    Math.max(10, ((openEstimate - instrument.low24h) / rangeSpan) * 100)
  );
  const pricePosPct = Math.min(
    94,
    Math.max(6, ((instrument.bid - instrument.low24h) / rangeSpan) * 100)
  );
  const segLeft = Math.min(openPosPct, pricePosPct);
  const segWidth = Math.max(4, Math.abs(pricePosPct - openPosPct));
  const resistancePrice = formatPrice(instrument.high24h * 1.018, instrument.decimals);
  const supportPrice = formatPrice(instrument.low24h * 0.984, instrument.decimals);

  const scores = [
    { label: 'Short-Term', bias: isBullish ? 'Bullish' : 'Bearish', fill: isBullish ? 3 : 2 },
    { label: 'Intermediate', bias: isBullish ? 'Bullish' : 'Bearish', fill: 3 },
    { label: 'Long-Term', bias: 'Bearish', fill: 2 },
  ];

  return (
    <div className="w-full h-full flex flex-col bg-[#101729] overflow-hidden">
      <RightPanelHeader title="Insights" onClose={onClose} />

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar p-[16px] flex flex-col gap-[20px]">
        {/* AI Overview Card */}
        <div
          className="rounded-[16px] border border-[#2a3b60] p-[14px]"
          style={{
            background: 'linear-gradient(155deg, #1b2848 0%, #121a2d 100%)',
          }}
        >
          <div className="flex items-center justify-between gap-2 mb-[8px]">
            <div className="flex items-center gap-[6px]">
              <AiSummaryIcon />
              <span className="text-[14px] font-bold text-white">AI Overview</span>
            </div>
            <span
              className={`px-[8px] py-[2px] rounded-[6px] text-[11px] font-semibold ${
                isBullish
                  ? 'bg-[#123828] text-[#47cd89]'
                  : 'bg-[#4f2424] text-[#f97066]'
              }`}
            >
              {isBullish ? 'Bullish ↗' : 'Bearish ↘'}
            </span>
          </div>
          <p className="text-[12px] leading-[18px] text-[#cbd5e1] m-0">
            {displaySym} reversed an early-week move before finding intraday support near session
            lows. Momentum remains driven by macro rate expectations and cross-asset liquidity flows.
          </p>
          <div className="mt-[10px] text-[11px] text-[#7b89a0]">Last updated: 47 min ago</div>
        </div>

        {/* Market Sentiment (8px bar) */}
        <div>
          <h4 className="text-[16px] font-semibold text-white m-0 mb-[10px]">Market Sentiment</h4>
          <div className="flex items-center justify-between text-[12px] font-medium tabular-nums mb-[6px]">
            <span className="text-[#17b26a]">{instrument.sentiment.buyPercent}% Buy</span>
            <span className="text-[#f04438]">Sell {instrument.sentiment.sellPercent}%</span>
          </div>
          <div className="w-full h-[8px] rounded-full bg-[#d92d20] overflow-hidden flex">
            <div
              className="h-full bg-[#45cb76]"
              style={{ width: `${instrument.sentiment.buyPercent}%` }}
            />
          </div>
        </div>

        {/* Daily Price Change (8px bar with floating open-to-current span) */}
        <div>
          <h4 className="text-[16px] font-semibold text-white m-0 mb-[6px]">Daily Price Change</h4>
          <div
            className={`text-[13px] font-semibold tabular-nums mb-[10px] ${
              isBullish ? 'text-[#17b26a]' : 'text-[#f04438]'
            }`}
          >
            {isBullish ? '↑' : '↓'} {Math.abs(instrument.changePercent).toFixed(2)}%
          </div>
          <div className="relative h-[8px] rounded-full bg-[#24304a]">
            <div
              className={`absolute top-0 bottom-0 rounded-full ${
                isBullish ? 'bg-[#45cb76]' : 'bg-[#f04438]'
              }`}
              style={{ left: `${segLeft}%`, width: `${segWidth}%` }}
            />
            <span
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[12px] h-[12px] rounded-full bg-white shadow"
              style={{ left: `${pricePosPct}%` }}
            />
          </div>
          <div className="mt-[8px] flex items-center justify-between text-[11.5px] tabular-nums">
            <div>
              <span className="text-white font-semibold">
                {formatPrice(instrument.low24h, instrument.decimals)}
              </span>{' '}
              <span className="text-[#8e9bb0]">Low</span>
            </div>
            <div>
              <span className="text-[#8e9bb0]">High</span>{' '}
              <span className="text-white font-semibold">
                {formatPrice(instrument.high24h, instrument.decimals)}
              </span>
            </div>
          </div>
        </div>

        {/* Technical Score (continuous 4-segment bordered pill + borderless left-aligned S/R) */}
        <div>
          <h4 className="text-[16px] font-semibold text-white m-0 mb-[10px]">Technical Score</h4>
          <div className="flex flex-col gap-[8px]">
            {scores.map((row) => {
              const bull = row.bias === 'Bullish';
              return (
                <div
                  key={row.label}
                  className="rounded-[10px] bg-[#161f33] border border-[#222d44] px-[12px] py-[10px] flex items-center justify-between gap-[8px]"
                >
                  <span className="text-[12px] text-[#94a3b8]">{row.label}</span>
                  <div className="flex items-center gap-[8px]">
                    <span className="text-[12px] font-medium text-white">{row.bias}</span>
                    <div className="flex items-center rounded-full overflow-hidden border border-white/[0.14] bg-[#101729] p-[1px]">
                      {[0, 1, 2, 3].map((idx) => (
                        <span
                          key={idx}
                          className={`w-[13px] h-[7px] ${idx > 0 ? 'border-l border-[#101729]' : ''} ${
                            idx === 0 ? 'rounded-l-full' : idx === 3 ? 'rounded-r-full' : ''
                          } ${
                            idx < row.fill
                              ? bull
                                ? 'bg-[#17b26a]'
                                : 'bg-[#e14b4b]'
                              : 'bg-[#2a344c]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-[16px] grid grid-cols-2 gap-[12px] tabular-nums">
            <div>
              <div className="text-[12px] text-[#8e9bb0]">Resistance</div>
              <div className="text-[16px] font-bold text-white mt-[2px]">{resistancePrice}</div>
            </div>
            <div>
              <div className="text-[12px] text-[#8e9bb0]">Support</div>
              <div className="text-[16px] font-bold text-white mt-[2px]">{supportPrice}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   4. UPCOMING EVENTS PANEL
   ========================================================================== */
export const UpcomingEventsPanel: React.FC<{
  instrument: MarketInstrument;
  onClose: () => void;
}> = ({ instrument, onClose }) => {
  const { selectedAccount } = useAppState();
  const displaySym = formatDisplaySymbol(instrument.symbol, selectedAccount);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const eventGroups = [
    {
      date: 'Tuesday, 8/12/2026',
      events: [
        {
          id: 'ev-1',
          expected: 'Expected in 1d',
          title: 'Balance of Trade',
          forecast: '-$68.4B',
          previous: '-$70.2B',
        },
      ],
    },
    {
      date: 'Wednesday, 9/12/2026',
      events: [
        {
          id: 'ev-2',
          expected: 'Expected in 2d',
          title: 'Existing Home Sales MoM',
          forecast: '+1.4%',
          previous: '+0.8%',
        },
        {
          id: 'ev-3',
          expected: 'Expected in 2d',
          title: 'Existing Home Sales',
          forecast: '4.12M',
          previous: '4.06M',
        },
      ],
    },
    {
      date: 'Thursday, 10/12/2026',
      events: [
        {
          id: 'ev-4',
          expected: 'Expected in 3d',
          title: 'Fed Interest Rate Decision',
          forecast: '4.25%',
          previous: '4.50%',
        },
        {
          id: 'ev-5',
          expected: 'Expected in 3d',
          title: 'FOMC Statement',
          forecast: 'Policy Guidance',
          previous: 'Hold',
        },
        {
          id: 'ev-6',
          expected: 'Expected in 3d',
          title: 'Fed Press Conference',
          forecast: 'Live Q&A',
          previous: '—',
        },
      ],
    },
  ];

  return (
    <div className="w-full h-full flex flex-col bg-[#101729] overflow-hidden">
      <RightPanelHeader title="Upcoming Events" onClose={onClose} />

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar p-[14px] flex flex-col gap-[14px]">
        <div className="text-[13px] font-bold text-white">{displaySym}</div>

        {eventGroups.map((group) => (
          <div key={group.date} className="flex flex-col gap-[8px]">
            <div className="text-[11.5px] text-[#8e9bb0]">{group.date}</div>
            {group.events.map((ev) => {
              const isOpen = expandedId === ev.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : ev.id)}
                  className="w-full rounded-[12px] bg-[#172034] hover:bg-[#1e2942] border border-[#232f48] p-[12px] text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-[6px]">
                    <div className="flex items-center gap-[8px]">
                      <UsFlagCircle size={18} />
                      <span className="px-[7px] py-[2px] rounded-[6px] bg-[#253149] text-[#cbd5e1] text-[10.5px] font-medium">
                        {ev.expected}
                      </span>
                    </div>
                    <span className="px-[7px] py-[2px] rounded-[6px] bg-[#521e24] text-[#f97066] text-[10.5px] font-semibold">
                      High
                    </span>
                  </div>

                  <div className="mt-[10px] flex items-center justify-between gap-[8px]">
                    <span className="text-[12.5px] font-semibold text-white leading-[17px]">
                      {ev.title}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      className={`w-[14px] h-[14px] text-[#94a3b8] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                    >
                      <path
                        d="M4.2 6.2L8 10L11.8 6.2"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  {isOpen && (
                    <div className="mt-[10px] pt-[8px] border-t border-[#24304a] grid grid-cols-2 gap-2 text-[11px] tabular-nums">
                      <div>
                        <span className="text-[#7b89a0] block">Forecast</span>
                        <span className="text-white font-semibold">{ev.forecast}</span>
                      </div>
                      <div>
                        <span className="text-[#7b89a0] block">Previous</span>
                        <span className="text-[#cbd5e1] font-medium">{ev.previous}</span>
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==========================================================================
   5. NEWS & ANALYSIS PANEL (Matches sec_202 multi-symbol icon chips + +13/+1)
   ========================================================================== */
export const NewsAnalysisPanel: React.FC<{
  instrument: MarketInstrument;
  onClose: () => void;
}> = ({ instrument, onClose }) => {
  const { selectedAccount } = useAppState();
  const displaySym = formatDisplaySymbol(instrument.symbol, selectedAccount);
  const [subTab, setSubTab] = useState<'news' | 'analysis'>('news');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const symbolArticles = [
    {
      id: 'na-1',
      timestamp: '16/12/26  21:46',
      title: 'US stocks inch higher with tech, longer-dated US Treasury yields up',
      summary: `US equity benchmarks edged higher led by mega-cap technology while longer-dated Treasury yields climbed, keeping intraday flows active on ${displaySym}.`,
      chips: { icons: ['eurusd', 'nvidia', 'gold', 'gbpusd', 'btcusd'] as InstrumentIconKey[], extra: 13 },
    },
    {
      id: 'na-2',
      timestamp: '16/12/26  20:55',
      title: 'Gold dips to two-week low as dollar, yields rise; Fed hike concerns loom',
      summary: `Spot bullion eased toward session lows as the US dollar strengthened alongside firmer Treasury yields ahead of Federal Reserve policy guidance.`,
      chips: { icons: ['gold', 'silver', 'eurusd', 'gold247'] as InstrumentIconKey[] },
    },
    {
      id: 'na-3',
      timestamp: '16/12/26  18:56',
      title: 'BCA turns bearish on stocks, but sees one last rally in the cards',
      summary: `Strategists flagged late-cycle valuation risks across major equity indices while noting seasonal liquidity could still fuel a short-term squeeze.`,
      chips: { icons: ['netflix', 'gold', 'gbpusd', 'eurusd', 'intel'] as InstrumentIconKey[], extra: 1 },
    },
    {
      id: 'na-4',
      timestamp: '16/12/26  16:47',
      title: 'Gold falls on firm dollar as sticky inflation keeps interest rates in focus',
      summary: `Sticky core inflation prints kept real yields elevated, prompting defensive positioning across Gold and Silver CFDs.`,
      chips: { icons: ['gold', 'silver', 'eurusd', 'gold247'] as InstrumentIconKey[] },
    },
    {
      id: 'na-5',
      timestamp: '16/12/26  16:10',
      title: 'World stocks wobble as Santa rally hopes fade, dollar shines',
      summary: `Global equities traded mixed while the greenback outperformed across G10 currencies ahead of year-end rebalancing.`,
      chips: { icons: ['eurusd', 'gbpusd', 'nvidia', 'apple', 'tesla'] as InstrumentIconKey[], extra: 13 },
    },
  ];

  return (
    <div className="w-full h-full flex flex-col bg-[#101729] overflow-hidden">
      <RightPanelHeader title="News & Analysis" onClose={onClose} />

      <div className="px-[16px] flex items-center gap-[18px] border-b border-[#1d263a] shrink-0">
        <button
          type="button"
          onClick={() => setSubTab('news')}
          className={`py-[10px] text-[13px] font-semibold transition-colors cursor-pointer border-b-2 ${
            subTab === 'news'
              ? 'border-[#2e90fa] text-white'
              : 'border-transparent text-[#8e9bb0] hover:text-white'
          }`}
        >
          News
        </button>
        <button
          type="button"
          onClick={() => setSubTab('analysis')}
          className={`py-[10px] text-[13px] font-semibold transition-colors cursor-pointer border-b-2 ${
            subTab === 'analysis'
              ? 'border-[#2e90fa] text-white'
              : 'border-transparent text-[#8e9bb0] hover:text-white'
          }`}
        >
          Analysis
        </button>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar divide-y divide-[#1d263a]">
        {(subTab === 'news' ? symbolArticles : symbolArticles.slice(0, 3)).map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <div key={item.id} className="p-[16px] hover:bg-white/[0.02] transition-colors">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-[6px] text-[11px] text-[#8e9bb0]">
                  {subTab === 'news' ? <ReutersLogoIcon /> : <XmResearchIcon />}
                  <span className="font-semibold text-[#e2e8f0]">
                    {subTab === 'news' ? 'REUTERS' : 'XM RESEARCH'}
                  </span>
                  <span>·</span>
                  <span className="tabular-nums">{item.timestamp}</span>
                </div>
                <button
                  type="button"
                  aria-label="Toggle AI Summary"
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  className={`w-[28px] h-[28px] rounded-[8px] flex items-center justify-center transition-colors cursor-pointer ${
                    isOpen ? 'bg-purple-500/30' : 'bg-[#253048] hover:bg-[#32405e]'
                  }`}
                >
                  <AiSummaryIcon />
                </button>
              </div>
              <div className="mt-[8px] text-[13.5px] font-semibold text-white leading-[19px]">
                {item.title}
              </div>

              {/* Multi-symbol circular icon strip + +13/+1 pill matching sec_202 */}
              <div className="mt-[10px] flex items-center gap-[6px] flex-wrap">
                {item.chips.icons.map((iconKey, iconIdx) => (
                  <span
                    key={`${item.id}-${iconKey}-${iconIdx}`}
                    className="inline-flex items-center justify-center rounded-full"
                  >
                    <InstrumentIcon iconKey={iconKey} size={22} />
                  </span>
                ))}
                {item.chips.extra && (
                  <span className="h-[22px] px-[7px] rounded-full bg-[#24304a] text-[#cbd5e1] text-[11px] font-semibold inline-flex items-center justify-center tabular-nums">
                    +{item.chips.extra}
                  </span>
                )}
              </div>

              {isOpen && (
                <div className="mt-[10px] rounded-[10px] bg-[#172034] border border-purple-500/25 p-[10px] text-[12px] leading-[17px] text-[#cbd5e1]">
                  {item.summary}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ==========================================================================
   6. CENTERED SYMBOL INFORMATION MODAL (600px, #232d42, aligned Quotes/Trade)
   ========================================================================== */
export const SymbolInfoModal: React.FC<{
  instrument: MarketInstrument;
  isFav: boolean;
  onToggleFav: () => void;
  onClose: () => void;
  renderIcon: (inst: MarketInstrument, size: number) => React.ReactNode;
}> = ({ instrument, isFav, onToggleFav, onClose, renderIcon }) => {
  const { selectedAccount } = useAppState();
  const [hoursOpen, setHoursOpen] = useState(false);
  const displaySym = formatDisplaySymbol(instrument.symbol, selectedAccount);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const assetClassLabel =
    instrument.category === 'Crypto'
      ? 'Cryptocurrencies'
      : instrument.category === 'Indices'
        ? 'Equity Indices'
        : instrument.category === 'Stocks'
          ? 'Stocks CFDs'
          : instrument.category;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${displaySym} Information`}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[600px] max-h-[84vh] rounded-[20px] bg-[#232d42] shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Top Modal Header (no bottom divider) */}
        <div className="h-[58px] shrink-0 px-[24px] flex items-center justify-between">
          <div className="w-[26px]">{renderIcon(instrument, 24)}</div>
          <h2 className="text-[16px] font-semibold text-white m-0">{displaySym} Information</h2>
          <button
            type="button"
            aria-label="Close Information"
            onClick={onClose}
            className="w-[28px] h-[28px] rounded-lg hover:bg-white/10 text-[#cbd5e1] flex items-center justify-center cursor-pointer"
          >
            <svg viewBox="0 0 16 16" className="w-[15px] h-[15px]" fill="none">
              <path
                d="M4 4L12 12M12 4L4 12"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto xm-scroll-container px-[24px] pb-[24px] pt-[6px] space-y-[18px]">
          {/* Symbol + Add Watchlist */}
          <div className="flex items-center justify-between">
            <div className="text-[22px] font-bold text-white">{displaySym}</div>
            <button
              type="button"
              onClick={onToggleFav}
              aria-label={isFav ? 'Remove from Watchlist' : 'Add to Watchlist'}
              className={`w-[28px] h-[28px] rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                isFav
                  ? 'border-[#45cb76] text-[#45cb76]'
                  : 'border-[#64758b] text-[#cbd5e1] hover:border-white hover:text-white'
              }`}
            >
              <svg viewBox="0 0 16 16" className="w-[14px] h-[14px]" fill="none">
                {isFav ? (
                  <path
                    d="M3.5 8.5L6.5 11.5L12.5 5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <path
                    d="M8 3.5V12.5M3.5 8H12.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>

          <div>
            <div className="text-[12px] text-[#8e9bb0]">Instrument Name</div>
            <div className="text-[14px] font-semibold text-white mt-[2px]">{instrument.name}</div>
          </div>

          {/* Collapsible Market Hours (aligned with right 50% column above Lot Value) */}
          <div className="border-b border-white/[0.08] pb-[16px]">
            <button
              type="button"
              onClick={() => setHoursOpen((o) => !o)}
              className="w-full flex items-center justify-between text-left cursor-pointer"
            >
              <div className="text-[12px] text-[#8e9bb0] flex items-center gap-[5px]">
                <span>Market Hours</span>
                <span className="w-[14px] h-[14px] rounded-full border border-[#3b82f6]/60 text-[#3b82f6] inline-flex items-center justify-center text-[9px]">
                  ?
                </span>
              </div>
              <svg
                viewBox="0 0 16 16"
                className={`w-[14px] h-[14px] text-[#94a3b8] transition-transform ${
                  hoursOpen ? 'rotate-180' : ''
                }`}
                fill="none"
              >
                <path
                  d="M4.2 6.2L8 10L11.8 6.2"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="mt-[10px] grid grid-cols-2 gap-x-[24px] text-[12.5px] tabular-nums">
              <div className="font-semibold text-white self-end">Today</div>
              <div className="grid grid-cols-2 gap-x-[14px]">
                <div>
                  <div className="text-[11px] text-[#8e9bb0]">Quotes</div>
                  <div className="font-semibold text-white mt-[2px]">
                    {instrument.marketHours === '24/7' ? '00:00 - 24:00' : '01:05 - 23:55'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#8e9bb0]">Trade</div>
                  <div className="font-semibold text-white mt-[2px]">
                    {instrument.marketHours === '24/7' ? '00:00 - 24:00' : '01:05 - 23:55'}
                  </div>
                </div>
              </div>
            </div>

            {hoursOpen && (
              <div className="mt-[10px] pt-[8px] border-t border-white/[0.06] space-y-[5px] text-[12px] text-[#cbd5e1] tabular-nums">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((d) => (
                  <div key={d} className="grid grid-cols-2 gap-x-[24px]">
                    <span className="text-[#8e9bb0]">{d}</span>
                    <div className="grid grid-cols-2 gap-x-[14px]">
                      <span>{instrument.marketHours === '24/7' ? '00:00 - 24:00' : '01:05 - 23:55'}</span>
                      <span>{instrument.marketHours === '24/7' ? '00:00 - 24:00' : '01:05 - 23:55'}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 2-Column Contract Specs Grid */}
          <div className="grid grid-cols-2 gap-x-[24px] gap-y-[16px]">
            <div>
              <div className="text-[12px] text-[#8e9bb0]">Asset Class</div>
              <div className="text-[14px] font-semibold text-white mt-[2px]">{assetClassLabel}</div>
            </div>
            <div>
              <div className="text-[12px] text-[#8e9bb0]">Lot Value</div>
              <div className="text-[14px] font-semibold text-white mt-[2px] tabular-nums">
                {instrument.contractSize.toLocaleString('en-US')} {instrument.unitLabel}
              </div>
            </div>
            <div>
              <div className="text-[12px] text-[#8e9bb0]">Minimum Trade Size</div>
              <div className="text-[14px] font-semibold text-white mt-[2px] tabular-nums">
                0.01 Lot(s)
              </div>
            </div>
            <div>
              <div className="text-[12px] text-[#8e9bb0]">Maximum Trade Size</div>
              <div className="text-[14px] font-semibold text-white mt-[2px] tabular-nums">
                80 Lot(s)
              </div>
            </div>
            <div>
              <div className="text-[12px] text-[#8e9bb0]">Stops Level</div>
              <div className="text-[14px] font-semibold text-white mt-[2px] tabular-nums">
                0 Points
              </div>
            </div>
            <div>
              <div className="text-[12px] text-[#8e9bb0]">Profit Currency</div>
              <div className="text-[14px] font-semibold text-white mt-[2px]">USD</div>
            </div>
            <div>
              <div className="text-[12px] text-[#8e9bb0]">Max Leverage</div>
              <div className="text-[14px] font-semibold text-white mt-[2px] tabular-nums">
                {instrument.leverageNum}:1
              </div>
            </div>
            <div>
              <div className="text-[12px] text-[#8e9bb0]">Margin Currency</div>
              <div className="text-[14px] font-semibold text-white mt-[2px]">USD</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==========================================================================
   7. NEW PRICE ALERT RIGHT 320px DRAWER (#232d42, clickable SELL/BUY toggle)
   ========================================================================== */
export const PriceAlertDrawer: React.FC<{
  instrument: MarketInstrument;
  onClose: () => void;
  onSetAlert: (targetPrice: string, side: 'buy' | 'sell') => void;
  renderIcon: (inst: MarketInstrument, size: number) => React.ReactNode;
}> = ({ instrument, onClose, onSetAlert, renderIcon }) => {
  const { selectedAccount } = useAppState();
  const [targetPrice, setTargetPrice] = useState('');
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const displaySym = formatDisplaySymbol(instrument.symbol, selectedAccount);
  const assetClassLabel =
    instrument.category === 'Crypto'
      ? 'Cryptocurrencies'
      : instrument.category === 'Indices'
        ? 'Equity Indices'
        : instrument.category;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const canSubmit = targetPrice.trim().length > 0 && Number.isFinite(Number(targetPrice));

  return (
    <>
      <div aria-hidden="true" onClick={onClose} className="fixed inset-0 bg-black/45 z-[65]" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="New price alert"
        className="fixed top-0 right-0 bottom-0 w-full max-w-[320px] bg-[#232d42] border-l border-white/[0.08] z-[70] flex flex-col justify-between p-[20px] shadow-2xl"
      >
        <div className="flex flex-col gap-[18px]">
          {/* Symbol Top Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-[10px]">
              {renderIcon(instrument, 28)}
              <div>
                <div className="text-[14px] font-bold text-white leading-[18px]">{displaySym}</div>
                <div className="text-[11.5px] text-[#8e9bb0]">{assetClassLabel}</div>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close Price Alert Drawer"
              onClick={onClose}
              className="w-[28px] h-[28px] rounded-lg hover:bg-white/10 text-[#cbd5e1] flex items-center justify-center cursor-pointer"
            >
              <svg viewBox="0 0 16 16" className="w-[15px] h-[15px]" fill="none">
                <path
                  d="M4 4L12 12M12 4L4 12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <h2 className="text-[20px] font-bold text-white m-0">New price alert</h2>

          {/* Interactive Clickable Live Split Quote Strip */}
          <div className="relative flex h-[50px] p-[4px] rounded-[12px] border border-white/[0.08] bg-[#182135] gap-[4px]">
            <button
              type="button"
              onClick={() => setSide('sell')}
              className={`flex-1 px-[10px] rounded-[8px] flex flex-col justify-center items-start transition-colors cursor-pointer ${
                side === 'sell'
                  ? 'bg-[#f04438] text-white'
                  : 'bg-transparent hover:bg-white/[0.05] text-[#94a3b8]'
              }`}
            >
              <span className="text-[9.5px] uppercase font-medium opacity-90">SELL</span>
              <span className="text-[13px] font-semibold text-white tabular-nums">
                {formatPrice(instrument.bid, instrument.decimals)}
              </span>
            </button>
            <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[20px] px-[5px] rounded-[4px] bg-[#f6f8fb]/[0.85] backdrop-blur-[8px] border border-white/[0.15] text-[#0f172a] text-[12px] font-semibold flex items-center justify-center tabular-nums leading-[18px] shadow-sm">
              {instrument.spreadInt}
            </span>
            <button
              type="button"
              onClick={() => setSide('buy')}
              className={`flex-1 px-[10px] rounded-[8px] flex flex-col justify-center items-end transition-colors cursor-pointer ${
                side === 'buy'
                  ? 'bg-[#47cd89] text-white'
                  : 'bg-transparent hover:bg-white/[0.05] text-[#94a3b8]'
              }`}
            >
              <span className="text-[9.5px] uppercase font-medium opacity-90">BUY</span>
              <span className="text-[13px] font-bold text-white tabular-nums">
                {formatPrice(instrument.ask, instrument.decimals)}
              </span>
            </button>
          </div>

          {/* Target Price Field (56px recessed #101729 input) */}
          <div>
            <label className="block text-[12.5px] font-medium text-[#cbd5e1] mb-[8px]">
              Target Price
            </label>
            <input
              type="number"
              step="any"
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
              placeholder="Target Price"
              className="w-full h-[56px] rounded-[12px] bg-[#101729] border border-[#2d3a54] focus:border-[#2e90fa] px-[14px] text-[15px] font-medium text-white placeholder-[#64758b] tabular-nums outline-none transition-colors"
            />
          </div>
        </div>

        {/* Bottom Pinned CTA */}
        <button
          type="button"
          disabled={!canSubmit}
          onClick={() => {
            if (!canSubmit) return;
            onSetAlert(targetPrice.trim(), side);
            onClose();
          }}
          className={`w-full h-[46px] rounded-[10px] text-[14px] font-semibold transition-colors ${
            canSubmit
              ? 'bg-[#1b74f5] hover:bg-[#2e85ff] text-white cursor-pointer'
              : 'bg-[#2a3449] text-[#64758b] cursor-not-allowed'
          }`}
        >
          Set Price Alert
        </button>
      </aside>
    </>
  );
};

/* ==========================================================================
   8. CENTERED SEARCH MODAL (840px, #2c364d, no backdrop blur, 56px inset rows)
   ========================================================================== */
export const MarketSearchModal: React.FC<{
  instruments?: MarketInstrument[];
  favorites: string[];
  onToggleFavorite: (symbol: string) => void;
  onSelectSymbol: (symbol: string) => void;
  onClose: () => void;
  renderIcon: (inst: MarketInstrument, size: number) => React.ReactNode;
}> = ({
  instruments = MARKET_INSTRUMENTS,
  favorites,
  onToggleFavorite,
  onSelectSymbol,
  onClose,
  renderIcon,
}) => {
  const { selectedAccount } = useAppState();
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState<SearchModalCategory>('All');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return instruments.filter((item) => {
      if (!matchesSearchCategory(item, activeCat)) return false;
      if (!q) return true;
      const disp = formatDisplaySymbol(item.symbol, selectedAccount).toLowerCase();
      return (
        disp.includes(q) ||
        item.symbol.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        getInstrumentBadgeCategory(item).toLowerCase().includes(q)
      );
    });
  }, [instruments, query, activeCat, selectedAccount]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Symbols"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[840px] rounded-[20px] bg-[#2c364d] shadow-2xl overflow-hidden flex flex-col max-h-[600px]"
      >
        {/* Top Search Input Row with brand blue focus halo */}
        <div className="p-[20px] pb-[12px] flex items-center gap-[14px]">
          <div className="flex-1 h-[48px] rounded-[12px] bg-[#161e31] border-2 border-[#2e90fa] ring-4 ring-[#1570ef]/20 px-[14px] flex items-center gap-[10px]">
            <svg viewBox="0 0 20 20" className="w-[18px] h-[18px] text-[#8e9bb0] shrink-0" fill="none">
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.75" />
              <path
                d="M13.5 13.5L17 17"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Symbol, eg. AAPL"
              className="w-full bg-transparent border-0 outline-none text-[15px] text-white placeholder-[#7b89a0]"
            />
          </div>
          <button
            type="button"
            aria-label="Close Search Modal"
            onClick={onClose}
            className="w-[32px] h-[32px] rounded-lg hover:bg-white/10 text-[#cbd5e1] flex items-center justify-center cursor-pointer shrink-0"
          >
            <svg viewBox="0 0 16 16" className="w-[16px] h-[16px]" fill="none">
              <path
                d="M4 4L12 12M12 4L4 12"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* 9 Horizontal Category Filter Pills with visible slim scrollbar */}
        <div className="shrink-0 px-[20px] pt-[2px] pb-[14px] flex items-center gap-[8px] overflow-x-auto xm-scroll-container border-b border-white/[0.08]">
          {SEARCH_MODAL_CATEGORIES.map((cat) => {
            const active = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`h-[34px] px-[15px] rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#0f172a]'
                    : 'bg-[#394561] hover:bg-[#435070] text-[#e2e8f0]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Results List (56px inset rows, 16px/600 symbol, 14px subtitle) */}
        <div className="flex-1 min-h-0 overflow-y-auto xm-scroll-container">
          {results.length === 0 ? (
            <div className="py-[48px] text-center text-[14px] text-[#94a3b8]">
              No matching instruments found for “{query}”
            </div>
          ) : (
            results.map((item, idx) => {
              const isFav = favorites.includes(item.symbol);
              const dispSym = formatDisplaySymbol(item.symbol, selectedAccount);
              return (
                <div key={item.id}>
                  <div
                    onClick={() => {
                      onSelectSymbol(item.symbol);
                      onClose();
                    }}
                    className="h-[62px] px-[20px] flex items-center justify-between gap-[12px] hover:bg-white/[0.05] cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-[14px] min-w-0">
                      {renderIcon(item, 34)}
                      <div className="min-w-0">
                        <div className="flex items-center gap-[6px]">
                          <span className="text-[16px] font-semibold text-white leading-[22px]">
                            {dispSym}
                          </span>
                          <span className="text-[11px] font-medium uppercase tracking-[0.03em] text-[#94a3b8]">
                            · {getInstrumentBadgeCategory(item)}
                          </span>
                        </div>
                        <div className="text-[14px] text-[#94a3b8] leading-[18px] truncate">
                          {item.name}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-label={
                        isFav ? `Remove ${dispSym} from watchlist` : `Add ${dispSym} to watchlist`
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(item.symbol);
                      }}
                      className={`w-[26px] h-[26px] rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        isFav
                          ? 'border-[#45cb76] text-[#45cb76]'
                          : 'border-[#64758b] text-[#94a3b8] hover:border-white hover:text-white'
                      }`}
                    >
                      <svg viewBox="0 0 16 16" className="w-[12px] h-[12px]" fill="none">
                        {isFav ? (
                          <path
                            d="M3.5 8.5L6.5 11.5L12.5 5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        ) : (
                          <path
                            d="M8 3.5V12.5M3.5 8H12.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        )}
                      </svg>
                    </button>
                  </div>
                  {idx < results.length - 1 && (
                    <div className="ml-[68px] mr-[20px] h-[1px] bg-white/[0.08]" />
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
