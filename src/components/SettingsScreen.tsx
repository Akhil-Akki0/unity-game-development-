import React, { useState } from 'react';
import { ArrowLeft, Check, RotateCcw, ShieldCheck, Volume2, X } from 'lucide-react';
import type {
  AppLanguage,
  ControlScheme,
  GameSettings,
  GraphicsQuality,
} from '../game/types';

interface SettingsScreenProps {
  settings: GameSettings;
  onUpdateSettings: (patch: Partial<GameSettings>) => void;
  onResetSave: () => void;
  onBack: () => void;
}

type SettingsTab = 'audio' | 'graphics' | 'controls' | 'account';

const QUALITIES: GraphicsQuality[] = ['Low', 'Medium', 'High', 'Ultra'];
const LANGUAGES: AppLanguage[] = ['English', 'Español', 'Français', 'Deutsch', '日本語'];
const CONTROLS: ControlScheme[] = ['Touch Buttons', 'Swipe & Tap', 'Left-Handed'];

import { GAME_ASSETS } from '../game/data';

export function SettingsScreen({
  settings,
  onUpdateSettings,
  onResetSave,
  onBack,
}: SettingsScreenProps) {
  const [tab, setTab] = useState<SettingsTab>('audio');
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <section
      aria-label="Game Settings"
      className="pq-scroll relative block h-full w-full space-y-3 overflow-y-auto px-3 pt-2 pb-5"
      style={{
        background:
          'radial-gradient(circle at 75% 18%, rgba(45, 212, 191, 0.14) 0%, transparent 45%), linear-gradient(180deg, #0D241C 0%, #07130F 100%)',
      }}
    >
      <img
        src={GAME_ASSETS.mysticForestBg}
        alt=""
        referrerPolicy="no-referrer"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-15"
      />
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to previous screen"
          className="flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#8B651D]/80 bg-[#1B120C] px-3 py-1.5 text-xs font-bold text-[#F5D37A] focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <h1 className="font-display text-lg font-extrabold tracking-wide text-[#F5D37A]">
          Settings
        </h1>

        <button
          type="button"
          onClick={() =>
            onUpdateSettings({
              soundEnabled: true,
              soundVolume: 82,
              musicEnabled: true,
              musicVolume: 64,
              graphicsQuality: 'High',
              language: 'English',
              controlScheme: 'Touch Buttons',
              hapticsEnabled: true,
            })
          }
          className="min-h-[44px] rounded-xl border border-[#8B651D]/70 bg-[#15382B] px-3 py-1.5 text-xs font-bold text-[#E5D5B5] hover:border-[#F5D37A] focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
        >
          Default
        </button>
      </div>

      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Settings sections"
        className="grid grid-cols-4 gap-1 rounded-xl border border-[#8B651D]/70 bg-[#112A20] p-1"
      >
        {(
          [
            { id: 'audio', label: 'Audio' },
            { id: 'graphics', label: 'Graphics' },
            { id: 'controls', label: 'Controls' },
            { id: 'account', label: 'Account' },
          ] as const
        ).map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`min-h-[40px] rounded-lg px-2 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
                active
                  ? 'bg-[#235743] text-[#F5D37A] ring-1 ring-[#D4A843]'
                  : 'text-[#CBBBA0] hover:text-[#FDF7E7]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Audio Settings */}
      {tab === 'audio' && (
        <div className="pq-forest-panel flex flex-col gap-4 rounded-2xl p-4">
          {/* Sound Effects */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Volume2 className="h-4.5 w-4.5 text-[#F5D37A]" />
                <span className="font-display text-sm font-bold text-[#FDF7E7]">
                  Sound Effects
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.soundEnabled}
                onClick={() =>
                  onUpdateSettings({ soundEnabled: !settings.soundEnabled })
                }
                className={`min-h-[36px] min-w-[64px] rounded-lg border px-2.5 text-xs font-bold transition-colors ${
                  settings.soundEnabled
                    ? 'border-[#F5D37A] bg-[#1E4D3B] text-[#F5D37A]'
                    : 'border-[#57534E] bg-[#1C1917] text-[#A8A29E]'
                }`}
              >
                {settings.soundEnabled ? 'ON' : 'OFF'}
              </button>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={100}
                aria-label="Sound effects volume"
                value={settings.soundVolume}
                onChange={(e) =>
                  onUpdateSettings({ soundVolume: Number(e.target.value) })
                }
                className="h-2 flex-1 cursor-pointer accent-[#D4A843]"
              />
              <span className="w-9 text-right text-xs font-bold text-[#F5D37A] tabular-nums">
                {settings.soundVolume}%
              </span>
            </div>
          </div>

          <hr className="border-[#8B651D]/30" />

          {/* Music */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-[#FDF7E7]">
                Ambient Music
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={settings.musicEnabled}
                onClick={() =>
                  onUpdateSettings({ musicEnabled: !settings.musicEnabled })
                }
                className={`min-h-[36px] min-w-[64px] rounded-lg border px-2.5 text-xs font-bold transition-colors ${
                  settings.musicEnabled
                    ? 'border-[#F5D37A] bg-[#1E4D3B] text-[#F5D37A]'
                    : 'border-[#57534E] bg-[#1C1917] text-[#A8A29E]'
                }`}
              >
                {settings.musicEnabled ? 'ON' : 'OFF'}
              </button>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={100}
                aria-label="Ambient music volume"
                value={settings.musicVolume}
                onChange={(e) =>
                  onUpdateSettings({ musicVolume: Number(e.target.value) })
                }
                className="h-2 flex-1 cursor-pointer accent-[#D4A843]"
              />
              <span className="w-9 text-right text-xs font-bold text-[#F5D37A] tabular-nums">
                {settings.musicVolume}%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Graphics & Language */}
      {tab === 'graphics' && (
        <div className="pq-forest-panel flex flex-col gap-4 rounded-2xl p-4">
          <div>
            <h2 className="font-display text-sm font-bold text-[#F5D37A]">
              Graphics Quality
            </h2>
            <p className="mt-0.5 text-xs text-[#CBBBA0]">
              Adjust fireflies, foliage particles, and lighting density.
            </p>
            <div className="mt-2.5 grid grid-cols-4 gap-1.5">
              {QUALITIES.map((q) => {
                const active = settings.graphicsQuality === q;
                return (
                  <button
                    key={q}
                    type="button"
                    onClick={() => onUpdateSettings({ graphicsQuality: q })}
                    className={`min-h-[42px] rounded-xl border px-2 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? 'border-[#F5D37A] bg-[#25604A] text-[#F5D37A]'
                        : 'border-[#8B651D]/50 bg-[#0D241C] text-[#CBBBA0]'
                    }`}
                  >
                    {q}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-[#8B651D]/30" />

          <div>
            <label
              htmlFor="pq-language-select"
              className="block font-display text-sm font-bold text-[#F5D37A]"
            >
              Language Selection
            </label>
            <select
              id="pq-language-select"
              value={settings.language}
              onChange={(e) =>
                onUpdateSettings({ language: e.target.value as AppLanguage })
              }
              className="mt-2 min-h-[44px] w-full rounded-xl border border-[#8B651D] bg-[#0D241C] px-3 py-2 text-sm font-semibold text-[#FDF7E7] focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Control Preferences */}
      {tab === 'controls' && (
        <div className="pq-forest-panel flex flex-col gap-4 rounded-2xl p-4">
          <div>
            <h2 className="font-display text-sm font-bold text-[#F5D37A]">
              Control Layout
            </h2>
            <div className="mt-2 flex flex-col gap-2">
              {CONTROLS.map((scheme) => {
                const active = settings.controlScheme === scheme;
                return (
                  <button
                    key={scheme}
                    type="button"
                    onClick={() => onUpdateSettings({ controlScheme: scheme })}
                    className={`flex min-h-[46px] items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-bold transition-colors ${
                      active
                        ? 'border-[#F5D37A] bg-[#235743] text-[#FDF7E7]'
                        : 'border-[#8B651D]/50 bg-[#0D241C] text-[#CBBBA0]'
                    }`}
                  >
                    <span>{scheme}</span>
                    {active && <Check className="h-4 w-4 text-[#2DD4BF]" />}
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-[#8B651D]/30" />

          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-[#FDF7E7]">
                Haptic Feedback
              </div>
              <div className="text-xs text-[#CBBBA0]">
                Subtle vibration on jumps and coin pickups
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.hapticsEnabled}
              onClick={() =>
                onUpdateSettings({ hapticsEnabled: !settings.hapticsEnabled })
              }
              className={`min-h-[36px] min-w-[64px] rounded-lg border px-2.5 text-xs font-bold ${
                settings.hapticsEnabled
                  ? 'border-[#F5D37A] bg-[#1E4D3B] text-[#F5D37A]'
                  : 'border-[#57534E] bg-[#1C1917] text-[#A8A29E]'
              }`}
            >
              {settings.hapticsEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      )}

      {/* Account & Legal */}
      {tab === 'account' && (
        <div className="pq-forest-panel flex flex-col gap-3 rounded-2xl p-4">
          <div className="flex items-center justify-between rounded-xl border border-[#8B651D]/50 bg-[#0A1C15] p-3">
            <div>
              <div className="text-xs font-bold text-[#F5D37A]">
                Adventurer Account
              </div>
              <div className="mt-0.5 text-xs text-[#CBBBA0] tabular-nums">
                ID: PQ-8492-ROWAN
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.cloudSyncEnabled}
              onClick={() =>
                onUpdateSettings({
                  cloudSyncEnabled: !settings.cloudSyncEnabled,
                })
              }
              className={`min-h-[36px] rounded-lg border px-3 text-xs font-bold ${
                settings.cloudSyncEnabled
                  ? 'border-[#2DD4BF] bg-[#134E4A] text-[#99F6E4]'
                  : 'border-[#57534E] bg-[#1C1917] text-[#A8A29E]'
              }`}
            >
              {settings.cloudSyncEnabled ? 'Cloud Sync On' : 'Local Only'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#8B651D]/70 bg-[#1B120C] px-3 py-2 text-xs font-bold text-[#F5ECD7] hover:border-[#F5D37A]"
            >
              <ShieldCheck className="h-4 w-4 text-[#2DD4BF]" />
              <span>Privacy Policy</span>
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#8B651D]/70 bg-[#1B120C] px-3 py-2 text-xs font-bold text-[#F5ECD7] hover:border-[#F5D37A]"
            >
              <span>Terms of Play</span>
            </button>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#DC2626]/60 bg-[#450A0A]/40 px-3 py-2 text-xs font-bold text-[#FCA5A5] hover:bg-[#450A0A]/70"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset Local Progress</span>
            </button>
          ) : (
            <div className="rounded-xl border border-[#DC2626] bg-[#2D0B0B] p-3">
              <p className="text-xs font-semibold text-[#FECACA]">
                Restore initial coins, missions, and realm unlocks?
              </p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[38px] flex-1 rounded-lg border border-[#8B651D] bg-[#1C1917] text-xs font-bold text-[#F5ECD7]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetSave();
                    setConfirmReset(false);
                  }}
                  className="min-h-[38px] flex-1 rounded-lg bg-[#DC2626] text-xs font-bold text-white"
                >
                  Confirm Reset
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Privacy / Terms Dialog */}
      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-5"
        >
          <div className="pq-wood-panel relative w-full max-w-[340px] rounded-2xl p-4">
            <button
              type="button"
              onClick={() => setLegalDoc(null)}
              aria-label="Close document"
              className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B651D] bg-[#18100B] text-[#E5D5B5]"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="font-display text-base font-extrabold text-[#F5D37A]">
              {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#F5ECD7]">
              {legalDoc === 'privacy'
                ? 'PIXEL QUEST stores your campaign progress, audio preferences, and equipment loadouts locally on your device. No personal telemetry, location tracking, or third-party advertising profiles are collected in this prototype.'
                : 'PIXEL QUEST is a single-player fantasy adventure game prototype. All Gold Coins, Treasure Chests, Relics, and Skins are purely virtual in-game items with zero monetary or real-world cash value.'}
            </p>
            <button
              type="button"
              onClick={() => setLegalDoc(null)}
              className="pq-gold-button mt-4 min-h-[42px] w-full rounded-xl font-display text-xs font-extrabold uppercase"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
