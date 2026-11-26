import React, { useCallback, useEffect, useState } from 'react';
import { GAME_ASSETS, INITIAL_PLAYER_STATE } from './game/data';
import {
  applyStageRunSummary,
  claimMissionReward,
  equipInventoryItem,
  getAvailableChestCount,
  getClaimableMissionCount,
  getTotalNotificationCount,
  openTreasureChest,
  unlockOrSelectSkin,
  unlockWorldRealm,
  upgradeEquipmentItem,
  upgradeHeroAttributes,
} from './game/rules';
import type {
  GameSettings,
  PlayerState,
  ScreenId,
  StageRunSummary,
  WorldId,
} from './game/types';
import {
  playChestFanfare,
  playCoinChime,
  playJumpSound,
  playTapSound,
  updateAmbientMusic,
} from './utils/audio';
import { AdventureStageCanvas } from './components/AdventureStageCanvas';
import { AtmosphericCanvas } from './components/AtmosphericCanvas';
import { BottomNavBar } from './components/BottomNavBar';
import { CharacterProfileScreen } from './components/CharacterProfileScreen';
import { MainMenuScreen } from './components/MainMenuScreen';
import { MissionsScreen } from './components/MissionsScreen';
import { RewardsScreen } from './components/RewardsScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { TopHudBar } from './components/TopHudBar';
import { WorldMapScreen } from './components/WorldMapScreen';

const STORAGE_KEY = 'pixel_quest_save_v1';

function loadInitialState(): PlayerState {
  if (typeof window === 'undefined') return INITIAL_PLAYER_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PLAYER_STATE;
    const parsed = JSON.parse(raw) as PlayerState;
    if (parsed && Array.isArray(parsed.worlds) && Array.isArray(parsed.missions)) {
      return parsed;
    }
  } catch {
    // Fallback to deterministic seed state
  }
  return INITIAL_PLAYER_STATE;
}

export default function App() {
  const [player, setPlayer] = useState<PlayerState>(loadInitialState);
  const [screen, setScreen] = useState<ScreenId>('home');
  const [prevScreen, setPrevScreen] = useState<ScreenId>('home');
  const [playingWorldId, setPlayingWorldId] = useState<WorldId | null>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'mystic-forest';
      }
    }
    return null;
  });
  const [transitioning, setTransitioning] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Persist save state
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(player));
    } catch {
      // Ignore storage quota errors
    }
  }, [player]);

  // Ambient music hook
  useEffect(() => {
    updateAmbientMusic(player.settings.musicEnabled, player.settings.musicVolume);
  }, [player.settings.musicEnabled, player.settings.musicVolume]);

  const soundCfg = {
    enabled: player.settings.soundEnabled,
    volume: player.settings.soundVolume,
  };

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(id);
  }, [toast]);

  const navigate = useCallback(
    (next: ScreenId) => {
      playTapSound(soundCfg);
      if (next !== screen) {
        setPrevScreen(screen);
        setScreen(next);
      }
    },
    [screen, soundCfg.enabled, soundCfg.volume]
  );

  const launchWorldStage = useCallback(
    (worldId: WorldId) => {
      playChestFanfare(soundCfg);
      setTransitioning(true);
      window.setTimeout(() => {
        setPlayer((prev) => ({ ...prev, selectedWorldId: worldId }));
        setPlayingWorldId(worldId);
        setTransitioning(false);
      }, 280);
    },
    [soundCfg.enabled, soundCfg.volume]
  );

  const selectedWorld =
    player.worlds.find((w) => w.id === player.selectedWorldId) || player.worlds[0];
  const playingWorld =
    player.worlds.find((w) => w.id === playingWorldId) || selectedWorld;
  const activeSkin =
    player.skins.find((s) => s.id === player.activeSkinId) || player.skins[0];

  const claimableMissions = getClaimableMissionCount(player);
  const availableChests = getAvailableChestCount(player);
  const totalNotifications = getTotalNotificationCount(player);

  return (
    <div className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-[#06100D]">
      {/* Full-bleed desktop atmospheric backdrop so wide screens look cinematic */}
      <div className="pointer-events-none absolute inset-0 hidden sm:block">
        <img
          src={GAME_ASSETS.mysticForestBg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full scale-110 object-cover opacity-30 blur-md"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(13,36,28,0.35) 0%, rgba(5,13,10,0.92) 75%)',
          }}
        />
        <AtmosphericCanvas
          quality={player.settings.graphicsQuality}
          tintColor={selectedWorld.accentColor}
        />
      </div>

      {/* Android 9:16 Portrait Reference Frame (full-bleed on phones, sculpted bezel on desktop) */}
      <main
        className="relative z-10 flex h-dvh w-full flex-col overflow-hidden bg-[#0D241C] sm:h-[min(94dvh,860px)] sm:w-[min(94vw,448px)] sm:rounded-[30px] sm:border-2 sm:border-[#8B651D] sm:shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(212,168,67,0.14)]"
      >
        {/* In-shell atmospheric fireflies & floating leaves */}
        {!playingWorldId && (
          <AtmosphericCanvas
            quality={player.settings.graphicsQuality}
            tintColor={selectedWorld.accentColor}
          />
        )}

        {/* Loading Transition Veil */}
        {transitioning && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#071410]">
            <div className="h-10 w-10 animate-spin rounded-full border-3 border-[#8B651D] border-t-[#2DD4BF]" />
            <p className="mt-3 font-display text-sm font-bold tracking-widest text-[#F5D37A] uppercase">
              Entering Realm...
            </p>
          </div>
        )}

        {/* Action Toast Feedback */}
        {toast && (
          <div
            role="status"
            className="animate-pq-screen-enter pointer-events-none absolute top-16 left-1/2 z-40 -translate-x-1/2 rounded-xl border border-[#F5D37A] bg-[#241710]/95 px-4 py-1.5 text-xs font-bold whitespace-nowrap text-[#F5D37A] shadow-lg"
          >
            {toast}
          </div>
        )}

        {playingWorldId ? (
          <AdventureStageCanvas
            world={playingWorld}
            controlScheme={player.settings.controlScheme}
            onJumpSfx={() => playJumpSound(soundCfg)}
            onCoinSfx={() => playCoinChime(soundCfg)}
            onCompleteStage={(summary: StageRunSummary) => {
              playChestFanfare(soundCfg);
              setPlayer((prev) => applyStageRunSummary(prev, summary));
              setPlayingWorldId(null);
              showToast(
                `+${summary.coinsCollected + summary.gemsCollected * 15} Coins · +${summary.xpEarned} XP`
              );
            }}
            onExit={() => {
              playTapSound(soundCfg);
              setPlayingWorldId(null);
            }}
          />
        ) : (
          <>
            {screen !== 'settings' && (
              <TopHudBar
                heroLevel={player.heroLevel}
                xp={player.xp}
                xpToNext={player.xpToNext}
                coins={player.coins}
                notificationCount={totalNotifications}
                onOpenProfile={() => navigate('profile')}
                onOpenNotifications={() => {
                  if (claimableMissions > 0) navigate('missions');
                  else navigate('rewards');
                }}
                onOpenSettings={() => navigate('settings')}
              />
            )}

            <div className="relative z-10 flex-1 overflow-hidden">
              <div
                key={screen}
                className="animate-pq-screen-enter h-full w-full"
              >
                  {screen === 'home' && (
                    <MainMenuScreen
                      selectedWorld={selectedWorld}
                      activeSkinTint={activeSkin.cloakTint}
                      activeSkinAura={activeSkin.auraColor}
                      claimableMissions={claimableMissions}
                      availableChests={availableChests}
                      language={player.settings.language}
                      onPlay={() => launchWorldStage(selectedWorld.id)}
                      onNavigate={navigate}
                      onHeroTap={() => {
                        playCoinChime(soundCfg);
                        showToast(`${player.heroName} is ready for adventure!`);
                      }}
                    />
                  )}

                  {screen === 'worlds' && (
                    <WorldMapScreen
                      worlds={player.worlds}
                      selectedWorldId={player.selectedWorldId}
                      playerCoins={player.coins}
                      onSelectWorld={(worldId) => {
                        playTapSound(soundCfg);
                        setPlayer((prev) => ({
                          ...prev,
                          selectedWorldId: worldId,
                        }));
                      }}
                      onEnterWorld={(worldId) => launchWorldStage(worldId)}
                      onUnlockWorld={(worldId) => {
                        playChestFanfare(soundCfg);
                        setPlayer((prev) => unlockWorldRealm(prev, worldId));
                        showToast('New Realm Unlocked!');
                      }}
                    />
                  )}

                  {screen === 'missions' && (
                    <MissionsScreen
                      missions={player.missions}
                      onClaimMission={(missionId) => {
                        playCoinChime(soundCfg);
                        setPlayer((prev) => claimMissionReward(prev, missionId));
                        showToast('Mission Reward Claimed!');
                      }}
                      onGoToPlay={() => launchWorldStage(selectedWorld.id)}
                    />
                  )}

                  {screen === 'rewards' && (
                    <RewardsScreen
                      player={player}
                      onOpenChest={(chestId) => {
                        const { nextState, loot } = openTreasureChest(
                          player,
                          chestId,
                          (player.coins % 97) / 100
                        );
                        if (loot) {
                          setPlayer(nextState);
                          playChestFanfare(soundCfg);
                        }
                        return loot;
                      }}
                      onSelectOrUnlockSkin={(skinId) => {
                        playCoinChime(soundCfg);
                        setPlayer((prev) => unlockOrSelectSkin(prev, skinId));
                        showToast('Hero Appearance Updated!');
                      }}
                      onGoToWorlds={() => navigate('worlds')}
                    />
                  )}

                  {screen === 'profile' && (
                    <CharacterProfileScreen
                      player={player}
                      onUpgradeHero={() => {
                        playChestFanfare(soundCfg);
                        setPlayer((prev) => upgradeHeroAttributes(prev));
                        showToast('Hero Attributes Upgraded!');
                      }}
                      onEquipItem={(itemId) => {
                        playTapSound(soundCfg);
                        setPlayer((prev) => equipInventoryItem(prev, itemId));
                        showToast('Equipment Equipped!');
                      }}
                      onUpgradeItem={(itemId) => {
                        playCoinChime(soundCfg);
                        setPlayer((prev) => upgradeEquipmentItem(prev, itemId));
                        showToast('Gear Forged +1!');
                      }}
                      onSelectOrUnlockSkin={(skinId) => {
                        playCoinChime(soundCfg);
                        setPlayer((prev) => unlockOrSelectSkin(prev, skinId));
                        showToast('Skin Updated!');
                      }}
                    />
                  )}

                  {screen === 'settings' && (
                    <SettingsScreen
                      settings={player.settings}
                      onUpdateSettings={(patch: Partial<GameSettings>) => {
                        playTapSound(soundCfg);
                        setPlayer((prev) => ({
                          ...prev,
                          settings: { ...prev.settings, ...patch },
                        }));
                      }}
                      onResetSave={() => {
                        playTapSound(soundCfg);
                        setPlayer(INITIAL_PLAYER_STATE);
                        showToast('Adventure Save Restored');
                      }}
                      onBack={() =>
                        navigate(prevScreen === 'settings' ? 'home' : prevScreen)
                      }
                    />
                  )}
              </div>
            </div>

            <BottomNavBar
              activeScreen={screen}
              missionBadgeCount={claimableMissions}
              rewardBadgeCount={availableChests}
              onNavigate={navigate}
            />
          </>
        )}
      </main>
    </div>
  );
}
