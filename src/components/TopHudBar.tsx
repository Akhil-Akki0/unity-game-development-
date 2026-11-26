import React from 'react';
import { Bell, Settings } from 'lucide-react';
import { GoldCoinIcon } from './GameIcons';

interface TopHudBarProps {
  heroLevel: number;
  xp: number;
  xpToNext: number;
  coins: number;
  notificationCount: number;
  onOpenProfile: () => void;
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
}

export function TopHudBar({
  heroLevel,
  xp,
  xpToNext,
  coins,
  notificationCount,
  onOpenProfile,
  onOpenNotifications,
  onOpenSettings,
}: TopHudBarProps) {
  const xpPct = Math.min(100, Math.max(4, Math.round((xp / Math.max(1, xpToNext)) * 100)));

  return (
    <header
      className="relative z-30 flex h-14 shrink-0 items-center justify-between gap-2 px-3 pt-1"
      style={{
        background:
          'linear-gradient(180deg, rgba(8, 20, 16, 0.92) 0%, rgba(13, 36, 28, 0.78) 85%, rgba(13, 36, 28, 0) 100%)',
      }}
    >
      {/* Level + XP Bar */}
      <button
        type="button"
        onClick={onOpenProfile}
        aria-label={`Player level ${heroLevel}, ${xp} of ${xpToNext} experience`}
        className="flex min-h-[44px] items-center gap-2 rounded-xl border border-[#8B651D]/80 bg-[#241710]/90 px-2.5 py-1 text-left shadow-md transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
      >
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#F5D37A] bg-gradient-to-b from-[#2E6B53] to-[#123025] font-display text-xs font-extrabold text-[#F5D37A] tabular-nums shadow-inner">
          {heroLevel}
        </div>
        <div className="flex min-w-[66px] flex-col">
          <div className="flex items-center justify-between text-[10px] font-semibold tracking-wide text-[#F5ECD7]">
            <span>Lv.{heroLevel}</span>
            <span className="tabular-nums text-[#99F6E4]">{xpPct}%</span>
          </div>
          <div className="mt-0.5 h-1.5 w-16 overflow-hidden rounded-full bg-[#0A1813] ring-1 ring-[#8B651D]/60">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#14B8A6] to-[#5EEAD4] transition-all duration-300"
              style={{ width: `${xpPct}%` }}
            />
          </div>
        </div>
      </button>

      {/* Right Cluster: Coins + Notifications + Settings */}
      <div className="flex items-center gap-1.5">
        <div
          aria-label={`In-game gold coins: ${coins.toLocaleString()}`}
          className="flex h-10 items-center gap-1.5 rounded-xl border border-[#8B651D]/85 bg-[#241710]/90 px-2.5 shadow-md"
        >
          <GoldCoinIcon className="h-5 w-5 shrink-0" />
          <span className="font-display text-sm font-bold text-[#F5D37A] tabular-nums">
            {coins.toLocaleString()}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label={`Notifications (${notificationCount} claimable rewards)`}
          className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#8B651D]/80 bg-[#241710]/90 text-[#F5ECD7] shadow-md transition-transform hover:border-[#F5D37A] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
        >
          <Bell className="h-4.5 w-4.5 text-[#F5D37A]" />
          {notificationCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4.5 min-w-[18px] items-center justify-center rounded-full border border-[#241710] bg-[#DC2626] px-1 text-[10px] font-bold text-white tabular-nums">
              {notificationCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Open Settings"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#8B651D]/80 bg-[#241710]/90 text-[#F5ECD7] shadow-md transition-transform hover:border-[#F5D37A] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
        >
          <Settings className="h-4.5 w-4.5 text-[#E5D5B5]" />
        </button>
      </div>
    </header>
  );
}
