import React from 'react';
import type { PortfolioPosition } from '../data/dashboardData';
import { formatDisplaySymbol } from '../data/marketsData';
import { useAppState } from '../context/AppStateContext';
import { InstrumentIcon, PortfolioEmptyArtwork } from './Icons';

interface PortfolioWidgetProps {
  positions: PortfolioPosition[];
  masked: boolean;
  onOpenPortfolio: () => void;
  onTradeNow?: () => void;
}

export const PortfolioWidget: React.FC<PortfolioWidgetProps> = ({
  positions,
  masked,
  onOpenPortfolio,
  onTradeNow,
}) => {
  const { selectedAccount } = useAppState();
  const isEmpty = positions.length === 0;

  return (
    <section aria-label="Portfolio" className="w-full flex flex-col gap-[12px]">
      {/* Section Header */}
      <button
        type="button"
        onClick={onOpenPortfolio}
        className="w-full h-[32px] flex items-center justify-between desktop:justify-start desktop:gap-[10px] text-left group cursor-pointer focus:outline-none"
      >
        <h2 className="text-[20px] font-semibold leading-[28px] text-white m-0">Portfolio</h2>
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

      {isEmpty ? (
        /* Authentic Live XM Empty State (matches xm-my-portfolio-empty.full, 250px card) */
        <div className="w-full min-h-[250px] rounded-[24px] bg-[#1a2134] px-[24px] py-[28px] flex flex-col items-center justify-center text-center gap-[16px]">
          <PortfolioEmptyArtwork />
          <p className="text-[13.5px] leading-[20px] text-[#8e9bb0] max-w-[300px] m-0">
            No active trades at the moment. Once you create a trade, it will appear here.
          </p>
          <button
            type="button"
            onClick={onTradeNow ?? onOpenPortfolio}
            className="h-[40px] min-w-[148px] px-[24px] rounded-[10px] border border-[#3a4660] hover:border-[#64758b] hover:bg-white/[0.04] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
          >
            Trade Now
          </button>
        </div>
      ) : (
        <>
          {/* Desktop 5-Column Data Table inside #1a2134 card (664x151 -> total 195px) */}
          <div className="hidden desktop:block w-full rounded-[24px] bg-[#1a2134] p-[24px]">
            <div className="w-full rounded-[12px] overflow-hidden">
              <table className="w-full border-collapse table-fixed">
                <thead>
                  <tr className="h-[42.5px] bg-[#273046] text-[#94a3b8] text-[12px] font-normal">
                    <th className="w-[170px] font-normal text-center px-3">Instrument</th>
                    <th className="w-[117px] font-normal text-center px-2">Quantity</th>
                    <th className="w-[119px] font-normal text-center px-2">Direction</th>
                    <th className="w-[116px] font-normal text-center px-2">PnL</th>
                    <th className="w-[94px] font-normal text-center px-2">TP/SL</th>
                  </tr>
                </thead>
                <tbody>
                  {positions.map((pos, idx) => (
                    <tr
                      key={pos.id}
                      onClick={onOpenPortfolio}
                      className={`h-[60.5px] bg-[#1a2134] hover:bg-[#222b42] transition-colors cursor-pointer ${
                        idx > 0 ? 'border-t border-white/[0.06]' : ''
                      }`}
                    >
                      <td className="px-3">
                        <div className="flex items-center justify-center gap-[8px]">
                          <InstrumentIcon iconKey={pos.iconKey} size={24} />
                          <span className="text-[13px] font-semibold text-white">
                            {formatDisplaySymbol(pos.symbol, selectedAccount)}
                          </span>
                        </div>
                      </td>
                      <td className="text-center text-[13px] text-[#94a3b8] px-2 truncate">
                        {pos.quantityShort}
                      </td>
                      <td className="text-center px-2">
                        <span
                          className={`inline-flex items-center justify-center ${
                            pos.direction === 'buy' ? 'text-[#17b26a]' : 'text-[#f04438]'
                          }`}
                        >
                          <svg
                            viewBox="0 0 16 16"
                            className={`w-[14px] h-[14px] ${
                              pos.direction === 'sell' ? 'rotate-90' : ''
                            }`}
                            fill="none"
                          >
                            <path
                              d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </td>
                      <td className="text-center px-2">
                        {masked ? (
                          <span className="xm-masked-blur w-[56px]" />
                        ) : (
                          <span
                            className={`text-[13px] font-medium tabular-nums ${
                              pos.pnlPositive ? 'text-[#17b26a]' : 'text-[#f04438]'
                            }`}
                          >
                            {pos.pnl}
                          </span>
                        )}
                      </td>
                      <td className="text-center text-[12.5px] text-[#64758b] px-2">
                        {pos.tpSl || ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Stacked Position Card */}
          <div className="desktop:hidden w-full rounded-[24px] bg-[#1a2134] overflow-hidden">
            {positions.map((pos, idx) => (
              <div
                key={pos.id}
                onClick={onOpenPortfolio}
                className={`w-full px-[18px] py-[20px] flex items-center justify-between cursor-pointer active:bg-[#222b42] ${
                  idx > 0 ? 'border-t border-white/[0.06]' : ''
                }`}
              >
                <div className="flex flex-col gap-[6px]">
                  <div className="flex items-center gap-[8px]">
                    <InstrumentIcon iconKey={pos.iconKey} size={24} />
                    <span className="text-[15px] font-semibold text-white leading-[20px]">
                      {formatDisplaySymbol(pos.symbol, selectedAccount)}
                    </span>
                  </div>
                  <div className="flex items-center gap-[6px] text-[13.5px] text-[#94a3b8] leading-[18px]">
                    <svg
                      viewBox="0 0 16 16"
                      className={`w-[14px] h-[14px] ${
                        pos.direction === 'buy' ? 'text-[#17b26a]' : 'text-[#f04438] rotate-90'
                      }`}
                      fill="none"
                    >
                      <path
                        d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{pos.quantityFull}</span>
                  </div>
                </div>
                <div>
                  {masked ? (
                    <span className="xm-masked-blur w-[60px]" />
                  ) : (
                    <span
                      className={`text-[15px] font-medium tabular-nums ${
                        pos.pnlPositive ? 'text-[#17b26a]' : 'text-[#f04438]'
                      }`}
                    >
                      {pos.pnl}
                    </span>
                  )}
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={onOpenPortfolio}
              className="w-full py-[12px] border-t border-white/[0.06] text-center text-[13px] font-medium text-[#cbd5e1] active:bg-[#222b42] cursor-pointer"
            >
              View All Trades
            </button>
          </div>
        </>
      )}
    </section>
  );
};
