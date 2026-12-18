import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { useLiveMarketFeed } from '../../context/LiveMarketFeedContext';

/* ==========================================================================
   Exact Payment Method & Cryptocurrency Definitions (from live my.xm.com)
   ========================================================================== */

type DepositMethodKind = 'crypto' | 'usdt' | 'binance-pay' | 'upi' | 'bank-inr' | 'volet' | 'ewallet' | 'wire';

interface DepositMethodDef {
  id: string;
  label: string;
  kind: DepositMethodKind;
  currency: 'USD' | 'INR';
  minAmount: number;
  maxAmount: number;
  txnLimitUsd: number;
  monthlyLimitUsd: number;
  hasLimitsModal?: boolean;
  providerName: string;
  logo: React.ReactNode;
}

interface CryptoOptionDef {
  id: string;
  name: string;
  ticker: string;
  networks: { id: string; label: string; prefix: string; tagRequired?: boolean }[];
  fallbackUsdPrice: number;
  feedSymbolId?: string;
  icon: React.ReactNode;
}

const INR_PER_USD = 84.5;

const INDIAN_BANKS = [
  'HDFC Bank',
  'ICICI Bank',
  'Kotak Bank',
  'State Bank of India',
  'Axis Bank',
  'Yes Bank',
  'IndusInd Bank',
  'Punjab National Bank',
  'Bank of Baroda',
  'IDFC FIRST Bank',
];

const CRYPTO_OPTIONS: CryptoOptionDef[] = [
  {
    id: 'bnb',
    name: 'Binance Token',
    ticker: 'BNB',
    fallbackUsdPrice: 625,
    networks: [{ id: 'BEP20', label: 'BNB Smart Chain (BEP20)', prefix: '0x71B4...BNB9' }],
    icon: (
      <svg viewBox="0 0 28 28" className="w-[24px] h-[24px] shrink-0" fill="none">
        <circle cx="14" cy="14" r="14" fill="#F3BA2F" />
        <path
          d="M14 7L17.4 10.4L15.9 11.9L14 10L12.1 11.9L10.6 10.4L14 7ZM8.6 12.4L10.1 13.9L8.6 15.4L7.1 13.9L8.6 12.4ZM14 17.8L15.9 15.9L17.4 17.4L14 20.8L10.6 17.4L12.1 15.9L14 17.8ZM19.4 12.4L20.9 13.9L19.4 15.4L17.9 13.9L19.4 12.4ZM14 12.2L15.7 13.9L14 15.6L12.3 13.9L14 12.2Z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  {
    id: 'btc',
    name: 'Bitcoin',
    ticker: 'BTC',
    fallbackUsdPrice: 60800,
    feedSymbolId: 'btcusd',
    networks: [{ id: 'BTC', label: 'Bitcoin Mainnet (BTC)', prefix: 'bc1qxm8...btc4' }],
    icon: (
      <svg viewBox="0 0 28 28" className="w-[24px] h-[24px] shrink-0" fill="none">
        <circle cx="14" cy="14" r="14" fill="#F7931A" />
        <text
          x="14"
          y="19"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="15"
          fontWeight="800"
          fontFamily="Poppins, sans-serif"
        >
          ₿
        </text>
      </svg>
    ),
  },
  {
    id: 'eth',
    name: 'Ethereum',
    ticker: 'ETH',
    fallbackUsdPrice: 2150,
    feedSymbolId: 'ethusd',
    networks: [{ id: 'ERC20', label: 'Ethereum (ERC20)', prefix: '0x94E2...ETH8' }],
    icon: (
      <svg viewBox="0 0 28 28" className="w-[24px] h-[24px] shrink-0" fill="none">
        <circle cx="14" cy="14" r="14" fill="#627EEA" />
        <polygon points="14,5.5 19.2,14.2 14,17.2 8.8,14.2" fill="#ffffff" fillOpacity="0.92" />
        <polygon points="14,18.6 19.2,15.5 14,22.5 8.8,15.5" fill="#ffffff" fillOpacity="0.72" />
      </svg>
    ),
  },
  {
    id: 'usdt',
    name: 'USDT',
    ticker: 'USDT',
    fallbackUsdPrice: 1,
    networks: [
      { id: 'TRC20', label: 'Tron (TRC20)', prefix: 'TXm92K...TRC2' },
      { id: 'ERC20', label: 'Ethereum (ERC20)', prefix: '0x82A1...ERC2' },
      { id: 'BEP20', label: 'BNB Smart Chain (BEP20)', prefix: '0x82A1...BEP2' },
    ],
    icon: (
      <svg viewBox="0 0 28 28" className="w-[24px] h-[24px] shrink-0" fill="none">
        <circle cx="14" cy="14" r="14" fill="#26A17B" />
        <path
          d="M9 9H19V11.2H15.2V13C17.8 13.15 19.7 13.75 19.7 14.45C19.7 15.15 17.8 15.75 15.2 15.9V20H12.8V15.9C10.2 15.75 8.3 15.15 8.3 14.45C8.3 13.75 10.2 13.15 12.8 13V11.2H9V9ZM14 15.15C16.2 15.15 17.9 14.8 17.9 14.4C17.9 14 16.2 13.65 14 13.65C11.8 13.65 10.1 14 10.1 14.4C10.1 14.8 11.8 15.15 14 15.15Z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  {
    id: 'usdc',
    name: 'USDC',
    ticker: 'USDC',
    fallbackUsdPrice: 1,
    networks: [
      { id: 'ERC20', label: 'Ethereum (ERC20)', prefix: '0x54C9...USDC' },
      { id: 'SOL', label: 'Solana (SPL)', prefix: '7xKm...SOL9' },
    ],
    icon: (
      <svg viewBox="0 0 28 28" className="w-[24px] h-[24px] shrink-0" fill="none">
        <circle cx="14" cy="14" r="14" fill="#2775CA" />
        <circle cx="14" cy="14" r="9" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="19 6" />
        <text
          x="14"
          y="18.5"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="13"
          fontWeight="700"
          fontFamily="Poppins, sans-serif"
        >
          $
        </text>
      </svg>
    ),
  },
  {
    id: 'xrp',
    name: 'XRP',
    ticker: 'XRP',
    fallbackUsdPrice: 2.2,
    networks: [{ id: 'XRP', label: 'XRP Ledger (Tag Required)', prefix: 'rXmDemo...XRP7', tagRequired: true }],
    icon: (
      <svg viewBox="0 0 28 28" className="w-[24px] h-[24px] shrink-0" fill="none">
        <circle cx="14" cy="14" r="14" fill="#111827" stroke="#334155" strokeWidth="1" />
        <path
          d="M8.5 9L12.6 13.1C13.4 13.9 14.6 13.9 15.4 13.1L19.5 9M8.5 19L12.6 14.9C13.4 14.1 14.6 14.1 15.4 14.9L19.5 19"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'other',
    name: 'Other',
    ticker: 'CRYPTO',
    fallbackUsdPrice: 1,
    networks: [
      { id: 'LTC', label: 'Litecoin (LTC)', prefix: 'ltc1qxm...LTC3' },
      { id: 'TRX', label: 'Tron (TRX)', prefix: 'TXmAlt...TRX5' },
    ],
    icon: (
      <div className="w-[24px] h-[24px] rounded-full border border-[#64758b] bg-[#182135] flex items-center justify-center text-[#cbd5e1] shrink-0">
        <svg viewBox="0 0 20 20" className="w-[13px] h-[13px]" fill="none">
          <rect x="3.5" y="5" width="13" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12.5 10H16.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="13" cy="10" r="1" fill="currentColor" />
        </svg>
      </div>
    ),
  },
];

const DEPOSIT_METHODS: DepositMethodDef[] = [
  {
    id: 'crypto',
    label: 'Cryptocurrencies',
    kind: 'crypto',
    currency: 'USD',
    minAmount: 50,
    maxAmount: 10000,
    txnLimitUsd: 15000,
    monthlyLimitUsd: 10000,
    hasLimitsModal: true,
    providerName: 'XM Crypto Gateway',
    logo: (
      <div className="w-[56px] h-[36px] rounded-[7px] bg-white flex items-center justify-center shadow-sm text-[#0f172a]">
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px]" fill="none">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.9" />
          <path
            d="M12 7.2V16.8M9.5 10.3C9.5 9.2 10.6 8.6 12 8.6C13.4 8.6 14.5 9.2 14.5 10.3C14.5 11.4 13.4 12 12 12C10.6 12 9.5 12.6 9.5 13.7C9.5 14.8 10.6 15.4 12 15.4C13.4 15.4 14.5 14.8 14.5 13.7"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
  },
  {
    id: 'binance-pay',
    label: 'Binance Pay',
    kind: 'binance-pay',
    currency: 'USD',
    minAmount: 50,
    maxAmount: 10000,
    txnLimitUsd: 15000,
    monthlyLimitUsd: 10000,
    hasLimitsModal: true,
    providerName: 'Binance Pay',
    logo: (
      <div className="w-[56px] h-[36px] rounded-[7px] bg-white flex items-center justify-center gap-[4px] shadow-sm px-[4px]">
        <svg viewBox="0 0 20 20" className="w-[15px] h-[15px] shrink-0" fill="none">
          <path
            d="M10 3L13 6L11.7 7.3L10 5.6L8.3 7.3L7 6L10 3ZM5.3 7.7L6.6 9L5.3 10.3L4 9L5.3 7.7ZM10 12.4L11.7 10.7L13 12L10 15L7 12L8.3 10.7L10 12.4ZM14.7 7.7L16 9L14.7 10.3L13.4 9L14.7 7.7ZM10 7.6L11.4 9L10 10.4L8.6 9L10 7.6Z"
            fill="#F3BA2F"
          />
        </svg>
        <span className="text-[9px] font-extrabold text-[#111827] tracking-tight">PAY</span>
      </div>
    ),
  },
  {
    id: 'usdt',
    label: 'USDT',
    kind: 'usdt',
    currency: 'USD',
    minAmount: 50,
    maxAmount: 10000,
    txnLimitUsd: 15000,
    monthlyLimitUsd: 10000,
    hasLimitsModal: true,
    providerName: 'Tether (USDT) Gateway',
    logo: (
      <div className="w-[56px] h-[36px] rounded-[7px] bg-white flex items-center justify-center gap-[4px] shadow-sm">
        <span className="w-[20px] h-[20px] rounded-full bg-[#26A17B] text-white text-[12px] font-bold flex items-center justify-center">
          ₮
        </span>
        <span className="text-[9.5px] font-extrabold text-[#0f172a]">USDT</span>
      </div>
    ),
  },
  {
    id: 'upi',
    label: 'UPI',
    kind: 'upi',
    currency: 'INR',
    minAmount: 3000,
    maxAmount: 100000,
    txnLimitUsd: 1200,
    monthlyLimitUsd: 10000,
    providerName: 'UPI Instant Checkout',
    logo: (
      <div className="w-[56px] h-[36px] rounded-[7px] bg-white flex items-center justify-center shadow-sm">
        <span className="text-[12px] font-black italic tracking-tight text-[#1f2937]">
          UPI<span className="text-[#f97316]">▸</span>
          <span className="text-[#16a34a] -ml-[2px]">▸</span>
        </span>
      </div>
    ),
  },
  {
    id: 'local-bank',
    label: 'Local Bank Transfer',
    kind: 'bank-inr',
    currency: 'INR',
    minAmount: 3000,
    maxAmount: 200000,
    txnLimitUsd: 2400,
    monthlyLimitUsd: 10000,
    providerName: 'Local Bank Transfer (IMPS/NEFT)',
    logo: (
      <div className="w-[56px] h-[36px] rounded-[7px] bg-white flex items-center justify-center shadow-sm text-[#0f172a]">
        <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
          <path d="M4 9.5L12 5L20 9.5H4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M7 12V17M12 12V17M17 12V17M4 19H20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
    ),
  },
  {
    id: 'online-bank',
    label: 'Online Bank Transfer',
    kind: 'bank-inr',
    currency: 'INR',
    minAmount: 3000,
    maxAmount: 200000,
    txnLimitUsd: 2400,
    monthlyLimitUsd: 10000,
    providerName: 'NetBanking Payment Gateway',
    logo: (
      <div className="w-[56px] h-[36px] rounded-[7px] bg-white flex items-center justify-center shadow-sm text-[#0f172a] relative">
        <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
          <path d="M4 9.5L12 5L20 9.5H4Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M7 12V17M12 12V17M17 12V17M4 19H20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
        <span className="absolute bottom-[3px] right-[9px] w-[12px] h-[12px] rounded-full bg-[#17b26a] text-white text-[8px] font-bold flex items-center justify-center">
          ✓
        </span>
      </div>
    ),
  },
  {
    id: 'volet',
    label: 'Volet.com',
    kind: 'volet',
    currency: 'USD',
    minAmount: 30,
    maxAmount: 10000,
    txnLimitUsd: 10000,
    monthlyLimitUsd: 10000,
    providerName: 'Volet.com Checkout',
    logo: (
      <div className="w-[56px] h-[36px] rounded-[7px] bg-white flex items-center justify-center shadow-sm">
        <span className="text-[12.5px] font-black text-[#0f172a] tracking-tight">
          volet<span className="text-[#17b26a]">.</span>
        </span>
      </div>
    ),
  },
  {
    id: 'skrill',
    label: 'Skrill',
    kind: 'ewallet',
    currency: 'USD',
    minAmount: 5,
    maxAmount: 10000,
    txnLimitUsd: 10000,
    monthlyLimitUsd: 10000,
    providerName: 'Skrill Digital Wallet',
    logo: (
      <div className="w-[56px] h-[36px] rounded-[7px] bg-white flex items-center justify-center shadow-sm">
        <span className="text-[13px] font-extrabold text-[#811e68] tracking-tight">Skrill</span>
      </div>
    ),
  },
  {
    id: 'neteller',
    label: 'Neteller',
    kind: 'ewallet',
    currency: 'USD',
    minAmount: 5,
    maxAmount: 10000,
    txnLimitUsd: 10000,
    monthlyLimitUsd: 10000,
    providerName: 'Neteller Checkout',
    logo: (
      <div className="w-[56px] h-[36px] rounded-[7px] bg-white flex items-center justify-center shadow-sm">
        <span className="text-[9.5px] font-black text-[#69a82f] tracking-tight">NETELLER</span>
      </div>
    ),
  },
  {
    id: 'wire',
    label: 'International Wire Transfer',
    kind: 'wire',
    currency: 'USD',
    minAmount: 200,
    maxAmount: 50000,
    txnLimitUsd: 50000,
    monthlyLimitUsd: 50000,
    providerName: 'International Bank Wire',
    logo: (
      <div className="w-[56px] h-[36px] rounded-[7px] bg-white flex items-center justify-center shadow-sm text-[#0f172a]">
        <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M3.8 12H20.2M12 3.5C14.4 6 14.4 18 12 20.5M12 3.5C9.6 6 9.6 18 12 20.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
    ),
  },
];

/* Deterministic Preview QR Code SVG (safe demo invoice visual) */
const DemoQrSvg: React.FC<{ seed: string }> = ({ seed }) => {
  const cells = useMemo(() => {
    let hash = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const grid: boolean[][] = Array.from({ length: 21 }, () => Array(21).fill(false));
    const drawFinder = (r0: number, c0: number) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const border = r === 0 || r === 6 || c === 0 || c === 6;
          const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = border || inner;
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, 14);
    drawFinder(14, 0);

    for (let r = 0; r < 21; r++) {
      for (let c = 0; c < 21; c++) {
        const inFinder =
          (r < 8 && c < 8) || (r < 8 && c > 12) || (r > 12 && c < 8);
        if (inFinder) continue;
        hash = Math.imul(hash ^ (r * 31 + c * 17), 16777619);
        grid[r][c] = ((hash >>> 0) % 100) < 48;
      }
    }
    return grid;
  }, [seed]);

  return (
    <svg viewBox="0 0 21 21" className="w-[132px] h-[132px] bg-white p-[9px] rounded-[12px] block">
      {cells.map((row, r) =>
        row.map((on, c) =>
          on ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#0f172a" /> : null
        )
      )}
    </svg>
  );
};

const GreenCheckCheckbox: React.FC<{
  checked: boolean;
  onChange: (next: boolean) => void;
  children: React.ReactNode;
}> = ({ checked, onChange, children }) => (
  <label className="flex items-start gap-[10px] text-[12px] leading-[17px] text-[#94a3b8] cursor-pointer select-none">
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`mt-[2px] w-[18px] h-[18px] rounded-[4px] flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
        checked
          ? 'bg-[#17b26a] border border-[#17b26a] text-white'
          : 'bg-transparent border border-[#475569] hover:border-[#94a3b8]'
      }`}
    >
      {checked && (
        <svg viewBox="0 0 14 14" className="w-[12px] h-[12px]" fill="none">
          <path
            d="M2.8 7.3L5.6 10.1L11.2 4.2"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
    <span onClick={() => onChange(!checked)}>{children}</span>
  </label>
);

type DrawerView = 'methods' | 'form' | 'select-account';
type InfoModalKind = null | 'limits' | 'important';
type GatewayStage = null | 'redirecting' | 'checkout' | 'confirmed';

export const FundingDrawer: React.FC = () => {
  const {
    setRightDrawer,
    navigate,
    selectedAccount,
    accounts,
    setSelectedAccountId,
    addTransaction,
    showToast,
  } = useAppState();
  const { getInstrument } = useLiveMarketFeed();

  const [view, setView] = useState<DrawerView>('methods');
  const [selectedMethod, setSelectedMethod] = useState<DepositMethodDef>(DEPOSIT_METHODS[0]);
  const [isScrolled, setIsScrolled] = useState(false);

  // Cryptocurrency searchable combobox state
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoOptionDef | null>(null);
  const [cryptoOpen, setCryptoOpen] = useState(false);
  const [cryptoQuery, setCryptoQuery] = useState('');

  // Bank searchable combobox state (Online Bank Transfer / Local Bank Transfer)
  const [selectedBank, setSelectedBank] = useState<string>('');
  const [bankOpen, setBankOpen] = useState(false);
  const [bankQuery, setBankQuery] = useState('');

  // Volet / E-wallet / UPI extra field
  const [walletIdInput, setWalletIdInput] = useState('');

  // Amount & live validation state
  const [amountInput, setAmountInput] = useState('');
  const [amountTouched, setAmountTouched] = useState(false);
  const [ack1, setAck1] = useState(false);
  const [ack2, setAck2] = useState(false);

  // Center info modals ("How limits are defined" & "Important Info")
  const [infoModal, setInfoModal] = useState<InfoModalKind>(null);

  // Gateway redirect & checkout state
  const [gatewayStage, setGatewayStage] = useState<GatewayStage>(null);
  const [selectedNetworkIdx, setSelectedNetworkIdx] = useState(0);
  const [invoiceId, setInvoiceId] = useState('XM-DEP-928410');
  const [countdownSec, setCountdownSec] = useState(900);

  const cryptoBoxRef = useRef<HTMLDivElement | null>(null);
  const bankBoxRef = useRef<HTMLDivElement | null>(null);

  const realAccounts = useMemo(
    () => accounts.filter((a) => a.accountType === 'Real'),
    [accounts]
  );
  const depositAccount =
    selectedAccount.accountType === 'Real'
      ? selectedAccount
      : realAccounts[0] ?? selectedAccount;

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (cryptoBoxRef.current && !cryptoBoxRef.current.contains(target)) {
        setCryptoOpen(false);
      }
      if (bankBoxRef.current && !bankBoxRef.current.contains(target)) {
        setBankOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (infoModal) setInfoModal(null);
        else if (gatewayStage) setGatewayStage(null);
        else if (cryptoOpen) setCryptoOpen(false);
        else if (bankOpen) setBankOpen(false);
        else setRightDrawer(null);
      }
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [infoModal, gatewayStage, cryptoOpen, bankOpen, setRightDrawer]);

  // Live 15:00 invoice countdown while in gateway checkout
  useEffect(() => {
    if (gatewayStage !== 'checkout') return;
    const t = window.setInterval(() => {
      setCountdownSec((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [gatewayStage]);

  const filteredCryptos = useMemo(() => {
    const q = cryptoQuery.trim().toLowerCase();
    if (!q) return CRYPTO_OPTIONS;
    return CRYPTO_OPTIONS.filter(
      (c) => c.name.toLowerCase().includes(q) || c.ticker.toLowerCase().includes(q)
    );
  }, [cryptoQuery]);

  const filteredBanks = useMemo(() => {
    const q = bankQuery.trim().toLowerCase();
    if (!q) return INDIAN_BANKS;
    return INDIAN_BANKS.filter((b) => b.toLowerCase().includes(q));
  }, [bankQuery]);

  const numericAmount = parseFloat(amountInput);
  const hasValidNumber = amountInput.trim().length > 0 && Number.isFinite(numericAmount);
  const amountError = useMemo(() => {
    if (!amountTouched || !hasValidNumber) return '';
    if (numericAmount < selectedMethod.minAmount) {
      return `The minimum deposit amount is ${selectedMethod.minAmount} ${selectedMethod.currency}`;
    }
    if (numericAmount > selectedMethod.maxAmount) {
      return `The maximum deposit amount is ${selectedMethod.maxAmount} ${selectedMethod.currency}`;
    }
    return '';
  }, [amountTouched, hasValidNumber, numericAmount, selectedMethod]);

  const usdEquivalent = useMemo(() => {
    if (!hasValidNumber || numericAmount <= 0) return 0;
    return selectedMethod.currency === 'INR'
      ? Number((numericAmount / INR_PER_USD).toFixed(2))
      : Number(numericAmount.toFixed(2));
  }, [hasValidNumber, numericAmount, selectedMethod.currency]);

  const activeCryptoForGateway = useMemo(() => {
    if (selectedMethod.kind === 'usdt') {
      return CRYPTO_OPTIONS.find((c) => c.id === 'usdt') ?? CRYPTO_OPTIONS[3];
    }
    if (selectedMethod.kind === 'binance-pay') {
      return CRYPTO_OPTIONS.find((c) => c.id === 'usdt') ?? CRYPTO_OPTIONS[3];
    }
    return selectedCrypto ?? CRYPTO_OPTIONS[3];
  }, [selectedMethod.kind, selectedCrypto]);

  const liveCryptoUnitPrice = useMemo(() => {
    if (activeCryptoForGateway.feedSymbolId === 'btcusd') {
      const live = getInstrument('BTCUSD#');
      return live?.bid > 0 ? live.bid : activeCryptoForGateway.fallbackUsdPrice;
    }
    if (activeCryptoForGateway.feedSymbolId === 'ethusd') {
      const live = getInstrument('ETHUSD#');
      return live?.bid > 0 ? live.bid : activeCryptoForGateway.fallbackUsdPrice;
    }
    return activeCryptoForGateway.fallbackUsdPrice;
  }, [activeCryptoForGateway, getInstrument]);

  const convertedCryptoAmount = useMemo(() => {
    if (usdEquivalent <= 0 || liveCryptoUnitPrice <= 0) return '0.00';
    const qty = usdEquivalent / liveCryptoUnitPrice;
    if (liveCryptoUnitPrice <= 1.05) return qty.toFixed(2);
    if (liveCryptoUnitPrice < 50) return qty.toFixed(4);
    return qty.toFixed(6);
  }, [usdEquivalent, liveCryptoUnitPrice]);

  const canSubmit = useMemo(() => {
    if (!hasValidNumber) return false;
    if (numericAmount < selectedMethod.minAmount || numericAmount > selectedMethod.maxAmount) {
      return false;
    }
    if (selectedMethod.kind === 'crypto') {
      return Boolean(selectedCrypto) && ack1 && ack2;
    }
    if (selectedMethod.kind === 'usdt' || selectedMethod.kind === 'binance-pay') {
      return ack1 && ack2;
    }
    if (selectedMethod.kind === 'bank-inr') {
      return selectedBank.length > 0 && ack1;
    }
    if (selectedMethod.kind === 'upi') {
      return ack1;
    }
    if (selectedMethod.kind === 'volet' || selectedMethod.kind === 'ewallet') {
      return walletIdInput.trim().length > 0;
    }
    return ack1;
  }, [
    hasValidNumber,
    numericAmount,
    selectedMethod,
    selectedCrypto,
    selectedBank,
    walletIdInput,
    ack1,
    ack2,
  ]);

  const openMethodForm = (method: DepositMethodDef) => {
    setSelectedMethod(method);
    setSelectedCrypto(method.kind === 'usdt' ? CRYPTO_OPTIONS[3] : null);
    setCryptoOpen(false);
    setCryptoQuery('');
    setSelectedBank('');
    setBankOpen(false);
    setBankQuery('');
    setWalletIdInput('');
    setAmountInput('');
    setAmountTouched(false);
    setAck1(false);
    setAck2(false);
    setSelectedNetworkIdx(0);
    setView('form');
  };

  const handleAmountBlur = () => {
    setAmountTouched(true);
    if (amountInput.trim().length > 0) {
      const parsed = parseFloat(amountInput);
      if (Number.isFinite(parsed)) {
        setAmountInput(parsed.toFixed(2));
      }
    }
  };

  const handleStartGatewayRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    setAmountTouched(true);
    if (!canSubmit) return;

    const newInv = `XM-${Math.floor(100000 + Math.random() * 900000)}`;
    setInvoiceId(newInv);
    setCountdownSec(900);
    setSelectedNetworkIdx(0);
    setGatewayStage('redirecting');

    window.setTimeout(() => {
      setGatewayStage((curr) => (curr === 'redirecting' ? 'checkout' : curr));
    }, 1250);
  };

  const handleCompleteSimulatedPayment = () => {
    setGatewayStage('confirmed');
    const finalUsd = Math.max(1, usdEquivalent);
    const methodLabel =
      selectedMethod.kind === 'crypto' && selectedCrypto
        ? `${selectedMethod.label} (${selectedCrypto.name})`
        : selectedMethod.kind === 'bank-inr' && selectedBank
          ? `${selectedMethod.label} (${selectedBank})`
          : selectedMethod.label;

    addTransaction({
      type: 'Deposit',
      method: methodLabel,
      amount: `+$${finalUsd.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      status: 'Completed',
      accountId: depositAccount.id,
    });

    window.setTimeout(() => {
      setGatewayStage(null);
      setRightDrawer(null);
      showToast(
        `Deposit of $${finalUsd.toLocaleString('en-US', {
          minimumFractionDigits: 2,
        })} via ${methodLabel} credited to #${depositAccount.id}`
      );
    }, 1100);
  };

  const formattedCountdown = `${String(Math.floor(countdownSec / 60)).padStart(2, '0')}:${String(
    countdownSec % 60
  ).padStart(2, '0')}`;

  const activeNetwork =
    activeCryptoForGateway.networks[selectedNetworkIdx] ?? activeCryptoForGateway.networks[0];

  const isCryptoGateway =
    selectedMethod.kind === 'crypto' ||
    selectedMethod.kind === 'usdt' ||
    selectedMethod.kind === 'binance-pay';

  return (
    <>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Deposit"
        onClick={(e) => e.stopPropagation()}
        className="fixed top-0 right-0 bottom-0 w-full max-w-[388px] h-full bg-[#101729] border-l border-[#1d263a] flex flex-col z-[80] shadow-2xl"
      >
        {/* Top Sticky Header (shows title centered when scrolled matching live my.xm.com) */}
        <div
          className={`h-[56px] px-[24px] flex items-center justify-between shrink-0 transition-colors ${
            isScrolled ? 'border-b border-[#1d263a] bg-[#101729]' : ''
          }`}
        >
          <button
            type="button"
            aria-label="Back"
            onClick={() => {
              if (view === 'form' || view === 'select-account') {
                setView('methods');
              } else {
                setRightDrawer(null);
              }
            }}
            className="w-[28px] h-[28px] -ml-[4px] rounded-lg hover:bg-white/10 text-white flex items-center justify-center cursor-pointer"
          >
            <svg viewBox="0 0 20 20" className="w-[19px] h-[19px]" fill="none">
              <path
                d="M12.5 4.5L7 10L12.5 15.5M7.5 10H16"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {isScrolled ? (
            <span className="text-[15px] font-semibold text-white">
              {view === 'methods'
                ? 'Deposit Methods'
                : view === 'select-account'
                  ? 'Select Account'
                  : 'Deposit'}
            </span>
          ) : (
            <span />
          )}

          <button
            type="button"
            aria-label="Close Deposit drawer"
            onClick={() => setRightDrawer(null)}
            className="w-[28px] h-[28px] -mr-[4px] rounded-lg hover:bg-white/10 text-white flex items-center justify-center cursor-pointer"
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

        {/* Scrollable Content */}
        <div
          onScroll={(e) => setIsScrolled(e.currentTarget.scrollTop > 28)}
          className="flex-1 min-h-0 overflow-y-auto xm-scroll-container px-[24px] pb-[28px]"
        >
          {/* ==============================================================
              VIEW 1: SELECT ACCOUNT (matches live my.xm.com blue-bordered active card)
             ============================================================== */}
          {view === 'select-account' && (
            <div className="flex flex-col gap-[16px]">
              <h2 className="text-[22px] font-bold text-white leading-[30px] m-0">
                Select Account
              </h2>

              <div className="flex flex-col gap-[12px]">
                {realAccounts.map((acc) => {
                  const active = acc.id === depositAccount.id;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setSelectedAccountId(acc.id);
                        setView('methods');
                      }}
                      className={`w-full rounded-[12px] p-[16px] text-left flex items-start justify-between transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1a2233] border-[1.5px] border-[#3d7eff]'
                          : 'bg-[#1a2233] hover:bg-[#202a40] border border-transparent'
                      }`}
                    >
                      <div>
                        <div className="text-[14px] font-semibold text-white">{acc.fullLabel}</div>
                        <div className="text-[15px] font-bold text-white tabular-nums mt-[4px]">
                          {acc.balance.replace('$', '')} {acc.currency}
                        </div>
                        <div className="text-[12px] text-[#8e9bb0] mt-[3px] tabular-nums">
                          #{acc.id}
                        </div>
                      </div>

                      <div className="flex items-center gap-[6px] shrink-0">
                        <span className="px-[7px] py-[2px] rounded-[5px] bg-[#123828] text-[#47cd89] text-[11px] font-semibold">
                          Real
                        </span>
                        {acc.roleBadge && (
                          <span className="px-[7px] py-[2px] rounded-[5px] bg-[#542228] text-[#f97066] text-[11px] font-semibold">
                            {acc.roleBadge}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ==============================================================
              VIEW 2: DEPOSIT METHODS (matches live my.xm.com 2-col 160x167 grid)
             ============================================================== */}
          {view === 'methods' && (
            <div className="flex flex-col gap-[18px]">
              <h2 className="text-[22px] font-bold text-white leading-[30px] m-0">
                Deposit Methods
              </h2>

              {/* Account Selector Card */}
              <button
                type="button"
                onClick={() => setView('select-account')}
                className="w-full min-h-[88px] rounded-[12px] bg-[#1a2233] hover:bg-[#202a40] border border-white/[0.06] px-[16px] py-[14px] flex items-center justify-between text-left transition-colors cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-[8px]">
                    <span className="text-[13.5px] font-semibold text-white">
                      {depositAccount.fullLabel}
                    </span>
                    <span className="px-[7px] py-[1.5px] rounded-[5px] bg-[#123828] text-[#47cd89] text-[10.5px] font-semibold">
                      Real
                    </span>
                  </div>
                  <div className="text-[15px] font-bold text-white tabular-nums mt-[4px]">
                    {depositAccount.balance.replace('$', '')} {depositAccount.currency}
                  </div>
                  <div className="text-[12px] text-[#64758b] mt-[2px] tabular-nums">
                    #{depositAccount.id}
                  </div>
                </div>
                <svg viewBox="0 0 16 16" className="w-[16px] h-[16px] text-[#cbd5e1]" fill="none">
                  <path
                    d="M4.2 6.2L8 10L11.8 6.2"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Section 1: AVAILABLE METHODS */}
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#64758b] mb-[12px]">
                  AVAILABLE METHODS
                </div>
                <div className="grid grid-cols-2 gap-[8px]">
                  {DEPOSIT_METHODS.map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => openMethodForm(method)}
                      className="h-[152px] rounded-[12px] bg-[#172034] hover:bg-[#1f2a44] border border-white/[0.05] hover:border-white/[0.15] px-[12px] py-[16px] flex flex-col items-center justify-center gap-[14px] text-center transition-all cursor-pointer"
                    >
                      {method.logo}
                      <span className="text-[13px] font-medium leading-[17px] text-[#e2e8f0]">
                        {method.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Section 2: DISABLED METHODS -> Under maintenance (Credit/Debit Cards with padlock) */}
              <div className="pt-[4px]">
                <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#64758b]">
                  DISABLED METHODS
                </div>
                <div className="text-[11.5px] text-[#64758b] mt-[2px] mb-[10px]">
                  Under maintenance
                </div>
                <div className="grid grid-cols-2 gap-[8px]">
                  <div
                    aria-disabled="true"
                    className="relative h-[152px] rounded-[12px] bg-[#151c2e] border border-white/[0.04] px-[12px] py-[16px] flex flex-col items-center justify-center gap-[14px] text-center opacity-55 cursor-not-allowed select-none"
                  >
                    <span className="absolute top-[10px] right-[10px] text-[#94a3b8]">
                      <svg viewBox="0 0 16 16" className="w-[14px] h-[14px]" fill="none">
                        <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                        <path d="M5.5 7V5.2C5.5 3.8 6.6 2.8 8 2.8C9.4 2.8 10.5 3.8 10.5 5.2V7" stroke="currentColor" strokeWidth="1.4" />
                      </svg>
                    </span>
                    <div className="w-[56px] h-[36px] rounded-[7px] bg-white flex items-center justify-center gap-[5px] px-[6px]">
                      <span className="text-[11px] font-extrabold italic text-[#1a1f71] tracking-tighter">
                        VISA
                      </span>
                      <span className="flex items-center">
                        <span className="w-[10px] h-[10px] rounded-full bg-[#eb001b] inline-block" />
                        <span className="w-[10px] h-[10px] rounded-full bg-[#f79e1b] -ml-[4px] inline-block opacity-90" />
                      </span>
                    </div>
                    <span className="text-[13px] font-medium leading-[17px] text-[#94a3b8]">
                      Credit/Debit Cards
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==============================================================
              VIEW 3: DEPOSIT FORM (Exact Live XM fields per method)
             ============================================================== */}
          {view === 'form' && (
            <form onSubmit={handleStartGatewayRedirect} className="flex flex-col gap-[12px]">
              <h2 className="text-[22px] font-bold text-white leading-[30px] m-0 mb-[4px]">
                Deposit
              </h2>

              {/* Account Selector Card */}
              <button
                type="button"
                onClick={() => setView('select-account')}
                className="w-full rounded-[12px] bg-[#1a2233] hover:bg-[#202a40] border border-white/[0.06] px-[16px] py-[13px] flex items-center justify-between text-left cursor-pointer"
              >
                <div>
                  <div className="flex items-center gap-[8px]">
                    <span className="text-[13.5px] font-semibold text-white">
                      {depositAccount.fullLabel}
                    </span>
                    <span className="px-[7px] py-[1.5px] rounded-[5px] bg-[#123828] text-[#47cd89] text-[10.5px] font-semibold">
                      Real
                    </span>
                  </div>
                  <div className="text-[15px] font-bold text-white tabular-nums mt-[3px]">
                    {depositAccount.balance.replace('$', '')} {depositAccount.currency}
                  </div>
                  <div className="text-[12px] text-[#64758b] mt-[1px] tabular-nums">
                    #{depositAccount.id}
                  </div>
                </div>
                <svg viewBox="0 0 16 16" className="w-[16px] h-[16px] text-[#cbd5e1]" fill="none">
                  <path
                    d="M4.2 6.2L8 10L11.8 6.2"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Selected Payment Method Row */}
              <button
                type="button"
                onClick={() => setView('methods')}
                className="mt-[4px] w-full h-[50px] rounded-[10px] border border-[#2d3a54] hover:border-[#42547a] bg-[#141c2f] px-[12px] flex items-center justify-between gap-[10px] text-left cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-[10px] min-w-0">
                  <div className="scale-[0.72] origin-left -mr-[12px] shrink-0">
                    {selectedMethod.logo}
                  </div>
                  <div className="min-w-0 leading-tight">
                    <div className="text-[10.5px] text-[#64758b]">Payment Method</div>
                    <div className="text-[13.5px] font-semibold text-white truncate">
                      {selectedMethod.label}
                    </div>
                  </div>
                </div>
                <svg viewBox="0 0 16 16" className="w-[16px] h-[16px] text-[#cbd5e1] shrink-0" fill="none">
                  <path
                    d="M6 3.5L10.5 8L6 12.5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* CRYPTOCURRENCIES: Exact Searchable 7-Option Combobox */}
              {selectedMethod.kind === 'crypto' && (
                <div className="relative" ref={cryptoBoxRef}>
                  <button
                    type="button"
                    role="combobox"
                    aria-expanded={cryptoOpen}
                    aria-label="Select Cryptocurrency Wallet"
                    onClick={() => setCryptoOpen((o) => !o)}
                    className={`w-full h-[50px] rounded-[10px] border bg-[#141c2f] px-[12px] flex items-center justify-between gap-[10px] text-left transition-colors cursor-pointer ${
                      cryptoOpen
                        ? 'border-[#3d7eff] ring-2 ring-[#3d7eff]/20'
                        : 'border-[#2d3a54] hover:border-[#42547a]'
                    }`}
                  >
                    {selectedCrypto ? (
                      <div className="flex items-center gap-[10px] min-w-0">
                        {selectedCrypto.icon}
                        <div className="min-w-0 leading-tight">
                          <div className="text-[10.5px] text-[#64758b]">Cryptocurrency</div>
                          <div className="text-[13.5px] font-semibold text-white truncate">
                            {selectedCrypto.name}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <span className="text-[13.5px] text-[#8e9bb0]">
                        Select Cryptocurrency Wallet
                      </span>
                    )}
                    <svg
                      viewBox="0 0 16 16"
                      className={`w-[16px] h-[16px] text-[#cbd5e1] shrink-0 transition-transform ${
                        cryptoOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                    >
                      <path
                        d="M4.2 6.2L8 10L11.8 6.2"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {cryptoOpen && (
                    <div
                      role="listbox"
                      aria-label="Cryptocurrency options"
                      className="absolute left-0 right-0 top-[54px] rounded-[12px] bg-[#1a2234] border border-[#3d7eff]/60 shadow-2xl overflow-hidden z-40"
                    >
                      {/* Inline Search Field */}
                      <div className="p-[10px] border-b border-white/[0.08]">
                        <div className="h-[36px] rounded-[8px] bg-[#101729] border border-[#2d3a54] focus-within:border-[#3d7eff] px-[10px] flex items-center gap-[8px]">
                          <svg viewBox="0 0 18 18" className="w-[15px] h-[15px] text-[#8e9bb0] shrink-0" fill="none">
                            <circle cx="8" cy="8" r="5.2" stroke="currentColor" strokeWidth="1.6" />
                            <path d="M12 12L15.2 15.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                          </svg>
                          <input
                            type="text"
                            autoFocus
                            value={cryptoQuery}
                            onChange={(e) => setCryptoQuery(e.target.value)}
                            placeholder="Search"
                            className="w-full bg-transparent border-0 outline-none text-[13px] text-white placeholder-[#64758b]"
                          />
                        </div>
                      </div>

                      <div className="max-h-[300px] overflow-y-auto xm-scroll-container divide-y divide-white/[0.06]">
                        {filteredCryptos.length === 0 ? (
                          <div className="py-[18px] text-center text-[12.5px] text-[#8e9bb0]">
                            No cryptocurrencies found
                          </div>
                        ) : (
                          filteredCryptos.map((coin) => {
                            const active = selectedCrypto?.id === coin.id;
                            return (
                              <button
                                key={coin.id}
                                type="button"
                                role="option"
                                aria-selected={active}
                                onClick={() => {
                                  setSelectedCrypto(coin);
                                  setCryptoOpen(false);
                                  setCryptoQuery('');
                                }}
                                className={`w-full h-[50px] px-[14px] flex items-center justify-between gap-[10px] text-left transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#25324f] text-white font-semibold'
                                    : 'text-[#e2e8f0] hover:bg-white/[0.05]'
                                }`}
                              >
                                <span className="flex items-center gap-[12px] min-w-0">
                                  {coin.icon}
                                  <span className="text-[14px] truncate">{coin.name}</span>
                                </span>
                                {active && (
                                  <svg viewBox="0 0 16 16" className="w-[15px] h-[15px] text-[#17b26a] shrink-0" fill="none">
                                    <path
                                      d="M3.5 8.5L6.5 11.5L12.5 5"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                )}
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ONLINE / LOCAL BANK TRANSFER: Exact Searchable Select Bank Combobox */}
              {selectedMethod.kind === 'bank-inr' && (
                <div className="relative" ref={bankBoxRef}>
                  <button
                    type="button"
                    role="combobox"
                    aria-expanded={bankOpen}
                    aria-label="Select Bank"
                    onClick={() => setBankOpen((o) => !o)}
                    className={`w-full h-[50px] rounded-[10px] border bg-[#141c2f] px-[12px] flex items-center justify-between gap-[10px] text-left transition-colors cursor-pointer ${
                      bankOpen
                        ? 'border-[#3d7eff] ring-2 ring-[#3d7eff]/20'
                        : 'border-[#2d3a54] hover:border-[#42547a]'
                    }`}
                  >
                    {selectedBank ? (
                      <div className="min-w-0 leading-tight">
                        <div className="text-[10.5px] text-[#64758b]">Bank Name</div>
                        <div className="text-[13.5px] font-semibold text-white truncate">
                          {selectedBank}
                        </div>
                      </div>
                    ) : (
                      <span className="text-[13.5px] text-[#8e9bb0]">Select Bank</span>
                    )}
                    <svg
                      viewBox="0 0 16 16"
                      className={`w-[16px] h-[16px] text-[#cbd5e1] shrink-0 transition-transform ${
                        bankOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                    >
                      <path
                        d="M4.2 6.2L8 10L11.8 6.2"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {bankOpen && (
                    <div
                      role="listbox"
                      className="absolute left-0 right-0 top-[54px] rounded-[12px] bg-[#1a2234] border border-[#3d7eff]/60 shadow-2xl overflow-hidden z-40"
                    >
                      <div className="p-[10px] border-b border-white/[0.08]">
                        <div className="h-[36px] rounded-[8px] bg-[#101729] border border-[#2d3a54] focus-within:border-[#3d7eff] px-[10px] flex items-center gap-[8px]">
                          <svg viewBox="0 0 18 18" className="w-[15px] h-[15px] text-[#8e9bb0] shrink-0" fill="none">
                            <circle cx="8" cy="8" r="5.2" stroke="currentColor" strokeWidth="1.6" />
                            <path d="M12 12L15.2 15.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                          </svg>
                          <input
                            type="text"
                            autoFocus
                            value={bankQuery}
                            onChange={(e) => setBankQuery(e.target.value)}
                            placeholder="Search"
                            className="w-full bg-transparent border-0 outline-none text-[13px] text-white placeholder-[#64758b]"
                          />
                        </div>
                      </div>
                      <div className="max-h-[240px] overflow-y-auto xm-scroll-container divide-y divide-white/[0.06]">
                        {filteredBanks.map((bank) => (
                          <button
                            key={bank}
                            type="button"
                            role="option"
                            aria-selected={selectedBank === bank}
                            onClick={() => {
                              setSelectedBank(bank);
                              setBankOpen(false);
                              setBankQuery('');
                            }}
                            className={`w-full h-[46px] px-[14px] text-left text-[13.5px] flex items-center justify-between cursor-pointer transition-colors ${
                              selectedBank === bank
                                ? 'bg-[#25324f] text-white font-semibold'
                                : 'text-[#e2e8f0] hover:bg-white/[0.05]'
                            }`}
                          >
                            <span>{bank}</span>
                            {selectedBank === bank && <span className="text-[#17b26a]">✓</span>}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* VOLET / SKRILL / NETELLER: Wallet ID / Account Email Input (matches final_step_45.png) */}
              {(selectedMethod.kind === 'volet' || selectedMethod.kind === 'ewallet') && (
                <div className="h-[50px] rounded-[10px] border border-[#2d3a54] focus-within:border-[#3d7eff] bg-[#141c2f] px-[12px] flex flex-col justify-center transition-colors">
                  {walletIdInput && (
                    <div className="text-[10.5px] text-[#64758b] leading-[12px]">
                      {selectedMethod.kind === 'volet' ? 'Wallet ID' : `${selectedMethod.label} Email`}
                    </div>
                  )}
                  <input
                    type="text"
                    value={walletIdInput}
                    onChange={(e) => setWalletIdInput(e.target.value)}
                    placeholder={
                      selectedMethod.kind === 'volet'
                        ? 'Wallet ID'
                        : `${selectedMethod.label} Account Email`
                    }
                    className="w-full bg-transparent border-0 outline-none text-[14px] text-white placeholder-[#8e9bb0]"
                  />
                </div>
              )}

              {/* DEPOSIT AMOUNT INPUT (auto-formats to .00 on blur + exact red min/max validation) */}
              <div>
                <div
                  className={`h-[50px] rounded-[10px] border bg-[#141c2f] px-[12px] flex flex-col justify-center transition-colors ${
                    amountError
                      ? 'border-[#f04438]'
                      : 'border-[#2d3a54] focus-within:border-[#3d7eff]'
                  }`}
                >
                  {amountInput && (
                    <div className="text-[10.5px] text-[#64758b] leading-[12px]">
                      Deposit Amount ({selectedMethod.currency})
                    </div>
                  )}
                  <input
                    type="text"
                    inputMode="decimal"
                    value={amountInput}
                    onChange={(e) => {
                      const clean = e.target.value.replace(/[^0-9.]/g, '');
                      setAmountInput(clean);
                    }}
                    onBlur={handleAmountBlur}
                    placeholder={`Deposit Amount (${selectedMethod.currency})`}
                    className="w-full bg-transparent border-0 outline-none text-[14px] text-white placeholder-[#8e9bb0] tabular-nums"
                  />
                </div>

                {amountError && (
                  <div className="mt-[6px] text-[12px] text-[#f04438] leading-[16px]">
                    {amountError}
                  </div>
                )}

                <div className="mt-[5px] text-right text-[11.5px] font-medium text-[#17b26a]">
                  No fee
                </div>

                {/* INR Methods: Secondary USD Reference Field (matches live Online Bank Transfer!) */}
                {selectedMethod.currency === 'INR' && (
                  <div className="mt-[8px]">
                    <div className="h-[50px] rounded-[10px] border border-[#2d3a54] bg-[#12192b] px-[12px] flex flex-col justify-center">
                      <div className="text-[10.5px] text-[#64758b] leading-[12px]">
                        Deposit Amount (USD)
                      </div>
                      <div className="text-[14px] text-[#cbd5e1] tabular-nums mt-[1px]">
                        {usdEquivalent > 0 ? usdEquivalent.toFixed(2) : '0.00'}
                      </div>
                    </div>
                    <div className="mt-[6px] text-[11.5px] text-[#3d7eff] leading-[15px]">
                      The figure above should only be regarded as reference.
                    </div>
                  </div>
                )}

                {/* Outlined Limit Pills (30px height, clickable to prefill) */}
                <div className="mt-[10px] flex items-center gap-[8px] flex-wrap">
                  <button
                    type="button"
                    onClick={() => {
                      setAmountInput(selectedMethod.minAmount.toFixed(2));
                      setAmountTouched(true);
                    }}
                    className="h-[30px] px-[12px] rounded-full bg-transparent hover:bg-white/[0.06] border border-[#3a4763] text-[12px] font-medium text-white cursor-pointer tabular-nums transition-colors"
                  >
                    Min {selectedMethod.minAmount} {selectedMethod.currency}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAmountInput(selectedMethod.maxAmount.toFixed(2));
                      setAmountTouched(true);
                    }}
                    className="h-[30px] px-[12px] rounded-full bg-transparent hover:bg-white/[0.06] border border-[#3a4763] text-[12px] font-medium text-white cursor-pointer tabular-nums transition-colors"
                  >
                    Max {selectedMethod.maxAmount} {selectedMethod.currency}
                  </button>
                </div>

                {/* Info Links opening EXACT Live XM Center Modals */}
                <div className="mt-[14px] space-y-[8px] text-[12px] text-[#3d7eff] font-medium">
                  {selectedMethod.hasLimitsModal && (
                    <button
                      type="button"
                      onClick={() => setInfoModal('limits')}
                      className="flex items-center gap-[6px] hover:underline cursor-pointer"
                    >
                      <span>How limits are defined</span>
                      <span className="w-[14px] h-[14px] rounded-full border border-[#3d7eff]/70 inline-flex items-center justify-center text-[9.5px] leading-none">
                        i
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setInfoModal('important')}
                    className="flex items-center gap-[6px] hover:underline cursor-pointer"
                  >
                    <span>Important Info</span>
                    <span className="w-[14px] h-[14px] rounded-full border border-[#3d7eff]/70 inline-flex items-center justify-center text-[9.5px] leading-none">
                      i
                    </span>
                  </button>
                </div>
              </div>

              {/* COMPLIANCE CHECKBOXES (Verbatim from live my.xm.com per payment type!) */}
              {isCryptoGateway && (
                <div className="mt-[6px] flex flex-col gap-[14px]">
                  <GreenCheckCheckbox checked={ack1} onChange={setAck1}>
                    XM only accepts and processes cryptocurrency deposits/withdrawals based on the
                    instructions received by you. The total deposit amount made via cryptocurrencies
                    needs to be withdrawn/refunded via the same method as per the company&rsquo;s
                    withdrawal procedure.
                  </GreenCheckCheckbox>

                  <GreenCheckCheckbox checked={ack2} onChange={setAck2}>
                    Your trading account credentials should be kept strictly confidential. You
                    acknowledge and agree that any instruction or communication transmitted via our
                    online trading facility or through your trading account is made on your own risk
                    and you hereby expressly authorize us to rely and act upon any instruction we
                    believe, in good faith, to have been duly given or authorized by you.
                  </GreenCheckCheckbox>
                </div>
              )}

              {(selectedMethod.kind === 'bank-inr' || selectedMethod.kind === 'upi' || selectedMethod.kind === 'wire') && (
                <div className="mt-[6px]">
                  <GreenCheckCheckbox checked={ack1} onChange={setAck1}>
                    I declare that the deposit to be made in my XM trading account will be funded
                    from a bank account registered on my name, as depicted on my passport/ID card,
                    which duly matches the name used to register my XM trading account(s). I
                    understand that XM does not accept deposits from bank accounts not
                    registered/belonging to me.
                  </GreenCheckCheckbox>
                </div>
              )}

              {/* Primary Deposit CTA (exact 48px height, #3d7eff active / muted slate disabled) */}
              <button
                type="submit"
                disabled={!canSubmit}
                className={`mt-[10px] w-full h-[48px] rounded-[10px] text-[14px] font-semibold transition-colors ${
                  canSubmit
                    ? 'bg-[#3d7eff] hover:bg-[#2e6ef0] text-white cursor-pointer'
                    : 'bg-[#1f283b] border border-white/[0.08] text-[#64758b] cursor-not-allowed'
                }`}
              >
                Deposit
              </button>
            </form>
          )}
        </div>
      </aside>

      {/* ====================================================================
          CENTER MODAL 1: "How limits are defined" (Exact 512px live XM modal)
         ==================================================================== */}
      {infoModal === 'limits' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="How limits are defined"
          onClick={() => setInfoModal(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[512px] rounded-[20px] bg-[#1e273b] border border-white/[0.08] p-[24px] shadow-2xl"
          >
            <div className="flex items-start justify-between mb-[16px]">
              <div className="w-[40px] h-[40px] rounded-[10px] bg-[#26324d] border border-white/[0.1] flex items-center justify-center text-[#3d7eff]">
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M10 9V13.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <circle cx="10" cy="6.6" r="1" fill="currentColor" />
                </svg>
              </div>
              <button
                type="button"
                aria-label="Close limits modal"
                onClick={() => setInfoModal(null)}
                className="w-[28px] h-[28px] rounded-lg hover:bg-white/10 text-[#cbd5e1] flex items-center justify-center cursor-pointer"
              >
                <svg viewBox="0 0 16 16" className="w-[15px] h-[15px]" fill="none">
                  <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <h3 className="text-[19px] font-bold text-white leading-[26px] m-0">
              How limits are defined
            </h3>

            <div className="mt-[12px] space-y-[12px] text-[13.5px] leading-[20px] text-[#cbd5e1]">
              <p className="m-0">
                Your maximum amount for this deposit method is determined by two limits: a
                transaction limit and a remaining total limit. The lower of the two will apply to
                your deposit.
              </p>

              <div className="rounded-[12px] bg-[#141c2f] border border-white/[0.06] p-[14px] space-y-[8px] tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="text-[#8e9bb0]">Remaining deposit limit:</span>
                  <span className="font-semibold text-white">
                    {selectedMethod.monthlyLimitUsd} USD
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#8e9bb0]">Transaction deposit limit:</span>
                  <span className="font-semibold text-white">
                    {selectedMethod.txnLimitUsd} USD
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#8e9bb0]">Monthly deposit limit:</span>
                  <span className="font-semibold text-white">
                    {selectedMethod.monthlyLimitUsd} USD
                  </span>
                </div>
              </div>

              <p className="m-0 text-[#94a3b8]">
                Your maximum deposit limits are determined by your XM Traders Club status. Higher
                statuses unlock higher limits.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setInfoModal(null);
                setRightDrawer(null);
                navigate('traders-club');
              }}
              className="mt-[20px] w-full h-[46px] rounded-[10px] bg-[#3d7eff] hover:bg-[#2e6ef0] text-white text-[14px] font-semibold transition-colors cursor-pointer"
            >
              View my status
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          CENTER MODAL 2: "Important Info" -> "Please note the following:"
         ==================================================================== */}
      {infoModal === 'important' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Important Info"
          onClick={() => setInfoModal(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[512px] rounded-[20px] bg-[#1e273b] border border-white/[0.08] p-[24px] shadow-2xl max-h-[85vh] overflow-y-auto xm-scroll-container"
          >
            <div className="flex items-start justify-between mb-[16px]">
              <div className="w-[40px] h-[40px] rounded-[10px] bg-[#26324d] border border-white/[0.1] flex items-center justify-center text-[#3d7eff]">
                <svg viewBox="0 0 20 20" className="w-[20px] h-[20px]" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M10 9V13.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <circle cx="10" cy="6.6" r="1" fill="currentColor" />
                </svg>
              </div>
              <button
                type="button"
                aria-label="Close Important Info modal"
                onClick={() => setInfoModal(null)}
                className="w-[28px] h-[28px] rounded-lg hover:bg-white/10 text-[#cbd5e1] flex items-center justify-center cursor-pointer"
              >
                <svg viewBox="0 0 16 16" className="w-[15px] h-[15px]" fill="none">
                  <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <h3 className="text-[19px] font-bold text-white leading-[26px] m-0">
              Please note the following:
            </h3>

            <ul className="mt-[14px] pl-[18px] space-y-[10px] text-[13px] leading-[19px] text-[#cbd5e1] list-disc">
              <li>
                Please make sure that all payments are made from an account registered in the same
                name as your XM account.
              </li>
              <li>
                XM will credit your account within 60 minutes and notify you via email so that you
                can start trading immediately.
              </li>
              <li>
                As each cryptocurrency address can only be used once, please make sure to create a
                new invoice for each cryptocurrency deposit.
              </li>
              <li>
                By submitting a deposit request, you consent to your data being shared with third
                parties, including payment service providers, banks, card schemes, regulators, law
                enforcement, government agencies, credit reference bureaus and other parties we deem
                necessary to process your payment and/or verify your identity.
              </li>
              <li>
                Deposits via cryptocurrency are subject to additional due diligence from the
                Company&apos;s payment service providers. Such checks may result in delays in
                crediting your deposit and are beyond the Company&apos;s control.
              </li>
            </ul>

            <button
              type="button"
              onClick={() => setInfoModal(null)}
              className="mt-[20px] w-full h-[44px] rounded-[10px] bg-[#2a3650] hover:bg-[#354464] text-white text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          PAYMENT GATEWAY REDIRECT & INTERACTIVE CHECKOUT FLOW
         ==================================================================== */}
      {gatewayStage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Payment Gateway Checkout"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#090e1a]/90 backdrop-blur-sm p-4"
        >
          {/* PHASE 1: REDIRECTING INTERSTITIAL */}
          {gatewayStage === 'redirecting' && (
            <div className="w-full max-w-[420px] rounded-[20px] bg-[#161e31] border border-white/[0.1] p-[28px] text-center shadow-2xl">
              <div className="flex items-center justify-center gap-[16px] mb-[20px]">
                <div className="h-[42px] px-[12px] rounded-[10px] bg-[#101729] border border-white/10 flex items-center justify-center font-black text-white text-[16px] tracking-tight">
                  <span className="text-[#ef4444] mr-[1px]">X</span>M
                </div>
                <div className="flex items-center gap-[5px]">
                  <span className="w-[6px] h-[6px] rounded-full bg-[#3d7eff] animate-bounce" />
                  <span className="w-[6px] h-[6px] rounded-full bg-[#3d7eff] animate-bounce [animation-delay:120ms]" />
                  <span className="w-[6px] h-[6px] rounded-full bg-[#3d7eff] animate-bounce [animation-delay:240ms]" />
                </div>
                <div className="scale-95">{selectedMethod.logo}</div>
              </div>

              <h3 className="text-[17px] font-bold text-white m-0">
                Redirecting to {selectedMethod.providerName}...
              </h3>
              <p className="mt-[8px] text-[13px] text-[#8e9bb0] m-0">
                Creating invoice <strong className="text-white">{invoiceId}</strong> for{' '}
                <strong className="text-white">
                  {selectedMethod.currency === 'INR'
                    ? `₹${numericAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })} (~$${usdEquivalent.toFixed(2)})`
                    : `$${usdEquivalent.toFixed(2)} USD`}
                </strong>{' '}
                on account #{depositAccount.id}.
              </p>

              <div className="mt-[20px] h-[4px] w-full rounded-full bg-[#24304a] overflow-hidden">
                <div className="h-full w-2/3 rounded-full bg-[#3d7eff] animate-pulse" />
              </div>
            </div>
          )}

          {/* PHASE 2: INTERACTIVE GATEWAY CHECKOUT / CRYPTO INVOICE */}
          {gatewayStage === 'checkout' && (
            <div className="w-full max-w-[460px] rounded-[20px] bg-[#161e31] border border-white/[0.1] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
              {/* Simulated Provider Browser URL Header */}
              <div className="px-[18px] py-[11px] bg-[#0f1626] border-b border-white/[0.08] flex items-center justify-between gap-[10px] shrink-0">
                <div className="flex items-center gap-[8px] min-w-0">
                  <svg viewBox="0 0 16 16" className="w-[14px] h-[14px] text-[#17b26a] shrink-0" fill="none">
                    <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M5.5 7V5C5.5 3.6 6.6 2.5 8 2.5C9.4 2.5 10.5 3.6 10.5 5V7" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <span className="text-[12px] font-medium text-[#cbd5e1] truncate">
                    checkout.xm-gateway.preview/{invoiceId.toLowerCase()}
                  </span>
                </div>
                <span className="px-[8px] py-[2px] rounded-full bg-[#3d7eff]/15 border border-[#3d7eff]/40 text-[#60a5fa] text-[10px] font-semibold uppercase tracking-wide shrink-0">
                  Preview Gateway
                </span>
              </div>

              <div className="flex-1 overflow-y-auto xm-scroll-container p-[18px] pb-[20px] space-y-[14px]">
                {/* Order Header & Countdown */}
                <div className="flex items-center justify-between gap-[12px]">
                  <div className="flex items-center gap-[10px]">
                    {isCryptoGateway ? activeCryptoForGateway.icon : selectedMethod.logo}
                    <div>
                      <div className="text-[15px] font-bold text-white leading-[20px]">
                        {isCryptoGateway
                          ? `${activeCryptoForGateway.name} Deposit Invoice`
                          : selectedMethod.providerName}
                      </div>
                      <div className="text-[11.5px] text-[#8e9bb0] tabular-nums">
                        {invoiceId} · Account #{depositAccount.id}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-[10.5px] text-[#8e9bb0]">Expires in</div>
                    <div className="text-[14px] font-bold text-[#fdb022] tabular-nums">
                      {formattedCountdown}
                    </div>
                  </div>
                </div>

                {/* Amount Summary Box */}
                <div className="rounded-[14px] bg-[#101729] border border-white/[0.08] p-[14px] flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-[#8e9bb0]">Amount to Pay</div>
                    <div className="text-[20px] font-bold text-white tabular-nums mt-[2px]">
                      {isCryptoGateway
                        ? `${convertedCryptoAmount} ${activeCryptoForGateway.ticker}`
                        : selectedMethod.currency === 'INR'
                          ? `₹${numericAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
                          : `$${usdEquivalent.toFixed(2)} USD`}
                    </div>
                  </div>
                  <div className="text-right tabular-nums">
                    <div className="text-[11px] text-[#8e9bb0]">Account Credit</div>
                    <div className="text-[14px] font-semibold text-[#47cd89] mt-[2px]">
                      +${usdEquivalent.toFixed(2)} USD
                    </div>
                    <div className="text-[10.5px] text-[#64758b]">0% XM Fee</div>
                  </div>
                </div>

                {/* CRYPTO INVOICE VIEW */}
                {isCryptoGateway ? (
                  <>
                    {/* Network Selector (e.g. TRC20 / ERC20 / BEP20 for USDT) */}
                    <div>
                      <div className="text-[11.5px] font-medium text-[#94a3b8] mb-[6px]">
                        Network
                      </div>
                      <div className="flex items-center gap-[6px] flex-wrap">
                        {activeCryptoForGateway.networks.map((net, idx) => (
                          <button
                            key={net.id}
                            type="button"
                            onClick={() => setSelectedNetworkIdx(idx)}
                            className={`h-[30px] px-[12px] rounded-full text-[11.5px] font-semibold transition-colors cursor-pointer ${
                              selectedNetworkIdx === idx
                                ? 'bg-[#3d7eff] text-white'
                                : 'bg-[#202a40] text-[#cbd5e1] hover:bg-[#2a3752]'
                            }`}
                          >
                            {net.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* QR + Simulated Preview Wallet Address */}
                    <div className="rounded-[14px] bg-[#101729] border border-white/[0.08] p-[16px] flex flex-col items-center text-center gap-[12px]">
                      <DemoQrSvg seed={`${invoiceId}-${activeCryptoForGateway.id}-${activeNetwork.id}`} />

                      <div className="w-full">
                        <div className="text-[11px] text-[#8e9bb0] mb-[4px]">
                          One-Time Deposit Address ({activeNetwork.id} · Demo Preview Only)
                        </div>
                        <div className="rounded-[8px] bg-[#1a2234] border border-white/[0.08] px-[10px] py-[8px] flex items-center justify-between gap-[8px]">
                          <code className="text-[11.5px] text-[#e2e8f0] truncate">
                            {`${activeNetwork.prefix}${invoiceId.replace(/[^A-Z0-9]/g, '')}DEMO`}
                          </code>
                          <button
                            type="button"
                            onClick={() => {
                              const addr = `${activeNetwork.prefix}${invoiceId.replace(/[^A-Z0-9]/g, '')}DEMO`;
                              navigator.clipboard?.writeText(addr).catch(() => {});
                              showToast('Copied preview invoice address');
                            }}
                            className="px-[8px] py-[3px] rounded-[6px] bg-[#2a3650] hover:bg-[#364666] text-white text-[11px] font-semibold cursor-pointer shrink-0"
                          >
                            Copy
                          </button>
                        </div>

                        {activeNetwork.tagRequired && (
                          <div className="mt-[8px] rounded-[8px] bg-[#1a2234] border border-white/[0.08] px-[10px] py-[6px] flex items-center justify-between text-[11.5px]">
                            <span className="text-[#8e9bb0]">Destination Tag:</span>
                            <span className="font-mono font-semibold text-white">92800828</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-[6px] text-[11.5px] text-[#fdb022]">
                        <span className="w-[7px] h-[7px] rounded-full bg-[#fdb022] animate-pulse" />
                        <span>Awaiting blockchain confirmation (simulated preview)</span>
                      </div>
                    </div>
                  </>
                ) : selectedMethod.kind === 'upi' ? (
                  <div className="rounded-[14px] bg-[#101729] border border-white/[0.08] p-[16px] flex flex-col items-center text-center gap-[12px]">
                    <DemoQrSvg seed={`UPI-${invoiceId}`} />
                    <div className="text-[12.5px] text-[#cbd5e1]">
                      Scan with GPay, PhonePe, Paytm or BHIM UPI
                    </div>
                    <div className="w-full rounded-[8px] bg-[#1a2234] px-[12px] py-[8px] flex items-center justify-between text-[12px]">
                      <span className="text-[#8e9bb0]">Merchant VPA</span>
                      <span className="font-mono font-semibold text-white">xm.preview@upi</span>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-[14px] bg-[#101729] border border-white/[0.08] p-[16px] space-y-[10px] text-[12.5px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[#8e9bb0]">Provider</span>
                      <span className="font-semibold text-white">
                        {selectedBank || selectedMethod.providerName}
                      </span>
                    </div>
                    {walletIdInput && (
                      <div className="flex items-center justify-between">
                        <span className="text-[#8e9bb0]">Account / Wallet</span>
                        <span className="font-semibold text-white">{walletIdInput}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-[#8e9bb0]">Destination Account</span>
                      <span className="font-semibold text-white">
                        {depositAccount.fullLabel} #{depositAccount.id}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#8e9bb0]">Settlement</span>
                      <span className="font-semibold text-[#47cd89]">Instant · 0% Fee</span>
                    </div>
                  </div>
                )}

                {/* Gateway Action Buttons */}
                <div className="flex flex-col gap-[8px] pt-[2px]">
                  <button
                    type="button"
                    onClick={handleCompleteSimulatedPayment}
                    className="w-full h-[46px] rounded-[10px] bg-[#17b26a] hover:bg-[#149a5b] text-white text-[14px] font-semibold transition-colors cursor-pointer"
                  >
                    Complete Simulated Payment
                  </button>

                  <div className="grid grid-cols-2 gap-[8px]">
                    <button
                      type="button"
                      onClick={() => setGatewayStage(null)}
                      className="h-[40px] rounded-[10px] border border-white/[0.15] hover:bg-white/[0.06] text-white text-[12.5px] font-semibold transition-colors cursor-pointer"
                    >
                      Cancel &amp; Return
                    </button>
                    <a
                      href="https://my.xm.com/member"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-[40px] rounded-[10px] bg-[#202a40] hover:bg-[#2a3754] text-[#60a5fa] text-[12.5px] font-semibold flex items-center justify-center gap-[5px] transition-colors no-underline"
                    >
                      <span>Live XM Portal</span>
                      <span>↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PHASE 3: PAYMENT CONFIRMED CALLBACK */}
          {gatewayStage === 'confirmed' && (
            <div className="w-full max-w-[380px] rounded-[20px] bg-[#161e31] border border-white/[0.1] p-[28px] text-center shadow-2xl">
              <div className="w-[54px] h-[54px] mx-auto rounded-full bg-[#17b26a]/20 border border-[#17b26a] text-[#47cd89] flex items-center justify-center mb-[16px]">
                <svg viewBox="0 0 24 24" className="w-[28px] h-[28px]" fill="none">
                  <path
                    d="M5 12.5L9.5 17L19 7.5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-[18px] font-bold text-white m-0">Deposit Confirmed</h3>
              <p className="mt-[8px] text-[13px] text-[#94a3b8] m-0">
                <strong className="text-[#47cd89]">+${usdEquivalent.toFixed(2)} USD</strong> has
                been credited to #{depositAccount.id}. Returning to XM...
              </p>
            </div>
          )}
        </div>
      )}
    </>
  );
};
