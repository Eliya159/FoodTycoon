import React, { useState } from 'react';
import { Globe2 } from 'lucide-react';
import {
  BRANCH_LEVELS,
  BOOST_DIAMOND_COST,
  DECOR_ITEMS,
  PETS,
  ROBOT_HATS,
} from '../game/config';
import {
  formatNumber,
  getPetCost,
  getRobotCost,
  getTotalBonusMultiplier,
  getWorldDef,
  getWorldRecipes,
  getWorldRobots,
} from '../game/engine';
import { DecorId, GameState, PetId, RecipeId, RobotHatId, RobotId, ShopTab } from '../game/types';
import { DecorIcon, PetSprite, RobotHatIcon, RobotSprite } from './svg/CharacterSprites';
import { CoinIcon, DiamondIcon, PizzaArt } from './svg/PizzaIcons';

interface ShopPanelProps {
  state: GameState;
  activeTab: ShopTab;
  onSelectTab: (tab: ShopTab) => void;
  onBuyRobot: (id: RobotId) => void;
  onBuyRecipe: (id: RecipeId) => void;
  onBuyDecor: (id: DecorId) => void;
  onUpgradeBranch: () => void;
  onActivateBoost: () => void;
  onBuyOrUpgradePet: (id: PetId) => void;
  onSelectActivePet: (id: PetId) => void;
  onBuyRobotHat: (id: RobotHatId) => void;
  onEquipRobotHat: (id: RobotHatId | null) => void;
  onOpenWorldMap: () => void;
  boostSecondsLeft: number;
}

export const ShopPanel: React.FC<ShopPanelProps> = ({
  state,
  activeTab,
  onSelectTab,
  onBuyRobot,
  onBuyRecipe,
  onBuyDecor,
  onUpgradeBranch,
  onActivateBoost,
  onBuyOrUpgradePet,
  onSelectActivePet,
  onBuyRobotHat,
  onEquipRobotHat,
  onOpenWorldMap,
  boostSecondsLeft,
}) => {
  const [styleSubTab, setStyleSubTab] = useState<'pets' | 'hats'>('pets');

  const activeWorld = getWorldDef(state.activeWorldId);
  const worldRobots = getWorldRobots(state.activeWorldId);
  const worldRecipes = getWorldRecipes(state.activeWorldId);
  const bonusMult = getTotalBonusMultiplier(state);
  const nextBranch =
    state.branchLevel < 4
      ? BRANCH_LEVELS.find((b) => b.level === state.branchLevel + 1) ?? null
      : null;

  const affordableRobots = worldRobots.filter(
    (r) => state.coins >= getRobotCost(r.id, state.robots[r.id] || 0)
  ).length;
  const affordableRecipes = worldRecipes.filter(
    (r) => !state.unlockedRecipes.includes(r.id) && state.coins >= r.cost
  ).length;
  const affordablePets = PETS.filter((p) => {
    const lvl = state.ownedPets[p.id] || 0;
    if (lvl >= p.maxLevel) return false;
    if (lvl === 0 && !p.checkRequirement(state)) return false;
    const cost = getPetCost(p.id, lvl);
    return state.coins >= cost.coins && state.diamonds >= cost.diamonds;
  }).length;
  const affordableHats = ROBOT_HATS.filter(
    (h) =>
      !state.ownedHats.includes(h.id) &&
      h.checkRequirement(state) &&
      state.coins >= h.coinCost &&
      state.diamonds >= h.diamondCost
  ).length;
  const affordableStyleTotal = affordablePets + affordableHats;

  const affordableDecor =
    DECOR_ITEMS.filter((d) => !state.ownedDecor.includes(d.id) && state.coins >= d.cost).length +
    (nextBranch && state.coins >= nextBranch.upgradeCost ? 1 : 0);

  const ownedPetsCount = Object.values(state.ownedPets).filter((lvl) => lvl > 0).length;

  return (
    <section
      aria-label="חנות שדרוגים"
      className="flex flex-col h-full bg-[#FFFDF7] rounded-3xl border-[3px] border-[#2B1B17] overflow-hidden shadow-md"
    >
      {/* 4-Tab Bar (clean single-line labels at 390px mobile and 1440px desktop) */}
      <div
        role="tablist"
        aria-label="קטגוריות חנות"
        className="grid grid-cols-4 gap-1 sm:gap-1.5 p-1.5 sm:p-2 bg-[#FFF1D6] border-b-[3px] border-[#2B1B17]"
      >
        {(
          [
            { id: 'robots' as ShopTab, label: 'רובוטים', shortLabel: 'רובוטים', emoji: '🤖', count: affordableRobots },
            { id: 'recipes' as ShopTab, label: 'מתכונים', shortLabel: 'מתכונים', emoji: activeWorld.emoji, count: affordableRecipes },
            { id: 'pets_style' as ShopTab, label: 'חיות וסטייל', shortLabel: 'סטייל', emoji: '🐾', count: affordableStyleTotal },
            { id: 'decor' as ShopTab, label: 'עיצוב', shortLabel: 'עיצוב', emoji: '✨', count: affordableDecor },
          ] as const
        ).map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={tab.label}
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex items-center justify-center gap-1 py-2 px-1 sm:px-2 rounded-2xl font-display font-extrabold text-xs sm:text-sm whitespace-nowrap transition-colors cursor-pointer min-h-[46px] border-2 ${
                isActive
                  ? 'bg-[#E53935] text-white border-[#2B1B17] shadow-sm'
                  : 'bg-[#FFFDF7] text-[#2B1B17] border-[#E5C99B] hover:bg-[#FFE9C2]'
              }`}
            >
              <span aria-hidden="true">{tab.emoji}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
              <span className="hidden sm:inline">{tab.label}</span>
              {tab.count > 0 && !isActive && (
                <span
                  aria-label={`${tab.count} זמינים לקנייה`}
                  className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#16A34A] text-white text-[10px] font-black tabular-nums"
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Scrollable Upgrade Cards */}
      <div className="flex-1 overflow-y-auto p-2.5 sm:p-3 space-y-2 sm:space-y-2.5">
        {activeTab === 'robots' && (
          <>
            <div
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl border-2"
              style={{
                backgroundColor: activeWorld.badgeBg,
                borderColor: activeWorld.accentColor,
              }}
            >
              <span className="text-xs font-display font-black text-[#2B1B17] truncate">
                {activeWorld.emoji} רובוטים של {activeWorld.name} ({worldRobots.length})
              </span>
              <button
                type="button"
                onClick={onOpenWorldMap}
                className="shrink-0 px-2.5 py-1 rounded-xl bg-white/90 hover:bg-white text-[#0C4A6E] border border-[#0284C7] font-display font-extrabold text-[11px] flex items-center gap-1 cursor-pointer"
              >
                <Globe2 className="w-3.5 h-3.5" />
                <span>החלף עולם</span>
              </button>
            </div>
            {worldRobots.map((robot) => {
              const level = state.robots[robot.id] || 0;
              const cost = getRobotCost(robot.id, level);
              const canAfford = state.coins >= cost;
              const cpsAdded = Math.round(robot.baseCps * bonusMult * 10) / 10;

              return (
                <div
                  key={robot.id}
                  data-testid={`robot-card-${robot.id}`}
                  className={`flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-2xl border-2 transition-colors ${
                    canAfford
                      ? 'bg-[#FFF9EB] border-[#D99B43]'
                      : 'bg-[#FAF5EB] border-[#E8D8BE]'
                  }`}
                >
                <div className="pedestal-3d shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-b from-[#FFFFFF] via-[#FFF9EE] to-[#F1DFC1] border-2 border-[#E2C9A2] shadow-inner flex items-center justify-center">
                  <RobotSprite id={robot.id} size={54} hatId={state.equippedHatId} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-extrabold text-sm sm:text-base text-[#2B1B17] truncate">
                      {robot.name}
                    </h3>
                    <span className="text-xs font-extrabold text-[#0369A1] tabular-nums whitespace-nowrap">
                      רמה {level}
                    </span>
                  </div>
                  <p className="text-xs text-[#6B4E42] leading-snug mt-0.5">
                    {robot.description}
                  </p>
                  <div className="mt-1 text-xs font-bold text-[#15803D] tabular-nums">
                    <span dir="ltr">+{formatNumber(cpsAdded)}</span> מטבעות/שנ׳ לכל רמה
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => onBuyRobot(robot.id)}
                  aria-label={`קנה ${robot.name} ב-${formatNumber(cost)} מטבעות`}
                  className={`shrink-0 min-w-[92px] min-h-[48px] px-3 py-2 rounded-2xl font-display font-extrabold text-sm flex flex-col items-center justify-center border-2 tabular-nums ${
                    canAfford
                      ? 'bg-[#16A34A] hover:bg-[#15803D] text-white border-[#14532D] btn-tactile cursor-pointer'
                      : 'bg-[#E7DDD0] text-[#78655B] border-[#C9B9A6] cursor-not-allowed'
                  }`}
                >
                  <span className="text-[11px] leading-none opacity-90">
                    {level === 0 ? 'קנה' : 'שדרג'}
                  </span>
                  <span className="flex items-center gap-1 mt-0.5 leading-none">
                    <span>{formatNumber(cost)}</span>
                    <CoinIcon className="w-4 h-4" />
                  </span>
                </button>
              </div>
              );
            })}
          </>
        )}

        {activeTab === 'pets_style' && (
          <div className="space-y-2.5">
            {/* Inner Switcher: Pets vs Robot Hats */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#FFF1D6] border-2 border-[#E5C99B]">
              <button
                type="button"
                data-testid="subtab-pets"
                onClick={() => setStyleSubTab('pets')}
                className={`py-2 px-2.5 rounded-xl font-display font-extrabold text-xs sm:text-sm min-h-[42px] whitespace-nowrap cursor-pointer transition-colors flex items-center justify-center gap-1.5 ${
                  styleSubTab === 'pets'
                    ? 'bg-[#EA580C] text-white shadow-sm'
                    : 'text-[#6B4E42] hover:bg-[#FFE9C2]'
                }`}
              >
                <span>🐾 חיות מחמד ({ownedPetsCount}/{PETS.length})</span>
              </button>
              <button
                type="button"
                data-testid="subtab-hats"
                onClick={() => setStyleSubTab('hats')}
                className={`py-2 px-2.5 rounded-xl font-display font-extrabold text-xs sm:text-sm min-h-[42px] whitespace-nowrap cursor-pointer transition-colors flex items-center justify-center gap-1.5 ${
                  styleSubTab === 'hats'
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'text-[#6B4E42] hover:bg-[#FFE9C2]'
                }`}
              >
                <span>🎩 כובעים ({state.ownedHats.length}/{ROBOT_HATS.length})</span>
              </button>
            </div>

            {styleSubTab === 'pets' && (
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-[#6B4E42] px-1">
                  חיות המחמד מתרוצצות בפיצרייה! לחצו עליהן על הבמה לליטוף ומטבעות בונוס.
                </p>
                {PETS.map((pet) => {
                  const level = state.ownedPets[pet.id] || 0;
                  const isOwned = level > 0;
                  const isMax = level >= pet.maxLevel;
                  const isActive = state.activePetId === pet.id;
                  const meetsReq = isOwned || pet.checkRequirement(state);
                  const cost = getPetCost(pet.id, level);
                  const canAfford =
                    !isMax &&
                    meetsReq &&
                    state.coins >= cost.coins &&
                    state.diamonds >= cost.diamonds;

                  return (
                    <div
                      key={pet.id}
                      data-testid={`pet-card-${pet.id}`}
                      className={`p-3 rounded-2xl border-2 space-y-2 ${
                        isActive
                          ? 'bg-[#FFF7ED] border-[#EA580C]'
                          : isOwned
                            ? 'bg-[#F0FDF4] border-[#86EFAC]'
                            : canAfford
                              ? 'bg-[#FFF9EB] border-[#D99B43]'
                              : 'bg-[#FAF5EB] border-[#E8D8BE]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="pedestal-3d shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-b from-[#FFFFFF] via-[#FFF9EE] to-[#F1DFC1] border-2 border-[#E2C9A2] shadow-inner flex items-center justify-center">
                          <PetSprite id={pet.id} size={58} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display font-black text-sm sm:text-base text-[#2B1B17] truncate">
                              {pet.name} · &quot;{pet.nickname}&quot;
                            </h3>
                            <span className="text-xs font-extrabold text-[#9A3412] tabular-nums whitespace-nowrap">
                              {isOwned ? `רמה ${level}/${pet.maxLevel}` : 'חדש!'}
                            </span>
                          </div>
                          <p className="text-xs text-[#6B4E42] leading-snug mt-0.5">
                            {pet.description}
                          </p>
                          <div className="mt-1 text-xs font-extrabold text-[#15803D]">
                            {pet.abilitySummary}
                          </div>
                          {!meetsReq && pet.requirementText && (
                            <div className="mt-1 text-xs font-extrabold text-[#B91C1C]">
                              🔒 {pet.requirementText}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#E8D8BE]/70">
                        {isOwned ? (
                          <button
                            type="button"
                            onClick={() => onSelectActivePet(pet.id)}
                            disabled={isActive}
                            className={`flex-1 min-h-[42px] px-3 py-1.5 rounded-xl font-display font-extrabold text-xs sm:text-sm border-2 ${
                              isActive
                                ? 'bg-[#FFEDD5] text-[#9A3412] border-[#FB923C]'
                                : 'bg-[#FFFDF7] hover:bg-[#FEF3C7] text-[#2B1B17] border-[#2B1B17] cursor-pointer'
                            }`}
                          >
                            {isActive ? '✓ מתרוצץ כעת בבמה!' : '🐾 הצג בבמה'}
                          </button>
                        ) : (
                          <span className="text-xs font-bold text-[#78655B]">
                            כל חיה מעניקה בונוס מצטבר!
                          </span>
                        )}

                        {isMax ? (
                          <div className="shrink-0 px-3 py-2 rounded-xl bg-[#DCFCE7] text-[#15803D] font-display font-black text-xs border border-[#86EFAC]">
                            ⭐ מקסימום!
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={!canAfford}
                            onClick={() => onBuyOrUpgradePet(pet.id)}
                            aria-label={`${isOwned ? 'שדרג' : 'אמץ'} ${pet.name}`}
                            className={`shrink-0 min-w-[104px] min-h-[44px] px-3 py-1.5 rounded-xl font-display font-extrabold text-xs sm:text-sm flex flex-col items-center justify-center border-2 tabular-nums ${
                              canAfford
                                ? 'bg-[#16A34A] hover:bg-[#15803D] text-white border-[#14532D] btn-tactile cursor-pointer'
                                : 'bg-[#E7DDD0] text-[#78655B] border-[#C9B9A6] cursor-not-allowed'
                            }`}
                          >
                            <span className="text-[11px] leading-none opacity-90">
                              {isOwned ? 'שדרג חיה' : 'אמץ עכשיו'}
                            </span>
                            <span className="flex items-center gap-1.5 mt-0.5 leading-none">
                              {cost.coins > 0 && (
                                <span className="inline-flex items-center gap-0.5">
                                  <span>{formatNumber(cost.coins)}</span>
                                  <CoinIcon className="w-3.5 h-3.5" />
                                </span>
                              )}
                              {cost.diamonds > 0 && (
                                <span className="inline-flex items-center gap-0.5">
                                  <span>{cost.diamonds}</span>
                                  <DiamondIcon className="w-3.5 h-3.5" />
                                </span>
                              )}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {styleSubTab === 'hats' && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 px-1">
                  <p className="text-xs font-bold text-[#6B4E42]">
                    הכובעים מופיעים על כל הרובוטים ונותנים בונוס אוסף קבוע!
                  </p>
                  {state.equippedHatId && (
                    <button
                      type="button"
                      onClick={() => onEquipRobotHat(null)}
                      className="shrink-0 px-2.5 py-1 rounded-xl bg-[#FEE2E2] hover:bg-[#FECACA] text-[#991B1B] border border-[#FCA5A5] font-display font-bold text-xs cursor-pointer"
                    >
                      הסר כובע
                    </button>
                  )}
                </div>

                {ROBOT_HATS.map((hat) => {
                  const isOwned = state.ownedHats.includes(hat.id);
                  const isEquipped = state.equippedHatId === hat.id;
                  const meetsReq = isOwned || hat.checkRequirement(state);
                  const canAfford =
                    !isOwned &&
                    meetsReq &&
                    state.coins >= hat.coinCost &&
                    state.diamonds >= hat.diamondCost;

                  return (
                    <div
                      key={hat.id}
                      data-testid={`hat-card-${hat.id}`}
                      className={`flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-2xl border-2 ${
                        isEquipped
                          ? 'bg-[#F5F3FF] border-[#7C3AED]'
                          : isOwned
                            ? 'bg-[#F0FDF4] border-[#86EFAC]'
                            : canAfford
                              ? 'bg-[#FFF9EB] border-[#D99B43]'
                              : 'bg-[#FAF5EB] border-[#E8D8BE]'
                      }`}
                    >
                      <div className="pedestal-3d shrink-0 w-14 h-14 sm:w-15 sm:h-15 rounded-2xl bg-gradient-to-b from-[#FFFFFF] via-[#FFF9EE] to-[#F1DFC1] border-2 border-[#E2C9A2] shadow-inner flex items-center justify-center">
                        <RobotHatIcon id={hat.id} size={50} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-extrabold text-sm sm:text-base text-[#2B1B17] truncate">
                          {hat.name}
                        </h3>
                        <p className="text-xs text-[#6B4E42] leading-snug mt-0.5">
                          {hat.description}
                        </p>
                        <div className="mt-1 text-xs font-extrabold text-[#15803D]">
                          {hat.bonusSummary}
                        </div>
                        {!meetsReq && hat.requirementText && (
                          <div className="mt-0.5 text-xs font-extrabold text-[#B91C1C]">
                            🔒 {hat.requirementText}
                          </div>
                        )}
                      </div>

                      {isOwned ? (
                        <button
                          type="button"
                          onClick={() => onEquipRobotHat(isEquipped ? null : hat.id)}
                          aria-label={isEquipped ? `הסר ${hat.name}` : `הלבש ${hat.name} לצוות`}
                          className={`shrink-0 min-w-[92px] min-h-[46px] px-2.5 py-2 rounded-2xl font-display font-extrabold text-xs sm:text-sm border-2 cursor-pointer ${
                            isEquipped
                              ? 'bg-[#7C3AED] text-white border-[#4C1D95]'
                              : 'bg-[#FFFDF7] hover:bg-[#EDE9FE] text-[#4C1D95] border-[#7C3AED] btn-tactile'
                          }`}
                        >
                          {isEquipped ? '✓ לבוש!' : 'הלבש לצוות'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={!canAfford}
                          onClick={() => onBuyRobotHat(hat.id)}
                          aria-label={`קנה ${hat.name}`}
                          className={`shrink-0 min-w-[92px] min-h-[48px] px-2.5 py-2 rounded-2xl font-display font-extrabold text-xs sm:text-sm flex flex-col items-center justify-center border-2 tabular-nums ${
                            canAfford
                              ? hat.diamondCost > 0
                                ? 'bg-[#0284C7] hover:bg-[#0369A1] text-white border-[#0C4A6E] btn-tactile cursor-pointer'
                                : 'bg-[#16A34A] hover:bg-[#15803D] text-white border-[#14532D] btn-tactile cursor-pointer'
                              : 'bg-[#E7DDD0] text-[#78655B] border-[#C9B9A6] cursor-not-allowed'
                          }`}
                        >
                          <span className="text-[11px] leading-none opacity-90">קנה סטייל</span>
                          <span className="flex items-center gap-1 mt-0.5 leading-none">
                            {hat.coinCost > 0 && (
                              <>
                                <span>{formatNumber(hat.coinCost)}</span>
                                <CoinIcon className="w-3.5 h-3.5" />
                              </>
                            )}
                            {hat.diamondCost > 0 && (
                              <>
                                <span>{hat.diamondCost}</span>
                                <DiamondIcon className="w-3.5 h-3.5" />
                              </>
                            )}
                          </span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'recipes' && (
          <>
            <div
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl border-2"
              style={{
                backgroundColor: activeWorld.badgeBg,
                borderColor: activeWorld.accentColor,
              }}
            >
              <span className="text-xs font-display font-black text-[#2B1B17] truncate">
                {activeWorld.emoji} תפריט {activeWorld.name} ({worldRecipes.length} מנות)
              </span>
              <button
                type="button"
                onClick={onOpenWorldMap}
                className="shrink-0 px-2.5 py-1 rounded-xl bg-white/90 hover:bg-white text-[#0C4A6E] border border-[#0284C7] font-display font-extrabold text-[11px] flex items-center gap-1 cursor-pointer"
              >
                <Globe2 className="w-3.5 h-3.5" />
                <span>החלף עולם</span>
              </button>
            </div>
            {worldRecipes.map((recipe) => {
              const isUnlocked = state.unlockedRecipes.includes(recipe.id);
              const canAfford = !isUnlocked && state.coins >= recipe.cost;
              const profitPerDish = Math.round(recipe.baseValue * bonusMult);

              return (
                <div
                  key={recipe.id}
                  data-testid={`recipe-card-${recipe.id}`}
                  className={`flex items-center gap-3 p-3 rounded-2xl border-2 ${
                    isUnlocked
                      ? 'bg-[#F0FDF4] border-[#86EFAC]'
                      : canAfford
                        ? 'bg-[#FFF9EB] border-[#D99B43]'
                        : 'bg-[#FAF5EB] border-[#E8D8BE]'
                  }`}
                >
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-[#FFFDF7] border-2 border-[#E8D8BE] flex items-center justify-center">
                    <PizzaArt recipeId={recipe.id} size={48} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-extrabold text-base text-[#2B1B17] truncate">
                      {recipe.name}
                    </h3>
                    <p className="text-xs text-[#6B4E42] leading-snug mt-0.5">
                      {recipe.description}
                    </p>
                    <div className="mt-1 text-xs font-bold text-[#B45309] tabular-nums">
                      רווח למנה: {formatNumber(profitPerDish)} 🪙
                    </div>
                  </div>

                  {isUnlocked ? (
                    <div className="shrink-0 min-w-[84px] text-center py-2 px-2.5 rounded-xl bg-[#DCFCE7] text-[#15803D] font-display font-extrabold text-xs border border-[#86EFAC]">
                      ✓ פתוח!
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onBuyRecipe(recipe.id)}
                      aria-label={`פתח מתכון ${recipe.name} ב-${formatNumber(recipe.cost)} מטבעות`}
                      className={`shrink-0 min-w-[92px] min-h-[48px] px-3 py-2 rounded-2xl font-display font-extrabold text-sm flex flex-col items-center justify-center border-2 tabular-nums ${
                        canAfford
                          ? 'bg-[#EA580C] hover:bg-[#C2410C] text-white border-[#7C2D12] btn-tactile cursor-pointer'
                          : 'bg-[#E7DDD0] text-[#78655B] border-[#C9B9A6] cursor-not-allowed'
                      }`}
                    >
                      <span className="text-[11px] leading-none opacity-90">פתח מתכון</span>
                      <span className="flex items-center gap-1 mt-0.5 leading-none">
                        <span>{formatNumber(recipe.cost)}</span>
                        <CoinIcon className="w-4 h-4" />
                      </span>
                    </button>
                  )}
                </div>
              );
            })}
          </>
        )}

        {activeTab === 'decor' && (
          <>
            {/* Branch Evolution Card */}
            <div className="p-3.5 rounded-2xl bg-[#FEF3C7] border-[2.5px] border-[#D97706]">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="text-xs font-extrabold text-[#92400E]">
                    🏪 שדרוג מבנה הסניף (רמה {state.branchLevel} מתוך 4)
                  </div>
                  {nextBranch ? (
                    <>
                      <h3 className="font-display font-black text-base text-[#2B1B17] mt-0.5">
                        הבא: {nextBranch.name}
                      </h3>
                      <p className="text-xs text-[#6B4E42] mt-0.5">{nextBranch.description}</p>
                      <div className="text-xs font-extrabold text-[#15803D] mt-1">
                        בונוס הכנסות לכל האימפריה: +{nextBranch.bonusPercent}%
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 className="font-display font-black text-base text-[#2B1B17] mt-0.5">
                        מגה-פיצרייה מרחפת בחלל! 🚀
                      </h3>
                      <p className="text-xs text-[#6B4E42] mt-0.5">
                        הגעת לרמה הגבוהה ביותר! כל הגלקסיה אוכלת אצלך (+120% רווחים).
                      </p>
                    </>
                  )}
                </div>

                {nextBranch && (
                  <button
                    type="button"
                    disabled={state.coins < nextBranch.upgradeCost}
                    onClick={onUpgradeBranch}
                    aria-label={`שדרג סניף אל ${nextBranch.name} ב-${formatNumber(nextBranch.upgradeCost)} מטבעות`}
                    className={`shrink-0 min-w-[96px] min-h-[50px] px-3 py-2 rounded-2xl font-display font-extrabold text-sm flex flex-col items-center justify-center border-2 tabular-nums ${
                      state.coins >= nextBranch.upgradeCost
                        ? 'bg-[#E53935] hover:bg-[#C62828] text-white border-[#7F1D1D] btn-tactile cursor-pointer'
                        : 'bg-[#E7DDD0] text-[#78655B] border-[#C9B9A6] cursor-not-allowed'
                    }`}
                  >
                    <span className="text-[11px] leading-none">שדרג סניף!</span>
                    <span className="flex items-center gap-1 mt-0.5 leading-none">
                      <span>{formatNumber(nextBranch.upgradeCost)}</span>
                      <CoinIcon className="w-4 h-4" />
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Diamond 2x Boost Card */}
            <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#E0F2FE] border-2 border-[#0284C7]">
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-extrabold text-sm sm:text-base text-[#0C4A6E]">
                  ⚡ טורבו פי 2 רווחים (2 דקות)
                </h3>
                <p className="text-xs text-[#0369A1] mt-0.5">
                  {boostSecondsLeft > 0
                    ? `פעיל כעת! נותרו ${boostSecondsLeft} שניות`
                    : 'מכפיל את כל המטבעות מאפייה ומרובוטים!'}
                </p>
              </div>
              <button
                type="button"
                disabled={state.diamonds < BOOST_DIAMOND_COST}
                onClick={onActivateBoost}
                aria-label={`הפעל בוסט פי 2 רווחים ב-${BOOST_DIAMOND_COST} יהלומים`}
                className={`shrink-0 min-w-[92px] min-h-[46px] px-3 py-2 rounded-2xl font-display font-extrabold text-sm flex items-center justify-center gap-1 border-2 tabular-nums ${
                  state.diamonds >= BOOST_DIAMOND_COST
                    ? 'bg-[#0284C7] hover:bg-[#0369A1] text-white border-[#0C4A6E] btn-tactile cursor-pointer'
                    : 'bg-[#CBD5E1] text-[#64748B] border-[#94A3B8] cursor-not-allowed'
                }`}
              >
                <span>{BOOST_DIAMOND_COST}</span>
                <DiamondIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Decor Items */}
            {DECOR_ITEMS.map((item) => {
              const owned = state.ownedDecor.includes(item.id);
              const canAfford = !owned && state.coins >= item.cost;

              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-3 p-3 rounded-2xl border-2 ${
                    owned
                      ? 'bg-[#F0FDF4] border-[#86EFAC]'
                      : canAfford
                        ? 'bg-[#FFF9EB] border-[#D99B43]'
                        : 'bg-[#FAF5EB] border-[#E8D8BE]'
                  }`}
                >
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-[#FFFDF7] border-2 border-[#E8D8BE] flex items-center justify-center">
                    <DecorIcon id={item.id} size={46} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-extrabold text-base text-[#2B1B17] truncate">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#6B4E42] leading-snug mt-0.5">
                      {item.description}
                    </p>
                    <div className="mt-1 text-xs font-bold text-[#15803D]">
                      בונוס +{item.bonusPercent}% לכל הרווחים
                    </div>
                  </div>

                  {owned ? (
                    <div className="shrink-0 min-w-[84px] text-center py-2 px-2.5 rounded-xl bg-[#DCFCE7] text-[#15803D] font-display font-extrabold text-xs border border-[#86EFAC]">
                      ✓ מוצב!
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onBuyDecor(item.id)}
                      aria-label={`קנה עיצוב ${item.name} ב-${formatNumber(item.cost)} מטבעות`}
                      className={`shrink-0 min-w-[92px] min-h-[48px] px-3 py-2 rounded-2xl font-display font-extrabold text-sm flex flex-col items-center justify-center border-2 tabular-nums ${
                        canAfford
                          ? 'bg-[#16A34A] hover:bg-[#15803D] text-white border-[#14532D] btn-tactile cursor-pointer'
                          : 'bg-[#E7DDD0] text-[#78655B] border-[#C9B9A6] cursor-not-allowed'
                      }`}
                    >
                      <span className="text-[11px] leading-none opacity-90">קנה עיצוב</span>
                      <span className="flex items-center gap-1 mt-0.5 leading-none">
                        <span>{formatNumber(item.cost)}</span>
                        <CoinIcon className="w-4 h-4" />
                      </span>
                    </button>
                  )}
                </div>
              );
            })}
          </>
        )}
      </div>
    </section>
  );
};
