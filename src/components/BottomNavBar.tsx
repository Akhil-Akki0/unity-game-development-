import React from 'react';
import type { ScreenId } from '../game/types';
import {
  NavHomeIcon,
  NavMissionsIcon,
  NavProfileIcon,
  NavRewardsIcon,
  NavWorldsIcon,
} from './GameIcons';

interface BottomNavBarProps {
  activeScreen: ScreenId;
  missionBadgeCount: number;
  rewardBadgeCount: number;
  onNavigate: (screen: ScreenId) => void;
}

const NAV_ITEMS: Array<{ id: ScreenId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'worlds', label: 'Worlds' },
  { id: 'missions', label: 'Missions' },
  { id: 'rewards', label: 'Rewards' },
  { id: 'profile', label: 'Profile' },
];

export function BottomNavBar({
  activeScreen,
  missionBadgeCount,
  rewardBadgeCount,
  onNavigate,
}: BottomNavBarProps) {
  return (
    <nav
      aria-label="Main game navigation"
      className="relative z-30 shrink-0 border-t-2 border-[#8B651D] px-1.5 pt-1 pb-1.5"
      style={{
        background: 'linear-gradient(180deg, #342116 0%, #1C110A 100%)',
        boxShadow: 'inset 0 1px 0 rgba(245, 211, 122, 0.35), 0 -6px 20px rgba(0,0,0,0.65)',
      }}
    >
      <div className="grid grid-cols-5 gap-1">
        {NAV_ITEMS.map((item) => {
          const isActive = activeScreen === item.id;
          const badge =
            item.id === 'missions'
              ? missionBadgeCount
              : item.id === 'rewards'
              ? rewardBadgeCount
              : 0;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[52px] flex-col items-center justify-center rounded-xl px-1 py-1 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#2DD4BF] active:scale-95 ${
                isActive
                  ? 'border border-[#D4A843]/80 bg-gradient-to-b from-[#235743] to-[#112F24] shadow-[inset_0_1px_0_rgba(45,212,191,0.3)]'
                  : 'border border-transparent hover:bg-[#3A261A]/60'
              }`}
            >
              <div className="relative">
                {item.id === 'home' && <NavHomeIcon active={isActive} className="h-5 w-5" />}
                {item.id === 'worlds' && <NavWorldsIcon active={isActive} className="h-5 w-5" />}
                {item.id === 'missions' && <NavMissionsIcon active={isActive} className="h-5 w-5" />}
                {item.id === 'rewards' && <NavRewardsIcon active={isActive} className="h-5 w-5" />}
                {item.id === 'profile' && <NavProfileIcon active={isActive} className="h-5 w-5" />}

                {badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full border border-[#1C110A] bg-[#DC2626] px-1 text-[9px] font-bold text-white tabular-nums">
                    {badge}
                  </span>
                )}
              </div>

              <span
                className={`mt-0.5 text-[11px] leading-tight font-semibold whitespace-nowrap ${
                  isActive ? 'text-[#F5D37A]' : 'text-[#CBBBA0]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
