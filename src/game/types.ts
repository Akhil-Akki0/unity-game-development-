export type ScreenId =
  | 'home'
  | 'worlds'
  | 'missions'
  | 'rewards'
  | 'profile'
  | 'settings';

export type WorldId =
  | 'mystic-forest'
  | 'fire-kingdom'
  | 'ocean-world'
  | 'frozen-kingdom'
  | 'shadow-castle';

export type DifficultyTier = 'Easy' | 'Medium' | 'Hard' | 'Nightmare';

export interface WorldRealm {
  id: WorldId;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  difficulty: DifficultyTier;
  difficultyStars: 1 | 2 | 3 | 4 | 5;
  completion: number; // 0-100
  levelsCompleted: number;
  totalLevels: number;
  unlocked: boolean;
  unlockCostCoins: number;
  requiredLevel: number;
  mapPosition: { x: number; y: number }; // percentage on illustrated map
  accentColor: string;
  secondaryColor: string;
  stages: string[];
}

export type MissionCategory = 'daily' | 'weekly' | 'achievement';

export interface MissionItem {
  id: string;
  category: MissionCategory;
  title: string;
  description: string;
  progress: number;
  target: number;
  coinReward: number;
  xpReward: number;
  claimed: boolean;
  metricKey: 'enemies' | 'treasures' | 'levels' | 'secrets' | 'bosses';
}

export type EquipSlot = 'weapon' | 'armor' | 'helm' | 'boots' | 'amulet' | 'ring';
export type ItemRarity = 'Common' | 'Rare' | 'Epic' | 'Mythic';

export interface HeroStats {
  health: number;
  strength: number;
  speed: number;
  defence: number;
}

export interface EquipmentItem {
  id: string;
  name: string;
  slot: EquipSlot;
  rarity: ItemRarity;
  level: number;
  upgradeCost: number;
  bonuses: Partial<HeroStats>;
  description: string;
}

export interface CharacterSkin {
  id: string;
  name: string;
  title: string;
  unlocked: boolean;
  unlockCostCoins: number;
  auraColor: string;
  cloakTint: string;
  bonusLabel: string;
}

export type ChestTier = 'Wooden' | 'Mystic' | 'Royal';

export interface TreasureChest {
  id: string;
  name: string;
  tier: ChestTier;
  count: number;
  minCoins: number;
  maxCoins: number;
  description: string;
}

export type RewardCategory = 'all' | 'chests' | 'collectibles' | 'skins' | 'badges';

export interface CollectibleItem {
  id: string;
  name: string;
  realm: string;
  rarity: ItemRarity;
  quantity: number;
  description: string;
}

export interface AchievementBadge {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  tier: 'Bronze' | 'Silver' | 'Gold';
}

export type GraphicsQuality = 'Low' | 'Medium' | 'High' | 'Ultra';
export type AppLanguage = 'English' | 'Español' | 'Français' | 'Deutsch' | '日本語';
export type ControlScheme = 'Touch Buttons' | 'Swipe & Tap' | 'Left-Handed';

export interface GameSettings {
  soundEnabled: boolean;
  soundVolume: number; // 0-100
  musicEnabled: boolean;
  musicVolume: number; // 0-100
  graphicsQuality: GraphicsQuality;
  language: AppLanguage;
  controlScheme: ControlScheme;
  hapticsEnabled: boolean;
  cloudSyncEnabled: boolean;
}

export interface PlayerState {
  heroName: string;
  heroLevel: number;
  xp: number;
  xpToNext: number;
  coins: number;
  baseStats: HeroStats;
  selectedWorldId: WorldId;
  activeSkinId: string;
  equipped: Partial<Record<EquipSlot, string>>;
  inventory: EquipmentItem[];
  worlds: WorldRealm[];
  missions: MissionItem[];
  chests: TreasureChest[];
  collectibles: CollectibleItem[];
  skins: CharacterSkin[];
  badges: AchievementBadge[];
  settings: GameSettings;
}

export interface ChestLootResult {
  chestName: string;
  coinsGained: number;
  collectibleName: string;
  xpGained: number;
}

export interface StageRunSummary {
  worldId: WorldId;
  worldTitle: string;
  coinsCollected: number;
  gemsCollected: number;
  enemiesDefeated: number;
  cleared: boolean;
  xpEarned: number;
}
