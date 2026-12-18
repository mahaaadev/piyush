import React, { useEffect, useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import type { CreateAccountInput } from '../../types/navigation';

type TierId = CreateAccountInput['tier'];

const StackedCubeIcon: React.FC<{ color: 'blue' | 'green' | 'red' }> = ({ color }) => {
  const palette =
    color === 'blue'
      ? { top: '#e0f2fe', mid: '#60a5fa', bot: '#2563eb' }
      : color === 'green'
        ? { top: '#dcfce7', mid: '#4ade80', bot: '#16a34a' }
        : { top: '#475569', mid: '#1e293b', bot: '#ef4444' };

  return (
    <svg viewBox="0 0 48 38" className="w-[46px] h-[36px] shrink-0" fill="none">
      {/* Bottom isometric diamond layer */}
      <polygon points="24,35 4,25 24,15 44,25" fill={palette.bot} opacity="0.9" />
      {/* Middle isometric diamond layer */}
      <polygon points="24,28 4,18 24,8 44,18" fill={palette.mid} opacity="0.92" />
      {/* Top crisp glass layer */}
      <polygon points="24,21 6,12 24,3 42,12" fill={palette.top} />
    </svg>
  );
};

const ACCOUNT_TIERS: {
  id: TierId;
  lotSize?: string;
  bullets: string[];
  color: 'blue' | 'green' | 'red';
  demoSupported: boolean;
}[] = [
  {
    id: 'Standard',
    lotSize: '1 Lot = 100,000',
    bullets: [
      'Multiple base currency options',
      'Spreads as low as 1.6 Pips',
      'No commission',
      'Min. trade vol. 0.01 Lots',
    ],
    color: 'blue',
    demoSupported: true,
  },
  {
    id: 'Micro',
    lotSize: '1 Lot = 1,000',
    bullets: [
      'Multiple base currency options',
      'Spreads as low as 1.6 Pips',
      'No commission',
      'Min. trade vol. 0.1 Lots',
    ],
    color: 'green',
    demoSupported: false,
  },
  {
    id: 'Ultra Low Standard',
    lotSize: '1 Lot = 100,000',
    bullets: [
      'Multiple base currency options',
      'Spreads as low as 0.8 Pips',
      'No commission',
      'Min. trade vol. 0.01 Lots',
    ],
    color: 'blue',
    demoSupported: true,
  },
  {
    id: 'Ultra Low Micro',
    lotSize: '1 Lot = 1,000',
    bullets: [
      'Multiple base currency options',
      'Spreads as low as 0.8 Pips',
      'No commission',
      'Min. trade vol. 0.1 Lots',
    ],
    color: 'green',
    demoSupported: false,
  },
  {
    id: 'Shares',
    bullets: [
      'USD base currency',
      'Spread as per underlying exchange',
      'Commission',
      'Min. trade vol. 1 Lots',
    ],
    color: 'red',
    demoSupported: false,
  },
];

export const CreateAccountDrawer: React.FC = () => {
  const { setRightDrawer, createTradingAccount } = useAppState();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [accountType, setAccountType] = useState<'Real' | 'Demo'>('Real');
  const [platform, setPlatform] = useState<'MT5' | 'MT4'>('MT5');
  const [tier, setTier] = useState<TierId>('Standard');
  const [leverage, setLeverage] = useState<string>('1000:1');
  const [currency, setCurrency] = useState<'USD' | 'EUR'>('USD');
  const [investmentAmount, setInvestmentAmount] = useState<number>(10000);
  const [accountName, setAccountName] = useState<string>('Standard');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [passwordFocused, setPasswordFocused] = useState<boolean>(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setRightDrawer(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setRightDrawer]);

  const visibleTiers =
    accountType === 'Demo' ? ACCOUNT_TIERS.filter((t) => t.demoSupported) : ACCOUNT_TIERS;

  // Live Password Requirements matching sec_156.jpg
  const checks = {
    length: password.length >= 10 && password.length <= 15,
    number: /\d/.test(password),
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    special: /[#\[\]()@$&*?!|.,^/\\+_\-]/.test(password),
  };
  const passedCount = Object.values(checks).filter(Boolean).length;
  const allValid = passedCount === 5;
  const strengthSegments = Math.min(4, Math.ceil((passedCount / 5) * 4));

  const progressPct = step * 20;

  const handleSelectTier = (nextTier: TierId) => {
    setTier(nextTier);
    setAccountName(nextTier);
  };

  const handleComplete = () => {
    if (!allValid) return;
    createTradingAccount({
      accountType,
      platform,
      tier,
      leverage,
      currency,
      investmentAmount,
      accountName: accountName.trim() || tier,
    });
    setRightDrawer(null);
  };

  return (
    <>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Create Trading Account"
        onClick={(e) => e.stopPropagation()}
        className="fixed top-0 right-0 bottom-0 w-full max-w-[375px] bg-[#101729] border-l border-[#1d263a] z-[80] flex flex-col shadow-2xl"
      >
        {/* Top Progress Header */}
        <div className="h-[54px] px-[20px] flex items-center gap-[12px] shrink-0">
          {step > 1 ? (
            <button
              type="button"
              aria-label="Back"
              onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4 | 5) : 1))}
              className="w-[28px] h-[28px] rounded-lg hover:bg-white/10 text-white flex items-center justify-center cursor-pointer shrink-0"
            >
              <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill="none">
                <path
                  d="M12.5 4.5L7 10L12.5 15.5M7.5 10H16"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ) : (
            <div className="w-[4px]" />
          )}

          {/* Segmented Blue Progress Bar */}
          <div className="flex-1 h-[4px] rounded-full bg-[#24304a] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#2563eb] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <button
            type="button"
            aria-label="Close Create Trading Account"
            onClick={() => setRightDrawer(null)}
            className="w-[28px] h-[28px] rounded-lg hover:bg-white/10 text-white flex items-center justify-center cursor-pointer shrink-0"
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

        {/* Step Body */}
        <div className="flex-1 min-h-0 overflow-y-auto xm-scroll-container px-[20px] pb-[20px]">
          {step === 1 && (
            <div className="flex flex-col gap-[14px]">
              <h2 className="text-[18px] font-bold text-white leading-[26px] m-0 mt-[4px]">
                Create Trading Account
              </h2>

              <button
                type="button"
                onClick={() => setAccountType('Real')}
                className={`w-full rounded-[12px] p-[16px] text-left transition-all cursor-pointer border ${
                  accountType === 'Real'
                    ? 'bg-[#172136] border-[#2e90fa] ring-1 ring-[#2e90fa]/40'
                    : 'bg-[#172034] border-white/[0.06] hover:border-white/[0.15]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[15px] font-semibold text-[#47cd89]">Real</span>
                  <span className="px-[8px] py-[2px] rounded-full border border-[#17b26a]/70 text-[#47cd89] text-[11px] font-medium">
                    Live Trading
                  </span>
                </div>
                <p className="text-[12.5px] leading-[18px] text-[#94a3b8] m-0 mt-[8px]">
                  Trade with real money and gain full access.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAccountType('Demo');
                  if (tier !== 'Standard' && tier !== 'Ultra Low Standard') {
                    setTier('Ultra Low Standard');
                    setAccountName('Ultra Low Standard');
                  }
                }}
                className={`w-full rounded-[12px] p-[16px] text-left transition-all cursor-pointer border ${
                  accountType === 'Demo'
                    ? 'bg-[#172136] border-[#2e90fa] ring-1 ring-[#2e90fa]/40'
                    : 'bg-[#172034] border-white/[0.06] hover:border-white/[0.15]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[15px] font-semibold text-[#fdb022]">Demo</span>
                  <span className="px-[8px] py-[2px] rounded-full border border-[#fdb022]/70 text-[#fdb022] text-[11px] font-medium">
                    Practice Mode
                  </span>
                </div>
                <p className="text-[12.5px] leading-[18px] text-[#94a3b8] m-0 mt-[8px]">
                  Practice trading with virtual funds and test your trading strategies.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="mt-[6px] w-full h-[46px] rounded-[10px] bg-[#1d74f5] hover:bg-[#2e85ff] text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-[14px]">
              <h2 className="text-[18px] font-bold text-white leading-[26px] m-0 mt-[4px]">
                Choose how you would like to trade
              </h2>
              <p className="text-[12.5px] text-[#94a3b8] m-0 -mt-[6px]">
                XM &amp; MT5 offers a wider range of instruments.
              </p>

              <button
                type="button"
                onClick={() => setPlatform('MT5')}
                className={`w-full h-[58px] px-[16px] rounded-[12px] flex items-center justify-between text-left transition-all cursor-pointer border ${
                  platform === 'MT5'
                    ? 'bg-[#172136] border-[#2e90fa] ring-1 ring-[#2e90fa]/40'
                    : 'bg-[#172034] border-white/[0.06] hover:border-white/[0.15]'
                }`}
              >
                <span className="text-[14px] font-semibold text-white">XM and MetaTrader 5</span>
                <span className="px-[8px] py-[2px] rounded-full border border-[#2e90fa]/70 text-[#60a5fa] text-[11px] font-medium">
                  Popular
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPlatform('MT4')}
                className={`w-full h-[58px] px-[16px] rounded-[12px] flex items-center justify-between text-left transition-all cursor-pointer border ${
                  platform === 'MT4'
                    ? 'bg-[#172136] border-[#2e90fa] ring-1 ring-[#2e90fa]/40'
                    : 'bg-[#172034] border-white/[0.06] hover:border-white/[0.15]'
                }`}
              >
                <span className="text-[14px] font-semibold text-white">XM and MetaTrader 4</span>
              </button>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="mt-[6px] w-full h-[46px] rounded-[10px] bg-[#1d74f5] hover:bg-[#2e85ff] text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Continue
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-[12px]">
              <h2 className="text-[18px] font-bold text-white leading-[26px] m-0 mt-[4px]">
                Choose Your Account Type
              </h2>

              {visibleTiers.map((t) => {
                const selected = tier === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTier(t.id)}
                    className={`w-full rounded-[12px] p-[14px] text-left transition-all cursor-pointer border ${
                      selected
                        ? 'bg-[#172136] border-[#2e90fa] ring-1 ring-[#2e90fa]/40'
                        : 'bg-[#172034] border-white/[0.06] hover:border-white/[0.15]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[14px] font-bold text-white">{t.id}</div>
                        {t.lotSize && (
                          <div className="text-[11px] text-[#94a3b8] mt-[2px]">{t.lotSize}</div>
                        )}
                      </div>
                      <span
                        className={`w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0 border ${
                          selected
                            ? 'bg-[#2e90fa] border-[#2e90fa] text-white'
                            : 'border-[#64758b]'
                        }`}
                      >
                        {selected && (
                          <svg viewBox="0 0 12 12" className="w-[11px] h-[11px]" fill="none">
                            <path
                              d="M2.5 6.2L5 8.5L9.5 3.5"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </span>
                    </div>

                    <div className="mt-[10px] flex items-end justify-between gap-2">
                      <ul className="m-0 p-0 list-none space-y-[4px]">
                        {t.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-center gap-[6px] text-[11.5px] text-[#94a3b8]"
                          >
                            <span className="text-[#64758b]">✓</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                      <StackedCubeIcon color={t.color} />
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col gap-[12px]">
              <h2 className="text-[18px] font-bold text-white leading-[26px] m-0 mt-[4px]">
                Customize Your Trading Account
              </h2>

              <label className="block rounded-[10px] border border-[#2d3a54] bg-[#141c2f] px-[12px] py-[8px]">
                <span className="block text-[11px] text-[#64758b]">Leverage</span>
                <select
                  value={leverage}
                  onChange={(e) => setLeverage(e.target.value)}
                  className="w-full bg-transparent text-[14px] font-semibold text-white outline-none mt-[2px] cursor-pointer"
                >
                  <option value="1000:1" className="bg-[#182135]">1000:1</option>
                  <option value="500:1" className="bg-[#182135]">500:1</option>
                  <option value="200:1" className="bg-[#182135]">200:1</option>
                  <option value="100:1" className="bg-[#182135]">100:1</option>
                </select>
              </label>

              <label className="block rounded-[10px] border border-[#2d3a54] bg-[#141c2f] px-[12px] py-[8px]">
                <span className="block text-[11px] text-[#64758b]">Base Currency</span>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as 'USD' | 'EUR')}
                  className="w-full bg-transparent text-[14px] font-semibold text-white outline-none mt-[2px] cursor-pointer"
                >
                  <option value="USD" className="bg-[#182135]">USD</option>
                  <option value="EUR" className="bg-[#182135]">EUR</option>
                </select>
              </label>

              {accountType === 'Demo' && (
                <label className="block rounded-[10px] border border-[#2d3a54] bg-[#141c2f] px-[12px] py-[8px]">
                  <span className="block text-[11px] text-[#64758b]">Investment Amount</span>
                  <select
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                    className="w-full bg-transparent text-[14px] font-semibold text-white outline-none mt-[2px] cursor-pointer tabular-nums"
                  >
                    <option value={1000} className="bg-[#182135]">1,000</option>
                    <option value={10000} className="bg-[#182135]">10,000</option>
                    <option value={50000} className="bg-[#182135]">50,000</option>
                    <option value={100000} className="bg-[#182135]">100,000</option>
                  </select>
                </label>
              )}

              <label className="block rounded-[10px] border border-[#2d3a54] focus-within:border-[#2e90fa] bg-[#141c2f] px-[12px] py-[8px]">
                <span className="block text-[11px] text-[#64758b]">Account Name</span>
                <input
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  className="w-full bg-transparent text-[14px] font-semibold text-white outline-none mt-[2px]"
                />
              </label>

              <button
                type="button"
                onClick={() => setStep(5)}
                className="mt-[6px] w-full h-[46px] rounded-[10px] bg-[#1d74f5] hover:bg-[#2e85ff] text-white text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Continue
              </button>
            </div>
          )}

          {step === 5 && (
            <div className="flex flex-col gap-[14px]">
              <h2 className="text-[18px] font-bold text-white leading-[26px] m-0 mt-[4px]">
                Set a Password for Your Trading Account
              </h2>
              <p className="text-[12.5px] leading-[18px] text-[#94a3b8] m-0 -mt-[4px]">
                Trading account password is only needed for trading via MetaTrader platforms.
              </p>

              <div
                className={`rounded-[10px] border px-[12px] py-[8px] bg-[#141c2f] transition-colors ${
                  password.length > 0 && !allValid
                    ? 'border-[#f04438]'
                    : allValid
                      ? 'border-[#17b26a]'
                      : 'border-[#2d3a54] focus-within:border-[#2e90fa]'
                }`}
              >
                <div className="text-[11px] text-[#64758b]">Trading Account Password</div>
                <div className="flex items-center gap-[8px] mt-[2px]">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onFocus={() => setPasswordFocused(true)}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter strong password"
                    className="flex-1 bg-transparent border-0 outline-none text-[14px] text-white placeholder-[#475569]"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((s) => !s)}
                    className="text-[#94a3b8] hover:text-white cursor-pointer"
                  >
                    <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill="none">
                      <path
                        d="M2.5 10C4.2 6.8 6.8 5.2 10 5.2C13.2 5.2 15.8 6.8 17.5 10C15.8 13.2 13.2 14.8 10 14.8C6.8 14.8 4.2 13.2 2.5 10Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <circle cx="10" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.5" />
                      {!showPassword && (
                        <path d="M4 16L16 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      )}
                    </svg>
                  </button>
                </div>
              </div>

              {/* Mobile inline Password Requirements */}
              <div className="desktop:hidden rounded-[12px] bg-[#202a3e] p-[14px] space-y-[8px]">
                <div className="text-[13px] font-semibold text-white">Password Requirements:</div>
                <div className="grid grid-cols-4 gap-[4px]">
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className={`h-[4px] rounded-full ${
                        i < strengthSegments
                          ? allValid
                            ? 'bg-[#17b26a]'
                            : 'bg-[#f79009]'
                          : 'bg-[#334155]'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-[11.5px] text-[#cbd5e1]">It&apos;s best practice to include:</div>
                <ul className="m-0 p-0 list-none space-y-[5px] text-[11.5px]">
                  {[
                    { ok: checks.length, text: 'Use 10 - 15 characters' },
                    { ok: checks.number, text: 'Use 1 or more numbers' },
                    { ok: checks.lower, text: 'Use 1 or more English lower case letters' },
                    { ok: checks.upper, text: 'Use 1 or more English upper case letters' },
                    { ok: checks.special, text: 'Use 1 or more special characters (#[]()@$&*?!|.,^/\\+_-)' },
                  ].map((rule) => (
                    <li
                      key={rule.text}
                      className={`flex items-start gap-[7px] ${
                        rule.ok ? 'text-[#e2e8f0]' : 'text-[#94a3b8]'
                      }`}
                    >
                      <span className={rule.ok ? 'text-[#17b26a] font-bold' : 'text-[#64758b]'}>
                        {rule.ok ? '✓' : '×'}
                      </span>
                      <span>{rule.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled={!allValid}
                onClick={handleComplete}
                className={`w-full h-[46px] rounded-[10px] text-[14px] font-semibold transition-colors ${
                  allValid
                    ? 'bg-[#1d74f5] hover:bg-[#2e85ff] text-white cursor-pointer'
                    : 'bg-[#222d44] text-[#64758b] cursor-not-allowed'
                }`}
              >
                Complete
              </button>
            </div>
          )}
        </div>

        {/* Step 3 Sticky Bottom Continue */}
        {step === 3 && (
          <div className="p-[16px] border-t border-[#1d263a] shrink-0">
            <button
              type="button"
              onClick={() => setStep(4)}
              className="w-full h-[46px] rounded-[10px] bg-[#1d74f5] hover:bg-[#2e85ff] text-white text-[14px] font-semibold transition-colors cursor-pointer"
            >
              Continue
            </button>
          </div>
        )}
      </aside>

      {/* Desktop Left-Attached Floating Password Requirements Popover (matches sec_156.jpg) */}
      {step === 5 && (passwordFocused || password.length > 0) && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="hidden desktop:block fixed top-[104px] right-[385px] w-[264px] rounded-[14px] bg-[#202a3e] border border-white/[0.08] p-[16px] shadow-2xl z-[82]"
        >
          <div className="text-[13.5px] font-semibold text-white mb-[10px]">
            Password Requirements:
          </div>
          <div className="grid grid-cols-4 gap-[6px] mb-[12px]">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-[4px] rounded-full transition-colors ${
                  i < strengthSegments
                    ? allValid
                      ? 'bg-[#17b26a]'
                      : 'bg-[#f79009]'
                    : 'bg-[#364156]'
                }`}
              />
            ))}
          </div>
          <div className="text-[12px] font-medium text-[#e2e8f0] mb-[8px]">
            It&apos;s best practice to include:
          </div>
          <ul className="m-0 p-0 list-none space-y-[6px] text-[11.5px] leading-[16px]">
            {[
              { ok: checks.length, text: 'Use 10 - 15 characters' },
              { ok: checks.number, text: 'Use 1 or more numbers' },
              { ok: checks.lower, text: 'Use 1 or more English lower case letters' },
              { ok: checks.upper, text: 'Use 1 or more English upper case letters' },
              { ok: checks.special, text: 'Use 1 or more special characters (#[]()@$&*?!|.,^/\\+_-)' },
            ].map((rule) => (
              <li
                key={rule.text}
                className={`flex items-start gap-[7px] ${
                  rule.ok ? 'text-white' : 'text-[#94a3b8]'
                }`}
              >
                <span className={`shrink-0 ${rule.ok ? 'text-[#17b26a] font-bold' : 'text-[#64758b]'}`}>
                  {rule.ok ? '✓' : '×'}
                </span>
                <span>{rule.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};
