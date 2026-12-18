import React, { useState } from 'react';
import {
  TOP_MOVERS_GAINERS,
  TOP_MOVERS_LOSERS,
  type TopMoverItem,
} from '../data/dashboardData';
import { InstrumentIcon } from './Icons';

interface MarketsOverviewWidgetProps {
  onSelectInstrument: (item: { symbol: string }) => void;
}

export const MarketsOverviewWidget: React.FC<MarketsOverviewWidgetProps> = ({
  onSelectInstrument,
}) => {
  const [activeTab, setActiveTab] = useState<'gainers' | 'losers'>('gainers');
  const items: TopMoverItem[] =
    activeTab === 'gainers' ? TOP_MOVERS_GAINERS : TOP_MOVERS_LOSERS;

  return (
    <section aria-label="Top Movers" className="w-full flex flex-col">
      {/* Section Heading */}
      <h2 className="text-[20px] font-semibold leading-[28px] text-white m-0">Top Movers</h2>

      {/* Segmented Pill Tabs: Top Gainers | Top Losers */}
      <div role="tablist" className="flex items-center gap-[8px] mt-[12px] mb-[16px]">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'gainers'}
          onClick={() => setActiveTab('gainers')}
          className={`h-[30px] px-[14px] rounded-[8px] text-[12.5px] font-medium transition-colors cursor-pointer ${
            activeTab === 'gainers'
              ? 'bg-[#2c364d] text-white'
              : 'bg-transparent text-[#cbd5e1] hover:text-white'
          }`}
        >
          Top Gainers
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'losers'}
          onClick={() => setActiveTab('losers')}
          className={`h-[30px] px-[14px] rounded-[8px] text-[12.5px] font-medium transition-colors cursor-pointer ${
            activeTab === 'losers'
              ? 'bg-[#2c364d] text-white'
              : 'bg-transparent text-[#cbd5e1] hover:text-white'
          }`}
        >
          Top Losers
        </button>
      </div>

      {/* 5-Column Compact Grid (123.2x112px each on 664px desktop column) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 desktop:grid-cols-5 gap-[12px]">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectInstrument({ symbol: item.marketSymbol })}
            className="h-[112px] rounded-[14px] bg-[#1a2134] hover:bg-[#232c45] border border-transparent hover:border-[#32405e] px-[10px] py-[14px] flex flex-col items-center justify-center gap-[6px] transition-colors cursor-pointer focus:outline-none"
          >
            <InstrumentIcon iconKey={item.iconKey} size={32} />
            <span className="text-[12.5px] font-bold leading-[16px] text-white tracking-[0.01em] mt-[2px]">
              {item.symbol}
            </span>
            <span
              className={`inline-flex items-center gap-[3px] text-[12px] font-medium leading-[16px] tabular-nums ${
                item.isPositive ? 'text-[#17b26a]' : 'text-[#f04438]'
              }`}
            >
              <span className="text-[11px]" aria-hidden="true">
                {item.isPositive ? '↑' : '↓'}
              </span>
              <span>{item.changePercent}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
