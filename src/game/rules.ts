import type {
  ChestLootResult,
  HeroStats,
  PlayerState,
  StageRunSummary,
  WorldId,
} from './types';

export function computeHeroStats(state: PlayerState): HeroStats {
  const stats: HeroStats = { ...state.baseStats };

  for (const itemId of Object.values(state.equipped)) {
    if (!itemId) continue;
    const item = state.inventory.find((entry) => entry.id === itemId);
    if (!item) continue;
    const levelScale = 1 + (item.level - 1) * 0.12;
    if (item.bonuses.health) {
      stats.health += Math.round(item.bonuses.health * levelScale);
    }
    if (item.bonuses.strength) {
      stats.strength += Math.round(item.bonuses.strength * levelScale);
    }
    if (item.bonuses.speed) {
      stats.speed += Math.round(item.bonuses.speed * levelScale);
    }
    if (item.bonuses.defence) {
      stats.defence += Math.round(item.bonuses.defence * levelScale);
    }
  }

  return stats;
}

export function getClaimableMissionCount(state: PlayerState): number {
  return state.missions.filter((m) => !m.claimed && m.progress >= m.target).length;
}

export function getAvailableChestCount(state: PlayerState): number {
  return state.chests.reduce((sum, chest) => sum + chest.count, 0);
}

export function getTotalNotificationCount(state: PlayerState): number {
  return getClaimableMissionCount(state) + getAvailableChestCount(state);
}

export function applyXpGain(
  state: PlayerState,
  xpGain: number
): Pick<PlayerState, 'heroLevel' | 'xp' | 'xpToNext' | 'baseStats'> {
  let level = state.heroLevel;
  let xp = state.xp + Math.max(0, Math.round(xpGain));
  let xpToNext = state.xpToNext;
  const baseStats = { ...state.baseStats };

  while (xp >= xpToNext) {
    xp -= xpToNext;
    level += 1;
    xpToNext = Math.round(xpToNext * 1.18);
    baseStats.health += 24;
    baseStats.strength += 4;
    baseStats.speed += 2;
    baseStats.defence += 3;
  }

  return { heroLevel: level, xp, xpToNext, baseStats };
}

export function claimMissionReward(state: PlayerState, missionId: string): PlayerState {
  const target = state.missions.find((m) => m.id === missionId);
  if (!target || target.claimed || target.progress < target.target) {
    return state;
  }

  const nextProgression = applyXpGain(state, target.xpReward);

  return {
    ...state,
    ...nextProgression,
    coins: state.coins + target.coinReward,
    missions: state.missions.map((m) =>
      m.id === missionId ? { ...m, claimed: true } : m
    ),
  };
}

export function equipInventoryItem(state: PlayerState, itemId: string): PlayerState {
  const item = state.inventory.find((entry) => entry.id === itemId);
  if (!item) return state;

  return {
    ...state,
    equipped: {
      ...state.equipped,
      [item.slot]: item.id,
    },
  };
}

export function getHeroUpgradeCost(heroLevel: number): number {
  return 180 + heroLevel * 35;
}

export function upgradeHeroAttributes(state: PlayerState): PlayerState {
  const cost = getHeroUpgradeCost(state.heroLevel);
  if (state.coins < cost) return state;

  const nextProgression = applyXpGain(state, Math.round(state.xpToNext * 0.45));

  return {
    ...state,
    ...nextProgression,
    coins: state.coins - cost,
    baseStats: {
      health: nextProgression.baseStats.health + 18,
      strength: nextProgression.baseStats.strength + 5,
      speed: nextProgression.baseStats.speed + 3,
      defence: nextProgression.baseStats.defence + 4,
    },
  };
}

export function upgradeEquipmentItem(state: PlayerState, itemId: string): PlayerState {
  const item = state.inventory.find((entry) => entry.id === itemId);
  if (!item || state.coins < item.upgradeCost) return state;

  return {
    ...state,
    coins: state.coins - item.upgradeCost,
    inventory: state.inventory.map((entry) =>
      entry.id === itemId
        ? {
            ...entry,
            level: entry.level + 1,
            upgradeCost: Math.round(entry.upgradeCost * 1.32),
          }
        : entry
    ),
  };
}

export function openTreasureChest(
  state: PlayerState,
  chestId: string,
  seedRoll = 0.5
): { nextState: PlayerState; loot: ChestLootResult | null } {
  const chest = state.chests.find((c) => c.id === chestId);
  if (!chest || chest.count <= 0) {
    return { nextState: state, loot: null };
  }

  const clampedRoll = Math.min(0.999, Math.max(0, seedRoll));
  const coinsGained = Math.round(
    chest.minCoins + (chest.maxCoins - chest.minCoins) * clampedRoll
  );
  const xpGained = chest.tier === 'Royal' ? 240 : chest.tier === 'Mystic' ? 140 : 80;

  const collectibleIndex =
    state.collectibles.length > 0
      ? Math.floor(clampedRoll * state.collectibles.length)
      : 0;
  const chosenCollectible = state.collectibles[collectibleIndex];

  const nextProgression = applyXpGain(state, xpGained);

  const nextState: PlayerState = {
    ...state,
    ...nextProgression,
    coins: state.coins + coinsGained,
    chests: state.chests.map((c) =>
      c.id === chestId ? { ...c, count: c.count - 1 } : c
    ),
    collectibles: state.collectibles.map((col, idx) =>
      idx === collectibleIndex ? { ...col, quantity: col.quantity + 1 } : col
    ),
  };

  return {
    nextState,
    loot: {
      chestName: chest.name,
      coinsGained,
      collectibleName: chosenCollectible ? chosenCollectible.name : 'Wisp Shard',
      xpGained,
    },
  };
}

export function unlockOrSelectSkin(state: PlayerState, skinId: string): PlayerState {
  const skin = state.skins.find((s) => s.id === skinId);
  if (!skin) return state;

  if (skin.unlocked) {
    return { ...state, activeSkinId: skin.id };
  }

  if (state.coins < skin.unlockCostCoins) {
    return state;
  }

  return {
    ...state,
    coins: state.coins - skin.unlockCostCoins,
    activeSkinId: skin.id,
    skins: state.skins.map((s) =>
      s.id === skinId ? { ...s, unlocked: true } : s
    ),
  };
}

export function unlockWorldRealm(state: PlayerState, worldId: WorldId): PlayerState {
  const world = state.worlds.find((w) => w.id === worldId);
  if (!world || world.unlocked) return state;
  if (state.coins < world.unlockCostCoins) return state;

  const nextBadges =
    worldId === 'frozen-kingdom'
      ? state.badges.map((b) =>
          b.id === 'badge-frost' ? { ...b, unlocked: true } : b
        )
      : state.badges;

  return {
    ...state,
    coins: state.coins - world.unlockCostCoins,
    selectedWorldId: worldId,
    worlds: state.worlds.map((w) =>
      w.id === worldId ? { ...w, unlocked: true } : w
    ),
    badges: nextBadges,
  };
}

export function applyStageRunSummary(
  state: PlayerState,
  summary: StageRunSummary
): PlayerState {
  const treasureGain = summary.coinsCollected + summary.gemsCollected;
  const nextProgression = applyXpGain(state, summary.xpEarned);

  const nextWorlds = state.worlds.map((w) => {
    if (w.id !== summary.worldId) return w;
    const nextLevels = summary.cleared
      ? Math.min(w.totalLevels, w.levelsCompleted + 1)
      : w.levelsCompleted;
    const nextCompletion = Math.min(
      100,
      Math.max(w.completion, Math.round((nextLevels / w.totalLevels) * 100))
    );
    return {
      ...w,
      levelsCompleted: nextLevels,
      completion: nextCompletion,
    };
  });

  const nextMissions = state.missions.map((m) => {
    if (m.claimed) return m;
    let delta = 0;
    if (m.metricKey === 'treasures') delta = treasureGain;
    if (m.metricKey === 'enemies') delta = summary.enemiesDefeated;
    if (m.metricKey === 'levels' && summary.cleared) delta = 1;
    if (delta === 0) return m;
    return {
      ...m,
      progress: Math.min(m.target, m.progress + delta),
    };
  });

  return {
    ...state,
    ...nextProgression,
    coins: state.coins + summary.coinsCollected + summary.gemsCollected * 15,
    worlds: nextWorlds,
    missions: nextMissions,
  };
}
