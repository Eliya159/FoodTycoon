export type GameScreenState = 'title' | 'playing';

export type ShopTab = 'robots' | 'recipes' | 'pets_style' | 'decor';

export type WorldId = 'pizza' | 'burger' | 'sushi' | 'icecream' | 'bakery';

export type RobotId =
  // Pizza World (8 robots)
  | 'dough_bot'
  | 'sauce_bot'
  | 'turbo_oven'
  | 'delivery_drone'
  | 'holo_chef'
  | 'rocket_courier'
  | 'quantum_factory'
  | 'galactic_mega_chef'
  // Burger World (5 robots)
  | 'patty_flipper'
  | 'fries_bot'
  | 'laser_grill'
  | 'shake_mixer'
  | 'mega_burger_bot'
  // Sushi World (5 robots)
  | 'rice_bot'
  | 'ninja_slicer'
  | 'conveyor_turbo'
  | 'salmon_chef'
  | 'dragon_sushi_master'
  // Ice Cream World (5 robots)
  | 'scoop_bot'
  | 'waffle_bot'
  | 'rainbow_freezer'
  | 'sprinkle_drone'
  | 'frost_wizard_bot'
  // Bakery World (5 robots)
  | 'frosting_bot'
  | 'piping_bot'
  | 'cupcake_oven'
  | 'confetti_baker'
  | 'royal_patissier_bot';

export type RecipeId =
  // Pizza World (10 recipes)
  | 'margherita'
  | 'corn_olives'
  | 'rainbow'
  | 'choco_marshmallow'
  | 'meteor_spicy'
  | 'golden_legend'
  | 'unicorn_sparkle'
  | 'fire_dragon'
  | 'bubble_galaxy'
  | 'cosmic_diamond'
  // Burger World (5 recipes)
  | 'classic_cheese_burger'
  | 'double_crispy_burger'
  | 'volcano_burger'
  | 'tropical_rainbow_burger'
  | 'golden_mega_burger'
  // Sushi World (5 recipes)
  | 'maki_avocado'
  | 'glowing_salmon_nigiri'
  | 'rainbow_tokyo_roll'
  | 'neon_dragon_roll'
  | 'diamond_emperor_platter'
  // Ice Cream World (5 recipes)
  | 'vanilla_berry_cone'
  | 'cotton_cloud_gelato'
  | 'choco_banana_sundae'
  | 'unicorn_rainbow_cone'
  | 'cosmic_star_parfait'
  // Bakery World (5 recipes)
  | 'pink_classic_donut'
  | 'choco_sprinkle_cupcake'
  | 'galaxy_glaze_donut'
  | 'golden_crown_cupcake'
  | 'royal_tier_cake';

export type DecorId =
  | 'neon_sign'
  | 'slushie_machine'
  | 'red_carpet'
  | 'disco_ball';

export type PetId = 'robo_puppy' | 'robo_cat' | 'dragon_bot';

export type RobotHatId =
  | 'chef_hat'
  | 'pirate_hat'
  | 'pizza_crown'
  | 'star_glasses'
  | 'space_helmet'
  | 'hero_cape';

export type WheelSliceKind =
  | 'coins_small'
  | 'coins_big'
  | 'diamonds_small'
  | 'diamonds_big'
  | 'turbo_boost'
  | 'instant_fever'
  | 'combo_pack'
  | 'mystery_box';

export type CustomerTypeId =
  | 'mini_robot'
  | 'astronaut'
  | 'dinosaur'
  | 'cool_cat'
  | 'pirate';

export type VipTypeId = 'pizza_king' | 'galaxy_chef';

export type MissionMetric =
  | 'bake_pizzas'
  | 'buy_robots'
  | 'serve_vip'
  | 'earn_coins'
  | 'reach_combo3'
  | 'spin_wheel'
  | 'activate_fever';

export interface WorldDef {
  id: WorldId;
  name: string;
  shortName: string;
  emoji: string;
  tagline: string;
  cookVerb: string;
  feverTitle: string;
  customerCraving: string;
  starterRecipeId: RecipeId;
  coinCost: number;
  diamondCost: number;
  empireBonusPercent: number;
  requirementText: string | null;
  checkRequirement: (state: GameState) => boolean;
  accentColor: string;
  accentDark: string;
  badgeBg: string;
  isDarkTheme: boolean;
}

export interface RobotDef {
  id: RobotId;
  worldId: WorldId;
  name: string;
  description: string;
  baseCost: number;
  costMultiplier: number;
  baseCps: number;
  accentColor: string;
}

export interface RecipeDef {
  id: RecipeId;
  worldId: WorldId;
  name: string;
  description: string;
  cost: number;
  baseValue: number;
  flavorNote: string;
}

export interface DecorDef {
  id: DecorId;
  name: string;
  description: string;
  cost: number;
  bonusPercent: number;
}

export interface PetDef {
  id: PetId;
  name: string;
  nickname: string;
  description: string;
  abilitySummary: string;
  maxLevel: number;
  baseCoinCost: number;
  baseDiamondCost: number;
  upgradeCoinBase: number;
  upgradeCostMultiplier: number;
  requirementText: string | null;
  checkRequirement: (state: GameState) => boolean;
  clickBonusPerLevel: number;
  passiveBonusPerLevel: number;
  globalBonusPerLevel: number;
  comboBonusMs: number;
  feverChargeMultiplier: number;
  accentColor: string;
}

export interface RobotHatDef {
  id: RobotHatId;
  name: string;
  description: string;
  coinCost: number;
  diamondCost: number;
  requirementText: string | null;
  checkRequirement: (state: GameState) => boolean;
  clickBonusPercent: number;
  passiveBonusPercent: number;
  globalBonusPercent: number;
  bonusSummary: string;
}

export interface WheelSliceDef {
  id: WheelSliceKind;
  label: string;
  shortLabel: string;
  icon: string;
  color: string;
  textColor: string;
  weight: number;
}

export interface WheelSpinResult {
  sliceIndex: number;
  slice: WheelSliceDef;
  coinsAwarded: number;
  diamondsAwarded: number;
  boostSecondsAwarded: number;
  triggeredFever: boolean;
  headline: string;
  usedCostType: 'free_daily' | 'ticket' | 'diamonds';
}

export interface BranchLevelDef {
  level: 1 | 2 | 3 | 4;
  name: string;
  description: string;
  upgradeCost: number;
  bonusPercent: number;
}

export interface DailyMissionState {
  id: string;
  metric: MissionMetric;
  title: string;
  target: number;
  progress: number;
  rewardCoins: number;
  rewardDiamonds: number;
  claimed: boolean;
}

export type TrophyTier = 'bronze' | 'silver' | 'gold' | 'diamond';

export interface TrophyDef {
  id: string;
  title: string;
  description: string;
  chefTitle: string;
  icon: string;
  tier: TrophyTier;
  rewardDiamonds: number;
  getProgress: (state: GameState) => { current: number; target: number };
  check: (state: GameState) => boolean;
}

export interface MushroomGameResult {
  caughtCount: number;
  goldenCaught: number;
  rewardDiamonds: number;
  rewardCoins: number;
  boostSeconds: number;
}

export interface VipOrderState {
  type: VipTypeId;
  name: string;
  orderTitle: string;
  clicksRequired: number;
  clicksDone: number;
  endsAt: number;
  rewardCoins: number;
  rewardDiamonds: number;
}

export interface OfflineEarningsReport {
  elapsedSeconds: number;
  coinsEarned: number;
  cappedAtTwelveHours: boolean;
}

export interface DailyChestReward {
  day: number;
  coins: number;
  diamonds: number;
  boostSeconds: number;
  headline: string;
}

export interface GameState {
  version: number;
  coins: number;
  totalCoinsEarned: number;
  diamonds: number;
  totalPizzasBaked: number;
  branchLevel: 1 | 2 | 3 | 4;
  // Multi-World Empire
  activeWorldId: WorldId;
  unlockedWorlds: WorldId[];
  robots: Record<RobotId, number>;
  unlockedRecipes: RecipeId[];
  ownedDecor: DecorId[];
  // Robotic Pets & Robot Hats
  ownedPets: Record<PetId, number>;
  activePetId: PetId | null;
  lastPetCuddleAt: number;
  ownedHats: RobotHatId[];
  equippedHatId: RobotHatId | null;
  // Lucky Wheel & Pizza Party Fever
  lastWheelSpinDate: string | null;
  bonusWheelTickets: number;
  totalWheelSpins: number;
  feverCharge: number;
  feverEndsAt: number;
  totalFeverParties: number;
  // Stats & Retention
  vipsServed: number;
  maxComboReached: number;
  totalMushroomsCaught: number;
  selectedTitleId: string | null;
  boostEndsAt: number;
  lastSavedAt: number;
  lastDailyClaimDate: string | null;
  dailyStreak: number;
  missionsDate: string;
  missions: DailyMissionState[];
  claimedTrophies: string[];
  muted: boolean;
}
