import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_PLAYER_STATE } from './data';
import {
  applyStageRunSummary,
  applyXpGain,
  claimMissionReward,
  computeHeroStats,
  equipInventoryItem,
  getHeroUpgradeCost,
  openTreasureChest,
  unlockOrSelectSkin,
  unlockWorldRealm,
  upgradeHeroAttributes,
} from './rules';

test('computeHeroStats adds equipped item bonuses scaled by item level', () => {
  const stats = computeHeroStats(INITIAL_PLAYER_STATE);
  assert.ok(stats.health > INITIAL_PLAYER_STATE.baseStats.health);
  assert.ok(stats.strength > INITIAL_PLAYER_STATE.baseStats.strength);
  assert.ok(stats.speed > INITIAL_PLAYER_STATE.baseStats.speed);
  assert.ok(stats.defence > INITIAL_PLAYER_STATE.baseStats.defence);
});

test('equipInventoryItem swaps weapon and raises strength', () => {
  const before = computeHeroStats(INITIAL_PLAYER_STATE);
  const updated = equipInventoryItem(INITIAL_PLAYER_STATE, 'eq-blade-ember');
  assert.equal(updated.equipped.weapon, 'eq-blade-ember');
  const after = computeHeroStats(updated);
  assert.ok(after.strength > before.strength);
});

test('applyXpGain levels up hero when crossing xpToNext', () => {
  const gained = applyXpGain(INITIAL_PLAYER_STATE, 700);
  assert.equal(gained.heroLevel, INITIAL_PLAYER_STATE.heroLevel + 1);
  assert.equal(gained.xp, 150);
  assert.ok(gained.xpToNext > INITIAL_PLAYER_STATE.xpToNext);
});

test('claimMissionReward awards coins and marks mission claimed once', () => {
  const readyMission = INITIAL_PLAYER_STATE.missions.find(
    (m) => !m.claimed && m.progress >= m.target
  );
  assert.ok(readyMission);

  const afterFirstClaim = claimMissionReward(INITIAL_PLAYER_STATE, readyMission.id);
  assert.equal(
    afterFirstClaim.coins,
    INITIAL_PLAYER_STATE.coins + readyMission.coinReward
  );
  const claimedEntry = afterFirstClaim.missions.find((m) => m.id === readyMission.id);
  assert.equal(claimedEntry?.claimed, true);

  // Second claim is idempotent
  const afterSecondClaim = claimMissionReward(afterFirstClaim, readyMission.id);
  assert.equal(afterSecondClaim.coins, afterFirstClaim.coins);
});

test('openTreasureChest decrements chest count and awards coins & collectibles', () => {
  const { nextState, loot } = openTreasureChest(INITIAL_PLAYER_STATE, 'chest-mystic', 0.5);
  assert.ok(loot);
  assert.ok(loot.coinsGained >= 180 && loot.coinsGained <= 320);
  assert.equal(nextState.coins, INITIAL_PLAYER_STATE.coins + loot.coinsGained);
  const updatedChest = nextState.chests.find((c) => c.id === 'chest-mystic');
  assert.equal(updatedChest?.count, 1);
});

test('upgradeHeroAttributes spends coins and boosts base stats', () => {
  const cost = getHeroUpgradeCost(INITIAL_PLAYER_STATE.heroLevel);
  const upgraded = upgradeHeroAttributes(INITIAL_PLAYER_STATE);
  assert.equal(upgraded.coins, INITIAL_PLAYER_STATE.coins - cost);
  assert.ok(upgraded.baseStats.strength > INITIAL_PLAYER_STATE.baseStats.strength);
  assert.ok(upgraded.baseStats.health > INITIAL_PLAYER_STATE.baseStats.health);
});

test('unlockOrSelectSkin unlocks locked skin when affordable', () => {
  const unlocked = unlockOrSelectSkin(INITIAL_PLAYER_STATE, 'skin-tidewalker');
  assert.equal(unlocked.activeSkinId, 'skin-tidewalker');
  assert.equal(unlocked.coins, INITIAL_PLAYER_STATE.coins - 450);
});

test('unlockWorldRealm unlocks Frozen Kingdom and awards Glacier badge', () => {
  const unlocked = unlockWorldRealm(INITIAL_PLAYER_STATE, 'frozen-kingdom');
  const frozen = unlocked.worlds.find((w) => w.id === 'frozen-kingdom');
  assert.equal(frozen?.unlocked, true);
  assert.equal(unlocked.coins, INITIAL_PLAYER_STATE.coins - 600);
  const frostBadge = unlocked.badges.find((b) => b.id === 'badge-frost');
  assert.equal(frostBadge?.unlocked, true);
});

test('applyStageRunSummary updates world completion, coins, and mission progress', () => {
  const afterRun = applyStageRunSummary(INITIAL_PLAYER_STATE, {
    worldId: 'fire-kingdom',
    worldTitle: 'Fire Kingdom',
    coinsCollected: 45,
    gemsCollected: 3,
    enemiesDefeated: 2,
    cleared: true,
    xpEarned: 140,
  });

  assert.equal(afterRun.coins, INITIAL_PLAYER_STATE.coins + 45 + 45);
  const fire = afterRun.worlds.find((w) => w.id === 'fire-kingdom');
  assert.equal(fire?.levelsCompleted, 5);
  const enemyMission = afterRun.missions.find((m) => m.id === 'm-daily-enemies');
  assert.equal(enemyMission?.progress, 9);
});
