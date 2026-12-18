import React, { useMemo, useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { AiSummaryIcon, InstrumentIcon, ReutersLogoIcon } from '../Icons';
import {
  NEWS_DRAWER_CATEGORIES,
  NEWS_DRAWER_STORIES,
  type NewsDrawerCategory,
  type NewsDrawerSymbolChip,
} from '../../data/accountHubData';

const NewsChipIcon: React.FC<{ chip: NewsDrawerSymbolChip }> = ({ chip }) => {
  if (chip.customBadge === 'x-equity') {
    return (
      <span className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center shrink-0">
        <svg viewBox="0 0 18 18" className="w-[13px] h-[13px]" fill="none">
          <path
            d="M4.2 3.8H6.8L9.3 7.5L12.4 3.8H13.9L10 8.5L14.2 14.2H11.6L8.8 10.2L5.4 14.2H3.9L8.1 9.2L4.2 3.8Z"
            fill="#0f172a"
          />
        </svg>
      </span>
    );
  }
  if (chip.customBadge === 'oil') {
    return (
      <span className="w-[22px] h-[22px] rounded-full bg-[#1e293b] border border-white/15 flex items-center justify-center shrink-0">
        <svg viewBox="0 0 18 18" className="w-[12px] h-[12px]" fill="none">
          <path
            d="M9 2.5C9 2.5 5 7.4 5 10.5C5 12.8 6.8 14.7 9 14.7C11.2 14.7 13 12.8 13 10.5C13 7.4 9 2.5 9 2.5Z"
            fill="#f59e0b"
          />
        </svg>
      </span>
    );
  }
  if (chip.iconKey) {
    return <InstrumentIcon iconKey={chip.iconKey} size={22} />;
  }
  return null;
};

export const NewsDrawer: React.FC = () => {
  const { navigate, setLeftDrawer } = useAppState();
  const [activeCategory, setActiveCategory] = useState<NewsDrawerCategory>('Top Stories');
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [showDisclaimer, setShowDisclaimer] = useState<boolean>(false);

  const filteredStories = useMemo(() => {
    if (activeCategory === 'All News') return NEWS_DRAWER_STORIES;
    return NEWS_DRAWER_STORIES.filter((story) => story.categories.includes(activeCategory));
  }, [activeCategory]);

  const toggleAiSummary = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <aside
      aria-label="News drawer"
      className="w-full desktop:w-[320px] h-full shrink-0 bg-[#101729] border-r border-[#1d263a] flex flex-col overflow-hidden"
    >
      {/* Top Close Row */}
      <div className="pt-[12px] px-[16px] flex items-center justify-end shrink-0">
        <button
          type="button"
          aria-label="Close News drawer"
          onClick={() => setLeftDrawer(null)}
          className="w-[30px] h-[30px] rounded-full flex items-center justify-center text-[#cbd5e1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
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

      {/* Title + Disclaimer Row */}
      <div className="px-[16px] pt-[6px] pb-[12px] flex items-center justify-between shrink-0">
        <h2 className="text-[16px] font-bold text-white leading-[22px] m-0">News</h2>
        <button
          type="button"
          onClick={() => setShowDisclaimer((prev) => !prev)}
          className="inline-flex items-center gap-[5px] text-[12px] font-medium text-[#2e90fa] hover:text-[#53b1fd] transition-colors cursor-pointer"
        >
          <span>Disclaimer</span>
          <svg viewBox="0 0 16 16" className="w-[14px] h-[14px]" fill="none">
            <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.25" />
            <path
              d="M6.2 6.35C6.35 5.45 7.05 4.9 8.05 4.9C9.05 4.9 9.75 5.5 9.75 6.35C9.75 7.05 9.3 7.5 8.55 7.95C8.1 8.2 7.95 8.45 7.95 9"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <circle cx="8" cy="11.15" r="0.75" fill="currentColor" />
          </svg>
        </button>
      </div>

      {/* Optional Expandable Disclaimer Callout */}
      {showDisclaimer && (
        <div className="mx-[16px] mb-[12px] rounded-[12px] bg-[#161f33] border border-[#26324d] p-[10px] text-[11px] leading-[16px] text-[#94a3b8] shrink-0">
          Market news and AI summaries are provided via Reuters for informational purposes only and
          do not constitute investment advice or a solicitation to trade.
        </div>
      )}

      {/* Horizontal Category Pills */}
      <div className="px-[16px] pb-[14px] flex items-center gap-[8px] overflow-x-auto no-scrollbar shrink-0 border-b border-[#1d263a]/70">
        {NEWS_DRAWER_CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 h-[32px] px-[14px] rounded-full text-[12.5px] transition-colors cursor-pointer ${
                active
                  ? 'bg-white text-black font-semibold'
                  : 'bg-[#1a2236] hover:bg-[#242f48] text-[#cbd5e1] font-medium'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Scrollable Reuters Feed Rows */}
      <div className="flex-1 overflow-y-auto xm-scroll-container">
        {filteredStories.map((story) => {
          const isExpanded = expandedIds.includes(story.id);
          return (
            <article
              key={story.id}
              className="border-b border-[#1d263a] px-[16px] py-[16px] hover:bg-white/[0.02] transition-colors"
            >
              {/* Meta Row: Reuters + Timestamp + Circular 32x32 AI Summary Sparkle Button */}
              <div className="flex items-center justify-between gap-[8px]">
                <div className="flex items-center gap-[6px] min-w-0">
                  <ReutersLogoIcon />
                  <span className="text-[10.5px] font-bold tracking-[0.03em] text-[#e2e8f0]">
                    {story.source}
                  </span>
                  <span className="w-[3px] h-[3px] rounded-full bg-[#64758b] shrink-0" />
                  <span className="text-[11px] text-[#8e9bb0] tabular-nums truncate">
                    {story.timestamp}
                  </span>
                </div>

                <button
                  type="button"
                  aria-label="Toggle AI Summary"
                  aria-expanded={isExpanded}
                  onClick={() => toggleAiSummary(story.id)}
                  className={`w-[32px] h-[32px] rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                    isExpanded
                      ? 'bg-[#7839ee]/30 ring-1 ring-[#c084fc]/60'
                      : 'bg-[#252f45] hover:bg-[#313e5b]'
                  }`}
                >
                  <AiSummaryIcon />
                </button>
              </div>

              {/* Bold 2-3 Line Headline */}
              <h3
                onClick={() => toggleAiSummary(story.id)}
                className="mt-[10px] mb-0 text-[14px] font-semibold leading-[20px] text-white cursor-pointer hover:text-[#53b1fd] transition-colors xm-line-clamp-3"
              >
                {story.title}
              </h3>

              {/* Circular 22px Instrument Chips */}
              {story.symbols.length > 0 && (
                <div className="mt-[12px] flex items-center gap-[8px] flex-wrap">
                  {story.symbols.map((chip) => (
                    <button
                      key={`${story.id}-${chip.symbol}`}
                      type="button"
                      title={`View ${chip.label} in Markets`}
                      onClick={() => {
                        navigate('markets', { symbol: chip.symbol });
                      }}
                      className="rounded-full hover:ring-2 hover:ring-[#2e90fa] transition-all cursor-pointer flex items-center justify-center"
                    >
                      <NewsChipIcon chip={chip} />
                    </button>
                  ))}
                </div>
              )}

              {/* Inline Expandable AI Summary Bullets */}
              {isExpanded && (
                <div className="mt-[12px] rounded-[12px] bg-[#161f35] border border-[#7839ee]/45 p-[12px] flex flex-col gap-[8px]">
                  <div className="flex items-center gap-[6px]">
                    <svg viewBox="0 0 16 16" className="w-[13px] h-[13px]" fill="none">
                      <path
                        d="M8 1.5L9.5 6.5L14.5 8L9.5 9.5L8 14.5L6.5 9.5L1.5 8L6.5 6.5L8 1.5Z"
                        fill="#c084fc"
                      />
                    </svg>
                    <span className="text-[11.5px] font-semibold text-[#e9d5ff]">
                      AI Summary
                    </span>
                  </div>
                  <ul className="m-0 pl-[15px] flex flex-col gap-[6px] text-[11.5px] leading-[17px] text-[#cbd5e1]">
                    {story.aiSummary.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </aside>
  );
};
