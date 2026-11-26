import React, { useState } from 'react';
import { Play, Sparkles } from 'lucide-react';
import { GAME_ASSETS } from '../game/data';
import type { WorldId, WorldRealm } from '../game/types';
import { GoldCoinIcon, PadlockIcon, StarPipIcon } from './GameIcons';

interface WorldMapScreenProps {
  worlds: WorldRealm[];
  selectedWorldId: WorldId;
  playerCoins: number;
  onSelectWorld: (worldId: WorldId) => void;
  onEnterWorld: (worldId: WorldId) => void;
  onUnlockWorld: (worldId: WorldId) => void;
}

export function WorldMapScreen({
  worlds,
  selectedWorldId,
  playerCoins,
  onSelectWorld,
  onEnterWorld,
  onUnlockWorld,
}: WorldMapScreenProps) {
  const [mapError, setMapError] = useState(false);
  const selectedWorld = worlds.find((w) => w.id === selectedWorldId) || worlds[0];
  const canAffordUnlock = playerCoins >= selectedWorld.unlockCostCoins;

  return (
    <section
      aria-label="World Selection Map"
      className="relative flex h-full w-full flex-col overflow-hidden bg-[#0A1E1B]"
    >
      {/* Screen Header */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-2 pb-2">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-wide text-[#F5D37A]">
            Five Realms Map
          </h1>
          <p className="text-xs text-[#CBBBA0]">
            Select a kingdom pin to inspect or enter
          </p>
        </div>
        <div className="text-right text-xs font-semibold text-[#99F6E4] tabular-nums">
          {worlds.filter((w) => w.unlocked).length} / {worlds.length} Unlocked
        </div>
      </div>

      {/* Illustrated Fantasy Map Stage */}
      <div className="relative mx-3 flex-1 overflow-hidden rounded-2xl border-2 border-[#8B651D] bg-[#0D2B36] shadow-[inset_0_0_30px_rgba(0,0,0,0.6),0_8px_24px_rgba(0,0,0,0.6)]">
        {!mapError ? (
          <img
            src={GAME_ASSETS.worldMap}
            alt="Illustrated fantasy world map showing Mystic Forest, Fire Kingdom, Ocean World, Frozen Kingdom, and Shadow Castle"
            referrerPolicy="no-referrer"
            onError={() => setMapError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-b from-[#134E4A] via-[#1E4D3B] to-[#0D241C]" />
        )}

        {/* Drifting cloud mist overlay */}
        <div
          className="animate-pq-cloud pointer-events-none absolute inset-x-[-10%] top-[4%] h-20 opacity-40"
          style={{
            background:
              'radial-gradient(ellipse at 25% 50%, rgba(255,255,255,0.4) 0%, transparent 60%), radial-gradient(ellipse at 78% 40%, rgba(255,255,255,0.35) 0%, transparent 55%)',
          }}
        />

        {/* Connecting Quest Trail SVG */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M 34 62 Q 52 60 70 52 Q 50 43 30 34 Q 56 29 82 24 Q 68 17 54 12"
            fill="none"
            stroke="#F5D37A"
            strokeWidth="0.9"
            strokeDasharray="2.2 1.8"
            strokeOpacity="0.82"
          />
        </svg>

        {/* Interactive Realm Waypoint Medallions */}
        {worlds.map((world) => {
          const isSelected = world.id === selectedWorld.id;
          return (
            <button
              key={world.id}
              type="button"
              onClick={() => onSelectWorld(world.id)}
              aria-label={`${world.title}, ${world.unlocked ? `${world.completion}% complete` : 'Locked'}`}
              aria-pressed={isSelected}
              style={{
                left: `${world.mapPosition.x}%`,
                top: `${world.mapPosition.y}%`,
              }}
              className={`group absolute flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
                isSelected ? 'z-20 scale-110' : 'z-10 hover:scale-105'
              }`}
            >
              {/* Selected glow ring */}
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full opacity-80 blur-sm"
                  style={{ backgroundColor: world.accentColor }}
                />
              )}

              {/* Map Waypoint Medallion */}
              <div
                className={`relative flex h-9 min-w-[38px] flex-col items-center justify-center rounded-full border-2 px-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.85)] ${
                  isSelected
                    ? 'border-[#FFF2B8] bg-[#241710]'
                    : world.unlocked
                    ? 'border-[#D4A843] bg-[#15382B]/95'
                    : 'border-[#78716C] bg-[#1C1917]/95'
                }`}
              >
                <div className="flex items-center gap-1">
                  {world.unlocked ? (
                    <span
                      className="font-display text-xs font-extrabold tabular-nums"
                      style={{ color: isSelected ? '#F5D37A' : '#FDF7E7' }}
                    >
                      {world.order}
                    </span>
                  ) : (
                    <PadlockIcon className="h-4 w-4" />
                  )}
                </div>
                <span className="text-[9px] font-bold leading-none text-[#E5D5B5] tabular-nums">
                  {world.unlocked ? `${world.completion}%` : 'Locked'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected World Detail Plaque */}
      <div className="pq-wood-panel relative z-20 mx-3 my-2.5 rounded-2xl p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: selectedWorld.accentColor }}
                aria-hidden="true"
              />
              <h2 className="truncate font-display text-base font-extrabold text-[#F5D37A]">
                {selectedWorld.order}. {selectedWorld.title}
              </h2>
            </div>
            <p className="mt-0.5 text-xs font-medium text-[#99F6E4]">
              {selectedWorld.subtitle}
            </p>
          </div>

          {/* Difficulty Indicator */}
          <div className="flex shrink-0 flex-col items-end">
            <div className="flex items-center gap-0.5" aria-label={`Difficulty: ${selectedWorld.difficulty}`}>
              {([1, 2, 3, 4, 5] as const).map((idx) => (
                <StarPipIcon
                  key={idx}
                  filled={idx <= selectedWorld.difficultyStars}
                  className="h-3.5 w-3.5"
                />
              ))}
            </div>
            <span className="mt-0.5 text-[11px] font-semibold text-[#E5D5B5]">
              {selectedWorld.difficulty}
            </span>
          </div>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-[#F5ECD7]/90">
          {selectedWorld.description}
        </p>

        {/* Completion Progress & Action Row */}
        <div className="mt-3 flex items-center gap-3">
          <div className="flex-1">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#E5D5B5]">
              <span>Realm Completion</span>
              <span className="tabular-nums text-[#F5D37A]">
                {selectedWorld.completion}% ({selectedWorld.levelsCompleted}/{selectedWorld.totalLevels})
              </span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#0A1813] ring-1 ring-[#8B651D]/60">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${selectedWorld.completion}%`,
                  background: `linear-gradient(90deg, ${selectedWorld.accentColor}, #F5D37A)`,
                }}
              />
            </div>
          </div>

          {selectedWorld.unlocked ? (
            <button
              type="button"
              onClick={() => onEnterWorld(selectedWorld.id)}
              className="pq-gold-button flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 font-display text-xs font-extrabold tracking-wider uppercase focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
            >
              <Play className="h-4 w-4 fill-[#23150A] text-[#23150A]" />
              <span>Enter World</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={!canAffordUnlock}
              onClick={() => onUnlockWorld(selectedWorld.id)}
              className={`flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 font-display text-xs font-extrabold tracking-wide uppercase transition-all focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
                canAffordUnlock
                  ? 'pq-emerald-button hover:brightness-110'
                  : 'cursor-not-allowed border border-[#57534E] bg-[#1C1917] text-[#A8A29E] opacity-75'
              }`}
            >
              {canAffordUnlock ? (
                <Sparkles className="h-4 w-4 text-[#2DD4BF]" />
              ) : (
                <PadlockIcon className="h-4 w-4" />
              )}
              <span className="tabular-nums">Unlock · {selectedWorld.unlockCostCoins}</span>
              <GoldCoinIcon className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
