import {
  BASE_COMBO_WINDOW_MS,
  BRANCH_LEVELS,
  BOOST_DIAMOND_COST,
  BOOST_DURATION_SECONDS,
  DAILY_STREAK_REWARDS,
  DECOR_ITEMS,
  FEVER_CHARGE_PER_BAKE,
  FEVER_CHARGE_PER_CUDDLE,
  FEVER_CHARGE_PER_VIP,
  FEVER_DURATION_SECONDS,
  FEVER_MAX_CHARGE,
  FEVER_MULTIPLIER,
  MISSION_POOL,
  OFFLINE_MAX_SECONDS,
  OFFLINE_MIN_SECONDS,
  PET_CUDDLE_COOLDOWN_MS,
  PETS,
  RECIPES,
  ROBOT_HATS,
  ROBOTS,
  SAVE_VERSION,
  TROPHIES,
  VIP_DURATION_SECONDS,
  WHEEL_DIAMOND_COST,
  WHEEL_SLICES,
  WORLDS,
} from './config';
import {
  DailyChestReward,
  DailyMissionState,
  DecorId,
  GameState,
  MushroomGameResult,
  OfflineEarningsReport,
  PetId,
  RecipeDef,
  RecipeId,
  RobotDef,
  RobotHatId,
  RobotId,
  VipOrderState,
  WheelSpinResult,
  WorldDef,
  WorldId,
} from './types';

function createEmptyRobotsRecord(): Record<RobotId, number> {
  const map = {} as Record<RobotId, number>;
  for (const r of ROBOTS) {
    map[r.id] = 0;
  }
  return map;
}

export function getCalendarDateString(nowMs: number = Date.now()): string {
  const d = new Date(nowMs);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getPreviousCalendarDateString(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getCalendarDateString(dt.getTime());
}

/**
 * Deterministic 3 daily missions based on calendar date.
 */
export function generateDailyMissions(dateStr: string): DailyMissionState[] {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) >>> 0;
  }

  // Always include a quick baking mission first so kids have immediate progress
  const firstIdx = hash % 2 === 0 ? 0 : 5;
  const remainingIndices = MISSION_POOL.map((_, idx) => idx).filter(
    (idx) => idx !== 0 && idx !== 5
  );

  const picked: number[] = [firstIdx];
  let cursor = hash;
  while (picked.length < 3 && remainingIndices.length > 0) {
    const pickPos = cursor % remainingIndices.length;
    picked.push(remainingIndices.splice(pickPos, 1)[0]);
    cursor = Math.floor(cursor / 3) + 7;
  }

  return picked.map((poolIndex, i) => {
    const tpl = MISSION_POOL[poolIndex];
    return {
      id: `${dateStr}_m${i}_${tpl.metric}`,
      metric: tpl.metric,
      title: tpl.title,
      target: tpl.target,
      progress: 0,
      rewardCoins: tpl.rewardCoins,
      rewardDiamonds: tpl.rewardDiamonds,
      claimed: false,
    };
  });
}

export function createInitialGameState(nowMs: number = Date.now()): GameState {
  const today = getCalendarDateString(nowMs);
  return {
    version: SAVE_VERSION,
    coins: 0,
    totalCoinsEarned: 0,
    diamonds: 3,
    totalPizzasBaked: 0,
    branchLevel: 1,
    activeWorldId: 'pizza',
    unlockedWorlds: ['pizza'],
    robots: createEmptyRobotsRecord(),
    unlockedRecipes: ['margherita'],
    ownedDecor: [],
    ownedPets: {
      robo_puppy: 0,
      robo_cat: 0,
      dragon_bot: 0,
    },
    activePetId: null,
    lastPetCuddleAt: 0,
    ownedHats: [],
    equippedHatId: null,
    lastWheelSpinDate: null,
    bonusWheelTickets: 0,
    totalWheelSpins: 0,
    feverCharge: 0,
    feverEndsAt: 0,
    totalFeverParties: 0,
    vipsServed: 0,
    maxComboReached: 1,
    totalMushroomsCaught: 0,
    selectedTitleId: null,
    boostEndsAt: 0,
    lastSavedAt: nowMs,
    lastDailyClaimDate: null,
    dailyStreak: 0,
    missionsDate: today,
    missions: generateDailyMissions(today),
    claimedTrophies: [],
    muted: false,
  };
}

export function formatNumber(value: number): string {
  if (!Number.isFinite(value) || value < 0) return '0';
  if (value < 1000) return Math.floor(value).toString();
  const tiers: [number, string][] = [
    [1e21, 'Sx'],
    [1e18, 'Qi'],
    [1e15, 'Q'],
    [1e12, 'T'],
    [1e9, 'B'],
    [1e6, 'M'],
    [1e3, 'K'],
  ];
  for (const [threshold, suffix] of tiers) {
    if (value >= threshold) {
      const scaled = value / threshold;
      return `${scaled >= 100 ? Math.floor(scaled) : scaled.toFixed(1).replace(/\.0$/, '')}${suffix}`;
    }
  }
  return Math.floor(value).toString();
}

export function getRobotCost(robotId: RobotId, currentLevel: number): number {
  const def = ROBOTS.find((r) => r.id === robotId);
  if (!def) return 0;
  return Math.floor(def.baseCost * Math.pow(def.costMultiplier, currentLevel));
}

export function isFeverActive(state: GameState, nowMs: number = Date.now()): boolean {
  return state.feverEndsAt > nowMs;
}

export function getComboWindowMs(state: GameState): number {
  const catLvl = state.ownedPets.robo_cat || 0;
  if (catLvl <= 0) return BASE_COMBO_WINDOW_MS;
  const catDef = PETS.find((p) => p.id === 'robo_cat');
  return BASE_COMBO_WINDOW_MS + (catDef ? catDef.comboBonusMs : 0);
}

export function getFeverChargeMultiplier(state: GameState): number {
  const dragonLvl = state.ownedPets.dragon_bot || 0;
  if (dragonLvl <= 0) return 1;
  const dragonDef = PETS.find((p) => p.id === 'dragon_bot');
  return dragonDef ? dragonDef.feverChargeMultiplier : 1;
}

export function getWorldDef(worldId: WorldId): WorldDef {
  return WORLDS.find((w) => w.id === worldId) || WORLDS[0];
}

export function getWorldRobots(worldId: WorldId): RobotDef[] {
  return ROBOTS.filter((r) => r.worldId === worldId);
}

export function getWorldRecipes(worldId: WorldId): RecipeDef[] {
  return RECIPES.filter((r) => r.worldId === worldId);
}

export function getEmpireWorldBonusPercent(state: GameState): number {
  return state.unlockedWorlds.reduce((sum, wId) => {
    const def = WORLDS.find((w) => w.id === wId);
    return sum + (def ? def.empireBonusPercent : 0);
  }, 0);
}

export function getTotalBonusMultiplier(state: GameState, nowMs: number = Date.now()): number {
  const branchDef = BRANCH_LEVELS.find((b) => b.level === state.branchLevel);
  const branchBonus = branchDef ? branchDef.bonusPercent : 0;

  const decorBonus = state.ownedDecor.reduce((sum, decorId) => {
    const def = DECOR_ITEMS.find((d) => d.id === decorId);
    return sum + (def ? def.bonusPercent : 0);
  }, 0);

  const petGlobalBonus = PETS.reduce((sum, pet) => {
    const lvl = state.ownedPets[pet.id] || 0;
    return sum + lvl * pet.globalBonusPerLevel;
  }, 0);

  const hatGlobalBonus = state.ownedHats.reduce((sum, hatId) => {
    const def = ROBOT_HATS.find((h) => h.id === hatId);
    return sum + (def ? def.globalBonusPercent : 0);
  }, 0);

  const empireWorldBonus = getEmpireWorldBonusPercent(state);

  const baseMult =
    1 + (branchBonus + decorBonus + petGlobalBonus + hatGlobalBonus + empireWorldBonus) / 100;
  const boostMult = state.boostEndsAt > nowMs ? 2 : 1;
  const feverMult = isFeverActive(state, nowMs) ? FEVER_MULTIPLIER : 1;
  return baseMult * boostMult * feverMult;
}

export function getPassiveSpecificMultiplier(state: GameState): number {
  const petPassive = PETS.reduce((sum, pet) => {
    const lvl = state.ownedPets[pet.id] || 0;
    return sum + lvl * pet.passiveBonusPerLevel;
  }, 0);
  const hatPassive = state.ownedHats.reduce((sum, hatId) => {
    const def = ROBOT_HATS.find((h) => h.id === hatId);
    return sum + (def ? def.passiveBonusPercent : 0);
  }, 0);
  return 1 + (petPassive + hatPassive) / 100;
}

export function getClickSpecificMultiplier(state: GameState): number {
  const petClick = PETS.reduce((sum, pet) => {
    const lvl = state.ownedPets[pet.id] || 0;
    return sum + lvl * pet.clickBonusPerLevel;
  }, 0);
  const hatClick = state.ownedHats.reduce((sum, hatId) => {
    const def = ROBOT_HATS.find((h) => h.id === hatId);
    return sum + (def ? def.clickBonusPercent : 0);
  }, 0);
  return 1 + (petClick + hatClick) / 100;
}

export function getWorldPassiveCps(
  state: GameState,
  worldId: WorldId,
  nowMs: number = Date.now()
): number {
  if (!state.unlockedWorlds.includes(worldId)) return 0;
  const rawCps = ROBOTS.reduce((sum, r) => {
    if (r.worldId !== worldId) return sum;
    const lvl = state.robots[r.id] || 0;
    return sum + lvl * r.baseCps;
  }, 0);
  if (rawCps === 0) return 0;
  return (
    Math.round(rawCps * getTotalBonusMultiplier(state, nowMs) * getPassiveSpecificMultiplier(state) * 10) /
    10
  );
}

export function getPassiveCps(state: GameState, nowMs: number = Date.now()): number {
  const rawCps = ROBOTS.reduce((sum, r) => {
    const lvl = state.robots[r.id] || 0;
    return sum + lvl * r.baseCps;
  }, 0);
  if (rawCps === 0) return 0;
  return (
    Math.round(rawCps * getTotalBonusMultiplier(state, nowMs) * getPassiveSpecificMultiplier(state) * 10) /
    10
  );
}

export function getBestRecipeValue(state: GameState): number {
  let best = RECIPES[0].baseValue;
  for (const r of RECIPES) {
    if (state.unlockedRecipes.includes(r.id) && r.baseValue > best) {
      best = r.baseValue;
    }
  }
  return best;
}

export function getUnlockedRecipesForWorld(state: GameState, worldId: WorldId): RecipeId[] {
  const worldRecipes = getWorldRecipes(worldId);
  const owned = worldRecipes
    .filter((r) => state.unlockedRecipes.includes(r.id))
    .map((r) => r.id);
  if (owned.length > 0) return owned;
  const worldDef = getWorldDef(worldId);
  return [worldDef.starterRecipeId];
}

export function getComboMultiplier(comboStreak: number): 1 | 2 | 3 {
  if (comboStreak >= 12) return 3;
  if (comboStreak >= 5) return 2;
  return 1;
}

export function getBakeCoinValue(
  state: GameState,
  comboMultiplier: 1 | 2 | 3,
  nowMs: number = Date.now(),
  isGoldenOvenBonus: boolean = false
): number {
  const recipeVal = getBestRecipeValue(state);
  const mult = getTotalBonusMultiplier(state, nowMs) * getClickSpecificMultiplier(state);
  const ovenMult = isGoldenOvenBonus ? 3 : 1;
  return Math.max(1, Math.round(recipeVal * mult * comboMultiplier * ovenMult));
}

export function getTotalRobotsCount(state: GameState): number {
  return Object.values(state.robots).reduce((sum, n) => sum + n, 0);
}

export function updateMissionProgress(
  missions: DailyMissionState[],
  updates: Partial<Record<DailyMissionState['metric'], number>>,
  setMode: 'increment' | 'max' = 'increment'
): DailyMissionState[] {
  return missions.map((m) => {
    const delta = updates[m.metric];
    if (!delta || m.claimed) return m;
    const nextProgress =
      setMode === 'max'
        ? Math.max(m.progress, delta)
        : Math.min(m.target, m.progress + delta);
    return {
      ...m,
      progress: Math.min(m.target, nextProgress),
    };
  });
}

export function computeNextFeverCharge(
  state: GameState,
  baseGain: number,
  nowMs: number = Date.now()
): number {
  if (isFeverActive(state, nowMs)) return state.feverCharge;
  const gain = Math.round(baseGain * getFeverChargeMultiplier(state));
  return Math.min(FEVER_MAX_CHARGE, state.feverCharge + gain);
}

export function applyBakeClick(
  state: GameState,
  comboStreak: number,
  nowMs: number = Date.now()
): { nextState: GameState; earnedCoins: number; comboMultiplier: 1 | 2 | 3; isGoldenBurst: boolean } {
  const comboMultiplier = getComboMultiplier(comboStreak);
  const nextPizzaCount = state.totalPizzasBaked + 1;
  const isGoldenBurst = nextPizzaCount % 10 === 0;
  const earnedCoins = getBakeCoinValue(state, comboMultiplier, nowMs, isGoldenBurst);

  let missions = updateMissionProgress(state.missions, {
    bake_pizzas: 1,
    earn_coins: earnedCoins,
  });

  if (comboMultiplier >= 3) {
    missions = updateMissionProgress(missions, { reach_combo3: 1 }, 'max');
  }

  return {
    nextState: {
      ...state,
      coins: state.coins + earnedCoins,
      totalCoinsEarned: state.totalCoinsEarned + earnedCoins,
      totalPizzasBaked: nextPizzaCount,
      maxComboReached: Math.max(state.maxComboReached, comboMultiplier),
      feverCharge: computeNextFeverCharge(state, FEVER_CHARGE_PER_BAKE, nowMs),
      missions,
    },
    earnedCoins,
    comboMultiplier,
    isGoldenBurst,
  };
}

export function applyPassiveTick(
  state: GameState,
  dtSeconds: number,
  nowMs: number = Date.now()
): { nextState: GameState; earnedCoins: number } {
  const cps = getPassiveCps(state, nowMs);
  if (cps <= 0 || dtSeconds <= 0) {
    return { nextState: state, earnedCoins: 0 };
  }
  const earnedCoins = cps * dtSeconds;
  const missions =
    earnedCoins >= 1
      ? updateMissionProgress(state.missions, { earn_coins: Math.floor(earnedCoins) })
      : state.missions;

  return {
    nextState: {
      ...state,
      coins: state.coins + earnedCoins,
      totalCoinsEarned: state.totalCoinsEarned + earnedCoins,
      missions,
    },
    earnedCoins,
  };
}

export function buyRobot(state: GameState, robotId: RobotId): GameState | null {
  const def = ROBOTS.find((r) => r.id === robotId);
  if (!def || !state.unlockedWorlds.includes(def.worldId)) return null;
  const currentLvl = state.robots[robotId] || 0;
  const cost = getRobotCost(robotId, currentLvl);
  if (state.coins < cost) return null;

  return {
    ...state,
    coins: state.coins - cost,
    robots: {
      ...state.robots,
      [robotId]: currentLvl + 1,
    },
    missions: updateMissionProgress(state.missions, { buy_robots: 1 }),
  };
}

export function buyRecipe(state: GameState, recipeId: RecipeId): GameState | null {
  if (state.unlockedRecipes.includes(recipeId)) return null;
  const def = RECIPES.find((r) => r.id === recipeId);
  if (!def || !state.unlockedWorlds.includes(def.worldId) || state.coins < def.cost) return null;

  return {
    ...state,
    coins: state.coins - def.cost,
    unlockedRecipes: [...state.unlockedRecipes, recipeId],
  };
}

export function canUnlockWorld(state: GameState, worldId: WorldId): boolean {
  if (state.unlockedWorlds.includes(worldId)) return false;
  const def = WORLDS.find((w) => w.id === worldId);
  if (!def) return false;
  return (
    def.checkRequirement(state) &&
    state.coins >= def.coinCost &&
    state.diamonds >= def.diamondCost
  );
}

export function getUnlockableWorldsCount(state: GameState): number {
  return WORLDS.filter((w) => canUnlockWorld(state, w.id)).length;
}

export function unlockWorld(state: GameState, worldId: WorldId): GameState | null {
  if (!canUnlockWorld(state, worldId)) return null;
  const def = WORLDS.find((w) => w.id === worldId);
  if (!def) return null;

  const nextRecipes = state.unlockedRecipes.includes(def.starterRecipeId)
    ? state.unlockedRecipes
    : [...state.unlockedRecipes, def.starterRecipeId];

  return {
    ...state,
    coins: state.coins - def.coinCost,
    diamonds: state.diamonds - def.diamondCost,
    unlockedWorlds: [...state.unlockedWorlds, worldId],
    activeWorldId: worldId,
    unlockedRecipes: nextRecipes,
  };
}

export function switchWorld(state: GameState, worldId: WorldId): GameState | null {
  if (!state.unlockedWorlds.includes(worldId)) return null;
  if (state.activeWorldId === worldId) return state;
  return {
    ...state,
    activeWorldId: worldId,
  };
}

export function buyDecor(state: GameState, decorId: DecorId): GameState | null {
  if (state.ownedDecor.includes(decorId)) return null;
  const def = DECOR_ITEMS.find((d) => d.id === decorId);
  if (!def || state.coins < def.cost) return null;

  return {
    ...state,
    coins: state.coins - def.cost,
    ownedDecor: [...state.ownedDecor, decorId],
  };
}

export function upgradeBranch(state: GameState): GameState | null {
  if (state.branchLevel >= 4) return null;
  const nextLevel = (state.branchLevel + 1) as 2 | 3 | 4;
  const def = BRANCH_LEVELS.find((b) => b.level === nextLevel);
  if (!def || state.coins < def.upgradeCost) return null;

  return {
    ...state,
    coins: state.coins - def.upgradeCost,
    branchLevel: nextLevel,
  };
}

export function activateDiamondBoost(state: GameState, nowMs: number = Date.now()): GameState | null {
  if (state.diamonds < BOOST_DIAMOND_COST) return null;
  const baseTime = Math.max(nowMs, state.boostEndsAt);
  return {
    ...state,
    diamonds: state.diamonds - BOOST_DIAMOND_COST,
    boostEndsAt: baseTime + BOOST_DURATION_SECONDS * 1000,
  };
}

export function createVipOrder(state: GameState, nowMs: number = Date.now()): VipOrderState {
  const isKing = (state.vipsServed + Math.floor(nowMs / 1000)) % 2 === 0;
  const cps = getPassiveCps(state, nowMs);
  const clickVal = getBakeCoinValue(state, 1, nowMs, false);
  const rewardCoins = Math.max(120, Math.round(cps * 35 + clickVal * 18));
  const rewardDiamonds = 3 + state.branchLevel;

  return {
    type: isKing ? 'pizza_king' : 'galaxy_chef',
    name: isKing ? 'מלך הפיצה 👑' : 'שף הגלקסיה 🌟',
    orderTitle: isKing ? 'הכן פיצת ענק מלכותית!' : 'הכן פיצת סופר-כוכבים!',
    clicksRequired: 10,
    clicksDone: 0,
    endsAt: nowMs + VIP_DURATION_SECONDS * 1000,
    rewardCoins,
    rewardDiamonds,
  };
}

export function completeVipOrder(
  state: GameState,
  vip: VipOrderState,
  nowMs: number = Date.now()
): GameState {
  return {
    ...state,
    coins: state.coins + vip.rewardCoins,
    totalCoinsEarned: state.totalCoinsEarned + vip.rewardCoins,
    diamonds: state.diamonds + vip.rewardDiamonds,
    vipsServed: state.vipsServed + 1,
    feverCharge: computeNextFeverCharge(state, FEVER_CHARGE_PER_VIP, nowMs),
    missions: updateMissionProgress(state.missions, {
      serve_vip: 1,
      earn_coins: vip.rewardCoins,
    }),
  };
}

// ============================================================
// ROBOTIC PETS LOGIC
// ============================================================

export function getPetCost(petId: PetId, currentLevel: number): { coins: number; diamonds: number } {
  const def = PETS.find((p) => p.id === petId);
  if (!def) return { coins: 0, diamonds: 0 };
  if (currentLevel <= 0) {
    return { coins: def.baseCoinCost, diamonds: def.baseDiamondCost };
  }
  return {
    coins: Math.floor(def.upgradeCoinBase * Math.pow(def.upgradeCostMultiplier, currentLevel - 1)),
    diamonds: 0,
  };
}

export function buyOrUpgradePet(state: GameState, petId: PetId): GameState | null {
  const def = PETS.find((p) => p.id === petId);
  if (!def) return null;
  const currentLvl = state.ownedPets[petId] || 0;
  if (currentLvl >= def.maxLevel) return null;
  if (currentLvl === 0 && !def.checkRequirement(state)) return null;

  const cost = getPetCost(petId, currentLvl);
  if (state.coins < cost.coins || state.diamonds < cost.diamonds) return null;

  return {
    ...state,
    coins: state.coins - cost.coins,
    diamonds: state.diamonds - cost.diamonds,
    ownedPets: {
      ...state.ownedPets,
      [petId]: currentLvl + 1,
    },
    activePetId: currentLvl === 0 ? petId : (state.activePetId ?? petId),
  };
}

export function selectActivePet(state: GameState, petId: PetId): GameState | null {
  if ((state.ownedPets[petId] || 0) <= 0) return null;
  return {
    ...state,
    activePetId: petId,
  };
}

export function canCuddlePet(state: GameState, nowMs: number = Date.now()): boolean {
  if (!state.activePetId) return false;
  if ((state.ownedPets[state.activePetId] || 0) <= 0) return false;
  return nowMs - state.lastPetCuddleAt >= PET_CUDDLE_COOLDOWN_MS;
}

export function cuddleActivePet(
  state: GameState,
  nowMs: number = Date.now()
): { nextState: GameState; bonusCoins: number } | null {
  if (!canCuddlePet(state, nowMs) || !state.activePetId) return null;
  const petLvl = state.ownedPets[state.activePetId] || 1;
  const clickVal = getBakeCoinValue(state, 1, nowMs, false);
  const cps = getPassiveCps(state, nowMs);
  const bonusCoins = Math.max(25, Math.round((clickVal * 5 + cps * 4) * (1 + (petLvl - 1) * 0.25)));

  return {
    nextState: {
      ...state,
      coins: state.coins + bonusCoins,
      totalCoinsEarned: state.totalCoinsEarned + bonusCoins,
      lastPetCuddleAt: nowMs,
      feverCharge: computeNextFeverCharge(state, FEVER_CHARGE_PER_CUDDLE, nowMs),
      missions: updateMissionProgress(state.missions, { earn_coins: bonusCoins }),
    },
    bonusCoins,
  };
}

// ============================================================
// ROBOT HATS & OUTFITS LOGIC
// ============================================================

export function buyRobotHat(state: GameState, hatId: RobotHatId): GameState | null {
  if (state.ownedHats.includes(hatId)) return null;
  const def = ROBOT_HATS.find((h) => h.id === hatId);
  if (!def) return null;
  if (!def.checkRequirement(state)) return null;
  if (state.coins < def.coinCost || state.diamonds < def.diamondCost) return null;

  return {
    ...state,
    coins: state.coins - def.coinCost,
    diamonds: state.diamonds - def.diamondCost,
    ownedHats: [...state.ownedHats, hatId],
    equippedHatId: hatId,
  };
}

export function equipRobotHat(state: GameState, hatId: RobotHatId | null): GameState | null {
  if (hatId !== null && !state.ownedHats.includes(hatId)) return null;
  return {
    ...state,
    equippedHatId: hatId,
  };
}

// ============================================================
// PIZZA PARTY FEVER MODE LOGIC
// ============================================================

export function canActivatePizzaFever(state: GameState, nowMs: number = Date.now()): boolean {
  return state.feverCharge >= FEVER_MAX_CHARGE && !isFeverActive(state, nowMs);
}

export function activatePizzaFever(
  state: GameState,
  nowMs: number = Date.now()
): { nextState: GameState; awardedTicket: boolean } | null {
  if (!canActivatePizzaFever(state, nowMs)) return null;
  const nextCount = state.totalFeverParties + 1;
  const awardedTicket = nextCount % 3 === 0;

  return {
    nextState: {
      ...state,
      feverCharge: 0,
      feverEndsAt: nowMs + FEVER_DURATION_SECONDS * 1000,
      totalFeverParties: nextCount,
      bonusWheelTickets: state.bonusWheelTickets + (awardedTicket ? 1 : 0),
      missions: updateMissionProgress(state.missions, { activate_fever: 1 }),
    },
    awardedTicket,
  };
}

// ============================================================
// DAILY LUCKY WHEEL LOGIC
// ============================================================

export function canSpinWheelFree(state: GameState, nowMs: number = Date.now()): boolean {
  const today = getCalendarDateString(nowMs);
  return state.lastWheelSpinDate !== today;
}

export function getWheelSpinCostType(
  state: GameState,
  nowMs: number = Date.now()
): 'free_daily' | 'ticket' | 'diamonds' | null {
  if (canSpinWheelFree(state, nowMs)) return 'free_daily';
  if (state.bonusWheelTickets > 0) return 'ticket';
  if (state.diamonds >= WHEEL_DIAMOND_COST) return 'diamonds';
  return null;
}

export function pickWeightedWheelSliceIndex(randomUnit: number = Math.random()): number {
  const totalWeight = WHEEL_SLICES.reduce((sum, s) => sum + s.weight, 0);
  const clamped = Math.max(0, Math.min(0.999999, randomUnit));
  let cursor = clamped * totalWeight;
  for (let i = 0; i < WHEEL_SLICES.length; i++) {
    cursor -= WHEEL_SLICES[i].weight;
    if (cursor < 0) return i;
  }
  return 0;
}

export function spinLuckyWheel(
  state: GameState,
  nowMs: number = Date.now(),
  forcedSliceIndex?: number
): { nextState: GameState; result: WheelSpinResult } | null {
  const costType = getWheelSpinCostType(state, nowMs);
  if (!costType) return null;

  const today = getCalendarDateString(nowMs);
  const sliceIndex =
    typeof forcedSliceIndex === 'number' &&
    forcedSliceIndex >= 0 &&
    forcedSliceIndex < WHEEL_SLICES.length
      ? Math.floor(forcedSliceIndex)
      : pickWeightedWheelSliceIndex();
  const slice = WHEEL_SLICES[sliceIndex];

  const cps = getPassiveCps(state, nowMs);
  const clickVal = getBakeCoinValue(state, 1, nowMs, false);

  let coinsAwarded = 0;
  let diamondsAwarded = 0;
  let boostSecondsAwarded = 0;
  let triggeredFever = false;

  switch (slice.id) {
    case 'coins_small':
      coinsAwarded = Math.max(120, Math.round(clickVal * 20 + cps * 12));
      break;
    case 'coins_big':
      coinsAwarded = Math.max(400, Math.round(clickVal * 55 + cps * 35));
      break;
    case 'diamonds_small':
      diamondsAwarded = 4;
      break;
    case 'diamonds_big':
      diamondsAwarded = 10;
      break;
    case 'turbo_boost':
      boostSecondsAwarded = 90;
      break;
    case 'instant_fever':
      triggeredFever = true;
      break;
    case 'combo_pack':
      coinsAwarded = Math.max(160, Math.round(clickVal * 25 + cps * 15));
      diamondsAwarded = 2;
      break;
    case 'mystery_box':
      coinsAwarded = Math.max(300, Math.round(clickVal * 40 + cps * 25));
      diamondsAwarded = 3;
      boostSecondsAwarded = 45;
      break;
  }

  const nextDiamonds =
    state.diamonds - (costType === 'diamonds' ? WHEEL_DIAMOND_COST : 0) + diamondsAwarded;
  const nextTickets = state.bonusWheelTickets - (costType === 'ticket' ? 1 : 0);
  const nextBoostEnds =
    boostSecondsAwarded > 0
      ? Math.max(nowMs, state.boostEndsAt) + boostSecondsAwarded * 1000
      : state.boostEndsAt;
  const nextFeverEnds = triggeredFever
    ? Math.max(nowMs, state.feverEndsAt) + FEVER_DURATION_SECONDS * 1000
    : state.feverEndsAt;

  let missions = updateMissionProgress(state.missions, {
    spin_wheel: 1,
    ...(coinsAwarded > 0 ? { earn_coins: coinsAwarded } : {}),
  });
  if (triggeredFever) {
    missions = updateMissionProgress(missions, { activate_fever: 1 });
  }

  return {
    nextState: {
      ...state,
      coins: state.coins + coinsAwarded,
      totalCoinsEarned: state.totalCoinsEarned + coinsAwarded,
      diamonds: nextDiamonds,
      boostEndsAt: nextBoostEnds,
      feverEndsAt: nextFeverEnds,
      totalFeverParties: state.totalFeverParties + (triggeredFever ? 1 : 0),
      lastWheelSpinDate: costType === 'free_daily' ? today : state.lastWheelSpinDate,
      bonusWheelTickets: Math.max(0, nextTickets),
      totalWheelSpins: state.totalWheelSpins + 1,
      missions,
    },
    result: {
      sliceIndex,
      slice,
      coinsAwarded,
      diamondsAwarded,
      boostSecondsAwarded,
      triggeredFever,
      headline: slice.label,
      usedCostType: costType,
    },
  };
}

export function canClaimDailyChest(state: GameState, nowMs: number = Date.now()): boolean {
  const today = getCalendarDateString(nowMs);
  return state.lastDailyClaimDate !== today;
}

export function getNextStreakDay(state: GameState, nowMs: number = Date.now()): number {
  const today = getCalendarDateString(nowMs);
  if (state.lastDailyClaimDate === today) {
    return Math.max(1, Math.min(7, state.dailyStreak));
  }
  const yesterday = getPreviousCalendarDateString(today);
  if (state.lastDailyClaimDate === yesterday) {
    return state.dailyStreak >= 7 ? 1 : state.dailyStreak + 1;
  }
  return 1;
}

export function claimDailyChest(
  state: GameState,
  nowMs: number = Date.now()
): { nextState: GameState; reward: DailyChestReward } | null {
  if (!canClaimDailyChest(state, nowMs)) return null;
  const today = getCalendarDateString(nowMs);
  const nextDay = getNextStreakDay(state, nowMs);
  const cfg = DAILY_STREAK_REWARDS[nextDay - 1] || DAILY_STREAK_REWARDS[0];
  const scaleFactor = 1 + (state.branchLevel - 1) * 0.6;
  const coins = Math.round(cfg.coins * scaleFactor);
  const diamonds = cfg.diamonds;
  const boostSeconds = cfg.boostSeconds;
  const nextBoostEnds =
    boostSeconds > 0
      ? Math.max(nowMs, state.boostEndsAt) + boostSeconds * 1000
      : state.boostEndsAt;

  return {
    nextState: {
      ...state,
      coins: state.coins + coins,
      totalCoinsEarned: state.totalCoinsEarned + coins,
      diamonds: state.diamonds + diamonds,
      boostEndsAt: nextBoostEnds,
      lastDailyClaimDate: today,
      dailyStreak: nextDay,
      missions: updateMissionProgress(state.missions, { earn_coins: coins }),
    },
    reward: {
      day: nextDay,
      coins,
      diamonds,
      boostSeconds,
      headline: nextDay === 7 ? 'פרס הענק של יום 7!' : `מתנת יום ${nextDay}!`,
    },
  };
}

export function claimMissionReward(state: GameState, missionId: string): GameState | null {
  const target = state.missions.find((m) => m.id === missionId);
  if (!target || target.claimed || target.progress < target.target) return null;

  return {
    ...state,
    coins: state.coins + target.rewardCoins,
    totalCoinsEarned: state.totalCoinsEarned + target.rewardCoins,
    diamonds: state.diamonds + target.rewardDiamonds,
    missions: state.missions.map((m) =>
      m.id === missionId ? { ...m, claimed: true } : m
    ),
  };
}

export function claimTrophyReward(state: GameState, trophyId: string): GameState | null {
  if (state.claimedTrophies.includes(trophyId)) return null;
  const def = TROPHIES.find((t) => t.id === trophyId);
  if (!def || !def.check(state)) return null;

  return {
    ...state,
    diamonds: state.diamonds + def.rewardDiamonds,
    claimedTrophies: [...state.claimedTrophies, trophyId],
    selectedTitleId: state.selectedTitleId ?? trophyId,
  };
}

export function selectChefTitle(state: GameState, trophyId: string): GameState | null {
  const def = TROPHIES.find((t) => t.id === trophyId);
  if (!def) return null;
  if (!state.claimedTrophies.includes(trophyId) && !def.check(state)) return null;
  return {
    ...state,
    selectedTitleId: trophyId,
  };
}

export function getActiveChefTitle(state: GameState): string {
  if (state.selectedTitleId) {
    const def = TROPHIES.find((t) => t.id === state.selectedTitleId);
    if (def) return def.chefTitle;
  }
  return 'שף צעיר 🍕';
}

export function calculateMushroomReward(
  state: GameState,
  caughtCount: number,
  goldenCaught: number,
  nowMs: number = Date.now()
): MushroomGameResult {
  const safeCaught = Math.max(0, Math.floor(caughtCount));
  const safeGolden = Math.max(0, Math.min(safeCaught, Math.floor(goldenCaught)));
  if (safeCaught === 0) {
    return {
      caughtCount: 0,
      goldenCaught: 0,
      rewardDiamonds: 0,
      rewardCoins: 0,
      boostSeconds: 0,
    };
  }

  // Every 3 mushrooms = 1 diamond (minimum 1 diamond if >= 1 caught), +2 diamonds per golden mushroom
  const rewardDiamonds = Math.max(1, Math.floor(safeCaught / 3) + 1) + safeGolden * 2;
  const cps = getPassiveCps(state, nowMs);
  const clickVal = getBakeCoinValue(state, 1, nowMs, false);
  const rewardCoins = Math.max(
    safeCaught * 15,
    Math.round((cps * 3 + clickVal * 4) * (safeCaught + safeGolden * 2))
  );
  // Catching 10+ mushrooms grants a bonus 30-second x2 Turbo Boost!
  const boostSeconds = safeCaught >= 10 ? 30 : 0;

  return {
    caughtCount: safeCaught,
    goldenCaught: safeGolden,
    rewardDiamonds,
    rewardCoins,
    boostSeconds,
  };
}

export function applyMushroomGameResult(
  state: GameState,
  result: MushroomGameResult,
  nowMs: number = Date.now()
): GameState {
  const nextBoostEnds =
    result.boostSeconds > 0
      ? Math.max(nowMs, state.boostEndsAt) + result.boostSeconds * 1000
      : state.boostEndsAt;

  return {
    ...state,
    coins: state.coins + result.rewardCoins,
    totalCoinsEarned: state.totalCoinsEarned + result.rewardCoins,
    diamonds: state.diamonds + result.rewardDiamonds,
    totalMushroomsCaught: state.totalMushroomsCaught + result.caughtCount,
    boostEndsAt: nextBoostEnds,
    missions: updateMissionProgress(state.missions, { earn_coins: result.rewardCoins }),
  };
}

export function syncCalendarDay(state: GameState, nowMs: number = Date.now()): GameState {
  const today = getCalendarDateString(nowMs);
  if (state.missionsDate === today) return state;
  return {
    ...state,
    missionsDate: today,
    missions: generateDailyMissions(today),
  };
}

export function calculateOfflineEarnings(
  state: GameState,
  nowMs: number = Date.now()
): OfflineEarningsReport | null {
  const elapsedRaw = Math.floor((nowMs - state.lastSavedAt) / 1000);
  if (elapsedRaw < OFFLINE_MIN_SECONDS) return null;

  const cps = getPassiveCps(state, state.lastSavedAt);
  if (cps <= 0) return null;

  const capped = elapsedRaw > OFFLINE_MAX_SECONDS;
  const effectiveSeconds = Math.min(elapsedRaw, OFFLINE_MAX_SECONDS);
  const coinsEarned = Math.floor(cps * effectiveSeconds);
  if (coinsEarned <= 0) return null;

  return {
    elapsedSeconds: effectiveSeconds,
    coinsEarned,
    cappedAtTwelveHours: capped,
  };
}

/**
 * UTF-8 safe Base64 export/import for cross-device save codes (no server required).
 */
export function encodeSaveCode(state: GameState): string {
  const json = JSON.stringify({ ...state, lastSavedAt: Date.now() });
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `RP1-${btoa(binary)}`;
}

export function decodeSaveCode(rawCode: string, nowMs: number = Date.now()): GameState | null {
  try {
    const trimmed = rawCode.trim();
    if (!trimmed) return null;
    const payload = trimmed.startsWith('RP1-') ? trimmed.slice(4) : trimmed;
    const binary = atob(payload);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<GameState>;
    return hydrateAndValidateState(parsed, nowMs);
  } catch {
    return null;
  }
}

export function hydrateAndValidateState(
  raw: Partial<GameState> | null | undefined,
  nowMs: number = Date.now()
): GameState | null {
  if (!raw || typeof raw !== 'object') return null;
  if (typeof raw.coins !== 'number' || !Number.isFinite(raw.coins)) return null;

  const base = createInitialGameState(nowMs);
  const validBranch =
    raw.branchLevel === 1 || raw.branchLevel === 2 || raw.branchLevel === 3 || raw.branchLevel === 4
      ? raw.branchLevel
      : 1;

  const validRobots: Record<RobotId, number> = createEmptyRobotsRecord();
  if (raw.robots && typeof raw.robots === 'object') {
    for (const r of ROBOTS) {
      const rawVal = (raw.robots as Partial<Record<RobotId, unknown>>)[r.id];
      if (typeof rawVal === 'number' && Number.isFinite(rawVal)) {
        validRobots[r.id] = Math.max(0, Math.floor(rawVal));
      }
    }
  }

  const allowedWorldIds = new Set(WORLDS.map((w) => w.id));
  const unlockedWorlds: WorldId[] = Array.isArray(raw.unlockedWorlds)
    ? Array.from(
        new Set<WorldId>([
          'pizza',
          ...raw.unlockedWorlds.filter((id): id is WorldId => allowedWorldIds.has(id)),
        ])
      )
    : ['pizza'];
  const activeWorldId: WorldId =
    raw.activeWorldId && unlockedWorlds.includes(raw.activeWorldId)
      ? raw.activeWorldId
      : 'pizza';

  const starterRecipesForUnlockedWorlds: RecipeId[] = unlockedWorlds.map(
    (wId) => getWorldDef(wId).starterRecipeId
  );

  const allowedRecipeIds = new Set(RECIPES.map((r) => r.id));
  const unlockedRecipes: RecipeId[] = Array.isArray(raw.unlockedRecipes)
    ? Array.from(
        new Set<RecipeId>([
          'margherita',
          ...starterRecipesForUnlockedWorlds,
          ...raw.unlockedRecipes.filter((id): id is RecipeId => allowedRecipeIds.has(id)),
        ])
      )
    : Array.from(new Set<RecipeId>(['margherita', ...starterRecipesForUnlockedWorlds]));

  const allowedDecorIds = new Set(DECOR_ITEMS.map((d) => d.id));
  const ownedDecor: DecorId[] = Array.isArray(raw.ownedDecor)
    ? Array.from(
        new Set<DecorId>(
          raw.ownedDecor.filter((id): id is DecorId => allowedDecorIds.has(id))
        )
      )
    : [];

  const validPets: Record<PetId, number> = {
    robo_puppy: Math.max(0, Math.min(5, Math.floor(raw.ownedPets?.robo_puppy ?? 0))),
    robo_cat: Math.max(0, Math.min(5, Math.floor(raw.ownedPets?.robo_cat ?? 0))),
    dragon_bot: Math.max(0, Math.min(5, Math.floor(raw.ownedPets?.dragon_bot ?? 0))),
  };
  const allowedPetIds = new Set(PETS.map((p) => p.id));
  const rawActivePet = raw.activePetId && allowedPetIds.has(raw.activePetId) ? raw.activePetId : null;
  const activePetId: PetId | null =
    rawActivePet && validPets[rawActivePet] > 0
      ? rawActivePet
      : (PETS.find((p) => validPets[p.id] > 0)?.id ?? null);

  const allowedHatIds = new Set(ROBOT_HATS.map((h) => h.id));
  const ownedHats: RobotHatId[] = Array.isArray(raw.ownedHats)
    ? Array.from(
        new Set<RobotHatId>(raw.ownedHats.filter((id): id is RobotHatId => allowedHatIds.has(id)))
      )
    : [];
  const equippedHatId: RobotHatId | null =
    raw.equippedHatId && ownedHats.includes(raw.equippedHatId) ? raw.equippedHatId : null;

  const hydrated: GameState = {
    ...base,
    coins: Math.max(0, raw.coins),
    totalCoinsEarned: Math.max(raw.coins, typeof raw.totalCoinsEarned === 'number' ? raw.totalCoinsEarned : raw.coins),
    diamonds: Math.max(0, Math.floor(typeof raw.diamonds === 'number' ? raw.diamonds : base.diamonds)),
    totalPizzasBaked: Math.max(0, Math.floor(typeof raw.totalPizzasBaked === 'number' ? raw.totalPizzasBaked : 0)),
    branchLevel: validBranch,
    activeWorldId,
    unlockedWorlds,
    robots: validRobots,
    unlockedRecipes,
    ownedDecor,
    ownedPets: validPets,
    activePetId,
    lastPetCuddleAt: typeof raw.lastPetCuddleAt === 'number' ? raw.lastPetCuddleAt : 0,
    ownedHats,
    equippedHatId,
    lastWheelSpinDate: typeof raw.lastWheelSpinDate === 'string' ? raw.lastWheelSpinDate : null,
    bonusWheelTickets: Math.max(
      0,
      Math.floor(typeof raw.bonusWheelTickets === 'number' ? raw.bonusWheelTickets : 0)
    ),
    totalWheelSpins: Math.max(
      0,
      Math.floor(typeof raw.totalWheelSpins === 'number' ? raw.totalWheelSpins : 0)
    ),
    feverCharge: Math.max(
      0,
      Math.min(FEVER_MAX_CHARGE, Math.floor(typeof raw.feverCharge === 'number' ? raw.feverCharge : 0))
    ),
    feverEndsAt: typeof raw.feverEndsAt === 'number' ? raw.feverEndsAt : 0,
    totalFeverParties: Math.max(
      0,
      Math.floor(typeof raw.totalFeverParties === 'number' ? raw.totalFeverParties : 0)
    ),
    vipsServed: Math.max(0, Math.floor(typeof raw.vipsServed === 'number' ? raw.vipsServed : 0)),
    maxComboReached: Math.max(1, Math.floor(typeof raw.maxComboReached === 'number' ? raw.maxComboReached : 1)),
    totalMushroomsCaught: Math.max(
      0,
      Math.floor(typeof raw.totalMushroomsCaught === 'number' ? raw.totalMushroomsCaught : 0)
    ),
    selectedTitleId: typeof raw.selectedTitleId === 'string' ? raw.selectedTitleId : null,
    boostEndsAt: typeof raw.boostEndsAt === 'number' ? raw.boostEndsAt : 0,
    lastSavedAt: typeof raw.lastSavedAt === 'number' ? raw.lastSavedAt : nowMs,
    lastDailyClaimDate: typeof raw.lastDailyClaimDate === 'string' ? raw.lastDailyClaimDate : null,
    dailyStreak: Math.max(0, Math.min(7, Math.floor(typeof raw.dailyStreak === 'number' ? raw.dailyStreak : 0))),
    missionsDate: typeof raw.missionsDate === 'string' ? raw.missionsDate : base.missionsDate,
    missions: Array.isArray(raw.missions) && raw.missions.length === 3 ? raw.missions : base.missions,
    claimedTrophies: Array.isArray(raw.claimedTrophies)
      ? raw.claimedTrophies.filter((x): x is string => typeof x === 'string')
      : [],
    muted: Boolean(raw.muted),
  };

  return syncCalendarDay(hydrated, nowMs);
}

export function formatDurationHebrew(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hours >= 12) return '12 שעות (מקסימום)';
  if (hours > 0) {
    return remMins > 0 ? `${hours} שעות ו-${remMins} דקות` : `${hours} שעות`;
  }
  return `${Math.max(1, mins)} דקות`;
}
