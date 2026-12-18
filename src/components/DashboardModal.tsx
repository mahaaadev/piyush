import React, { useEffect, useState } from 'react';
import type { NewsStory, MarketInstrumentCard, TradingAccount } from '../data/dashboardData';
import { InstrumentIcon } from './Icons';

export type ModalState =
  | null
  | { type: 'ai-summary'; story: NewsStory }
  | { type: 'instrument'; item: MarketInstrumentCard }
  | { type: 'manage'; account: TradingAccount }
  | { type: 'set-balance'; account: TradingAccount }
  | { type: 'info'; title: string; subtitle: string; badge?: string };

interface DashboardModalProps {
  modal: ModalState;
  onClose: () => void;
  onUpdateDemoBalance?: (newBalance: number) => void;
}

const DEMO_BALANCE_PRESETS = [5000, 10000, 25000, 50000];

const parseMoney = (raw: string): string => {
  const cleaned = raw.replace(/[^0-9.]/g, '');
  const num = Number(cleaned);
  return Number.isFinite(num) && num > 0 ? String(Math.round(num)) : '10000';
};

export const DashboardModal: React.FC<DashboardModalProps> = ({
  modal,
  onClose,
  onUpdateDemoBalance,
}) => {
  const [balanceInput, setBalanceInput] = useState('10000');

  useEffect(() => {
    if (modal?.type === 'set-balance') {
      setBalanceInput(parseMoney(modal.account.balance));
    }
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  const submitBalance = () => {
    const val = Number(balanceInput);
    if (!Number.isNaN(val) && val > 0 && onUpdateDemoBalance) {
      onUpdateDemoBalance(val);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-end desktop:items-center justify-center bg-black/60 backdrop-blur-[4px] p-0 desktop:p-4"
      onClick={onClose}
    >
      <div
        className="w-full desktop:max-w-[440px] rounded-t-[24px] desktop:rounded-[24px] bg-[#1a2134] border border-white/10 p-[24px] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-[40px] h-[4px] rounded-full bg-white/20 mx-auto mb-[16px] desktop:hidden" />

        {modal.type === 'ai-summary' && (
          <>
            <div className="flex items-center justify-between mb-[12px]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 text-[11.5px] font-semibold">
                ✦ XM AI Summary
              </span>
              <button
                type="button"
                onClick={onClose}
                className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[#94a3b8] hover:text-white hover:bg-white/10 text-[16px] leading-none transition-colors cursor-pointer"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <h3 className="text-[16px] font-semibold leading-[22px] text-white mb-[12px]">
              {modal.story.title}
            </h3>
            <ul className="space-y-2.5 text-[13px] leading-[19px] text-[#cbd5e1] pl-4 list-disc">
              {modal.story.aiSummary.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
            <button
              type="button"
              onClick={onClose}
              className="mt-[20px] w-full h-[40px] rounded-full bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              Done
            </button>
          </>
        )}

        {modal.type === 'instrument' && (
          <>
            <div className="flex items-center justify-between mb-[14px]">
              <div className="flex items-center gap-3">
                <InstrumentIcon iconKey={modal.item.iconKey} size={40} />
                <div>
                  <h3 className="text-[16px] font-semibold text-white">{modal.item.symbol}</h3>
                  <p className="text-[12px] text-[#94a3b8]">{modal.item.description}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[#94a3b8] hover:text-white hover:bg-white/10 text-[16px] leading-none transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="rounded-2xl bg-[#101729] p-4 flex items-center justify-between mb-4">
              <div>
                <div className="text-[11.5px] text-[#94a3b8]">Indicative Price</div>
                <div className="text-[22px] font-bold tabular-nums">{modal.item.price}</div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-[13px] font-semibold tabular-nums ${
                  modal.item.isPositive
                    ? 'bg-[#17b26a]/20 text-[#47cd89]'
                    : 'bg-[#f04438]/20 text-[#f97066]'
                }`}
              >
                {modal.item.changePercent}
              </span>
            </div>
            {modal.item.sentiment && (
              <div className="mb-4">
                <div className="flex justify-between text-[12px] mb-1.5 font-medium tabular-nums">
                  <span className="text-[#17b26a]">{modal.item.sentiment.buyPercent}% Buy</span>
                  <span className="text-[#f04438]">{modal.item.sentiment.sellPercent}% Sell</span>
                </div>
                <div className="w-full h-[8px] rounded-full bg-[#d92d20] overflow-hidden">
                  <div
                    className="h-full bg-[#17b26a]"
                    style={{ width: `${modal.item.sentiment.buyPercent}%` }}
                  />
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-full h-[40px] rounded-full bg-white text-black text-[13.5px] font-semibold hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Close Preview
            </button>
          </>
        )}

        {modal.type === 'set-balance' && (
          <>
            <div className="flex items-center justify-between mb-[12px]">
              <h3 className="text-[16px] font-semibold">Set Demo Balance</h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[#94a3b8] hover:text-white hover:bg-white/10 text-[16px] leading-none transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-[12.5px] text-[#94a3b8] mb-3.5">
              Adjust virtual equity for {modal.account.platform} (#{modal.account.id}).
            </p>
            <div className="relative mb-3">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94a3b8] text-[14px] font-medium">
                $
              </span>
              <input
                type="number"
                min={100}
                step={100}
                value={balanceInput}
                onChange={(e) => setBalanceInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') submitBalance();
                }}
                aria-label="Demo balance amount in USD"
                className="w-full h-[44px] rounded-xl bg-[#101729] border border-white/15 pl-7 pr-3.5 text-white text-[14px] tabular-nums focus:outline-none focus:border-[#2e90fa]"
              />
            </div>
            <div className="grid grid-cols-4 gap-2 mb-4">
              {DEMO_BALANCE_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setBalanceInput(String(preset))}
                  className={`h-[30px] rounded-lg text-[11.5px] font-medium tabular-nums transition-colors cursor-pointer ${
                    Number(balanceInput) === preset
                      ? 'bg-[#1570ef] text-white'
                      : 'bg-[#253048] text-[#cbd5e1] hover:bg-[#31405e]'
                  }`}
                >
                  ${preset.toLocaleString('en-US')}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-[40px] rounded-full bg-[#273046] hover:bg-[#323e5a] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={submitBalance}
                className="flex-1 h-[40px] rounded-full bg-white hover:bg-slate-200 text-black text-[13.5px] font-semibold transition-colors cursor-pointer"
              >
                Update Balance
              </button>
            </div>
          </>
        )}

        {modal.type === 'manage' && (
          <>
            <div className="flex items-center justify-between mb-[12px]">
              <h3 className="text-[16px] font-semibold">Manage Account</h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[#94a3b8] hover:text-white hover:bg-white/10 text-[16px] leading-none transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2 text-[13px] mb-4">
              <div className="flex justify-between py-2 border-b border-white/10">
                <span className="text-[#94a3b8]">Account ID</span>
                <span className="font-semibold tabular-nums">#{modal.account.id}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/10">
                <span className="text-[#94a3b8]">Account Type</span>
                <span className="font-semibold">{modal.account.accountType}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/10">
                <span className="text-[#94a3b8]">Platform</span>
                <span className="font-semibold">{modal.account.platform}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-white/10">
                <span className="text-[#94a3b8]">Leverage</span>
                <span className="font-semibold tabular-nums">{modal.account.leverage}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-[#94a3b8]">Currency</span>
                <span className="font-semibold">{modal.account.currency}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full h-[40px] rounded-full bg-white hover:bg-slate-200 text-black text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              Done
            </button>
          </>
        )}

        {modal.type === 'info' && (
          <>
            <div className="flex items-center justify-between mb-[10px]">
              <div className="flex items-center gap-2">
                <h3 className="text-[16px] font-semibold">{modal.title}</h3>
                {modal.badge && (
                  <span className="px-2 py-0.5 rounded-full bg-[#1570ef]/20 text-[#53b1fd] text-[11px] font-semibold">
                    {modal.badge}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-[#94a3b8] hover:text-white hover:bg-white/10 text-[16px] leading-none transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-[13px] text-[#cbd5e1] leading-[20px] mb-5">{modal.subtitle}</p>
            <button
              type="button"
              onClick={onClose}
              className="w-full h-[40px] rounded-full bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              Got it
            </button>
          </>
        )}
      </div>
    </div>
  );
};
