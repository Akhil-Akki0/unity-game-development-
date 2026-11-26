import React, { useState } from 'react';
import { Award, Check, Sparkles, X } from 'lucide-react';
import { GAME_ASSETS } from '../game/data';
import type {
  ChestLootResult,
  PlayerState,
  RewardCategory,
} from '../game/types';
import {
  ChestIcon,
  GoldCoinIcon,
  PadlockIcon,
  TurquoiseCrystalIcon,
} from './GameIcons';

interface RewardsScreenProps {
  player: PlayerState;
  onOpenChest: (chestId: string) => ChestLootResult | null;
  onSelectOrUnlockSkin: (skinId: string) => void;
  onGoToWorlds: () => void;
}

const CATEGORIES: Array<{ id: RewardCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'chests', label: 'Chests' },
  { id: 'collectibles', label: 'Relics' },
  { id: 'skins', label: 'Skins' },
  { id: 'badges', label: 'Badges' },
];

export function RewardsScreen({
  player,
  onOpenChest,
  onSelectOrUnlockSkin,
  onGoToWorlds,
}: RewardsScreenProps) {
  const [category, setCategory] = useState<RewardCategory>('all');
  const [chestError, setChestError] = useState(false);
  const [lootModal, setLootModal] = useState<ChestLootResult | null>(null);

  const nextAvailableChest = player.chests.find((c) => c.count > 0);
  const totalChests = player.chests.reduce((acc, c) => acc + c.count, 0);

  const handleOpenChest = (chestId: string) => {
    const result = onOpenChest(chestId);
    if (result) {
      setLootModal(result);
    }
  };

  return (
    <section
      aria-label="Rewards and Inventory"
      className="pq-scroll relative block h-full w-full space-y-3 overflow-y-auto px-3 pt-2 pb-5"
    >
      {/* Featured Treasure Chest Spotlight (Reference Panel 5) */}
      <div className="pq-wood-panel relative overflow-hidden rounded-2xl p-3">
        <div className="flex items-center gap-3">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl border-2 border-[#D4A843] bg-[#140D08] shadow-inner">
            {!chestError ? (
              <img
                src={GAME_ASSETS.treasureChest}
                alt="Ornate golden fantasy treasure chest overflowing with coins and gems"
                referrerPolicy="no-referrer"
                onError={() => setChestError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <ChestIcon className="h-10 w-10" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h1 className="font-display text-base font-extrabold text-[#F5D37A]">
                Treasure Vault
              </h1>
              <span className="text-xs font-bold text-[#99F6E4] tabular-nums">
                {totalChests} Chests
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#E5D5B5]">
              {nextAvailableChest
                ? `Ready to open: ${nextAvailableChest.name}`
                : 'Explore realms and complete missions to earn new treasure chests.'}
            </p>

            <div className="mt-2.5">
              {nextAvailableChest ? (
                <button
                  type="button"
                  onClick={() => handleOpenChest(nextAvailableChest.id)}
                  className="pq-gold-button flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-1.5 font-display text-xs font-extrabold tracking-wider uppercase focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Claim Reward</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onGoToWorlds}
                  className="pq-emerald-button flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-1.5 font-display text-xs font-bold tracking-wide uppercase focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
                >
                  <span>Explore Realms</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* In-Game Coin Treasury (explicitly virtual currency only) */}
      <div className="pq-forest-panel flex items-center justify-between rounded-2xl px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">
          <GoldCoinIcon className="h-7 w-7 shrink-0" />
          <div>
            <div className="text-xs font-bold text-[#F5ECD7]">In-Game Gold Coins</div>
            <div className="text-[11px] text-[#CBBBA0]">
              Used for gear upgrades, skins & realm unlocks
            </div>
          </div>
        </div>
        <span className="font-display text-lg font-extrabold text-[#F5D37A] tabular-nums">
          {player.coins.toLocaleString()}
        </span>
      </div>

      {/* Inventory Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Reward categories"
        className="grid grid-cols-5 gap-1 rounded-xl border border-[#8B651D]/70 bg-[#1A110B] p-1"
      >
        {CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(cat.id)}
              className={`min-h-[38px] rounded-lg px-1 py-1 text-[11px] font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
                active
                  ? 'bg-[#1E4D3B] text-[#F5D37A] ring-1 ring-[#D4A843]'
                  : 'text-[#CBBBA0] hover:text-[#FDF7E7]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Chests Section */}
      {(category === 'all' || category === 'chests') && (
        <div className="flex flex-col gap-2">
          <h2 className="px-1 font-display text-xs font-bold tracking-wider text-[#F5D37A] uppercase">
            Treasure Chests
          </h2>
          <div className="grid grid-cols-1 gap-2">
            {player.chests.map((chest) => (
              <div
                key={chest.id}
                className="pq-wood-panel flex items-center justify-between gap-3 rounded-xl px-3 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4A843]/70 bg-[#18100B]">
                    <ChestIcon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-xs font-bold text-[#FDF7E7]">
                        {chest.name}
                      </span>
                      <span className="text-[11px] font-bold text-[#F5D37A] tabular-nums">
                        ×{chest.count}
                      </span>
                    </div>
                    <p className="truncate text-[11px] text-[#CBBBA0]">
                      {chest.minCoins}–{chest.maxCoins} Coins · Relic Shard
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={chest.count <= 0}
                  onClick={() => handleOpenChest(chest.id)}
                  className={`min-h-[40px] shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold uppercase focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
                    chest.count > 0
                      ? 'pq-gold-button'
                      : 'cursor-not-allowed border border-[#44403C] bg-[#1C1917] text-[#A8A29E] opacity-65'
                  }`}
                >
                  Open
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Collectible Items */}
      {(category === 'all' || category === 'collectibles') && (
        <div className="flex flex-col gap-2">
          <h2 className="px-1 font-display text-xs font-bold tracking-wider text-[#F5D37A] uppercase">
            Collectible Relics
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {player.collectibles.map((item) => (
              <div
                key={item.id}
                className="pq-forest-panel flex flex-col justify-between rounded-xl p-2.5"
              >
                <div className="flex items-start justify-between gap-1.5">
                  <TurquoiseCrystalIcon className="h-5 w-5 shrink-0" />
                  <span className="text-xs font-bold text-[#99F6E4] tabular-nums">
                    ×{item.quantity}
                  </span>
                </div>
                <div className="mt-1.5">
                  <div className="truncate text-xs font-bold text-[#FDF7E7]">
                    {item.name}
                  </div>
                  <div className="text-[10px] text-[#CBBBA0]">
                    {item.realm} · {item.rarity}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Character Skins */}
      {(category === 'all' || category === 'skins') && (
        <div className="flex flex-col gap-2">
          <h2 className="px-1 font-display text-xs font-bold tracking-wider text-[#F5D37A] uppercase">
            Character Skins
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {player.skins.map((skin) => {
              const isEquipped = player.activeSkinId === skin.id;
              const canUnlock = player.coins >= skin.unlockCostCoins;

              return (
                <button
                  key={skin.id}
                  type="button"
                  disabled={!skin.unlocked && !canUnlock}
                  onClick={() => onSelectOrUnlockSkin(skin.id)}
                  className={`flex min-h-[54px] flex-col justify-between rounded-xl border p-2.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
                    isEquipped
                      ? 'border-[#F5D37A] bg-[#1E4D3B]'
                      : skin.unlocked
                      ? 'border-[#8B651D]/75 bg-[#122D23]'
                      : 'border-[#57534E] bg-[#1B130E]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate text-xs font-bold text-[#FDF7E7]">
                      {skin.name}
                    </span>
                    {isEquipped ? (
                      <Check className="h-4 w-4 shrink-0 text-[#2DD4BF]" />
                    ) : !skin.unlocked ? (
                      <PadlockIcon className="h-4 w-4 shrink-0" />
                    ) : null}
                  </div>
                  <span className="mt-1 text-[10px] font-medium text-[#CBBBA0]">
                    {skin.unlocked
                      ? isEquipped
                        ? 'Active Skin'
                        : 'Tap to Equip'
                      : `Unlock · ${skin.unlockCostCoins} Coins`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Achievement Badges */}
      {(category === 'all' || category === 'badges') && (
        <div className="flex flex-col gap-2">
          <h2 className="px-1 font-display text-xs font-bold tracking-wider text-[#F5D37A] uppercase">
            Achievement Badges
          </h2>
          <div className="flex flex-col gap-2">
            {player.badges.map((badge) => (
              <div
                key={badge.id}
                className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${
                  badge.unlocked
                    ? 'border-[#D4A843]/75 bg-[#16362A]'
                    : 'border-[#44403C] bg-[#141311] opacity-75'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                    badge.unlocked
                      ? 'border-[#F5D37A] bg-[#2B1D14] text-[#F5D37A]'
                      : 'border-[#57534E] bg-[#1C1917] text-[#78716C]'
                  }`}
                >
                  <Award className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-bold text-[#FDF7E7]">
                      {badge.name}
                    </span>
                    <span className="text-[10px] font-bold text-[#F5D37A]">
                      {badge.tier}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#CBBBA0]">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Chest Loot Reveal Modal */}
      {lootModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Treasure Chest Reward"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-5"
        >
          <div className="pq-wood-panel relative w-full max-w-[330px] rounded-2xl p-5 text-center">
            <button
              type="button"
              onClick={() => setLootModal(null)}
              aria-label="Close reward popup"
              className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg border border-[#8B651D]/70 bg-[#18100B] text-[#E5D5B5] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#F5D37A] bg-[#15382B] shadow-[0_0_24px_rgba(245,211,122,0.4)]">
              <ChestIcon className="h-10 w-10" />
            </div>

            <h3 className="mt-3 font-display text-lg font-extrabold text-[#F5D37A]">
              {lootModal.chestName}
            </h3>
            <p className="mt-1 text-xs text-[#E5D5B5]">
              Ancient treasures added to your vault!
            </p>

            <div className="mt-4 flex flex-col gap-2 rounded-xl border border-[#8B651D]/60 bg-[#160F0A] p-3 text-left">
              <div className="flex items-center justify-between text-sm font-bold">
                <span className="flex items-center gap-2 text-[#F5ECD7]">
                  <GoldCoinIcon className="h-4.5 w-4.5" />
                  Gold Coins
                </span>
                <span className="text-[#F5D37A] tabular-nums">
                  +{lootModal.coinsGained}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm font-bold">
                <span className="flex items-center gap-2 text-[#F5ECD7]">
                  <TurquoiseCrystalIcon className="h-4.5 w-4.5" />
                  {lootModal.collectibleName}
                </span>
                <span className="text-[#99F6E4] tabular-nums">+1</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#CBBBA0]">
                <span>Hero Experience</span>
                <span className="tabular-nums">+{lootModal.xpGained} XP</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLootModal(null)}
              className="pq-gold-button mt-4 min-h-[44px] w-full rounded-xl font-display text-sm font-extrabold uppercase"
            >
              Collect
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
