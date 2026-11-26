import React, { useState } from 'react';
import { ArrowUpCircle, Check, Sparkles } from 'lucide-react';
import { GAME_ASSETS } from '../game/data';
import { computeHeroStats, getHeroUpgradeCost } from '../game/rules';
import type { EquipSlot, EquipmentItem, PlayerState } from '../game/types';
import {
  GoldCoinIcon,
  HeartVitalityIcon,
  PadlockIcon,
  ShieldDefenceIcon,
  SlotGlyph,
  SpeedBootIcon,
  SwordStrengthIcon,
} from './GameIcons';

interface CharacterProfileScreenProps {
  player: PlayerState;
  onUpgradeHero: () => void;
  onEquipItem: (itemId: string) => void;
  onUpgradeItem: (itemId: string) => void;
  onSelectOrUnlockSkin: (skinId: string) => void;
}

const LEFT_SLOTS: Array<{ slot: EquipSlot; label: string }> = [
  { slot: 'weapon', label: 'Weapon' },
  { slot: 'armor', label: 'Armor' },
  { slot: 'helm', label: 'Helm' },
];

const RIGHT_SLOTS: Array<{ slot: EquipSlot; label: string }> = [
  { slot: 'boots', label: 'Boots' },
  { slot: 'amulet', label: 'Amulet' },
  { slot: 'ring', label: 'Ring' },
];

const RARITY_STYLES: Record<EquipmentItem['rarity'], { border: string; label: string }> = {
  Common: { border: 'border-[#A8A29E]', label: 'text-[#D6D3D1]' },
  Rare: { border: 'border-[#38BDF8]', label: 'text-[#7DD3FC]' },
  Epic: { border: 'border-[#A78BFA]', label: 'text-[#C4B5FD]' },
  Mythic: { border: 'border-[#F5D37A]', label: 'text-[#F5D37A]' },
};

export function CharacterProfileScreen({
  player,
  onUpgradeHero,
  onEquipItem,
  onUpgradeItem,
  onSelectOrUnlockSkin,
}: CharacterProfileScreenProps) {
  const [portraitError, setPortraitError] = useState(false);
  const [selectedBagItemId, setSelectedBagItemId] = useState<string>(
    player.inventory[0]?.id ?? ''
  );

  const stats = computeHeroStats(player);
  const upgradeCost = getHeroUpgradeCost(player.heroLevel);
  const canUpgradeHero = player.coins >= upgradeCost;
  const activeSkin =
    player.skins.find((s) => s.id === player.activeSkinId) || player.skins[0];

  const xpPct = Math.min(
    100,
    Math.max(4, Math.round((player.xp / Math.max(1, player.xpToNext)) * 100))
  );

  const selectedItem =
    player.inventory.find((i) => i.id === selectedBagItemId) || player.inventory[0];
  const isSelectedEquipped =
    selectedItem && player.equipped[selectedItem.slot] === selectedItem.id;

  const renderSlotButton = (slot: EquipSlot, label: string) => {
    const equippedId = player.equipped[slot];
    const item = player.inventory.find((i) => i.id === equippedId);
    const rarity = item ? RARITY_STYLES[item.rarity] : RARITY_STYLES.Common;
    const activeInspect = item && item.id === selectedItem?.id;

    return (
      <button
        key={slot}
        type="button"
        onClick={() => item && setSelectedBagItemId(item.id)}
        aria-label={`${label}: ${item ? `${item.name} level ${item.level}` : 'Empty'}`}
        className={`flex min-h-[54px] w-full flex-col items-center justify-center rounded-xl border-2 bg-[#1B120C]/92 px-1 py-1 text-center transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
          rarity.border
        } ${activeInspect ? 'ring-2 ring-[#2DD4BF]' : ''}`}
      >
        <SlotGlyph slot={slot} className="h-5 w-5" />
        <span className="mt-0.5 max-w-full truncate text-[9px] font-bold text-[#F5ECD7]">
          {item ? `Lv.${item.level}` : label}
        </span>
      </button>
    );
  };

  return (
    <section
      aria-label="Character Profile and Equipment"
      className="pq-scroll block h-full w-full space-y-3 overflow-y-auto px-3 pt-2 pb-5"
    >
      {/* Identity & XP Banner */}
      <div className="pq-forest-panel rounded-2xl p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h1 className="truncate font-display text-lg font-extrabold text-[#F5D37A]">
              {player.heroName}
            </h1>
            <p className="text-xs font-medium text-[#99F6E4]">
              {activeSkin.name} · {activeSkin.title}
            </p>
          </div>
          <button
            type="button"
            disabled={!canUpgradeHero}
            onClick={onUpgradeHero}
            className={`flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 font-display text-xs font-extrabold uppercase transition-all focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
              canUpgradeHero
                ? 'pq-gold-button'
                : 'cursor-not-allowed border border-[#57534E] bg-[#1C1917] text-[#A8A29E] opacity-75'
            }`}
          >
            <ArrowUpCircle className="h-4 w-4" />
            <span>Upgrade</span>
            <span className="tabular-nums">({upgradeCost})</span>
          </button>
        </div>

        {/* XP Progress */}
        <div className="mt-2.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#E5D5B5]">
            <span className="tabular-nums">Level {player.heroLevel}</span>
            <span className="tabular-nums text-[#99F6E4]">
              {player.xp.toLocaleString()} / {player.xpToNext.toLocaleString()} XP
            </span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#081410] ring-1 ring-[#8B651D]/70">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#14B8A6] to-[#F5D37A] transition-all duration-300"
              style={{ width: `${xpPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Center Hero Showcase + Flanking Equipment Slots */}
      <div className="grid grid-cols-[68px_1fr_68px] items-center gap-2">
        <div className="flex flex-col gap-2">
          {LEFT_SLOTS.map((entry) => renderSlotButton(entry.slot, entry.label))}
        </div>

        <div className="relative flex h-[206px] items-center justify-center overflow-hidden rounded-2xl border-2 border-[#D4A843]/85 bg-[#0B1E17] shadow-[0_10px_24px_rgba(0,0,0,0.6)]">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background: `radial-gradient(circle at 50% 42%, ${activeSkin.auraColor}55 0%, transparent 72%)`,
            }}
          />
          {!portraitError ? (
            <img
              src={GAME_ASSETS.heroPortrait}
              alt={`${player.heroName} wearing ${activeSkin.name}`}
              referrerPolicy="no-referrer"
              onError={() => setPortraitError(true)}
              className="h-full w-full object-cover object-top"
              style={{
                filter:
                  activeSkin.cloakTint === 'none' ? undefined : activeSkin.cloakTint,
              }}
            />
          ) : (
            <div className="text-sm font-semibold text-[#F5D37A]">Hero Artwork</div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          {RIGHT_SLOTS.map((entry) => renderSlotButton(entry.slot, entry.label))}
        </div>
      </div>

      {/* Core Hero Attributes (Health, Strength, Speed, Defence) */}
      <div className="pq-wood-panel grid grid-cols-2 gap-2.5 rounded-2xl p-3">
        <div className="flex items-center gap-2 rounded-xl bg-[#18100B]/85 px-2.5 py-2">
          <HeartVitalityIcon className="h-5 w-5 shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-medium text-[#CBBBA0]">Health</div>
            <div className="font-display text-sm font-extrabold text-[#FDF7E7] tabular-nums">
              {stats.health}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-[#18100B]/85 px-2.5 py-2">
          <SwordStrengthIcon className="h-5 w-5 shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-medium text-[#CBBBA0]">Strength</div>
            <div className="font-display text-sm font-extrabold text-[#FDF7E7] tabular-nums">
              {stats.strength}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-[#18100B]/85 px-2.5 py-2">
          <SpeedBootIcon className="h-5 w-5 shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-medium text-[#CBBBA0]">Speed</div>
            <div className="font-display text-sm font-extrabold text-[#FDF7E7] tabular-nums">
              {stats.speed}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-[#18100B]/85 px-2.5 py-2">
          <ShieldDefenceIcon className="h-5 w-5 shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-medium text-[#CBBBA0]">Defence</div>
            <div className="font-display text-sm font-extrabold text-[#FDF7E7] tabular-nums">
              {stats.defence}
            </div>
          </div>
        </div>
      </div>

      {/* Character Skins Selector */}
      <div className="pq-forest-panel rounded-2xl p-3">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-[#F5D37A]">
            Character Skins
          </h2>
          <span className="text-[11px] text-[#99F6E4]">{activeSkin.bonusLabel}</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {player.skins.map((skin) => {
            const isSelected = skin.id === player.activeSkinId;
            const affordable = player.coins >= skin.unlockCostCoins;

            return (
              <button
                key={skin.id}
                type="button"
                disabled={!skin.unlocked && !affordable}
                onClick={() => onSelectOrUnlockSkin(skin.id)}
                className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
                  isSelected
                    ? 'border-[#F5D37A] bg-[#1E4D3B]'
                    : skin.unlocked
                    ? 'border-[#8B651D]/70 bg-[#112A20] hover:border-[#D4A843]'
                    : affordable
                    ? 'border-[#2DD4BF]/60 bg-[#1B130E] hover:border-[#F5D37A]'
                    : 'cursor-not-allowed border-[#44403C] bg-[#161412] opacity-65'
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-[#FDF7E7]">
                    {skin.name}
                  </div>
                  <div className="truncate text-[10px] text-[#CBBBA0]">
                    {skin.unlocked
                      ? isSelected
                        ? 'Equipped'
                        : 'Unlocked'
                      : `${skin.unlockCostCoins} Coins`}
                  </div>
                </div>
                {isSelected ? (
                  <Check className="h-4 w-4 shrink-0 text-[#2DD4BF]" />
                ) : !skin.unlocked ? (
                  <PadlockIcon className="h-4 w-4 shrink-0" />
                ) : (
                  <Sparkles className="h-4 w-4 shrink-0 text-[#F5D37A]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Equipment Bag & Gear Upgrade Inspector */}
      <div className="pq-wood-panel rounded-2xl p-3">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-[#F5D37A]">
            Equipment Inventory
          </h2>
          <span className="text-[11px] text-[#CBBBA0] tabular-nums">
            {player.inventory.length} Items
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {player.inventory.map((item) => {
            const isEquipped = player.equipped[item.slot] === item.id;
            const isSelected = selectedItem?.id === item.id;
            const rarity = RARITY_STYLES[item.rarity];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedBagItemId(item.id)}
                aria-label={`${item.name}, ${item.rarity}, level ${item.level}`}
                className={`relative flex min-h-[58px] flex-col items-center justify-center rounded-xl border-2 bg-[#160F0A] p-1.5 transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
                  rarity.border
                } ${isSelected ? 'ring-2 ring-[#2DD4BF]' : ''}`}
              >
                <SlotGlyph slot={item.slot} className="h-5 w-5" />
                <span className="mt-1 text-[10px] font-bold text-[#F5ECD7] tabular-nums">
                  Lv.{item.level}
                </span>
                {isEquipped && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#14B8A6] text-[#042F2E]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Gear Action Bar */}
        {selectedItem && (
          <div className="mt-3 rounded-xl border border-[#8B651D]/70 bg-[#18100B] p-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="truncate font-display text-sm font-bold text-[#FDF7E7]">
                    {selectedItem.name}
                  </span>
                  <span className={`text-[11px] font-bold ${RARITY_STYLES[selectedItem.rarity].label}`}>
                    · {selectedItem.rarity}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#CBBBA0]">
                  {selectedItem.description}
                </p>
              </div>
            </div>

            <div className="mt-2.5 flex items-center gap-2">
              <button
                type="button"
                disabled={isSelectedEquipped}
                onClick={() => onEquipItem(selectedItem.id)}
                className={`flex min-h-[42px] flex-1 items-center justify-center rounded-xl px-3 py-1.5 text-xs font-bold uppercase transition-all focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
                  isSelectedEquipped
                    ? 'cursor-default border border-[#14B8A6]/60 bg-[#134E4A]/50 text-[#99F6E4]'
                    : 'pq-emerald-button hover:brightness-110'
                }`}
              >
                {isSelectedEquipped ? 'Equipped' : 'Equip Gear'}
              </button>

              <button
                type="button"
                disabled={player.coins < selectedItem.upgradeCost}
                onClick={() => onUpgradeItem(selectedItem.id)}
                className={`flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold uppercase transition-all focus-visible:outline-2 focus-visible:outline-[#2DD4BF] ${
                  player.coins >= selectedItem.upgradeCost
                    ? 'pq-gold-button'
                    : 'cursor-not-allowed border border-[#44403C] bg-[#1C1917] text-[#A8A29E] opacity-70'
                }`}
              >
                <span>Forge +1</span>
                <span className="tabular-nums">({selectedItem.upgradeCost})</span>
                <GoldCoinIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
