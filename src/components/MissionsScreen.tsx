import React, { useState } from 'react';
import { CheckCircle2, Compass } from 'lucide-react';
import { GAME_ASSETS } from '../game/data';
import type { MissionCategory, MissionItem } from '../game/types';
import { GoldCoinIcon } from './GameIcons';

interface MissionsScreenProps {
  missions: MissionItem[];
  onClaimMission: (missionId: string) => void;
  onGoToPlay: () => void;
}

const TABS: Array<{ id: MissionCategory; label: string }> = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'achievement', label: 'Achievements' },
];

export function MissionsScreen({
  missions,
  onClaimMission,
  onGoToPlay,
}: MissionsScreenProps) {
  const [activeTab, setActiveTab] = useState<MissionCategory>('daily');
  const [npcError, setNpcError] = useState(false);

  const visibleMissions = missions.filter((m) => m.category === activeTab);

  return (
    <section
      aria-label="Missions and Challenges"
      className="pq-scroll block h-full w-full space-y-3 overflow-y-auto px-3 pt-2 pb-5"
    >
      {/* Guild Archivist Companion Header (inspired by Reference Panel 4) */}
      <div className="pq-wood-panel relative flex items-center gap-3 overflow-hidden rounded-2xl p-2.5">
        <div className="h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[#D4A843] bg-[#18100B]">
          {!npcError ? (
            <img
              src={GAME_ASSETS.tavernKeeper}
              alt="Lyra, Guild Archivist"
              referrerPolicy="no-referrer"
              onError={() => setNpcError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-[#F5D37A]">
              Lyra
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-base font-extrabold text-[#F5D37A]">
            Guild Quest Board
          </h1>
          <p className="mt-0.5 text-xs leading-snug text-[#F5ECD7]/90">
            Complete expeditions and challenges across the realms to earn antique gold and XP.
          </p>
        </div>
      </div>

      {/* Category Segmented Tabs */}
      <div
        role="tablist"
        aria-label="Mission categories"
        className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#8B651D]/70 bg-[#1A110B] p-1"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const claimableCount = missions.filter(
            (m) => m.category === tab.id && !m.claimed && m.progress >= m.target
          ).length;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
                isActive
                  ? 'bg-gradient-to-b from-[#25604A] to-[#13382B] text-[#F5D37A] ring-1 ring-[#D4A843]'
                  : 'text-[#CBBBA0] hover:text-[#FDF7E7]'
              }`}
            >
              <span>{tab.label}</span>
              {claimableCount > 0 && (
                <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#DC2626] px-1 text-[10px] font-bold text-white tabular-nums">
                  {claimableCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Parchment Mission Cards */}
      <div className="flex flex-col gap-2.5">
        {visibleMissions.map((mission) => {
          const isComplete = mission.progress >= mission.target;
          const pct = Math.min(
            100,
            Math.round((mission.progress / Math.max(1, mission.target)) * 100)
          );

          return (
            <article
              key={mission.id}
              className="pq-parchment rounded-2xl p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h2 className="truncate font-display text-sm font-extrabold text-[#2B1D14]">
                      {mission.title}
                    </h2>
                    {mission.claimed && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
                    )}
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#593C29]">
                    {mission.description}
                  </p>
                </div>

                {/* Coin Reward */}
                <div className="flex shrink-0 items-center gap-1 rounded-lg border border-[#B88B32] bg-[#2B1D14] px-2 py-1 text-xs font-bold text-[#F5D37A] tabular-nums">
                  <GoldCoinIcon className="h-3.5 w-3.5" />
                  <span>+{mission.coinReward}</span>
                </div>
              </div>

              {/* Progress Bar + Action */}
              <div className="mt-2.5 flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#3A261A]">
                    <span>Progress</span>
                    <span className="tabular-nums">
                      {mission.progress} / {mission.target}
                    </span>
                  </div>
                  <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-[#D5C199] ring-1 ring-[#8B651D]/50">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${pct}%`,
                        background: isComplete
                          ? 'linear-gradient(90deg, #0F766E, #2DD4BF)'
                          : 'linear-gradient(90deg, #9A6916, #D4A843)',
                      }}
                    />
                  </div>
                </div>

                {mission.claimed ? (
                  <span className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-xl border border-[#0F766E]/40 bg-[#0F766E]/15 px-3 py-1.5 text-xs font-bold text-[#0F766E]">
                    Claimed
                  </span>
                ) : isComplete ? (
                  <button
                    type="button"
                    onClick={() => onClaimMission(mission.id)}
                    className="pq-gold-button min-h-[42px] shrink-0 rounded-xl px-4 py-1.5 font-display text-xs font-extrabold tracking-wide uppercase focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
                  >
                    Claim
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onGoToPlay}
                    className="pq-emerald-button flex min-h-[42px] shrink-0 items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
                  >
                    <Compass className="h-3.5 w-3.5 text-[#2DD4BF]" />
                    <span>Quest</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
