import React, { useState } from 'react';
import { Compass, Play, ScrollText, Shield, Sparkles } from 'lucide-react';
import { GAME_ASSETS } from '../game/data';
import type { ScreenId, WorldRealm } from '../game/types';
import { ChestIcon, PixelQuestLogo } from './GameIcons';

interface MainMenuScreenProps {
  selectedWorld: WorldRealm;
  activeSkinTint: string;
  activeSkinAura: string;
  claimableMissions: number;
  availableChests: number;
  language: string;
  onPlay: () => void;
  onNavigate: (screen: ScreenId) => void;
  onHeroTap: () => void;
}

const LOCALE_LABELS: Record<string, { play: string; worlds: string; profile: string; missions: string; rewards: string }> = {
  English: { play: 'PLAY', worlds: 'World Map', profile: 'Hero', missions: 'Missions', rewards: 'Rewards' },
  Español: { play: 'JUGAR', worlds: 'Mundos', profile: 'Héroe', missions: 'Misiones', rewards: 'Premios' },
  Français: { play: 'JOUER', worlds: 'Mondes', profile: 'Héros', missions: 'Quêtes', rewards: 'Butin' },
  Deutsch: { play: 'SPIELEN', worlds: 'Welten', profile: 'Held', missions: 'Missionen', rewards: 'Schätze' },
  日本語: { play: 'プレイ', worlds: 'ワールド', profile: '英雄', missions: '任務', rewards: '報酬' },
};

export function MainMenuScreen({
  selectedWorld,
  activeSkinTint,
  activeSkinAura,
  claimableMissions,
  availableChests,
  language,
  onPlay,
  onNavigate,
  onHeroTap,
}: MainMenuScreenProps) {
  const [heroHop, setHeroHop] = useState(false);
  const [bgError, setBgError] = useState(false);
  const [heroError, setHeroError] = useState(false);
  const labels = LOCALE_LABELS[language] || LOCALE_LABELS.English;

  const handleHeroClick = () => {
    setHeroHop(true);
    onHeroTap();
    window.setTimeout(() => setHeroHop(false), 380);
  };

  return (
    <section
      aria-label="PIXEL QUEST Main Menu"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden"
    >
      {/* Painted Mystic Forest Backdrop with subtle parallax drift */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {!bgError ? (
          <img
            src={GAME_ASSETS.mysticForestBg}
            alt="Enchanted Mystic Forest twilight clearing"
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="h-full w-full scale-105 object-cover object-center transition-transform duration-700"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-b from-[#081410] via-[#15382B] to-[#1D2D1E]" />
        )}

        {/* Moving soft mist/cloud layer */}
        <div
          className="animate-pq-cloud absolute inset-x-[-20%] top-[8%] h-28 opacity-35"
          style={{
            background:
              'radial-gradient(ellipse at 30% 50%, rgba(153, 246, 228, 0.25) 0%, transparent 65%), radial-gradient(ellipse at 72% 45%, rgba(245, 211, 122, 0.16) 0%, transparent 60%)',
          }}
        />

        {/* Top & bottom readability scrims */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,20,16,0.68) 0%, rgba(8,20,16,0.08) 32%, rgba(8,20,16,0.18) 65%, rgba(8,20,16,0.88) 100%)',
          }}
        />
      </div>

      {/* Upper Negative Space: Custom PIXEL QUEST Logo */}
      <div className="relative z-10 flex flex-col items-center px-4 pt-3 text-center">
        <PixelQuestLogo className="w-[270px] max-w-[82%] drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)] sm:w-[295px]" />
        <p className="mt-0.5 text-xs font-medium tracking-[0.18em] text-[#E5D5B5]/90 uppercase drop-shadow">
          Chronicles of the Five Realms
        </p>
      </div>

      {/* Center Foreground: Standing Playable Hero */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-1">
        <button
          type="button"
          onClick={handleHeroClick}
          aria-label="Inspect or greet Rowan the Wanderer"
          className={`group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
            heroHop ? '-translate-y-2 scale-[1.03]' : 'animate-pq-breathe'
          } transition-transform duration-200`}
        >
          {/* Turquoise & gold ground spirit aura */}
          <div
            className="pointer-events-none absolute -inset-3 rounded-full opacity-55 blur-2xl"
            style={{
              background: `radial-gradient(circle, ${activeSkinAura}55 0%, rgba(212,168,67,0.2) 45%, transparent 72%)`,
            }}
          />

          {/* Arch-framed foreground character portrait with carved stone pedestal */}
          <div className="relative h-[222px] w-[168px] overflow-hidden rounded-t-[84px] rounded-b-2xl border-2 border-[#D4A843] bg-[#0D241C] shadow-[0_18px_38px_rgba(0,0,0,0.85),0_0_24px_rgba(45,212,191,0.18)] sm:h-[246px] sm:w-[186px]">
            {!heroError ? (
              <img
                src={GAME_ASSETS.heroPortrait}
                alt="Rowan the Wanderer standing ready"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                style={{ filter: activeSkinTint === 'none' ? undefined : activeSkinTint }}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#1E4D3B] to-[#0D241C] text-[#F5D37A]">
                <Shield className="h-12 w-12" />
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
              style={{
                background: 'linear-gradient(180deg, transparent 0%, rgba(8,20,16,0.92) 100%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-2 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#F5ECD7]">
              <Sparkles className="h-3.5 w-3.5 text-[#2DD4BF]" />
              <span>Rowan · Ranger</span>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="mt-1 h-2 w-32 rounded-full bg-black/60 blur-xs"
          />
        </button>
      </div>

      {/* Lower Thumb Zone: Dominant PLAY CTA + World Select + Quick Medallions */}
      <div className="relative z-10 flex flex-col items-center gap-2.5 px-5 pb-4">
        {/* Dominant Primary PLAY Button */}
        <button
          type="button"
          data-start="true"
          onClick={onPlay}
          className="pq-gold-button group relative flex min-h-[58px] w-full max-w-[300px] items-center justify-center gap-3 overflow-hidden rounded-2xl px-6 py-3 font-display text-2xl font-black tracking-[0.16em] uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
        >
          <Play className="h-6 w-6 fill-[#23150A] text-[#23150A]" />
          <span>{labels.play}</span>
        </button>

        {/* Active Realm Indicator + World Selection Button */}
        <div className="flex w-full max-w-[300px] items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('worlds')}
            className="pq-emerald-button flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold tracking-wide transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
          >
            <Compass className="h-4.5 w-4.5 text-[#2DD4BF]" />
            <span className="truncate">{labels.worlds}: {selectedWorld.title}</span>
          </button>
        </div>

        {/* Quick Menu Medallions Row (Profile · Missions · Rewards) */}
        <div className="grid w-full max-w-[300px] grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#8B651D]/80 bg-[#241710]/90 px-2 py-1.5 text-xs font-semibold text-[#F5ECD7] shadow transition-colors hover:border-[#F5D37A] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
          >
            <Shield className="h-4 w-4 text-[#F5D37A]" />
            <span>{labels.profile}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('missions')}
            className="relative flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#8B651D]/80 bg-[#241710]/90 px-2 py-1.5 text-xs font-semibold text-[#F5ECD7] shadow transition-colors hover:border-[#F5D37A] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
          >
            <ScrollText className="h-4 w-4 text-[#2DD4BF]" />
            <span>{labels.missions}</span>
            {claimableMissions > 0 && (
              <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#DC2626] px-1 text-[10px] font-bold text-white tabular-nums">
                {claimableMissions}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('rewards')}
            className="relative flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#8B651D]/80 bg-[#241710]/90 px-2 py-1.5 text-xs font-semibold text-[#F5ECD7] shadow transition-colors hover:border-[#F5D37A] active:scale-95 focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
          >
            <ChestIcon className="h-4 w-4" />
            <span>{labels.rewards}</span>
            {availableChests > 0 && (
              <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D4A843] px-1 text-[10px] font-bold text-[#23150A] tabular-nums">
                {availableChests}
              </span>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
