import React, { useState } from 'react';
import type { NewsStory } from '../data/dashboardData';
import { ReutersLogoIcon, AiSummaryIcon, InstrumentIcon } from './Icons';

interface TopStoriesWidgetProps {
  stories: NewsStory[];
  onOpenAiSummary: (story: NewsStory) => void;
  onSeeAll: () => void;
  onSelectSymbol?: (symbol: string) => void;
}

export const TopStoriesWidget: React.FC<TopStoriesWidgetProps> = ({
  stories,
  onOpenAiSummary,
  onSeeAll,
  onSelectSymbol,
}) => {
  const [expanded, setExpanded] = useState(false);
  const visibleStories = expanded ? stories : stories.slice(0, 3);

  return (
    <section aria-label="Top Stories" className="w-full flex flex-col">
      {/* Header Row */}
      <div className="flex items-center justify-between h-[28px] mb-[8px]">
        <h2 className="text-[20px] font-semibold leading-[28px] text-white m-0">Top Stories</h2>
        <button
          type="button"
          onClick={onSeeAll}
          className="text-[13.5px] font-medium text-[#1570ef] hover:text-[#2e90fa] transition-colors cursor-pointer"
        >
          See all
        </button>
      </div>

      {/* Stories List (Card 1: 141px, Cards 2 & 3: 115px/114px -> total widget 456px vs spec 456.5px) */}
      <div className="w-full flex flex-col">
        {visibleStories.map((story, idx) => {
          const hasSymbols = story.symbols.length > 0;
          return (
            <article
              key={story.id}
              onClick={() => onOpenAiSummary(story)}
              className={`w-full px-[16px] pt-[16px] ${
                hasSymbols ? 'pb-[16px]' : 'pb-[24px]'
              } cursor-pointer hover:bg-[#94a3b8]/[0.08] transition-colors ${
                idx < visibleStories.length - 1 ? 'border-b border-[#21283b]' : ''
              }`}
            >
              {/* Card Header: Reuters + Date + AI Summary Button */}
              <div className="flex items-center justify-between min-h-[34px]">
                <div className="flex items-center text-[12px] leading-[18px] text-[#94a3b8]">
                  <ReutersLogoIcon />
                  <span className="ml-[7px] text-[11px] font-semibold tracking-[0.03em] text-[#e2e8f0]">
                    {story.source}
                  </span>
                  <span className="w-[4px] h-[4px] rounded-full bg-[#64758b] mx-[8px]" />
                  <span className="tabular-nums">{story.timestamp}</span>
                </div>

                <button
                  type="button"
                  aria-label={`AI Summary for ${story.title}`}
                  title="AI Summary"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenAiSummary(story);
                  }}
                  className="w-[34px] h-[34px] rounded-full bg-[#363f52] hover:bg-[#465169] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <AiSummaryIcon />
                </button>
              </div>

              {/* Story Title */}
              <h3
                className={`${
                  hasSymbols ? 'mt-[14px]' : 'mt-[16px]'
                } mb-0 text-[16px] font-semibold leading-[24px] text-white xm-line-clamp-3`}
              >
                {story.title}
              </h3>

              {/* Related Instrument Icons */}
              {hasSymbols && (
                <div className="mt-[12px] flex items-center gap-[8px]">
                  {story.symbols.map((sym) => (
                    <button
                      key={sym.name}
                      type="button"
                      aria-label={sym.name}
                      title={sym.name}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectSymbol?.(sym.name);
                      }}
                      className="w-[24px] h-[24px] rounded-full hover:scale-110 transition-transform cursor-pointer"
                    >
                      <InstrumentIcon iconKey={sym.iconKey} size={24} />
                    </button>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Bottom Keep Reading CTA (632x40 at x=442.5, y=2770.5) */}
      <div className="px-[16px] mt-[10px]">
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="w-full h-[40px] rounded-[10px] bg-[#333a4d] hover:bg-[#3e475e] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
        >
          {expanded ? 'Show Less' : 'Keep Reading'}
        </button>
      </div>
    </section>
  );
};
