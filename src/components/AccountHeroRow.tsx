import React, { useState, useEffect } from 'react';
import type { TradingAccount } from '../data/dashboardData';
import { UsFlagCircle, EyeIcon, SlidersIcon, SetBalanceIcon, DepositArrowIcon } from './Icons';

interface AccountHeroRowProps {
  accounts: TradingAccount[];
  selectedAccount: TradingAccount;
  onSelectAccount: (acc: TradingAccount) => void;
  isSwitchingAccount?: boolean;
  masked: boolean;
  onToggleMasked: () => void;
  onOpenModal: (kind: 'manage' | 'set-balance' | 'open-account' | 'deposit') => void;
  onCreateAccount?: () => void;
}

const MASK_WIDTHS = [59, 40, 84, 53, 53, 80, 49];

export const AccountHeroRow: React.FC<AccountHeroRowProps> = ({
  accounts,
  selectedAccount,
  onSelectAccount,
  isSwitchingAccount = false,
  masked,
  onToggleMasked,
  onOpenModal,
  onCreateAccount,
}) => {
  const [flipped, setFlipped] = useState(false);
  const [selectModalOpen, setSelectModalOpen] = useState(false);

  const isReal = selectedAccount.accountType === 'Real';

  useEffect(() => {
    if (!selectModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectModalOpen]);

  const pnlValueClass =
    selectedAccount.pnlState === 'zero'
      ? 'text-white'
      : selectedAccount.pnlPositive
        ? 'text-[#17b26a]'
        : 'text-[#f04438]';

  const pnlPillBg =
    selectedAccount.pnlState === 'zero'
      ? 'bg-white/[0.22]'
      : selectedAccount.pnlPositive
        ? 'bg-[#47cd89]'
        : 'bg-[#f97066]';

  const detailRows: { label: string; value: string; valueClass?: string }[] = [
    {
      label: 'Unrealized P/L',
      value: selectedAccount.unrealizedPnl,
      valueClass: pnlValueClass,
    },
    { label: 'Balance', value: selectedAccount.balance },
    { label: 'Margin', value: selectedAccount.margin },
    { label: 'Free Margin', value: selectedAccount.freeMargin },
    { label: 'Margin Level', value: selectedAccount.marginLevel },
    { label: 'Credit', value: selectedAccount.credit },
    { label: 'Leverage', value: selectedAccount.leverage },
  ];

  const realMeshBackground =
    'radial-gradient(circle at 12% 88%, #ef1778 0%, rgba(239, 23, 120, 0) 56%), radial-gradient(circle at 88% 68%, #0004ff 0%, rgba(0, 4, 255, 0) 60%), radial-gradient(circle at 18% 12%, #4a1268 0%, rgba(16, 12, 62, 0) 52%), linear-gradient(132deg, #240c4f 0%, #090e3f 48%, #0006d8 100%)';

  return (
    <>
      <section
        aria-label="Account Overview"
        className="w-full flex flex-col desktop:flex-row items-stretch gap-[24px]"
      >
        {/* Left Card: 3D Flippable Account Balance Card (320x272 on desktop, 100%x272 on mobile) */}
        <div className="account-card-wrapper w-full desktop:w-[320px] h-[272px] shrink-0">
          <div
            className={`account-card-inner ${flipped ? 'account-card-inner--flipped' : ''}`}
            onClick={(e) => {
              if (selectModalOpen || (e.target as HTMLElement).closest('button, [data-no-flip]')) {
                return;
              }
              setFlipped((f) => !f);
            }}
          >
            {/* FRONT FACE */}
            <div
              className={`account-card-face p-[16px] flex flex-col justify-between cursor-pointer desktop:cursor-default ${
                isReal ? '' : 'bg-[#4a5567]'
              }`}
              style={isReal ? { background: realMeshBackground } : undefined}
            >
              {/* Row 1: Switcher Pill (240x36) + Plus Button (36x36) */}
              <div className="flex items-center gap-[12px]">
                <button
                  type="button"
                  onClick={() => setSelectModalOpen(true)}
                  className={`flex-1 h-[36px] min-w-0 rounded-full pl-[8px] pr-[12px] flex items-center justify-between gap-[8px] transition-colors cursor-pointer ${
                    isReal
                      ? 'bg-white/[0.14] hover:bg-white/[0.22] backdrop-blur-sm'
                      : 'bg-[#616c7f] hover:bg-[#6d798d]'
                  }`}
                >
                  <div className="flex items-center gap-[8px] min-w-0">
                    <UsFlagCircle size={22} />
                    <span className="text-[13.5px] desktop:text-[13px] font-medium text-white truncate tabular-nums">
                      <span className="desktop:inline hidden">
                        {selectedAccount.shortLabel} #{selectedAccount.id}
                      </span>
                      <span className="desktop:hidden inline">
                        {selectedAccount.fullLabel.length > 15
                          ? `${selectedAccount.fullLabel.slice(0, 15)}...`
                          : selectedAccount.fullLabel}{' '}
                        #{selectedAccount.id}
                      </span>
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 16 16"
                    className={`w-[14px] h-[14px] text-white/90 shrink-0 transition-transform ${
                      selectModalOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                  >
                    <path
                      d="M4 6L8 10L12 6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  aria-label="Open new trading account"
                  onClick={() => {
                    if (onCreateAccount) {
                      onCreateAccount();
                    } else {
                      onOpenModal('open-account');
                    }
                  }}
                  className={`w-[36px] h-[36px] rounded-full flex items-center justify-center text-white shrink-0 transition-colors cursor-pointer ${
                    isReal
                      ? 'bg-white/[0.14] hover:bg-white/[0.22] backdrop-blur-sm'
                      : 'bg-[#616c7f] hover:bg-[#6d798d]'
                  }`}
                >
                  <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill="none">
                    <path
                      d="M10 4.5V15.5M4.5 10H15.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              {/* Row 2: Badges + Hero Equity + PnL Pill */}
              <div className="mt-[28px] mb-auto">
                <div className="flex items-center gap-[8px] mb-[6px]">
                  <span className="h-[20px] px-[7px] rounded-[6px] border border-white/55 text-[11.5px] font-medium text-[#f1f5f9] leading-none inline-flex items-center">
                    {selectedAccount.accountType}
                  </span>
                  <span className="h-[20px] px-[7px] rounded-[6px] border border-white/55 text-[11.5px] font-medium text-[#f1f5f9] leading-none inline-flex items-center">
                    {selectedAccount.platform}
                  </span>
                </div>

                {/* Hero Equity + Eye Toggle */}
                <div className="flex items-center gap-[10px] min-h-[46px]">
                  {isSwitchingAccount ? (
                    <div className="h-[38px] w-[164px] rounded-[10px] bg-white/20 animate-pulse" />
                  ) : masked ? (
                    <div className="text-[36px] font-bold tracking-[0.08em] leading-none text-white">
                      ••••••
                    </div>
                  ) : (
                    <div className="flex items-baseline tabular-nums text-white leading-none">
                      <span className="text-[40px] font-bold tracking-[-0.025em]">
                        {selectedAccount.equityInt}
                      </span>
                      <span className="text-[26px] font-bold tracking-[-0.01em] ml-[1px]">
                        {selectedAccount.equityDec}
                      </span>
                    </div>
                  )}
                  <button
                    type="button"
                    aria-label={masked ? 'Show account info' : 'Hide account info'}
                    onClick={onToggleMasked}
                    className="w-[24px] h-[24px] flex items-center justify-center text-white/90 hover:text-white transition-colors cursor-pointer"
                  >
                    <EyeIcon hidden={masked} />
                  </button>
                </div>

                {/* PnL Pill Badge */}
                <div className="mt-[6px]">
                  <span
                    className={`inline-flex items-center h-[20px] px-[8px] rounded-full text-[12px] font-medium text-white tabular-nums ${pnlPillBg}`}
                  >
                    {masked ? '••••' : selectedAccount.pnlDisplay}
                  </span>
                </div>
              </div>

              {/* Row 3: Two Equal White Pill CTAs (Manage + Deposit on Real / Set Balance on Demo) */}
              <div className="flex items-center gap-[8px] pt-[8px]">
                <button
                  type="button"
                  onClick={() => onOpenModal('manage')}
                  className="flex-1 h-[40px] px-[10px] rounded-full bg-white hover:bg-[#f1f5f9] text-black text-[14px] leading-[20px] font-semibold flex items-center justify-center gap-[6px] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <SlidersIcon />
                  <span>Manage</span>
                </button>
                {isReal ? (
                  <button
                    type="button"
                    onClick={() => onOpenModal('deposit')}
                    className="flex-1 h-[40px] px-[10px] rounded-full bg-white hover:bg-[#f1f5f9] text-black text-[14px] leading-[20px] font-semibold flex items-center justify-center gap-[6px] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <DepositArrowIcon />
                    <span>Deposit</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenModal('set-balance')}
                    className="flex-1 h-[40px] px-[10px] rounded-full bg-white hover:bg-[#f1f5f9] text-black text-[14px] leading-[20px] font-semibold flex items-center justify-center gap-[6px] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <SetBalanceIcon />
                    <span>Set Balance</span>
                  </button>
                )}
              </div>
            </div>

            {/* BACK FACE (3D Flip reveals Account Details on mobile/touch) */}
            <div className="account-card-face account-card-face--back bg-[#1a2134] p-[24px] flex flex-col justify-between cursor-pointer border border-white/10">
              <div className="flex items-center justify-between mb-[10px]">
                <h3 className="text-[16px] font-semibold leading-[24px] text-white m-0">
                  Account details
                </h3>
                <span className="text-[11px] text-[#94a3b8]">Tap to flip</span>
              </div>
              <div className="flex flex-col gap-[7px]">
                {detailRows.map((row, idx) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between text-[13px] leading-[18px]"
                  >
                    <span className="text-[#8e9bb0]">{row.label}</span>
                    {masked ? (
                      <span className="xm-masked-blur" style={{ width: `${MASK_WIDTHS[idx]}px` }} />
                    ) : (
                      <span className={`font-medium tabular-nums ${row.valueClass ?? 'text-white'}`}>
                        {row.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Card (Desktop >=1025px): Account Details (320x272) */}
        <div className="hidden desktop:flex w-[320px] h-[272px] shrink-0 rounded-[32px] bg-[#1a2134] p-[24px] flex-col">
          <h3 className="text-[16px] font-semibold leading-[24px] text-white m-0 mb-[12px]">
            Account details
          </h3>
          <div className="flex flex-col gap-[8px]">
            {detailRows.map((row, idx) => (
              <div
                key={row.label}
                className="flex items-center justify-between text-[13px] leading-[20px]"
              >
                <span className="text-[#8e9bb0] font-normal">{row.label}</span>
                {isSwitchingAccount ? (
                  <span
                    className="h-[14px] rounded bg-[#253048] animate-pulse"
                    style={{ width: `${MASK_WIDTHS[idx]}px` }}
                  />
                ) : masked ? (
                  <span className="xm-masked-blur" style={{ width: `${MASK_WIDTHS[idx]}px` }} />
                ) : (
                  <span className={`font-medium tabular-nums ${row.valueClass ?? 'text-white'}`}>
                    {row.value}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Centered Select Account Modal (matches sec_129: 480px, #202a3e, no backdrop blur, Strategy Manager badge) */}
      {selectModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Select Account"
          onClick={() => setSelectModalOpen(false)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] rounded-[20px] bg-[#202a3e] p-[24px] shadow-2xl"
          >
            <h2 className="text-center text-[16px] font-semibold leading-[24px] text-white mb-[18px]">
              Select Account
            </h2>

            <div className="flex flex-col gap-[8px] max-h-[360px] overflow-y-auto xm-scroll-container">
              {accounts.map((acc) => {
                const active = acc.id === selectedAccount.id;
                const accIsReal = acc.accountType === 'Real';
                return (
                  <button
                    key={acc.id}
                    type="button"
                    onClick={() => {
                      onSelectAccount(acc);
                      setSelectModalOpen(false);
                    }}
                    className={`w-full rounded-[14px] p-[16px] flex items-start justify-between text-left transition-colors cursor-pointer ${
                      active ? 'bg-[#2c384f]' : 'bg-transparent hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="min-w-0 pr-3">
                      <div className="text-[14px] font-semibold leading-[20px] text-white">
                        {acc.fullLabel}
                      </div>
                      <div className="text-[19px] font-bold leading-[26px] text-white tabular-nums mt-[4px]">
                        {masked ? '••••••' : `${acc.equityInt}${acc.equityDec}`}
                      </div>
                      <div className="text-[12px] leading-[16px] text-[#8e9bb0] mt-[6px] tabular-nums">
                        #{acc.id}, {acc.accountSubtitle}
                      </div>
                    </div>

                    <div className="flex items-center gap-[6px] shrink-0 flex-wrap justify-end">
                      <span
                        className={`px-[8px] py-[2px] rounded-[6px] text-[11.5px] font-semibold border ${
                          accIsReal
                            ? 'border-[#17b26a]/70 text-[#47cd89] bg-[#17b26a]/10'
                            : 'border-[#fdb022]/70 text-[#fdb022] bg-[#fdb022]/10'
                        }`}
                      >
                        {acc.accountType}
                      </span>
                      {acc.roleBadge && (
                        <span className="px-[8px] py-[2px] rounded-[6px] text-[11.5px] font-semibold bg-[#542228] text-[#f97066]">
                          {acc.roleBadge}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectModalOpen(false);
                if (onCreateAccount) {
                  onCreateAccount();
                } else {
                  onOpenModal('open-account');
                }
              }}
              className="mt-[18px] w-full h-[46px] rounded-[12px] bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[14px] font-semibold flex items-center justify-center gap-[8px] transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 18 18" className="w-[16px] h-[16px]" fill="none">
                <path
                  d="M9 3.5V14.5M3.5 9H14.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span>Create New Account</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
