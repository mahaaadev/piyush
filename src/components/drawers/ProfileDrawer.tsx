import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { TierMedalArtwork } from '../Icons';
import { DEFAULT_USER_PROFILE } from '../../data/accountHubData';

type ProfileSubView = 'main' | 'verification' | 'settings' | 'legal' | 'feedback';

export const ProfileDrawer: React.FC = () => {
  const { navigate, setRightDrawer, openSupport, showToast } = useAppState();
  const [subView, setSubView] = useState<ProfileSubView>('main');

  // Inline 3-step Sumsub verification preview state
  const [kycStep, setKycStep] = useState<1 | 2 | 3>(1);
  const [isVerified, setIsVerified] = useState<boolean>(true);
  const [fullName, setFullName] = useState<string>(DEFAULT_USER_PROFILE.fullName);
  const [country, setCountry] = useState<string>(DEFAULT_USER_PROFILE.country);
  const [docType, setDocType] = useState<'Passport' | 'National ID' | "Driver's License">(
    'Passport'
  );
  const [docUploaded, setDocUploaded] = useState<boolean>(false);
  const [livenessChecked, setLivenessChecked] = useState<boolean>(false);

  // Settings toggles
  const [twoFactorEnabled, setTwoFactorEnabled] = useState<boolean>(true);
  const [emailAlerts, setEmailAlerts] = useState<boolean>(true);
  const [feedbackText, setFeedbackText] = useState<string>('');

  const handleCompleteKyc = () => {
    setIsVerified(true);
    setSubView('main');
    showToast('Sumsub KYC documents submitted — profile status updated to Pending Review.');
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) {
      showToast('Please enter a short note before sending.');
      return;
    }
    setFeedbackText('');
    setSubView('main');
    showToast('Thank you! Your feedback has been shared with the XM product team.');
  };

  return (
    <aside
      aria-label="My Profile drawer"
      onClick={(e) => e.stopPropagation()}
      className="fixed top-0 right-0 bottom-0 w-full max-w-[375px] h-full bg-[#101729] border-l border-[#1d263a] flex flex-col z-50 shadow-[0_0_40px_rgba(0,0,0,0.6)]"
    >
      {/* Header (h-[60px] px-5) */}
      <div className="h-[60px] px-[20px] flex items-center justify-between shrink-0">
        {subView === 'main' ? (
          <h2 className="text-[18px] font-bold text-white tracking-[-0.01em] m-0">My Profile</h2>
        ) : (
          <button
            type="button"
            onClick={() => setSubView('main')}
            className="flex items-center gap-[8px] text-[16px] font-bold text-white hover:text-[#53b1fd] cursor-pointer"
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
            <span>
              {subView === 'verification'
                ? 'Verification'
                : subView === 'settings'
                  ? 'Settings'
                  : subView === 'legal'
                    ? 'Legal'
                    : 'Share Feedback'}
            </span>
          </button>
        )}

        <button
          type="button"
          aria-label="Close Profile drawer"
          onClick={() => setRightDrawer(null)}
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

      {/* ===================================================================
          MAIN VIEW (1:1 Pixel Match to step_131_shot_2_profile.png)
         =================================================================== */}
      {subView === 'main' && (
        <>
          <div className="flex-1 overflow-y-auto xm-scroll-container px-[20px] pt-[6px] pb-[16px] space-y-[16px]">
            {/* User Identity Row: 42x42 light-blue initials avatar + greeting + email (sec_216) */}
            <div className="flex items-center gap-[14px]">
              <div className="w-[44px] h-[44px] rounded-full bg-[#9ec5f8] flex items-center justify-center shrink-0 text-[#0f172a] text-[15px] font-bold">
                {DEFAULT_USER_PROFILE.fullName
                  .split(' ')
                  .map((p) => p[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="text-[16px] font-bold text-white leading-[22px] truncate">
                  Hey, {DEFAULT_USER_PROFILE.fullName.split(' ')[0]}
                </div>
                <div className="text-[12.5px] font-normal text-[#94a3b8] truncate">
                  {DEFAULT_USER_PROFILE.email}
                </div>
              </div>
            </div>

            {/* Loyalty Mini-Card (-> navigate('traders-club')) */}
            <button
              type="button"
              onClick={() => {
                setRightDrawer(null);
                navigate('traders-club');
              }}
              className="w-full text-left rounded-[14px] border border-[#232d45] bg-[#131b2e] hover:border-[#37486b] p-[14px] transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between gap-[10px]">
                <div>
                  <div className="text-[11px] text-[#8e9bb0] leading-[15px]">Level</div>
                  <div className="text-[14px] font-bold text-white leading-[20px] mt-[2px]">
                    Bronze
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-[#8e9bb0] leading-[15px]">Trading Volume</div>
                  <div className="text-[12.5px] leading-[20px] mt-[2px] tabular-nums">
                    <span className="font-bold text-white">$0</span>{' '}
                    <span className="text-[#8e9bb0]">/$1,000,000</span>
                  </div>
                </div>
              </div>

              <div className="mt-[12px] flex items-center">
                <div className="relative z-10 -mr-[4px]">
                  <TierMedalArtwork tier="bronze" className="w-[22px] h-[26px]" />
                </div>
                <div className="flex-1 h-[6px] rounded-full bg-[#242f48] overflow-hidden">
                  <div className="h-full w-0 rounded-full bg-[#dea485]" />
                </div>
                <div className="relative z-10 -ml-[4px]">
                  <TierMedalArtwork tier="silver" className="w-[22px] h-[26px]" />
                </div>
              </div>
            </button>

            <div className="border-t border-[#1b2438]" />

            {/* Verification Card */}
            <button
              type="button"
              onClick={() => setSubView('verification')}
              className="w-full text-left rounded-[14px] bg-[#1a2236] hover:bg-[#222c44] p-[16px] transition-colors cursor-pointer flex flex-col gap-[10px]"
            >
              <div className="text-[#cbd5e1]">
                <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill="none">
                  <rect x="2.5" y="3.5" width="15" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="10" cy="8.4" r="2" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M6.4 13.8C7.2 12.2 8.5 11.6 10 11.6C11.5 11.6 12.8 12.2 13.6 13.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex items-center justify-between gap-[10px]">
                <span className="text-[13.5px] font-medium text-white">Verification</span>
                {isVerified ? (
                  <span className="bg-[#123828] text-[#47cd89] text-[11.5px] font-semibold px-[10px] py-[2px] rounded-[6px]">
                    Verified
                  </span>
                ) : (
                  <span className="bg-[#6e2f24] text-[#f97066] text-[11.5px] font-semibold px-[10px] py-[2px] rounded-[6px]">
                    Unverified
                  </span>
                )}
              </div>
            </button>

            <div className="border-t border-[#1b2438]" />

            {/* Menu Group Card: Settings > | Legal > | Support > */}
            <div className="rounded-[14px] bg-[#1a2236] overflow-hidden divide-y divide-[#242e45]">
              <button
                type="button"
                onClick={() => setSubView('settings')}
                className="w-full px-[16px] h-[52px] flex items-center justify-between hover:bg-[#222c44] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-[12px] text-[13.5px] font-medium text-white">
                  <svg viewBox="0 0 20 20" className="w-[18px] h-[18px] text-[#cbd5e1]" fill="none">
                    <path d="M3 6.5H10.5M14.7 6.5H17M3 13.5H5.8M10 13.5H17" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
                    <circle cx="12.6" cy="6.5" r="2" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="7.9" cy="13.5" r="2" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  <span>Settings</span>
                </span>
                <svg viewBox="0 0 16 16" className="w-[14px] h-[14px] text-[#94a3b8]" fill="none">
                  <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setSubView('legal')}
                className="w-full px-[16px] h-[52px] flex items-center justify-between hover:bg-[#222c44] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-[12px] text-[13.5px] font-medium text-white">
                  <svg viewBox="0 0 20 20" className="w-[18px] h-[18px] text-[#cbd5e1]" fill="none">
                    <path d="M10 3.5V16.5M6.5 16.5H13.5M4.5 6.5H15.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M4.5 6.5L2.8 11.2C3.6 12 5.4 12 6.2 11.2L4.5 6.5ZM15.5 6.5L13.8 11.2C14.6 12 16.4 12 17.2 11.2L15.5 6.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                  </svg>
                  <span>Legal</span>
                </span>
                <svg viewBox="0 0 16 16" className="w-[14px] h-[14px] text-[#94a3b8]" fill="none">
                  <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => {
                  setRightDrawer(null);
                  openSupport();
                }}
                className="w-full px-[16px] h-[52px] flex items-center justify-between hover:bg-[#222c44] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-[12px] text-[13.5px] font-medium text-white">
                  <svg viewBox="0 0 20 20" className="w-[18px] h-[18px] text-[#cbd5e1]" fill="none">
                    <circle cx="10" cy="10" r="7.2" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M5.2 5.2L7.8 7.8M14.8 5.2L12.2 7.8M5.2 14.8L7.8 12.2M14.8 14.8L12.2 12.2" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  <span>Support</span>
                </span>
                <svg viewBox="0 0 16 16" className="w-[14px] h-[14px] text-[#94a3b8]" fill="none">
                  <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            {/* Sign Out Button */}
            <button
              type="button"
              onClick={() => showToast('Demo workspace active — Sign Out disabled in preview.')}
              className="w-full rounded-[14px] bg-[#1a2236] hover:bg-[#232c44] px-[16px] py-[14px] flex items-center gap-[12px] text-[#f04438] text-[13.5px] font-medium transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 20 20" className="w-[18px] h-[18px]" fill="none">
                <path
                  d="M11.5 14.5V15.5C11.5 16.6 10.6 17.5 9.5 17.5H5.5C4.4 17.5 3.5 16.6 3.5 15.5V4.5C3.5 3.4 4.4 2.5 5.5 2.5H9.5C10.6 2.5 11.5 3.4 11.5 4.5V5.5"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
                <path
                  d="M8 10H16.5M16.5 10L13.8 7.3M16.5 10L13.8 12.7"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Sign Out</span>
            </button>
          </div>

          {/* Pinned Bottom Light Lavender Feedback Card */}
          <div className="p-[16px] shrink-0">
            <button
              type="button"
              onClick={() => setSubView('feedback')}
              className="w-full rounded-[14px] bg-[#e9dffc] hover:bg-[#dfd2fa] text-[#101729] px-[16px] py-[14px] flex items-center justify-between gap-[12px] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-[12px] text-left">
                <svg viewBox="0 0 22 22" className="w-[20px] h-[20px] shrink-0" fill="none">
                  <path
                    d="M11 3.2C7.8 3.2 5.4 5.6 5.4 8.7C5.4 10.7 6.4 12.2 7.8 13.3C8.3 13.7 8.6 14.3 8.7 15H13.3C13.4 14.3 13.7 13.7 14.2 13.3C15.6 12.2 16.6 10.7 16.6 8.7C16.6 5.6 14.2 3.2 11 3.2Z"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 17.5H13M9.8 19.5H12.2"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-[13px] font-semibold leading-[18px]">
                  Suggest new features or share your opinion
                </span>
              </span>
              <svg viewBox="0 0 16 16" className="w-[15px] h-[15px] shrink-0" fill="none">
                <path
                  d="M6 3.5L10.5 8L6 12.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </>
      )}

      {/* ===================================================================
          SUB-VIEW: INLINE 3-STEP SUMSUB VERIFICATION PREVIEW
         =================================================================== */}
      {subView === 'verification' && (
        <div className="flex-1 overflow-y-auto xm-scroll-container px-[20px] pb-[24px] flex flex-col gap-[16px]">
          <div className="rounded-[14px] bg-[#161e31] border border-[#232d45] p-[14px]">
            <div className="flex items-center justify-between text-[12px] mb-[10px]">
              <span className="font-semibold text-white">Sumsub Identity Verification</span>
              <span className="text-[#53b1fd] font-semibold">Step {kycStep} of 3</span>
            </div>
            <div className="grid grid-cols-3 gap-[6px]">
              {([1, 2, 3] as const).map((s) => (
                <div
                  key={s}
                  className={`h-[4px] rounded-full ${
                    s <= kycStep ? 'bg-[#1570ef]' : 'bg-[#253048]'
                  }`}
                />
              ))}
            </div>
          </div>

          {kycStep === 1 && (
            <div className="rounded-[14px] bg-[#1a2236] p-[16px] flex flex-col gap-[12px]">
              <div className="text-[14px] font-semibold text-white">1. Personal Details</div>
              <div>
                <label className="block text-[11.5px] text-[#94a3b8] mb-[5px]">Full Legal Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-[38px] rounded-[10px] bg-[#101729] border border-[#28344d] px-[12px] text-[13px] text-white focus:outline-none focus:border-[#2e90fa]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] text-[#94a3b8] mb-[5px]">
                  Country of Residence
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full h-[38px] rounded-[10px] bg-[#101729] border border-[#28344d] px-[12px] text-[13px] text-white focus:outline-none focus:border-[#2e90fa]"
                />
              </div>
              <button
                type="button"
                onClick={() => setKycStep(2)}
                className="mt-[4px] h-[40px] rounded-[10px] bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[13px] font-semibold cursor-pointer"
              >
                Continue to ID Document
              </button>
            </div>
          )}

          {kycStep === 2 && (
            <div className="rounded-[14px] bg-[#1a2236] p-[16px] flex flex-col gap-[12px]">
              <div className="text-[14px] font-semibold text-white">2. Proof of Identity</div>
              <div className="flex gap-[6px] flex-wrap">
                {(['Passport', 'National ID', "Driver's License"] as const).map((doc) => (
                  <button
                    key={doc}
                    type="button"
                    onClick={() => setDocType(doc)}
                    className={`px-[10px] py-[6px] rounded-[8px] text-[11.5px] font-semibold cursor-pointer ${
                      docType === doc
                        ? 'bg-white text-[#0f172a]'
                        : 'bg-[#101729] text-[#94a3b8] border border-[#28344d]'
                    }`}
                  >
                    {doc}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setDocUploaded(true)}
                className={`rounded-[12px] border border-dashed p-[18px] text-center cursor-pointer transition-colors ${
                  docUploaded
                    ? 'border-[#17b26a] bg-[#17b26a]/10 text-[#47cd89]'
                    : 'border-[#3b4b6b] bg-[#101729] text-[#94a3b8] hover:border-[#53b1fd]'
                }`}
              >
                <div className="text-[13px] font-semibold">
                  {docUploaded ? `${docType} front & back attached` : `Upload ${docType} Scan`}
                </div>
                <div className="text-[11px] opacity-80 mt-[3px]">
                  {docUploaded ? 'Ready for encrypted Sumsub check' : 'JPG, PNG or PDF · Max 10MB'}
                </div>
              </button>
              <div className="grid grid-cols-2 gap-[8px]">
                <button
                  type="button"
                  onClick={() => setKycStep(1)}
                  className="h-[38px] rounded-[10px] bg-[#253048] text-white text-[12.5px] font-semibold cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDocUploaded(true);
                    setKycStep(3);
                  }}
                  className="h-[38px] rounded-[10px] bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[12.5px] font-semibold cursor-pointer"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {kycStep === 3 && (
            <div className="rounded-[14px] bg-[#1a2236] p-[16px] flex flex-col gap-[12px]">
              <div className="text-[14px] font-semibold text-white">3. Liveness Check</div>
              <p className="text-[12px] leading-[18px] text-[#94a3b8] m-0">
                Confirm your identity with a quick biometric liveness check to unlock Ultra Low
                spreads and instant withdrawals.
              </p>
              <button
                type="button"
                onClick={() => setLivenessChecked(true)}
                className={`h-[44px] rounded-[10px] border text-[13px] font-semibold cursor-pointer ${
                  livenessChecked
                    ? 'border-[#17b26a] bg-[#17b26a]/15 text-[#47cd89]'
                    : 'border-[#3b4b6b] bg-[#101729] text-white hover:border-[#2e90fa]'
                }`}
              >
                {livenessChecked ? '✓ Liveness Check Passed' : 'Run Simulated Liveness Check'}
              </button>
              <button
                type="button"
                onClick={handleCompleteKyc}
                className="h-[42px] rounded-[10px] bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[13.5px] font-semibold cursor-pointer"
              >
                Submit Verification
              </button>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================
          SUB-VIEW: SETTINGS
         =================================================================== */}
      {subView === 'settings' && (
        <div className="flex-1 overflow-y-auto xm-scroll-container px-[20px] pb-[24px] flex flex-col gap-[12px]">
          <div className="rounded-[14px] bg-[#1a2236] p-[14px] flex items-center justify-between gap-[12px]">
            <div>
              <div className="text-[13.5px] font-semibold text-white">2-Factor Authentication</div>
              <div className="text-[11.5px] text-[#8e9bb0] mt-[2px]">
                Protect withdrawals & logins with OTP
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={twoFactorEnabled}
              onClick={() => {
                setTwoFactorEnabled((v) => !v);
                showToast(`2FA ${!twoFactorEnabled ? 'enabled' : 'disabled'}`);
              }}
              className={`w-[42px] h-[24px] rounded-full p-[2px] transition-colors cursor-pointer ${
                twoFactorEnabled ? 'bg-[#1570ef]' : 'bg-[#2a3449]'
              }`}
            >
              <span
                className={`block w-[20px] h-[20px] rounded-full bg-white transition-transform ${
                  twoFactorEnabled ? 'translate-x-[18px]' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="rounded-[14px] bg-[#1a2236] p-[14px] flex items-center justify-between gap-[12px]">
            <div>
              <div className="text-[13.5px] font-semibold text-white">Email Confirmations</div>
              <div className="text-[11.5px] text-[#8e9bb0] mt-[2px]">
                Receive daily statements and trade receipts
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={emailAlerts}
              onClick={() => {
                setEmailAlerts((v) => !v);
                showToast(`Email confirmations ${!emailAlerts ? 'enabled' : 'disabled'}`);
              }}
              className={`w-[42px] h-[24px] rounded-full p-[2px] transition-colors cursor-pointer ${
                emailAlerts ? 'bg-[#1570ef]' : 'bg-[#2a3449]'
              }`}
            >
              <span
                className={`block w-[20px] h-[20px] rounded-full bg-white transition-transform ${
                  emailAlerts ? 'translate-x-[18px]' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="rounded-[14px] bg-[#1a2236] p-[14px] flex items-center justify-between">
            <span className="text-[13.5px] font-medium text-white">Interface Theme</span>
            <span className="text-[12px] font-semibold text-[#53b1fd]">Dark Mode</span>
          </div>

          <div className="rounded-[14px] bg-[#1a2236] p-[14px] flex items-center justify-between">
            <span className="text-[13.5px] font-medium text-white">Language</span>
            <span className="text-[12px] font-semibold text-[#cbd5e1]">English</span>
          </div>
        </div>
      )}

      {/* ===================================================================
          SUB-VIEW: LEGAL
         =================================================================== */}
      {subView === 'legal' && (
        <div className="flex-1 overflow-y-auto xm-scroll-container px-[20px] pb-[24px] flex flex-col gap-[10px]">
          {[
            'Client Agreement & Terms of Business',
            'Risk Disclosure for Financial Instruments',
            'Order Execution Policy',
            'Privacy & Cookie Policy',
            'XM Traders Club Loyalty Terms',
          ].map((doc) => (
            <button
              key={doc}
              type="button"
              onClick={() => showToast(`Opened ${doc} (PDF)`)}
              className="w-full text-left rounded-[14px] bg-[#1a2236] hover:bg-[#222c44] px-[16px] py-[14px] flex items-center justify-between gap-[10px] cursor-pointer"
            >
              <span className="text-[13px] font-medium text-white">{doc}</span>
              <svg viewBox="0 0 16 16" className="w-[14px] h-[14px] text-[#94a3b8] shrink-0" fill="none">
                <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      )}

      {/* ===================================================================
          SUB-VIEW: SHARE FEEDBACK
         =================================================================== */}
      {subView === 'feedback' && (
        <form
          onSubmit={handleSubmitFeedback}
          className="flex-1 overflow-y-auto xm-scroll-container px-[20px] pb-[24px] flex flex-col gap-[14px]"
        >
          <p className="text-[12.5px] leading-[19px] text-[#94a3b8] m-0">
            Have a feature idea or feedback on the XM Web Portal? Tell us what would make your
            trading workflow better.
          </p>
          <textarea
            rows={5}
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            placeholder="Share your feature request or experience..."
            className="w-full rounded-[12px] bg-[#161e31] border border-[#28344d] p-[12px] text-[13px] text-white placeholder-[#64758b] focus:outline-none focus:border-[#2e90fa] resize-none"
          />
          <button
            type="submit"
            className="h-[42px] rounded-[10px] bg-[#1570ef] hover:bg-[#2e90fa] text-white text-[13.5px] font-semibold cursor-pointer"
          >
            Send Feedback
          </button>
        </form>
      )}
    </aside>
  );
};
