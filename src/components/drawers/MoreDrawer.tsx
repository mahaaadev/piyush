import React, { useRef, useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { CompetitionsArtwork, UltraLowArtwork } from '../Icons';
import {
  CALCULATOR_INSTRUMENTS,
  LEVERAGE_OPTIONS,
  QUICK_START_STEPS,
} from '../../data/accountHubData';

type MoreSectionId =
  | 'popular'
  | 'rewards'
  | 'tools'
  | 'education'
  | 'funding'
  | 'platforms'
  | 'support';

type InlineToolView = null | 'calculator' | 'quick-start';

interface MoreTileItem {
  id: string;
  label: string;
  iconColor: string;
  icon: React.ReactNode;
  onClick: () => void;
}

interface MoreSectionConfig {
  id: MoreSectionId;
  title: string;
  tiles: MoreTileItem[];
}

export const MoreDrawer: React.FC = () => {
  const { navigate, setLeftDrawer, setRightDrawer, openSupport, showToast } = useAppState();
  const [activeCategory, setActiveCategory] = useState<MoreSectionId>('popular');
  const [inlineTool, setInlineTool] = useState<InlineToolView>(null);

  // Mini Pip & Margin Calculator state
  const [calcSymbol, setCalcSymbol] = useState<string>(CALCULATOR_INSTRUMENTS[0].symbol);
  const [lotSize, setLotSize] = useState<string>('1.00');
  const [leverage, setLeverage] = useState<number>(1000);
  const [completedSteps, setCompletedSteps] = useState<string[]>(
    QUICK_START_STEPS.filter((s) => s.defaultCompleted).map((s) => s.id)
  );

  const sectionRefs = useRef<Partial<Record<MoreSectionId, HTMLElement | null>>>({});

  const scrollToSection = (id: MoreSectionId) => {
    setActiveCategory(id);
    const target = sectionRefs.current[id];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const sections: MoreSectionConfig[] = [
    {
      id: 'popular',
      title: 'Popular',
      tiles: [
        {
          id: 'copy-trading',
          label: 'Copy Trading',
          iconColor: '#38bdf8',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <rect x="4" y="9" width="10.5" height="10.5" rx="2.4" stroke="currentColor" strokeWidth="1.8" />
              <path
                d="M9.5 6.8V6.2C9.5 5 10.5 4 11.7 4H17.8C19 4 20 5 20 6.2V12.3C20 13.5 19 14.5 17.8 14.5H17.2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray="2.6 2.4"
              />
            </svg>
          ),
          onClick: () => {
            navigate('copy-trading');
            setLeftDrawer(null);
          },
        },
        {
          id: 'competitions',
          label: 'Competitions',
          iconColor: '#38bdf8',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <path
                d="M7.5 4.8H16.5V10.4C16.5 13 14.5 15 12 15C9.5 15 7.5 13 7.5 10.4V4.8Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M7.5 6.8H5.4C4.7 6.8 4.2 7.3 4.3 8C4.5 10.2 5.6 11.4 7.5 11.6M16.5 6.8H18.6C19.3 6.8 19.8 7.3 19.7 8C19.5 10.2 18.4 11.4 16.5 11.6"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path d="M12 15V19M8.5 19.3H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ),
          onClick: () => {
            navigate('competitions');
            setLeftDrawer(null);
          },
        },
      ],
    },
    {
      id: 'rewards',
      title: 'Rewards',
      tiles: [
        {
          id: 'traders-club',
          label: 'XM Traders Club',
          iconColor: '#a78bfa',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <path
                d="M6.4 5H17.6L21 9.8L12 19.8L3 9.8L6.4 5Z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
              <path d="M3 9.8H21M12 5L8.6 9.8L12 19.8L15.4 9.8L12 5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          ),
          onClick: () => {
            navigate('traders-club');
            setLeftDrawer(null);
          },
        },
        {
          id: 'marketplace',
          label: 'Marketplace',
          iconColor: '#a78bfa',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <path
                d="M4 9.2L5.5 5H18.5L20 9.2C20 10.7 18.8 11.8 17.3 11.8C15.9 11.8 14.8 10.8 14.6 9.5C14.3 10.8 13.3 11.8 12 11.8C10.7 11.8 9.7 10.8 9.4 9.5C9.2 10.8 8.1 11.8 6.7 11.8C5.2 11.8 4 10.7 4 9.2Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M5.5 11.8V19H18.5V11.8M10 19V14.8H14V19"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ),
          onClick: () => {
            navigate('traders-club');
            setLeftDrawer(null);
            showToast('XM Marketplace — redeem XMC coins in XM Traders Club');
          },
        },
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      tiles: [
        {
          id: 'news',
          label: 'News',
          iconColor: '#e879f9',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <rect x="4" y="5" width="13" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
              <path
                d="M17 8.5H19C19.8 8.5 20.5 9.2 20.5 10V17C20.5 18.1 19.6 19 18.5 19H17"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path d="M7.5 9H13.5M7.5 12.2H13.5M7.5 15.2H11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          ),
          onClick: () => setLeftDrawer('news'),
        },
        {
          id: 'analysis',
          label: 'Analysis',
          iconColor: '#e879f9',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <circle cx="11" cy="11" r="6.2" stroke="currentColor" strokeWidth="1.75" />
              <path d="M15.8 15.8L19.8 19.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M8.2 12.5L10.2 10.3L11.8 11.7L13.8 9.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ),
          onClick: () => {
            setLeftDrawer('news');
            showToast('Market Analysis & Reuters AI Briefings opened');
          },
        },
        {
          id: 'economic-calendar',
          label: 'Economic Calendar',
          iconColor: '#e879f9',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
              <path d="M8 3.5V6.5M16 3.5V6.5M4 9.5H20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M12 12.2V17.2M10.5 13.5C10.5 12.8 11.2 12.4 12 12.4C12.8 12.4 13.5 12.8 13.5 13.5C13.5 14.5 10.5 14.5 10.5 15.6C10.5 16.3 11.2 16.8 12 16.8C12.8 16.8 13.5 16.3 13.5 15.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          ),
          onClick: () => {
            setLeftDrawer('news');
            showToast('Economic Calendar events synced with Reuters feed');
          },
        },
        {
          id: 'trading-central',
          label: 'Trading Central',
          iconColor: '#e879f9',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <path d="M6 18V12M12 18V7M18 18V10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
              <path d="M4.5 9.5L12 5L19.5 8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ),
          onClick: () => {
            navigate('markets');
            setLeftDrawer(null);
            showToast('Trading Central technical insights active on Markets');
          },
        },
        {
          id: 'calculators',
          label: 'Calculators',
          iconColor: '#e879f9',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <rect x="5" y="3.8" width="14" height="16.4" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
              <rect x="8" y="6.8" width="8" height="3" rx="0.8" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="9" cy="13.2" r="0.9" fill="currentColor" />
              <circle cx="12" cy="13.2" r="0.9" fill="currentColor" />
              <circle cx="15" cy="13.2" r="0.9" fill="currentColor" />
              <circle cx="9" cy="16.5" r="0.9" fill="currentColor" />
              <circle cx="12" cy="16.5" r="0.9" fill="currentColor" />
              <circle cx="15" cy="16.5" r="0.9" fill="currentColor" />
            </svg>
          ),
          onClick: () => setInlineTool('calculator'),
        },
      ],
    },
    {
      id: 'education',
      title: 'Education',
      tiles: [
        {
          id: 'live-education',
          label: 'Live Education',
          iconColor: '#818cf8',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <path d="M12 4.5L3.5 8.8L12 13L20.5 8.8L12 4.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M6.5 10.6V15.6C6.5 17.2 9 18.5 12 18.5C15 18.5 17.5 17.2 17.5 15.6V10.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          ),
          onClick: () => showToast('XM Live Education rooms — next session today at 16:00 GMT'),
        },
        {
          id: 'videos',
          label: 'Videos',
          iconColor: '#818cf8',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <rect x="3.8" y="5.5" width="16.4" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
              <polygon points="10,9.2 15.5,12 10,14.8" fill="currentColor" />
            </svg>
          ),
          onClick: () => showToast('XM Video Academy — 85+ platform & strategy tutorials'),
        },
        {
          id: 'quick-start',
          label: 'Quick Start',
          iconColor: '#818cf8',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <circle cx="13.5" cy="13.2" r="6" stroke="currentColor" strokeWidth="1.7" />
              <path d="M13.5 10.2V13.2L15.8 11.8M11.6 4.8H15.4M13.5 4.8V7.2M4.2 10.6H6M2.8 13.2H5.4M4.4 15.8H6.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ),
          onClick: () => setInlineTool('quick-start'),
        },
      ],
    },
    {
      id: 'funding',
      title: 'Funding',
      tiles: [
        {
          id: 'deposits',
          label: 'Deposits',
          iconColor: '#34d399',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <path d="M12 4.5V14.5M12 14.5L8.2 10.7M12 14.5L15.8 10.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4.5 15.5V17.5C4.5 18.6 5.4 19.5 6.5 19.5H17.5C18.6 19.5 19.5 18.6 19.5 17.5V15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ),
          onClick: () => {
            setLeftDrawer(null);
            setRightDrawer('funding');
          },
        },
        {
          id: 'withdrawals',
          label: 'Withdrawals',
          iconColor: '#34d399',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <path d="M12 14.5V4.5M12 4.5L8.2 8.3M12 4.5L15.8 8.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4.5 15.5V17.5C4.5 18.6 5.4 19.5 6.5 19.5H17.5C18.6 19.5 19.5 18.6 19.5 17.5V15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ),
          onClick: () => {
            setLeftDrawer(null);
            setRightDrawer('funding');
          },
        },
        {
          id: 'transfers',
          label: 'Transfers',
          iconColor: '#34d399',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <path d="M5 9H19M19 9L15.5 5.5M19 15H5M5 15L8.5 18.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ),
          onClick: () => {
            setLeftDrawer(null);
            setRightDrawer('funding');
          },
        },
      ],
    },
    {
      id: 'platforms',
      title: 'Platforms',
      tiles: [
        {
          id: 'mt5',
          label: 'MT5',
          iconColor: '#60a5fa',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <rect x="3.8" y="4.8" width="16.4" height="11.4" rx="2" stroke="currentColor" strokeWidth="1.7" />
              <path d="M8.5 19.5H15.5M12 16.2V19.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M7.5 12L10.2 9.4L12.6 11.4L16.2 7.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ),
          onClick: () => showToast('MetaTrader 5 installer ready for macOS / Windows'),
        },
        {
          id: 'mt4',
          label: 'MT4',
          iconColor: '#60a5fa',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <rect x="3.8" y="4.8" width="16.4" height="11.4" rx="2" stroke="currentColor" strokeWidth="1.7" />
              <path d="M8.5 19.5H15.5M12 16.2V19.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M8 12.5V9.5M12 12.5V8M16 12.5V10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ),
          onClick: () => showToast('MetaTrader 4 installer ready for macOS / Windows'),
        },
        {
          id: 'webtrader',
          label: 'WebTrader',
          iconColor: '#60a5fa',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.7" />
              <ellipse cx="12" cy="12" rx="3.8" ry="8.2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M4.2 12H19.8" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ),
          onClick: () => {
            navigate('markets');
            setLeftDrawer(null);
          },
        },
      ],
    },
    {
      id: 'support',
      title: 'Support',
      tiles: [
        {
          id: 'livechat',
          label: 'LiveChat',
          iconColor: '#38bdf8',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <path
                d="M5 12.2V11.2C5 7.6 8.1 4.6 12 4.6C15.9 4.6 19 7.6 19 11.2V12.2"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <rect x="3.8" y="11.6" width="3.2" height="5.4" rx="1.6" stroke="currentColor" strokeWidth="1.7" />
              <rect x="17" y="11.6" width="3.2" height="5.4" rx="1.6" stroke="currentColor" strokeWidth="1.7" />
              <path d="M17.8 17C17.2 18.7 15.7 19.7 13.8 19.7H12.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          ),
          onClick: () => {
            setLeftDrawer(null);
            openSupport();
          },
        },
        {
          id: 'help-center',
          label: 'Help Center',
          iconColor: '#38bdf8',
          icon: (
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.75" />
              <path
                d="M9.6 9.5C9.8 8.3 10.8 7.5 12.1 7.5C13.4 7.5 14.4 8.3 14.4 9.5C14.4 10.5 13.8 11 12.9 11.5C12.3 11.8 12 12.2 12 13"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <circle cx="12" cy="16" r="1" fill="currentColor" />
            </svg>
          ),
          onClick: () => {
            setLeftDrawer(null);
            openSupport();
          },
        },
      ],
    },
  ];

  const calcInstrument =
    CALCULATOR_INSTRUMENTS.find((c) => c.symbol === calcSymbol) ?? CALCULATOR_INSTRUMENTS[0];
  const parsedLots = Math.max(0.01, Number(lotSize) || 0.01);
  const pipValue = (
    calcInstrument.contractSize *
    calcInstrument.pipSize *
    parsedLots *
    calcInstrument.usdQuoteFactor
  ).toFixed(2);
  const reqMargin = ((calcInstrument.notionalUsdPerLot * parsedLots) / leverage).toFixed(2);

  return (
    <aside
      aria-label="More navigation drawer"
      className="w-full desktop:w-[320px] h-full shrink-0 bg-[#101729] border-r border-[#1d263a] flex flex-col overflow-hidden"
    >
      {/* Header (h-[56px]) */}
      <div className="h-[56px] px-[16px] flex items-center justify-between shrink-0">
        {inlineTool ? (
          <button
            type="button"
            onClick={() => setInlineTool(null)}
            className="flex items-center gap-[8px] text-[15px] font-bold text-white hover:text-[#53b1fd] cursor-pointer"
          >
            <svg viewBox="0 0 16 16" className="w-[16px] h-[16px]" fill="none">
              <path
                d="M10 3.5L5.5 8L10 12.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{inlineTool === 'calculator' ? 'Pip & Margin Calculator' : 'Quick Start'}</span>
          </button>
        ) : (
          <h2 className="text-[18px] font-bold text-white tracking-[-0.01em] m-0">More</h2>
        )}

        <button
          type="button"
          aria-label="Close More drawer"
          onClick={() => setLeftDrawer(null)}
          className="w-[32px] h-[32px] rounded-full flex items-center justify-center text-[#cbd5e1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill="none">
            <path
              d="M5 5L15 15M15 5L5 15"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Inline Tool Sub-View (Pip & Margin Calculator OR Quick Start) */}
      {inlineTool === 'calculator' && (
        <div className="flex-1 overflow-y-auto xm-scroll-container px-[16px] pb-[24px] flex flex-col gap-[14px]">
          <div className="rounded-[14px] bg-[#171f33] border border-[#232d45] p-[14px] flex flex-col gap-[12px]">
            <div>
              <label className="block text-[11.5px] text-[#94a3b8] mb-[6px]">Instrument</label>
              <select
                value={calcSymbol}
                onChange={(e) => setCalcSymbol(e.target.value)}
                className="w-full h-[38px] rounded-[10px] bg-[#101729] border border-[#28344d] px-[10px] text-[13px] text-white focus:outline-none focus:border-[#2e90fa]"
              >
                {CALCULATOR_INSTRUMENTS.map((inst) => (
                  <option key={inst.symbol} value={inst.symbol}>
                    {inst.symbol} — {inst.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-[10px]">
              <div>
                <label className="block text-[11.5px] text-[#94a3b8] mb-[6px]">Volume (Lots)</label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={lotSize}
                  onChange={(e) => setLotSize(e.target.value)}
                  className="w-full h-[38px] rounded-[10px] bg-[#101729] border border-[#28344d] px-[10px] text-[13px] text-white tabular-nums focus:outline-none focus:border-[#2e90fa]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] text-[#94a3b8] mb-[6px]">Leverage</label>
                <select
                  value={leverage}
                  onChange={(e) => setLeverage(Number(e.target.value))}
                  className="w-full h-[38px] rounded-[10px] bg-[#101729] border border-[#28344d] px-[10px] text-[13px] text-white tabular-nums focus:outline-none focus:border-[#2e90fa]"
                >
                  {LEVERAGE_OPTIONS.map((lev) => (
                    <option key={lev} value={lev}>
                      1:{lev}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-[12px] bg-[#101729] border border-[#1d263a] p-[12px] grid grid-cols-2 gap-[10px] tabular-nums">
              <div>
                <div className="text-[11px] text-[#8e9bb0]">Pip Value ({calcInstrument.pipLabel})</div>
                <div className="text-[16px] font-bold text-[#47cd89] mt-[2px]">${pipValue}</div>
              </div>
              <div>
                <div className="text-[11px] text-[#8e9bb0]">Required Margin</div>
                <div className="text-[16px] font-bold text-white mt-[2px]">${reqMargin}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                navigate('markets', { symbol: calcSymbol });
                setLeftDrawer(null);
              }}
              className="w-full h-[38px] rounded-[10px] bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[13px] font-semibold cursor-pointer"
            >
              Trade {calcSymbol}
            </button>
          </div>
        </div>
      )}

      {inlineTool === 'quick-start' && (
        <div className="flex-1 overflow-y-auto xm-scroll-container px-[16px] pb-[24px] flex flex-col gap-[10px]">
          <div className="text-[12px] text-[#94a3b8] mb-[2px]">
            {completedSteps.length} of {QUICK_START_STEPS.length} onboarding milestones complete
          </div>
          {QUICK_START_STEPS.map((step) => {
            const done = completedSteps.includes(step.id);
            return (
              <div
                key={step.id}
                className="rounded-[14px] bg-[#171f33] border border-[#232d45] p-[12px] flex flex-col gap-[8px]"
              >
                <div className="flex items-start justify-between gap-[8px]">
                  <button
                    type="button"
                    onClick={() =>
                      setCompletedSteps((prev) =>
                        prev.includes(step.id)
                          ? prev.filter((id) => id !== step.id)
                          : [...prev, step.id]
                      )
                    }
                    className="flex items-start gap-[8px] text-left cursor-pointer"
                  >
                    <span
                      className={`mt-[2px] w-[16px] h-[16px] rounded-full flex items-center justify-center shrink-0 border ${
                        done
                          ? 'bg-[#17b26a] border-[#17b26a] text-white'
                          : 'border-[#475569] text-transparent'
                      }`}
                    >
                      <svg viewBox="0 0 12 12" className="w-[10px] h-[10px]" fill="none">
                        <path
                          d="M2.5 6.2L4.9 8.5L9.5 3.6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <div>
                      <div className="text-[13px] font-semibold text-white">{step.title}</div>
                      <div className="text-[11.5px] text-[#94a3b8] mt-[2px]">
                        {step.description}
                      </div>
                    </div>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (step.id === 'verify-profile') {
                      setLeftDrawer(null);
                      setRightDrawer('profile');
                    } else {
                      navigate(step.route);
                      setLeftDrawer(null);
                    }
                  }}
                  className="self-end text-[11.5px] font-semibold text-[#53b1fd] hover:text-white cursor-pointer"
                >
                  {step.actionLabel} →
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Main More Drawer Feed (matches step_126_shot_2_more.png pixel-for-pixel) */}
      {!inlineTool && (
        <>
          {/* Mini Horizontal Promo Cards (XM Competitions purple & Ultra Low pink, h-[82px]) */}
          <div className="px-[16px] pb-[14px] shrink-0">
            <div className="flex items-center gap-[10px] overflow-x-auto no-scrollbar">
              {/* Compact XM Competitions Promo */}
              <button
                type="button"
                onClick={() => {
                  navigate('competitions');
                  setLeftDrawer(null);
                }}
                className="w-[244px] h-[82px] shrink-0 rounded-[14px] overflow-hidden pl-[14px] pr-[4px] py-[10px] flex items-center justify-between text-left relative group cursor-pointer"
                style={{
                  background:
                    'radial-gradient(circle at 80% 48%, rgba(124, 58, 237, 0.56) 0%, rgba(17, 2, 71, 0) 58%), linear-gradient(68deg, #110247 0%, #240c68 48%, #481c96 100%)',
                }}
              >
                <div className="flex flex-col justify-center gap-[4px] z-10 max-w-[158px]">
                  <div className="text-[12.5px] font-semibold leading-[16px] text-white">
                    XM Competitions
                  </div>
                  <div className="text-[10.5px] leading-[14px] text-white/90 font-normal">
                    100 winners each week.
                    <br />
                    $25,000 guaranteed priz...
                  </div>
                </div>
                <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 scale-[0.72] origin-right pointer-events-none group-hover:scale-[0.76] transition-transform">
                  <CompetitionsArtwork />
                </div>
              </button>

              {/* Compact Ultra Low Account Promo */}
              <button
                type="button"
                onClick={() => {
                  setLeftDrawer(null);
                  setRightDrawer('funding');
                }}
                className="w-[244px] h-[82px] shrink-0 rounded-[14px] overflow-hidden pl-[14px] pr-[4px] py-[10px] flex items-center justify-between text-left relative group cursor-pointer"
                style={{
                  background:
                    'radial-gradient(circle at 84% 48%, rgba(244, 63, 206, 0.58) 0%, rgba(149, 27, 80, 0) 56%), linear-gradient(68deg, #911a4d 0%, #b52473 46%, #d62da2 78%, #ef34c8 100%)',
                }}
              >
                <div className="flex flex-col justify-center gap-[4px] z-10 max-w-[154px]">
                  <div className="text-[12.5px] font-semibold leading-[16px] text-white">
                    Ultra Low Account
                  </div>
                  <div className="text-[10.5px] leading-[14px] text-white/95 font-normal">
                    Benefit from some of the
                    <br />
                    lowest trading costs on...
                  </div>
                </div>
                <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 scale-[0.72] origin-right pointer-events-none group-hover:scale-[0.76] transition-transform">
                  <UltraLowArtwork />
                </div>
              </button>
            </div>
          </div>

          {/* Horizontal Category Filter Pills */}
          <div className="px-[16px] pb-[10px] shrink-0">
            <div className="flex items-center gap-[8px] overflow-x-auto no-scrollbar">
              {sections.map((sec) => {
                const active = activeCategory === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className={`shrink-0 h-[32px] px-[14px] rounded-full text-[12.5px] transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-[#0f172a] font-semibold'
                        : 'bg-[#1a2236] hover:bg-[#232e47] text-[#cbd5e1] font-medium'
                    }`}
                  >
                    {sec.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subtle horizontal scroll-track bar matching step_126_shot_2_more.png */}
          <div className="h-[4px] w-full bg-[#1a2338] shrink-0 relative overflow-hidden">
            <div className="h-full w-[112px] bg-[#52607a] rounded-full" />
          </div>

          {/* Scrollable Grouped 2-Column Square Tile Cards */}
          <div className="flex-1 overflow-y-auto xm-scroll-container px-[16px] pt-[14px] pb-[28px] space-y-[20px]">
            {sections.map((section) => (
              <section
                key={section.id}
                ref={(el) => {
                  sectionRefs.current[section.id] = el;
                }}
                aria-label={section.title}
              >
                <h3 className="text-[14px] font-semibold text-white mb-[10px] mt-0">
                  {section.title}
                </h3>
                <div className="grid grid-cols-2 gap-[10px]">
                  {section.tiles.map((tile) => (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={tile.onClick}
                      className="rounded-[14px] bg-[#171f33] hover:bg-[#1f2942] border border-white/[0.03] px-[10px] py-[14px] h-[106px] flex flex-col items-center justify-center gap-[10px] transition-colors cursor-pointer group"
                    >
                      <div
                        className="w-[38px] h-[38px] rounded-[10px] bg-[#0f1626] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform"
                        style={{ color: tile.iconColor }}
                      >
                        {tile.icon}
                      </div>
                      <span className="text-[11.5px] font-medium text-[#e2e8f0] text-center leading-[15px]">
                        {tile.label}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </>
      )}
    </aside>
  );
};
