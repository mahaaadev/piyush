import React, { useMemo, useState } from 'react';
import { useAppState } from '../../context/AppStateContext';

type NotificationFilterPill =
  | 'All'
  | 'Unread'
  | 'Account'
  | 'Trading'
  | 'Price Alerts'
  | 'Offers & Announcements';

const FILTER_PILLS: readonly NotificationFilterPill[] = [
  'All',
  'Unread',
  'Account',
  'Trading',
  'Price Alerts',
  'Offers & Announcements',
] as const;

export const NotificationsDrawer: React.FC = () => {
  const {
    navigate,
    setRightDrawer,
    notifications,
    markAllRead,
    markRead,
    unreadCount,
    showToast,
  } = useAppState();

  const [activeFilter, setActiveFilter] = useState<NotificationFilterPill>('All');
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [caughtUpDismissed, setCaughtUpDismissed] = useState<boolean>(false);
  const [prefs, setPrefs] = useState({
    tradeExecutions: true,
    priceAlerts: true,
    accountSecurity: true,
    offersAndPromos: false,
  });

  const filteredNotifications = useMemo(() => {
    if (caughtUpDismissed) return [];
    if (activeFilter === 'All') return notifications;
    if (activeFilter === 'Unread') return notifications.filter((n) => !n.read);
    if (activeFilter === 'Account') return notifications.filter((n) => n.category === 'Account');
    if (activeFilter === 'Trading') return notifications.filter((n) => n.category === 'Trading');
    if (activeFilter === 'Offers & Announcements') {
      return notifications.filter((n) => n.category === 'Promotions');
    }
    // Price Alerts has no active alerts by default
    return [];
  }, [activeFilter, caughtUpDismissed, notifications]);

  const handleMarkAllCaughtUp = () => {
    markAllRead();
    setCaughtUpDismissed(true);
    showToast('All notifications marked as read');
  };

  return (
    <aside
      aria-label="All Notifications drawer"
      onClick={(e) => e.stopPropagation()}
      className="fixed top-0 right-0 bottom-0 w-full max-w-[375px] h-full bg-[#101729] border-l border-[#1d263a] flex flex-col z-50 shadow-[0_0_40px_rgba(0,0,0,0.6)]"
    >
      {/* Header (h-[64px] px-5) */}
      <div className="h-[64px] px-[20px] flex items-center justify-between shrink-0">
        <h2 className="text-[18px] font-bold text-white tracking-[-0.01em] m-0">
          {showSettings ? 'Notification Settings' : 'All Notifications'}
        </h2>
        <div className="flex items-center gap-[8px]">
          <button
            type="button"
            aria-label="Notification preferences"
            onClick={() => setShowSettings((prev) => !prev)}
            className={`w-[32px] h-[32px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              showSettings
                ? 'bg-[#253048] text-white'
                : 'text-[#cbd5e1] hover:text-white hover:bg-white/10'
            }`}
          >
            <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.75" />
              <path
                d="M19.4 15C19.2 15.5 19.3 16 19.7 16.4L19.8 16.5C20.5 17.2 20.5 18.4 19.8 19.1C19.1 19.8 17.9 19.8 17.2 19.1L17.1 19C16.7 18.6 16.2 18.5 15.7 18.7C15.2 18.9 14.9 19.4 14.9 19.9V20.1C14.9 21.1 14.1 21.9 13.1 21.9C12.1 21.9 11.3 21.1 11.3 20.1V20C11.3 19.4 10.9 18.9 10.4 18.7C9.9 18.5 9.4 18.6 9 19L8.9 19.1C8.2 19.8 7 19.8 6.3 19.1C5.6 18.4 5.6 17.2 6.3 16.5L6.4 16.4C6.8 16 6.9 15.5 6.7 15C6.5 14.5 6 14.2 5.5 14.2H5.3C4.3 14.2 3.5 13.4 3.5 12.4C3.5 11.4 4.3 10.6 5.3 10.6H5.4C6 10.6 6.5 10.2 6.7 9.7C6.9 9.2 6.8 8.7 6.4 8.3L6.3 8.2C5.6 7.5 5.6 6.3 6.3 5.6C7 4.9 8.2 4.9 8.9 5.6L9 5.7C9.4 6.1 9.9 6.2 10.4 6C10.9 5.8 11.2 5.3 11.2 4.8V4.6C11.2 3.6 12 2.8 13 2.8C14 2.8 14.8 3.6 14.8 4.6V4.7C14.8 5.3 15.2 5.8 15.7 6C16.2 6.2 16.7 6.1 17.1 5.7L17.2 5.6C17.9 4.9 19.1 4.9 19.8 5.6C20.5 6.3 20.5 7.5 19.8 8.2L19.7 8.3C19.3 8.7 19.2 9.2 19.4 9.7C19.6 10.2 20.1 10.5 20.6 10.5H20.8C21.8 10.5 22.6 11.3 22.6 12.3C22.6 13.3 21.8 14.1 20.8 14.1H20.7C20.1 14.1 19.6 14.5 19.4 15Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Close Notifications drawer"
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
      </div>

      {/* Inline Preferences Panel */}
      {showSettings ? (
        <div className="flex-1 overflow-y-auto xm-scroll-container px-[20px] pb-[24px] flex flex-col gap-[12px]">
          <p className="text-[12.5px] text-[#94a3b8] m-0">
            Choose which real-time alerts appear in your XM Notification Center.
          </p>
          {(
            [
              {
                key: 'tradeExecutions',
                label: 'Order Executions & TP/SL',
                desc: 'Instant alerts when trades open, modify, or close',
              },
              {
                key: 'priceAlerts',
                label: 'Custom Price Alerts',
                desc: 'Notify when watched instruments hit target levels',
              },
              {
                key: 'accountSecurity',
                label: 'Account & Funding',
                desc: 'Deposits, withdrawals, KYC, and security logins',
              },
              {
                key: 'offersAndPromos',
                label: 'Offers & Announcements',
                desc: 'Competitions, Traders Club boosts, and news',
              },
            ] as const
          ).map((item) => {
            const enabled = prefs[item.key];
            return (
              <div
                key={item.key}
                className="rounded-[14px] bg-[#171f33] border border-[#232d45] p-[14px] flex items-center justify-between gap-[12px]"
              >
                <div>
                  <div className="text-[13.5px] font-semibold text-white">{item.label}</div>
                  <div className="text-[11.5px] text-[#8e9bb0] mt-[2px]">{item.desc}</div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  onClick={() => {
                    setPrefs((p) => ({ ...p, [item.key]: !p[item.key] }));
                    showToast(`${item.label} ${!enabled ? 'enabled' : 'muted'}`);
                  }}
                  className={`w-[42px] h-[24px] rounded-full p-[2px] transition-colors shrink-0 cursor-pointer ${
                    enabled ? 'bg-[#1570ef]' : 'bg-[#2a3449]'
                  }`}
                >
                  <span
                    className={`block w-[20px] h-[20px] rounded-full bg-white transition-transform ${
                      enabled ? 'translate-x-[18px]' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
          <button
            type="button"
            onClick={() => setShowSettings(false)}
            className="mt-[8px] h-[40px] rounded-[10px] bg-[#1a2236] hover:bg-[#242f48] text-white text-[13px] font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <>
          {/* Horizontal Filter Pills (px-5 pb-4) */}
          <div className="px-[20px] pb-[16px] flex items-center gap-[8px] overflow-x-auto no-scrollbar shrink-0">
            {FILTER_PILLS.map((pill) => {
              const active = activeFilter === pill;
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setActiveFilter(pill)}
                  className={`shrink-0 h-[32px] px-[14px] rounded-full text-[12.5px] transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-black font-semibold'
                      : 'bg-[#1a2236] hover:bg-[#232d45] text-[#cbd5e1] font-medium'
                  }`}
                >
                  {pill}
                </button>
              );
            })}
          </div>

          {/* Body: Empty Radar State OR Notification Feed */}
          {filteredNotifications.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center px-[28px] pb-[48px] text-center">
              {/* Exact XM Concentric Radar Rings Empty State (matching step_131_shot_1_notifications.png) */}
              <svg
                viewBox="0 0 132 132"
                className="w-[126px] h-[126px] shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="xm-notif-radar-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#1e2942" stopOpacity="0.45" />
                    <stop offset="68%" stopColor="#172036" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#101729" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="66" cy="66" r="62" fill="url(#xm-notif-radar-glow)" />
                <circle
                  cx="66"
                  cy="66"
                  r="54"
                  stroke="#1f2940"
                  strokeWidth="1.4"
                />
                <circle
                  cx="66"
                  cy="66"
                  r="41"
                  stroke="#475569"
                  strokeOpacity="0.85"
                  strokeWidth="1.35"
                />
                <circle
                  cx="66"
                  cy="66"
                  r="27"
                  stroke="#334155"
                  strokeOpacity="0.95"
                  strokeWidth="1.25"
                />
              </svg>

              <p className="mt-[26px] mb-0 text-[13px] leading-[20px] text-[#8e9bb0] max-w-[260px]">
                You&apos;re all caught up! We&apos;ll notify you here when there&apos;s something
                new.
              </p>

              <button
                type="button"
                onClick={() => {
                  setRightDrawer(null);
                  navigate('markets');
                }}
                className="mt-[22px] h-[42px] px-[20px] rounded-[10px] bg-transparent hover:bg-[#1a2236] border border-[#303c56] text-white text-[13px] font-semibold transition-colors cursor-pointer"
              >
                Explore Instruments
              </button>

              {caughtUpDismissed && notifications.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCaughtUpDismissed(false)}
                  className="mt-[14px] text-[12px] text-[#2e90fa] hover:text-[#53b1fd] cursor-pointer"
                >
                  Show recent history ({notifications.length})
                </button>
              )}
            </div>
          ) : (
            <div className="flex-1 flex flex-col min-h-0">
              {/* Action bar */}
              <div className="px-[20px] pb-[10px] flex items-center justify-between text-[12px] shrink-0">
                <span className="text-[#8e9bb0] tabular-nums">
                  {filteredNotifications.length}{' '}
                  {filteredNotifications.length === 1 ? 'notification' : 'notifications'}
                  {unreadCount > 0 ? ` · ${unreadCount} unread` : ''}
                </span>
                <button
                  type="button"
                  onClick={handleMarkAllCaughtUp}
                  className="text-[#2e90fa] hover:text-[#53b1fd] font-medium cursor-pointer"
                >
                  Mark all as read
                </button>
              </div>

              {/* Scrollable Notification Rows */}
              <div className="flex-1 overflow-y-auto xm-scroll-container px-[16px] pb-[24px] space-y-[8px]">
                {filteredNotifications.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => markRead(item.id)}
                    className={`w-full text-left rounded-[14px] p-[14px] border transition-colors cursor-pointer ${
                      item.read
                        ? 'bg-[#161e31] border-[#1f2940] hover:bg-[#1c263e]'
                        : 'bg-[#1a243b] border-[#2e90fa]/40 hover:bg-[#202d49]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-[8px]">
                      <div className="flex items-center gap-[6px]">
                        {!item.read && (
                          <span className="w-[7px] h-[7px] rounded-full bg-[#2e90fa] shrink-0" />
                        )}
                        <span className="text-[10.5px] font-semibold uppercase tracking-wide text-[#8e9bb0]">
                          {item.category}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#64758b] tabular-nums shrink-0">
                        {item.time}
                      </span>
                    </div>
                    <div className="mt-[6px] text-[13.5px] font-semibold text-white leading-[19px]">
                      {item.title}
                    </div>
                    <p className="mt-[4px] mb-0 text-[12px] leading-[17px] text-[#94a3b8]">
                      {item.body}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </aside>
  );
};
