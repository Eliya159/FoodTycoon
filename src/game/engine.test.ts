import test from 'node:test';
import assert from 'node:assert/strict';
import {
  activateDiamondBoost,
  activatePizzaFever,
  applyBakeClick,
  applyMushroomGameResult,
  applyPassiveTick,
  buyDecor,
  buyOrUpgradePet,
  buyRecipe,
  buyRobot,
  buyRobotHat,
  calculateMushroomReward,
  calculateOfflineEarnings,
  canActivatePizzaFever,
  canClaimDailyChest,
  canCuddlePet,
  canSpinWheelFree,
  claimDailyChest,
  claimMissionReward,
  claimTrophyReward,
  completeVipOrder,
  createInitialGameState,
  createVipOrder,
  cuddleActivePet,
  decodeSaveCode,
  encodeSaveCode,
  equipRobotHat,
  formatNumber,
  getActiveChefTitle,
  getBakeCoinValue,
  getComboMultiplier,
  getComboWindowMs,
  getEmpireWorldBonusPercent,
  getPassiveCps,
  getRobotCost,
  getWorldPassiveCps,
  getWorldRecipes,
  getWorldRobots,
  hydrateAndValidateState,
  isFeverActive,
  selectActivePet,
  selectChefTitle,
  spinLuckyWheel,
  switchWorld,
  unlockWorld,
  upgradeBranch,
} from './engine';
import {
  BASE_COMBO_WINDOW_MS,
  PET_CUDDLE_COOLDOWN_MS,
  RECIPES,
  ROBOTS,
  TROPHIES,
  WHEEL_DIAMOND_COST,
  WORLDS,
} from './config';

test('formatNumber formats K, M, B, T, Q, Qi, and Sx readably', () => {
  assert.equal(formatNumber(0), '0');
  assert.equal(formatNumber(950), '950');
  assert.equal(formatNumber(1500), '1.5K');
  assert.equal(formatNumber(2340000), '2.3M');
  assert.equal(formatNumber(1200000000), '1.2B');
  assert.equal(formatNumber(3_000_000_000_000), '3T');
  assert.equal(formatNumber(4_500_000_000_000_000), '4.5Q');
  assert.equal(formatNumber(2e18), '2Qi');
  assert.equal(formatNumber(7.5e21), '7.5Sx');
});

test('fast early progression lets player afford first robot within 5 clicks', () => {
  const now = new Date('2026-05-10T10:00:00Z').getTime();
  let state = createInitialGameState(now);
  const firstRobotCost = getRobotCost('dough_bot', 0);
  assert.equal(firstRobotCost, 15);

  for (let i = 1; i <= 5; i++) {
    const res = applyBakeClick(state, i, now);
    state = res.nextState;
  }

  assert.ok(state.coins >= firstRobotCost, `Expected >= ${firstRobotCost} coins, got ${state.coins}`);
  const afterBuy = buyRobot(state, 'dough_bot');
  assert.ok(afterBuy);
  assert.equal(afterBuy.robots.dough_bot, 1);
  assert.equal(getPassiveCps(afterBuy, now), 1);
});

test('combo multiplier scales at streak 5 (x2) and 12 (x3) and triggers golden burst on 10th pizza', () => {
  assert.equal(getComboMultiplier(1), 1);
  assert.equal(getComboMultiplier(5), 2);
  assert.equal(getComboMultiplier(12), 3);

  const now = new Date('2026-05-10T10:00:00Z').getTime();
  let state = createInitialGameState(now);
  state = { ...state, totalPizzasBaked: 9 };
  const tenth = applyBakeClick(state, 12, now);
  assert.equal(tenth.isGoldenBurst, true);
  assert.equal(tenth.comboMultiplier, 3);
  // Base 3 * x3 combo * x3 golden burst = 27
  assert.equal(tenth.earnedCoins, 27);
});

test('decor and branch upgrades multiply passive CPS and click income', () => {
  const now = new Date('2026-05-10T10:00:00Z').getTime();
  let state = createInitialGameState(now);
  state = { ...state, coins: 10000, robots: { ...state.robots, dough_bot: 10 } };
  assert.equal(getPassiveCps(state, now), 10);

  // Branch Lv2 adds +25%, Neon Sign adds +15% => 1.4x => 14 CPS
  state = upgradeBranch(state)!;
  assert.equal(state.branchLevel, 2);
  state = buyDecor(state, 'neon_sign')!;
  assert.equal(getPassiveCps(state, now), 14);

  // Diamond 2x boost doubles CPS to 28
  state = { ...state, diamonds: 10 };
  state = activateDiamondBoost(state, now)!;
  assert.equal(getPassiveCps(state, now), 28);
});

test('offline earnings require >= 60s absence and cap at 12 hours', () => {
  const start = new Date('2026-05-10T08:00:00Z').getTime();
  let state = createInitialGameState(start);
  state = { ...state, robots: { ...state.robots, sauce_bot: 2 }, lastSavedAt: start }; // 10 CPS

  // 30s away -> null
  assert.equal(calculateOfflineEarnings(state, start + 30 * 1000), null);

  // 5 minutes away -> 300 * 10 = 3000 coins
  const fiveMin = calculateOfflineEarnings(state, start + 300 * 1000);
  assert.ok(fiveMin);
  assert.equal(fiveMin.coinsEarned, 3000);
  assert.equal(fiveMin.cappedAtTwelveHours, false);

  // 20 hours away -> capped at 12 hours (43200s * 10 = 432000)
  const twentyHours = calculateOfflineEarnings(state, start + 20 * 3600 * 1000);
  assert.ok(twentyHours);
  assert.equal(twentyHours.coinsEarned, 432000);
  assert.equal(twentyHours.cappedAtTwelveHours, true);
});

test('daily chest streak increments across consecutive calendar days and prevents double claim', () => {
  const day1 = new Date('2026-05-10T10:00:00Z').getTime();
  const day2 = new Date('2026-05-11T11:00:00Z').getTime();
  const state = createInitialGameState(day1);

  assert.equal(canClaimDailyChest(state, day1), true);
  const res1 = claimDailyChest(state, day1);
  assert.ok(res1);
  assert.equal(res1.reward.day, 1);
  assert.equal(canClaimDailyChest(res1.nextState, day1), false);
  assert.equal(claimDailyChest(res1.nextState, day1), null);

  assert.equal(canClaimDailyChest(res1.nextState, day2), true);
  const res2 = claimDailyChest(res1.nextState, day2);
  assert.ok(res2);
  assert.equal(res2.reward.day, 2);
  assert.equal(res2.nextState.dailyStreak, 2);
});

test('VIP order completion and mission claim award coins and diamonds', () => {
  const now = new Date('2026-05-10T10:00:00Z').getTime();
  let state = createInitialGameState(now);
  const vip = createVipOrder(state, now);
  state = completeVipOrder(state, vip, now);
  assert.equal(state.vipsServed, 1);
  assert.ok(state.coins >= vip.rewardCoins);
  assert.ok(state.feverCharge > 0);

  // Finish first mission (bake_pizzas)
  const firstMission = state.missions[0];
  state = {
    ...state,
    missions: state.missions.map((m, i) => (i === 0 ? { ...m, progress: m.target } : m)),
  };
  const afterClaim = claimMissionReward(state, firstMission.id);
  assert.ok(afterClaim);
  assert.equal(afterClaim.missions[0].claimed, true);
  assert.equal(afterClaim.coins, state.coins + firstMission.rewardCoins);
});

test('comprehensive trophies unlock for 100 pizzas, all 5 robots, 1M coins, and allow equipping chef titles', () => {
  const now = new Date('2026-05-10T10:00:00Z').getTime();
  let state = createInitialGameState(now);
  assert.equal(getActiveChefTitle(state), 'שף צעיר 🍕');

  state = {
    ...state,
    totalPizzasBaked: 100,
    totalCoinsEarned: 1_000_000,
    robots: {
      ...state.robots,
      dough_bot: 1,
      sauce_bot: 1,
      turbo_oven: 1,
      delivery_drone: 1,
      holo_chef: 1,
    },
  };

  const baker100 = TROPHIES.find((t) => t.id === 'baker_100')!;
  const all5 = TROPHIES.find((t) => t.id === 'all_5_robots')!;
  const millionaire = TROPHIES.find((t) => t.id === 'first_millionaire')!;

  assert.equal(baker100.check(state), true);
  assert.equal(all5.check(state), true);
  assert.equal(millionaire.check(state), true);

  const claimed1 = claimTrophyReward(state, 'baker_100')!;
  assert.equal(claimed1.diamonds, state.diamonds + baker100.rewardDiamonds);
  assert.equal(getActiveChefTitle(claimed1), baker100.chefTitle);

  const claimed2 = claimTrophyReward(claimed1, 'first_millionaire')!;
  const equipped = selectChefTitle(claimed2, 'first_millionaire')!;
  assert.equal(getActiveChefTitle(equipped), millionaire.chefTitle);

  assert.equal(selectChefTitle(equipped, 'space_chef'), null);
});

test('bonus mushroom mini-game rewards diamonds, coins, boost at 10+ catches, and updates mushroom count', () => {
  const now = new Date('2026-05-10T10:00:00Z').getTime();
  let state = createInitialGameState(now);
  const res = calculateMushroomReward(state, 12, 2, now);
  assert.equal(res.caughtCount, 12);
  assert.equal(res.goldenCaught, 2);
  assert.ok(res.rewardDiamonds >= 7);
  assert.ok(res.rewardCoins > 0);
  assert.equal(res.boostSeconds, 30);

  state = applyMushroomGameResult(state, res, now);
  assert.equal(state.totalMushroomsCaught, 12);
  assert.equal(state.diamonds, 3 + res.rewardDiamonds);
  assert.ok(state.boostEndsAt > now);
});

test('robotic pets enforce milestones, boost click/passive/combo, and support cuddle cooldown', () => {
  const now = new Date('2026-05-10T10:00:00Z').getTime();
  let state = createInitialGameState(now);
  state = { ...state, coins: 1000, diamonds: 20 };

  // Robo-cat requires 2 robot types
  assert.equal(buyOrUpgradePet(state, 'robo_cat'), null);

  // Adopt Robo-Puppy (350 coins)
  state = buyOrUpgradePet(state, 'robo_puppy')!;
  assert.equal(state.ownedPets.robo_puppy, 1);
  assert.equal(state.activePetId, 'robo_puppy');
  assert.equal(state.coins, 650);

  // Cuddle works immediately once, then respects cooldown
  assert.equal(canCuddlePet(state, now), true);
  const cuddle = cuddleActivePet(state, now)!;
  assert.ok(cuddle.bonusCoins >= 25);
  assert.ok(cuddle.nextState.feverCharge > 0);
  assert.equal(canCuddlePet(cuddle.nextState, now + 5000), false);
  assert.equal(canCuddlePet(cuddle.nextState, now + PET_CUDDLE_COOLDOWN_MS), true);

  // Unlock 2 robot types -> adopt Robo-Cat -> extends combo window
  state = {
    ...cuddle.nextState,
    robots: { ...cuddle.nextState.robots, dough_bot: 1, sauce_bot: 1 },
  };
  assert.equal(getComboWindowMs(state), BASE_COMBO_WINDOW_MS);
  state = buyOrUpgradePet(state, 'robo_cat')!;
  assert.equal(state.ownedPets.robo_cat, 1);
  assert.ok(getComboWindowMs(state) > BASE_COMBO_WINDOW_MS);

  // Switch active pet back to robo_puppy
  state = selectActivePet(state, 'robo_puppy')!;
  assert.equal(state.activePetId, 'robo_puppy');

  // Trophy pet_bestie unlocked
  const petTrophy = TROPHIES.find((t) => t.id === 'pet_bestie')!;
  assert.equal(petTrophy.check(state), true);
});

test('robot hats gate by milestones, auto-equip on purchase, and apply cumulative bonuses', () => {
  const now = new Date('2026-05-10T10:00:00Z').getTime();
  let state = createInitialGameState(now);
  state = {
    ...state,
    coins: 5000,
    diamonds: 30,
    robots: { ...state.robots, dough_bot: 10 },
  };

  // Chef hat requires 25 pizzas
  assert.equal(buyRobotHat(state, 'chef_hat'), null);

  // Buy Pirate Hat (6 diamonds, no milestone)
  state = buyRobotHat(state, 'pirate_hat')!;
  assert.equal(state.equippedHatId, 'pirate_hat');
  assert.equal(state.diamonds, 24);

  // Unlock Chef Hat after 25 pizzas + Star Glasses -> 3 hats unlocks fashion_crew trophy
  state = { ...state, totalPizzasBaked: 25 };
  state = buyRobotHat(state, 'chef_hat')!;
  state = buyRobotHat(state, 'star_glasses')!;
  assert.equal(state.ownedHats.length, 3);
  assert.equal(state.equippedHatId, 'star_glasses');
  // Chef (+5%) + Star Glasses (+8%) = +13% passive CPS on 10 dough_bots => 11.3 CPS
  assert.equal(getPassiveCps(state, now), 11.3);

  // Unequip works cleanly
  state = equipRobotHat(state, null)!;
  assert.equal(state.equippedHatId, null);

  const fashionTrophy = TROPHIES.find((t) => t.id === 'fashion_crew')!;
  assert.equal(fashionTrophy.check(state), true);
});

test('daily lucky wheel grants 1 free spin per day, then tickets, then diamonds', () => {
  const day1 = new Date('2026-05-10T10:00:00Z').getTime();
  const day2 = new Date('2026-05-11T10:00:00Z').getTime();
  let state = createInitialGameState(day1);
  state = { ...state, diamonds: 5, bonusWheelTickets: 1 };

  assert.equal(canSpinWheelFree(state, day1), true);
  // Spin 1: Free daily spin landing on slice 1 (+4 diamonds)
  const spin1 = spinLuckyWheel(state, day1, 1)!;
  assert.equal(spin1.result.usedCostType, 'free_daily');
  assert.equal(spin1.result.diamondsAwarded, 4);
  assert.equal(spin1.nextState.diamonds, 9);
  assert.equal(canSpinWheelFree(spin1.nextState, day1), false);

  // Spin 2: Uses bonus ticket landing on slice 4 (instant fever!)
  const spin2 = spinLuckyWheel(spin1.nextState, day1, 4)!;
  assert.equal(spin2.result.usedCostType, 'ticket');
  assert.equal(spin2.result.triggeredFever, true);
  assert.equal(isFeverActive(spin2.nextState, day1), true);
  assert.equal(spin2.nextState.bonusWheelTickets, 0);

  // Spin 3: Costs 4 diamonds landing on slice 0 (coins)
  const spin3 = spinLuckyWheel(spin2.nextState, day1, 0)!;
  assert.equal(spin3.result.usedCostType, 'diamonds');
  assert.equal(spin3.nextState.diamonds, spin2.nextState.diamonds - WHEEL_DIAMOND_COST);
  assert.ok(spin3.result.coinsAwarded >= 120);

  // Next calendar day restores free spin
  assert.equal(canSpinWheelFree(spin3.nextState, day2), true);
});

test('pizza party fever charges to 100%, triples earnings for 15s, and awards ticket on 3rd party', () => {
  const now = new Date('2026-05-10T10:00:00Z').getTime();
  let state = createInitialGameState(now);
  state = { ...state, robots: { ...state.robots, dough_bot: 10 }, feverCharge: 96, totalFeverParties: 2 };

  assert.equal(canActivatePizzaFever(state, now), false);
  // One bake adds +4 charge -> reaches 100
  const baked = applyBakeClick(state, 1, now);
  state = baked.nextState;
  assert.equal(state.feverCharge, 100);
  assert.equal(canActivatePizzaFever(state, now), true);

  const normalClick = getBakeCoinValue(state, 1, now, false);
  const normalCps = getPassiveCps(state, now);

  const activated = activatePizzaFever(state, now)!;
  assert.equal(activated.awardedTicket, true);
  assert.equal(activated.nextState.bonusWheelTickets, 1);
  assert.equal(activated.nextState.totalFeverParties, 3);
  assert.equal(isFeverActive(activated.nextState, now), true);
  assert.equal(getBakeCoinValue(activated.nextState, 1, now, false), normalClick * 3);
  assert.equal(getPassiveCps(activated.nextState, now), normalCps * 3);

  const partyTrophy = TROPHIES.find((t) => t.id === 'party_legend')!;
  assert.equal(partyTrophy.check(activated.nextState), true);
});

test('Base64 save code round-trips new fields and hydrates legacy v1 saves cleanly', () => {
  const now = new Date('2026-05-10T10:00:00Z').getTime();
  let state = createInitialGameState(now);
  state = { ...state, coins: 2000, diamonds: 14, totalMushroomsCaught: 18 };
  state = buyRecipe(state, 'corn_olives')!;
  state = buyOrUpgradePet(state, 'robo_puppy')!;
  state = buyRobotHat(state, 'pirate_hat')!;
  const tick = applyPassiveTick({ ...state, robots: { ...state.robots, dough_bot: 3 } }, 2, now);

  const code = encodeSaveCode(tick.nextState);
  assert.ok(code.startsWith('RP1-'));

  const decoded = decodeSaveCode(code, now);
  assert.ok(decoded);
  assert.equal(Math.floor(decoded.coins), Math.floor(tick.nextState.coins));
  assert.equal(decoded.ownedPets.robo_puppy, 1);
  assert.equal(decoded.activePetId, 'robo_puppy');
  assert.equal(decoded.equippedHatId, 'pirate_hat');
  assert.ok(decoded.unlockedRecipes.includes('corn_olives'));

  // Legacy v1 save without new fields hydrates safely
  const legacyHydrated = hydrateAndValidateState({ coins: 500, diamonds: 7, branchLevel: 2 }, now)!;
  assert.equal(legacyHydrated.coins, 500);
  assert.equal(legacyHydrated.activeWorldId, 'pizza');
  assert.deepEqual(legacyHydrated.unlockedWorlds, ['pizza']);
  assert.equal(legacyHydrated.robots.rocket_courier, 0);
  assert.equal(legacyHydrated.robots.patty_flipper, 0);
  assert.equal(legacyHydrated.ownedPets.robo_puppy, 0);
  assert.equal(legacyHydrated.ownedHats.length, 0);
  assert.equal(legacyHydrated.feverCharge, 0);

  assert.equal(decodeSaveCode('INVALID-CODE-$$$'), null);
});

test('5 restaurant worlds, 28 robots, and 30 recipes are configured cleanly with Pizza expansions', () => {
  assert.equal(WORLDS.length, 5);
  assert.equal(ROBOTS.length, 28);
  assert.equal(RECIPES.length, 30);

  assert.equal(getWorldRobots('pizza').length, 8);
  assert.equal(getWorldRecipes('pizza').length, 10);
  for (const wId of ['burger', 'sushi', 'icecream', 'bakery'] as const) {
    assert.equal(getWorldRobots(wId).length, 5);
    assert.equal(getWorldRecipes(wId).length, 5);
  }

  let state = createInitialGameState(1000);
  state = { ...state, coins: 20_000_000 };
  // Can buy the 3 new Pizza ultra-robots and 4 new Pizza elite recipes
  state = buyRobot(state, 'rocket_courier')!;
  state = buyRobot(state, 'quantum_factory')!;
  state = buyRobot(state, 'galactic_mega_chef')!;
  assert.equal(state.robots.rocket_courier, 1);
  assert.equal(state.robots.quantum_factory, 1);
  assert.equal(state.robots.galactic_mega_chef, 1);

  state = buyRecipe(state, 'unicorn_sparkle')!;
  state = buyRecipe(state, 'fire_dragon')!;
  state = buyRecipe(state, 'bubble_galaxy')!;
  state = buyRecipe(state, 'cosmic_diamond')!;
  assert.ok(state.unlockedRecipes.includes('cosmic_diamond'));

  // Cannot buy Burger robot while Burger world is locked
  assert.equal(buyRobot(state, 'patty_flipper'), null);
});

test('multi-world unlocking enforces Space Branch Lv4, diamonds, sequential order, combined CPS, and monotonic pricing', () => {
  const now = new Date('2026-05-10T10:00:00Z').getTime();
  let state = createInitialGameState(now);
  state = {
    ...state,
    coins: 10_000_000,
    diamonds: 15,
    branchLevel: 3,
    robots: { ...state.robots, dough_bot: 10 },
  };

  // Monotonic progression sanity across world boundaries
  assert.ok(getRobotCost('patty_flipper', 0) > getRobotCost('galactic_mega_chef', 0));
  assert.ok(getRobotCost('rice_bot', 0) > getRobotCost('mega_burger_bot', 0));
  assert.ok(getRobotCost('scoop_bot', 0) > getRobotCost('dragon_sushi_master', 0));
  assert.ok(getRobotCost('frosting_bot', 0) > getRobotCost('frost_wizard_bot', 0));

  // Burger requires branchLevel >= 4 (Space Mega-Pizzeria)
  assert.equal(unlockWorld(state, 'burger'), null);

  // Burger also requires 10 diamonds even at branchLevel 4
  assert.equal(unlockWorld({ ...state, branchLevel: 4, diamonds: 9 }, 'burger'), null);

  // Cannot skip directly to Sushi before unlocking Burger
  assert.equal(
    unlockWorld({ ...state, branchLevel: 4, coins: 10_000_000_000, diamonds: 100 }, 'sushi'),
    null
  );

  state = { ...state, branchLevel: 4 };
  const pizzaCpsBefore = getPassiveCps(state, now);

  // Unlock Burger World: deducts 2.5M coins & 10 diamonds, auto-switches, grants +25% Empire bonus
  state = unlockWorld(state, 'burger')!;
  assert.equal(state.activeWorldId, 'burger');
  assert.equal(state.coins, 7_500_000);
  assert.equal(state.diamonds, 5);
  assert.ok(state.unlockedWorlds.includes('burger'));
  assert.ok(state.unlockedRecipes.includes('classic_cheese_burger'));
  assert.equal(getEmpireWorldBonusPercent(state), 25);
  assert.ok(getPassiveCps(state, now) > pizzaCpsBefore);

  // Buy a Burger robot (3.2M) and confirm combined CPS equals Pizza CPS + Burger CPS
  state = buyRobot(state, 'patty_flipper')!;
  const pizzaCps = getWorldPassiveCps(state, 'pizza', now);
  const burgerCps = getWorldPassiveCps(state, 'burger', now);
  const totalCps = getPassiveCps(state, now);
  assert.ok(pizzaCps > 0 && burgerCps > 0);
  assert.ok(Math.abs(totalCps - (pizzaCps + burgerCps)) <= 1);

  // Free switch back to Pizza keeps both worlds producing passive coins
  const backToPizza = switchWorld(state, 'pizza')!;
  assert.equal(backToPizza.activeWorldId, 'pizza');
  assert.equal(getPassiveCps(backToPizza, now), totalCps);

  // Cannot switch to locked world
  assert.equal(switchWorld(backToPizza, 'sushi'), null);
});

test('Empire trophies unlock sequentially across all 5 worlds with +225% bonus and save-code round-trip', () => {
  const now = new Date('2026-05-10T10:00:00Z').getTime();
  let state = createInitialGameState(now);
  state = { ...state, coins: 10e15, diamonds: 150, branchLevel: 4 };

  // Strict sequential order enforced
  assert.equal(unlockWorld(state, 'sushi'), null);
  assert.equal(unlockWorld(state, 'icecream'), null);
  assert.equal(unlockWorld(state, 'bakery'), null);

  state = unlockWorld(state, 'burger')!;
  assert.equal(unlockWorld(state, 'icecream'), null);
  state = unlockWorld(state, 'sushi')!;
  assert.equal(unlockWorld(state, 'bakery'), null);
  state = unlockWorld(state, 'icecream')!;
  state = unlockWorld(state, 'bakery')!;

  assert.equal(state.unlockedWorlds.length, 5);
  assert.equal(state.diamonds, 30); // 150 - (10 + 20 + 35 + 55)
  assert.equal(getEmpireWorldBonusPercent(state), 225); // 25+40+60+100

  const traveler = TROPHIES.find((t) => t.id === 'world_traveler')!;
  const emperor = TROPHIES.find((t) => t.id === 'food_emperor')!;
  assert.equal(traveler.check(state), true);
  assert.equal(emperor.check(state), true);

  const code = encodeSaveCode(state);
  const restored = decodeSaveCode(code, now)!;
  assert.equal(restored.activeWorldId, 'bakery');
  assert.equal(restored.unlockedWorlds.length, 5);
  assert.ok(restored.unlockedRecipes.includes('pink_classic_donut'));
});

