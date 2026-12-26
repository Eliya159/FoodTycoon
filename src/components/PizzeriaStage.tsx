import React from 'react';
import { Globe2 } from 'lucide-react';
import { BRANCH_LEVELS, PETS, WORLDS } from '../game/config';
import {
  formatNumber,
  getActiveChefTitle,
  getEmpireWorldBonusPercent,
  getWorldDef,
  getWorldRobots,
} from '../game/engine';
import { CustomerTypeId, GameState, RecipeId, RobotId, VipOrderState } from '../game/types';
import { MushroomCartSvg } from './MushroomMiniGame';
import { CustomerSprite, DecorIcon, PetSprite, RobotSprite } from './svg/CharacterSprites';
import { DynamicShadowContext } from './svg/Character3DDefs';
import { CoinIcon, DiamondIcon, PizzaArt } from './svg/PizzaIcons';

export interface FloatingCoinPopup {
  id: number;
  text: string;
  xPercent: number;
  yPercent: number;
  isGolden?: boolean;
}

export interface ConfettiPiece {
  id: number;
  left: number;
  color: string;
  delay: number;
}

const FLYING_ROBOT_IDS = new Set<RobotId>([
  'delivery_drone',
  'rocket_courier',
  'sprinkle_drone',
]);

interface PizzeriaStageProps {
  state: GameState;
  currentCustomer: { id: CustomerTypeId; name: string };
  wantedRecipe: RecipeId;
  customerJoyKey: number;
  vipOrder: VipOrderState | null;
  vipSecondsLeft: number;
  onVipClick: () => void;
  mushroomCartSecondsLeft: number;
  onStartMushroomGame: () => void;
  feverSecondsLeft: number;
  canCuddleActivePet: boolean;
  petJoyKey: number;
  onCuddlePet: () => void;
  onOpenWorldMap: () => void;
  unlockableWorldsCount: number;
  floatingPopups: FloatingCoinPopup[];
  confetti: ConfettiPiece[];
  ovenFlash: boolean;
}

export const PizzeriaStage: React.FC<PizzeriaStageProps> = ({
  state,
  currentCustomer,
  wantedRecipe,
  customerJoyKey,
  vipOrder,
  vipSecondsLeft,
  onVipClick,
  mushroomCartSecondsLeft,
  onStartMushroomGame,
  feverSecondsLeft,
  canCuddleActivePet,
  petJoyKey,
  onCuddlePet,
  onOpenWorldMap,
  unlockableWorldsCount,
  floatingPopups,
  confetti,
  ovenFlash,
}) => {
  const worldDef = getWorldDef(state.activeWorldId);
  const branchInfo = BRANCH_LEVELS.find((b) => b.level === state.branchLevel) || BRANCH_LEVELS[0];
  const chefTitle = getActiveChefTitle(state);
  const empireBonusPct = getEmpireWorldBonusPercent(state);
  const activePetDef = state.activePetId
    ? PETS.find((p) => p.id === state.activePetId) ?? null
    : null;
  const hasNeon = state.ownedDecor.includes('neon_sign');
  const hasSlushie = state.ownedDecor.includes('slushie_machine');
  const hasCarpet = state.ownedDecor.includes('red_carpet');
  const hasDisco = state.ownedDecor.includes('disco_ball');
  const isFever = feverSecondsLeft > 0;

  const isPizzaWorld = state.activeWorldId === 'pizza';
  const isDarkStage = isPizzaWorld ? state.branchLevel >= 3 : worldDef.isDarkTheme;
  const hasTopAwning =
    (isPizzaWorld && state.branchLevel === 1) ||
    state.activeWorldId === 'icecream' ||
    state.activeWorldId === 'bakery';
  const topOverlayClass = hasTopAwning ? 'top-13 sm:top-14' : 'top-3';

  // Active-world owned robots split into sky flyers vs behind-counter kitchen crew
  const worldRobots = getWorldRobots(state.activeWorldId);
  const ownedFlyers = worldRobots.filter(
    (r) => FLYING_ROBOT_IDS.has(r.id) && (state.robots[r.id] || 0) > 0
  );
  const ownedGround = worldRobots.filter(
    (r) => !FLYING_ROBOT_IDS.has(r.id) && (state.robots[r.id] || 0) > 0
  );

  // Split ground crew cleanly across right & left kitchen stations so the counter center stays visible
  const showDefaultPizzaOven = isPizzaWorld && (state.robots.turbo_oven || 0) === 0;
  const splitIdx = Math.ceil(ownedGround.length / 2);
  const rightKitchenRobots = ownedGround.slice(0, splitIdx);
  const leftKitchenRobots = ownedGround.slice(splitIdx);
  const groundRobotSize = ownedGround.length >= 5 ? 64 : ownedGround.length >= 3 ? 74 : 84;

  const feverDrops = [
    { left: '8%', delay: '0s', emoji: worldDef.emoji },
    { left: '22%', delay: '0.45s', emoji: '✨' },
    { left: '36%', delay: '0.9s', emoji: worldDef.emoji },
    { left: '52%', delay: '0.25s', emoji: '🎉' },
    { left: '68%', delay: '0.7s', emoji: worldDef.emoji },
    { left: '84%', delay: '1.15s', emoji: '⭐' },
    { left: '92%', delay: '0.55s', emoji: worldDef.emoji },
  ];

  // Counter styling tailored to each restaurant world
  const counterClass = isPizzaWorld
    ? state.branchLevel === 4
      ? 'bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#0EA5E9] border-[#E0F2FE] shadow-lg'
      : state.branchLevel === 3
        ? 'bg-gradient-to-r from-[#312E81] via-[#4F46E5] to-[#312E81] border-[#22D3EE]'
        : 'bg-gradient-to-b from-[#D97706] to-[#92400E] border-[#2B1B17]'
    : state.activeWorldId === 'burger'
      ? 'bg-gradient-to-b from-[#DC2626] to-[#991B1B] border-[#2B1B17]'
      : state.activeWorldId === 'sushi'
        ? 'bg-gradient-to-r from-[#0F172A] via-[#134E4A] to-[#0F172A] border-[#2DD4BF]'
        : state.activeWorldId === 'icecream'
          ? 'bg-gradient-to-r from-[#F472B6] via-[#EC4899] to-[#F472B6] border-[#831843]'
          : 'bg-gradient-to-r from-[#FB7185] via-[#F43F5E] to-[#FB7185] border-[#881337]';

  return (
    <DynamicShadowContext.Provider value={true}>
      <div
        data-testid="pizzeria-stage"
        data-branch-level={state.branchLevel}
        data-world={state.activeWorldId}
        className="stage-3d relative w-full h-full min-h-[272px] sm:min-h-[340px] rounded-3xl overflow-hidden border-[3px] border-[#2B1B17] select-none shadow-md"
      >
      {/* ==================== WORLD 1: ROBO-PIZZA (4 EVOLUTION LEVELS) ==================== */}
      {isPizzaWorld && state.branchLevel === 1 && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#60C5F1] via-[#BAE6FD] to-[#FEF3C7]">
          <div className="absolute top-16 left-6 sm:left-8 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FDE047] border-2 border-[#F59E0B] shadow-md" />
          <div className="absolute top-16 right-16 w-20 h-6 rounded-full bg-white/85" />
          <div className="absolute top-24 left-1/3 w-16 h-5 rounded-full bg-white/75" />
          <div className="absolute bottom-[35%] -left-10 w-[55%] h-24 rounded-t-[100%] bg-[#86EFAC]/80 border-t-2 border-[#4ADE80]" />
          <div className="absolute bottom-[35%] -right-8 w-[60%] h-28 rounded-t-[100%] bg-[#4ADE80]/70 border-t-2 border-[#22C55E]" />
          <div className="absolute top-11 bottom-[34%] left-5 sm:left-9 w-3.5 bg-[#92400E] border-x-2 border-[#451A03]" />
          <div className="absolute top-11 bottom-[34%] right-5 sm:right-9 w-3.5 bg-[#92400E] border-x-2 border-[#451A03]" />
          <div className="hidden xl:flex absolute top-16 left-24 px-3.5 py-1.5 rounded-xl bg-[#2B1B17] border-[3px] border-[#B45309] shadow-md flex-col items-center">
            <span className="font-display font-black text-xs text-[#FEF08A]">🍕 פיצה חמה מהתנור!</span>
            <span className="text-[10px] font-bold text-[#FDE68A]/85">פתוח כל היום · רובו-פיצה</span>
          </div>
          <div className="absolute top-0 inset-x-0 h-11 sm:h-12 flex border-b-[3px] border-[#2B1B17] shadow-sm">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-full ${i % 2 === 0 ? 'bg-[#E53935]' : 'bg-[#FFFDF7]'} rounded-b-xl`}
              />
            ))}
          </div>
          <div className="absolute bottom-0 inset-x-0 h-[36%] bg-[#E7C89E] border-t-[3px] border-[#9A6B3F]" />
        </div>
      )}

      {isPizzaWorld && state.branchLevel === 2 && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDE68A] via-[#FEF3C7] to-[#FED7AA]">
          <div
            className="absolute inset-x-0 top-0 h-[66%] opacity-25"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, #C2410C 0 2px, transparent 2px 24px), repeating-linear-gradient(90deg, #C2410C 0 2px, transparent 2px 48px)',
            }}
          />
          <div className="absolute top-6 left-6 w-28 h-24 rounded-t-full bg-[#7DD3FC] border-4 border-[#92400E] overflow-hidden shadow-inner">
            <div className="absolute bottom-0 inset-x-0 h-8 bg-[#4ADE80]" />
            <div className="absolute inset-y-0 left-1/2 w-1 bg-[#92400E]" />
            <div className="absolute inset-x-0 top-1/2 h-1 bg-[#92400E]" />
          </div>
          <div className="absolute top-3 inset-x-24 flex justify-around pointer-events-none">
            {['#EF4444', '#F59E0B', '#22C55E', '#EF4444'].map((c, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="w-0.5 h-4 bg-[#78350F]" />
                <div
                  className="w-6 h-6 rounded-full border-2 border-[#78350F]"
                  style={{ backgroundColor: c }}
                />
              </div>
            ))}
          </div>
          <div
            className="absolute bottom-0 inset-x-0 h-[36%] border-t-[3px] border-[#78350F]"
            style={{
              backgroundColor: '#FFFDF7',
              backgroundImage:
                'linear-gradient(45deg, #DC2626 25%, transparent 25%, transparent 75%, #DC2626 75%), linear-gradient(45deg, #DC2626 25%, transparent 25%, transparent 75%, #DC2626 75%)',
              backgroundSize: '36px 36px',
              backgroundPosition: '0 0, 18px 18px',
              opacity: 0.24,
            }}
          />
          <div className="absolute bottom-0 inset-x-0 h-[36%] bg-[#FDE68A]/45 pointer-events-none" />
        </div>
      )}

      {isPizzaWorld && state.branchLevel === 3 && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A] via-[#1E1B4B] to-[#312E81]">
          <div className="absolute bottom-[36%] inset-x-0 h-28 flex items-end justify-around px-6 opacity-45">
            <div className="w-10 h-20 bg-[#0284C7] rounded-t-md border-t-2 border-[#38BDF8]" />
            <div className="w-14 h-28 bg-[#4F46E5] rounded-t-md border-t-2 border-[#A78BFA]" />
            <div className="w-12 h-16 bg-[#0EA5E9] rounded-t-md border-t-2 border-[#7DD3FC]" />
            <div className="w-16 h-24 bg-[#7C3AED] rounded-t-md border-t-2 border-[#E879F9]" />
            <div className="w-10 h-18 bg-[#0284C7] rounded-t-md border-t-2 border-[#38BDF8]" />
          </div>
          <div className="absolute top-0 inset-x-0 h-2.5 bg-[#22D3EE]" />
          <div
            className="absolute bottom-0 inset-x-0 h-[36%] bg-[#0F172A] border-t-[3px] border-[#22D3EE]"
            style={{
              backgroundImage:
                'linear-gradient(90deg, rgba(34,211,238,0.18) 1px, transparent 1px), linear-gradient(0deg, rgba(232,121,249,0.18) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
        </div>
      )}

      {isPizzaWorld && state.branchLevel === 4 && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#1E1B4B] to-[#0F172A]">
          {[
            { top: '12%', left: '14%' },
            { top: '20%', left: '35%' },
            { top: '10%', left: '58%' },
            { top: '18%', left: '82%' },
            { top: '34%', left: '22%' },
            { top: '28%', left: '72%' },
          ].map((pos, idx) => (
            <div
              key={idx}
              className="absolute w-2 h-2 rounded-full bg-[#FEF08A] animate-twinkle"
              style={{ top: pos.top, left: pos.left, animationDelay: `${idx * 0.4}s` }}
            />
          ))}
          <div className="absolute top-6 left-8 w-20 h-20 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#EA580C] border-2 border-[#FEF08A] opacity-90">
            <div className="absolute top-1/2 -inset-x-5 h-4 -mt-2 rounded-full border-[3px] border-[#38BDF8] -rotate-12" />
          </div>
          <div className="absolute inset-x-4 top-3 h-[64%] rounded-t-[120px] border-2 border-[#38BDF8]/35 pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 h-[36%] bg-gradient-to-b from-[#1E293B] to-[#0F172A] border-t-[3px] border-[#38BDF8]">
            <div className="absolute top-2 inset-x-10 h-1 rounded-full bg-[#38BDF8]/50" />
          </div>
        </div>
      )}

      {/* ==================== WORLD 2: RETRO ROBO-BURGER DINER ==================== */}
      {state.activeWorldId === 'burger' && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF7ED] via-[#FFEDD5] to-[#FED7AA]">
          {/* Retro red & chrome horizontal diner trim */}
          <div className="absolute top-0 inset-x-0 h-3 bg-[#DC2626]" />
          <div className="absolute top-[36%] inset-x-0 h-3.5 bg-[#DC2626] border-y-2 border-[#991B1B]" />
          <div className="absolute top-[39.5%] inset-x-0 h-1.5 bg-[#CBD5E1]" />

          {/* Glowing Retro Diner Sign */}
          <div className="hidden sm:flex absolute top-4 left-1/2 -translate-x-1/2 px-5 py-2 rounded-2xl bg-[#991B1B] border-[3px] border-[#FACC15] shadow-lg flex-col items-center">
            <span className="font-display font-black text-sm text-[#FEF08A] tracking-wide">
              🍔 רובו-בורגר דיינר ★
            </span>
            <span className="text-[10px] font-bold text-[#FDE68A]">צ׳יפס חם · גריל לייזר 24/7</span>
          </div>

          {/* Stainless steel grill hood + diner window */}
          <div className="absolute top-8 left-6 w-24 h-16 rounded-xl bg-[#7DD3FC] border-4 border-[#94A3B8] overflow-hidden shadow-inner">
            <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#FDE047]" />
            <div className="absolute bottom-0 inset-x-0 h-5 bg-[#FB923C]/50" />
          </div>

          {/* Classic 50s Black & White Checkered Diner Floor */}
          <div
            className="absolute bottom-0 inset-x-0 h-[36%] border-t-[3px] border-[#2B1B17]"
            style={{
              backgroundColor: '#FFFDF7',
              backgroundImage:
                'linear-gradient(45deg, #1E293B 25%, transparent 25%, transparent 75%, #1E293B 75%), linear-gradient(45deg, #1E293B 25%, transparent 25%, transparent 75%, #1E293B 75%)',
              backgroundSize: '34px 34px',
              backgroundPosition: '0 0, 17px 17px',
              opacity: 0.22,
            }}
          />
          <div className="absolute bottom-0 inset-x-0 h-[36%] bg-[#FED7AA]/30 pointer-events-none" />
        </div>
      )}

      {/* ==================== WORLD 3: TOKYO NEON ROBO-SUSHI BAR ==================== */}
      {state.activeWorldId === 'sushi' && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#04101C] via-[#0B2239] to-[#134E4A]">
          {/* Glowing Teal Top Neon Strip */}
          <div className="absolute top-0 inset-x-0 h-2.5 bg-[#2DD4BF]" />

          {/* Hanging Tokyo Chochin Lanterns */}
          <div className="absolute top-2.5 inset-x-14 sm:inset-x-28 flex justify-around pointer-events-none">
            {[
              { color: '#EF4444', stripe: '#FACC15' },
              { color: '#F97316', stripe: '#FEF08A' },
              { color: '#EC4899', stripe: '#FBCFE8' },
              { color: '#EF4444', stripe: '#FACC15' },
            ].map((l, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="w-0.5 h-3 bg-[#94A3B8]" />
                <div
                  className="w-7 h-9 rounded-full border-2 border-[#2B1B17] flex items-center justify-center shadow-md"
                  style={{ backgroundColor: l.color }}
                >
                  <div className="w-full h-1.5" style={{ backgroundColor: l.stripe }} />
                </div>
              </div>
            ))}
          </div>

          {/* Neon Tokyo Arch Sign */}
          <div className="hidden sm:flex absolute top-14 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-2xl bg-[#0F172A]/90 border-2 border-[#2DD4BF] shadow-lg items-center gap-2">
            <span className="text-base">🍣</span>
            <span className="font-display font-black text-xs text-[#5EEAD4]">
              סושיית ניאון טוקיו · רובו-סושי
            </span>
            <span className="text-base">🌸</span>
          </div>

          {/* Soft Glowing Sakura Blossoms */}
          {[
            { top: '26%', left: '14%' },
            { top: '34%', left: '84%' },
            { top: '20%', left: '72%' },
          ].map((pos, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="absolute text-base opacity-80 animate-twinkle pointer-events-none"
              style={{ top: pos.top, left: pos.left, animationDelay: `${idx * 0.6}s` }}
            >
              🌸
            </span>
          ))}

          {/* Sleek Dark Slate & Neon Conveyor Floor */}
          <div
            className="absolute bottom-0 inset-x-0 h-[36%] bg-[#082F49] border-t-[3px] border-[#2DD4BF]"
            style={{
              backgroundImage:
                'linear-gradient(90deg, rgba(45,212,191,0.16) 1px, transparent 1px), linear-gradient(0deg, rgba(244,114,182,0.12) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />
        </div>
      )}

      {/* ==================== WORLD 4: CLOUD ROBO-ICECREAM PARLOR ==================== */}
      {state.activeWorldId === 'icecream' && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#38BDF8] via-[#BAE6FD] to-[#FCE7F3]">
          {/* Fluffy Floating Clouds */}
          <div className="absolute top-16 left-8 flex items-end pointer-events-none opacity-90">
            <div className="w-12 h-8 rounded-full bg-white" />
            <div className="w-14 h-11 -ml-5 rounded-full bg-white" />
            <div className="w-10 h-7 -ml-4 rounded-full bg-white" />
          </div>
          <div className="absolute top-20 right-12 flex items-end pointer-events-none opacity-85">
            <div className="w-10 h-7 rounded-full bg-white" />
            <div className="w-16 h-11 -ml-4 rounded-full bg-white" />
            <div className="w-12 h-8 -ml-5 rounded-full bg-white" />
          </div>

          {/* Soft Pastel Rainbow Arch */}
          <div className="hidden sm:block absolute top-14 left-1/2 -translate-x-1/2 w-56 h-24 rounded-t-full border-t-[8px] border-x-[8px] border-[#F472B6]/55 pointer-events-none" />
          <div className="hidden sm:flex absolute top-18 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-2xl bg-white/95 border-2 border-[#EC4899] shadow-sm items-center gap-1.5">
            <span>🍦</span>
            <span className="font-display font-black text-xs text-[#9D174D]">
              גלידריית עננים · מתוק וצונן!
            </span>
          </div>

          {/* Pastel Rainbow Parlor Awning */}
          <div className="absolute top-0 inset-x-0 h-11 sm:h-12 flex border-b-[3px] border-[#831843] shadow-sm">
            {['#F472B6', '#FDE047', '#38BDF8', '#A78BFA', '#34D399', '#F472B6', '#FDE047', '#38BDF8', '#A78BFA', '#34D399', '#F472B6', '#FDE047'].map(
              (c, i) => (
                <div
                  key={i}
                  className="flex-1 h-full rounded-b-xl"
                  style={{ backgroundColor: c }}
                />
              )
            )}
          </div>

          {/* Mint & Pink Cloud Floor */}
          <div className="absolute bottom-0 inset-x-0 h-[36%] bg-gradient-to-b from-[#FDF2F8] to-[#FBCFE8] border-t-[3px] border-[#EC4899]" />
        </div>
      )}

      {/* ==================== WORLD 5: ROBO-BAKERY PATISSERIE ==================== */}
      {state.activeWorldId === 'bakery' && (
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF1F2] via-[#FFE4E6] to-[#FEF3C7]">
          {/* Pastel Patisserie Vertical Wallpaper Stripes */}
          <div
            className="absolute inset-x-0 top-10 h-[56%] opacity-40"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #FBCFE8 0 18px, transparent 18px 36px)',
            }}
          />

          {/* Giant Wall Bakery Badge */}
          <div className="hidden sm:flex absolute top-16 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-2xl bg-[#FFFDF7] border-[3px] border-[#F43F5E] shadow-md items-center gap-2">
            <span>🍩</span>
            <span className="font-display font-black text-xs text-[#9F1239]">
              רובו-מאפייה · דונאטס וקאפקייקס
            </span>
            <span>🧁</span>
          </div>

          {/* Scalloped Strawberry & Cream Patisserie Awning */}
          <div className="absolute top-0 inset-x-0 h-11 sm:h-12 flex border-b-[3px] border-[#881337] shadow-sm">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-full ${i % 2 === 0 ? 'bg-[#FB7185]' : 'bg-[#FFFBEB]'} rounded-b-2xl`}
              />
            ))}
          </div>

          {/* Warm Honey Parquet Patisserie Floor */}
          <div
            className="absolute bottom-0 inset-x-0 h-[36%] bg-[#FDE68A] border-t-[3px] border-[#B45309]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(180,83,9,0.12) 0 2px, transparent 2px 34px)',
            }}
          />
        </div>
      )}

      {/* ==================== STAGE TOP BAR: WORLD NAMEPLATE + QUICK WORLD SWITCHER ==================== */}
      <div
        className={`absolute ${topOverlayClass} right-2.5 sm:right-3 z-[45] flex flex-col items-start gap-1`}
      >
        <div className="flex items-center gap-1.5 flex-wrap">
          <div
            className={`px-2.5 sm:px-3 py-1 rounded-xl border-2 text-[11px] sm:text-sm font-display font-bold flex items-center gap-1.5 shadow-sm ${
              isDarkStage
                ? 'bg-[#0F172A]/85 text-[#FEF08A] border-[#38BDF8]'
                : 'bg-[#FFFDF7]/95 text-[#2B1B17] border-[#2B1B17]'
            }`}
          >
            <span>{worldDef.emoji}</span>
            <span>
              {isPizzaWorld ? `רמה ${state.branchLevel}: ${branchInfo.name}` : worldDef.name}
            </span>
          </div>

          {/* Quick World Map Switcher (mobile & tablet; desktop uses top header Worlds button) */}
          <button
            type="button"
            data-testid="stage-world-btn"
            onClick={onOpenWorldMap}
            aria-label="פתח מפת העולמות והמסעדות"
            className={`lg:hidden relative min-h-[34px] px-2.5 py-1 rounded-xl border-2 text-[11px] sm:text-xs font-display font-black flex items-center gap-1 shadow-sm cursor-pointer btn-tactile ${
              unlockableWorldsCount > 0
                ? 'bg-[#FEF08A] hover:bg-[#FDE047] text-[#2B1B17] border-[#92400E]'
                : isDarkStage
                  ? 'bg-[#1E293B]/90 hover:bg-[#334155] text-[#BAE6FD] border-[#38BDF8]'
                  : 'bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#0C4A6E] border-[#0284C7]'
            }`}
          >
            <Globe2 className="w-3.5 h-3.5 shrink-0" />
            <span>
              עולמות ({state.unlockedWorlds.length}/{WORLDS.length})
            </span>
            {unlockableWorldsCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-[#16A34A] text-white text-[10px] font-black tabular-nums">
                +{unlockableWorldsCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <div
            data-testid="stage-chef-title"
            className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-display font-extrabold shadow-sm ${
              isDarkStage
                ? 'bg-[#1E1B4B]/90 text-[#FDE047] border-[#A78BFA]'
                : 'bg-[#FEF3C7]/95 text-[#78350F] border-[#D97706]'
            }`}
          >
            👨‍🍳 {chefTitle}
          </div>
          {empireBonusPct > 0 && (
            <div
              className={`px-2 py-0.5 rounded-lg border text-[10px] font-display font-black shadow-sm ${
                isDarkStage
                  ? 'bg-[#3B0764]/90 text-[#F5D0FE] border-[#C084FC]'
                  : 'bg-[#F3E8FF]/95 text-[#6B21A8] border-[#9333EA]'
              }`}
            >
              🌐 אימפריה +{empireBonusPct}%
            </div>
          )}
        </div>
      </div>

      {/* BONUS MUSHROOM CART ARRIVAL TRIGGER */}
      {mushroomCartSecondsLeft > 0 && (
        <button
          type="button"
          data-testid="mushroom-cart-btn"
          onClick={onStartMushroomGame}
          aria-label="עגלת פטריות בונוס הגיעה! לחץ כדי לשחק ולזכות ביהלומים"
          className={`absolute ${topOverlayClass} left-2.5 sm:left-3 z-[45] px-2.5 sm:px-3 py-1.5 rounded-2xl bg-[#FEF08A] hover:bg-[#FDE047] border-[3px] border-[#92400E] shadow-lg flex items-center gap-2 cursor-pointer btn-tactile`}
        >
          <MushroomCartSvg className="w-10 h-8 sm:w-12 sm:h-10 shrink-0" />
          <div className="text-right leading-tight">
            <div className="font-display font-black text-xs sm:text-sm text-[#7F1D1D]">
              עגלת פטריות! 🍄
            </div>
            <div className="text-[11px] font-extrabold text-[#92400E] tabular-nums">
              לחץ! ({mushroomCartSecondsLeft}שנ׳)
            </div>
          </div>
        </button>
      )}

      {/* DECOR: Disco Ball (hanging top center) */}
      {hasDisco && (
        <div
          data-testid="decor-disco_ball"
          className="absolute top-0 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center pointer-events-none"
        >
          <div className="animate-float-slow">
            <DecorIcon id="disco_ball" size={52} />
          </div>
          <div className="w-36 h-16 -mt-4 bg-gradient-to-b from-[#FDE047]/25 to-transparent clip-path-beams rounded-b-full blur-sm" />
        </div>
      )}

      {/* DECOR: Neon Sign on upper-left wall (unobstructed below badges/windows) */}
      {hasNeon && (
        <div
          data-testid="decor-neon_sign"
          className={`hidden sm:block absolute ${hasTopAwning ? 'top-26' : 'top-24'} right-5 z-10 pointer-events-none animate-oven-pulse`}
        >
          <DecorIcon id="neon_sign" size={58} />
        </div>
      )}

      {/* SKY-PATROLLING FLYING ROBOTS (with 3D banking + synchronized projected floor shadows) */}
      {ownedFlyers.map((robot, idx) => (
        <React.Fragment key={robot.id}>
          <div
            data-testid={`stage-robot-${robot.id}`}
            className="absolute left-1/2 -translate-x-1/2 z-20 pointer-events-none w-48 sm:w-64 flex justify-center"
            style={{ top: idx === 0 ? '48px' : '82px' }}
          >
            <div
              className="actor-3d animate-drone-patrol"
              style={{
                animationDelay: `${idx * 1.1}s`,
                filter: isDarkStage
                  ? 'drop-shadow(0 12px 10px rgba(56,189,248,0.28))'
                  : 'drop-shadow(0 14px 10px rgba(15,23,42,0.22))',
              }}
            >
              <RobotSprite id={robot.id} size={78} hatId={state.equippedHatId} />
            </div>
          </div>
          {/* Projected Altitude Shadow gliding across the open kitchen floor beneath the drone */}
          <div
            aria-hidden="true"
            className="absolute bottom-[34.5%] left-1/2 -translate-x-1/2 z-10 pointer-events-none w-52 sm:w-72 flex justify-center"
          >
            <div
              className="w-18 sm:w-22 h-3.5 rounded-full blur-[3px] animate-drone-shadow"
              style={{
                animationDelay: `${idx * 1.1}s`,
                background: isDarkStage
                  ? 'radial-gradient(ellipse at center, rgba(2,6,23,0.78) 0%, rgba(56,189,248,0.22) 65%, transparent 100%)'
                  : 'radial-gradient(ellipse at center, rgba(43,27,23,0.46) 0%, rgba(43,27,23,0.16) 62%, transparent 100%)',
              }}
            />
          </div>
        </React.Fragment>
      ))}

      {/* ROBOT KITCHEN ROW (behind the counter — 3D staggered motion + synchronized contact shadows) */}
      <div className="absolute bottom-[33%] inset-x-3 sm:inset-x-7 z-10 flex items-end justify-between pointer-events-none">
        {/* Right Kitchen Station (in RTL) */}
        <div className="flex items-end gap-0.5 sm:gap-2">
          {rightKitchenRobots.map((robot, idx) => {
            const delay = `${idx * 0.42}s`;
            return (
              <div
                key={robot.id}
                data-testid={`stage-robot-${robot.id}`}
                className="relative flex flex-col items-center"
              >
                <div
                  className={`actor-3d transition-transform duration-150 ${
                    ovenFlash ? '-translate-y-1.5 scale-105' : 'scale-100'
                  }`}
                >
                  <div
                    className="actor-3d animate-robot-3d"
                    style={{
                      animationDelay: delay,
                      filter: isDarkStage
                        ? 'drop-shadow(0 6px 8px rgba(56,189,248,0.22))'
                        : 'drop-shadow(0 6px 6px rgba(15,23,42,0.22))',
                    }}
                  >
                    <RobotSprite
                      id={robot.id}
                      size={groundRobotSize}
                      hatId={state.equippedHatId}
                    />
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="-mt-2.5 w-11 sm:w-13 h-2.5 rounded-full blur-[2px] animate-shadow-robot"
                  style={{
                    animationDelay: delay,
                    background: isDarkStage
                      ? 'radial-gradient(ellipse at center, rgba(2,6,23,0.85) 0%, rgba(15,23,42,0.35) 65%, transparent 100%)'
                      : 'radial-gradient(ellipse at center, rgba(43,27,23,0.58) 0%, rgba(43,27,23,0.2) 65%, transparent 100%)',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Left Kitchen Station (in RTL) */}
        <div className="flex items-end gap-0.5 sm:gap-2">
          {leftKitchenRobots.map((robot, idx) => {
            const delay = `${(idx + rightKitchenRobots.length) * 0.42}s`;
            return (
              <div
                key={robot.id}
                data-testid={`stage-robot-${robot.id}`}
                className="relative flex flex-col items-center"
              >
                <div
                  className={`actor-3d transition-transform duration-150 ${
                    ovenFlash
                      ? robot.id === 'turbo_oven'
                        ? '-translate-y-2 scale-110'
                        : '-translate-y-1.5 scale-105'
                      : 'scale-100'
                  }`}
                >
                  <div
                    className="actor-3d animate-robot-3d"
                    style={{
                      animationDelay: delay,
                      filter: isDarkStage
                        ? 'drop-shadow(0 6px 8px rgba(56,189,248,0.22))'
                        : 'drop-shadow(0 6px 6px rgba(15,23,42,0.22))',
                    }}
                  >
                    <RobotSprite
                      id={robot.id}
                      size={groundRobotSize}
                      hatId={state.equippedHatId}
                    />
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className="-mt-2.5 w-11 sm:w-13 h-2.5 rounded-full blur-[2px] animate-shadow-robot"
                  style={{
                    animationDelay: delay,
                    background: isDarkStage
                      ? 'radial-gradient(ellipse at center, rgba(2,6,23,0.85) 0%, rgba(15,23,42,0.35) 65%, transparent 100%)'
                      : 'radial-gradient(ellipse at center, rgba(43,27,23,0.58) 0%, rgba(43,27,23,0.2) 65%, transparent 100%)',
                  }}
                />
              </div>
            );
          })}

          {/* Starter Kitchen Appliance when world has no oven/ground robot yet */}
          {showDefaultPizzaOven && (
            <div
              data-testid="stage-default-oven"
              className="relative flex flex-col items-center"
            >
              <div
                className={`actor-3d transition-transform duration-150 ${
                  ovenFlash ? '-translate-y-1.5 scale-110' : 'scale-100'
                }`}
              >
                <RobotSprite id="turbo_oven" size={80} hatId={null} />
              </div>
              <div
                aria-hidden="true"
                className="-mt-2.5 w-14 h-2.5 rounded-full blur-[2px]"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(43,27,23,0.58) 0%, rgba(43,27,23,0.18) 65%, transparent 100%)',
                }}
              />
            </div>
          )}

          {!isPizzaWorld && ownedGround.length === 0 && (
            <div
              data-testid={`stage-starter-${state.activeWorldId}`}
              className={`px-3 py-2 rounded-2xl border-2 border-[#2B1B17] shadow-sm transition-transform duration-150 flex items-center gap-1.5 ${
                ovenFlash ? 'scale-110' : 'scale-100'
              } ${isDarkStage ? 'bg-[#0F172A]/85 text-[#5EEAD4]' : 'bg-[#FFFDF7]/95 text-[#2B1B17]'}`}
            >
              <span className="text-2xl">{worldDef.emoji}</span>
              <span className="text-xs font-display font-black hidden sm:inline">
                עמדת {worldDef.shortName}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 3D Floor Shadow cast beneath the Restaurant Counter */}
      <div
        aria-hidden="true"
        className="absolute bottom-[19.5%] inset-x-7 sm:inset-x-12 h-5 z-10 rounded-full blur-[4px] pointer-events-none"
        style={{
          background: isDarkStage
            ? 'radial-gradient(ellipse at center, rgba(2,6,23,0.78) 0%, rgba(2,6,23,0.22) 70%, transparent 100%)'
            : 'radial-gradient(ellipse at center, rgba(43,27,23,0.36) 0%, rgba(43,27,23,0.1) 70%, transparent 100%)',
        }}
      />

      {/* RESTAURANT COUNTER */}
      <div
        className={`absolute bottom-[22%] inset-x-4 sm:inset-x-8 h-12 sm:h-14 z-15 rounded-2xl border-[3px] shadow-[0_12px_18px_-6px_rgba(15,23,42,0.42)] flex items-center justify-between px-4 sm:px-6 ${counterClass}`}
      >
        <div className="absolute -top-1.5 inset-x-2 h-3 rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F3E8D2] border-2 border-[#2B1B17] shadow-xs" />

        {/* Fresh Signature Dish sitting on the counter */}
        <div className="flex items-end gap-2.5 -mt-6 z-20">
          <div
            className={`transition-transform duration-150 ${
              ovenFlash ? 'scale-125 -translate-y-2' : 'scale-100'
            }`}
          >
            <PizzaArt recipeId={wantedRecipe} size={48} />
          </div>
          {isPizzaWorld && (
            <div className="hidden sm:flex flex-col gap-0.5 mb-1" aria-hidden="true">
              <div className="w-10 h-2.5 rounded-sm bg-[#FEF3C7] border border-[#92400E]" />
              <div className="w-10 h-2.5 rounded-sm bg-[#FDE68A] border border-[#92400E]" />
            </div>
          )}
          {state.activeWorldId === 'burger' && (
            <div className="hidden sm:flex items-end gap-1 mb-1 text-lg" aria-hidden="true">
              <span>🍟</span>
              <span>🥤</span>
            </div>
          )}
          {state.activeWorldId === 'sushi' && (
            <div className="hidden sm:flex items-end gap-1 mb-1 text-lg" aria-hidden="true">
              <span>🥢</span>
              <span>🍵</span>
            </div>
          )}
          {state.activeWorldId === 'icecream' && (
            <div className="hidden sm:flex items-end gap-1 mb-1 text-lg" aria-hidden="true">
              <span>🍨</span>
              <span>🍓</span>
            </div>
          )}
          {state.activeWorldId === 'bakery' && (
            <div className="hidden sm:flex items-end gap-1 mb-1 text-lg" aria-hidden="true">
              <span>🧁</span>
              <span>☕</span>
            </div>
          )}
        </div>

        {/* DECOR: Slushie Machine on counter (or cute potted plant before purchase) */}
        {hasSlushie ? (
          <div data-testid="decor-slushie_machine" className="relative -mt-8 z-20">
            <DecorIcon id="slushie_machine" size={50} />
          </div>
        ) : (
          <div className="relative -mt-5 z-20 text-2xl pointer-events-none" aria-hidden="true">
            {state.activeWorldId === 'sushi' ? '🎋' : '🪴'}
          </div>
        )}
      </div>

      {/* DECOR: Red Carpet leading up to the counter */}
      {hasCarpet && (
        <div
          data-testid="decor-red_carpet"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 sm:w-44 h-[23%] z-10 bg-[#DC2626] border-x-4 border-[#FACC15] opacity-90"
        />
      )}

      {/* CUSTOMER AT COUNTER (or VIP Customer if active) */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-25 flex flex-col items-center">
        {vipOrder ? (
          <button
            type="button"
            onClick={onVipClick}
            data-testid="vip-customer-btn"
            aria-label={`הכן מנת VIP עבור ${vipOrder.name}`}
            className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15] rounded-2xl p-1"
          >
            <div className="mb-1 px-3 py-2 rounded-2xl bg-[#FEF08A] border-[3px] border-[#92400E] shadow-lg flex flex-col items-center min-w-[200px]">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-display font-black text-[#78350F]">
                <span>⭐ {vipOrder.name}</span>
                <span className="tabular-nums text-[#DC2626]">{vipSecondsLeft}שנ׳</span>
              </div>
              <div className="text-xs font-bold text-[#92400E]">{vipOrder.orderTitle}</div>
              <div className="w-full h-3 mt-1.5 rounded-full bg-[#78350F]/20 overflow-hidden border border-[#92400E]">
                <div
                  className="h-full bg-[#16A34A] transition-transform duration-100 origin-right"
                  style={{
                    transform: `scaleX(${Math.min(1, vipOrder.clicksDone / vipOrder.clicksRequired)})`,
                  }}
                />
              </div>
              <div className="mt-1 flex items-center gap-3 text-xs font-extrabold text-[#2B1B17] tabular-nums">
                <span>לחץ כאן או הכן! ({vipOrder.clicksDone}/{vipOrder.clicksRequired})</span>
                <span className="inline-flex items-center gap-0.5 text-[#0284C7]">
                  +{vipOrder.rewardDiamonds}
                  <DiamondIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
            <div className="relative flex flex-col items-center">
              <div
                className="actor-3d animate-customer-bob group-hover:scale-105 group-active:scale-95 transition-transform"
                style={{
                  filter: 'drop-shadow(0 8px 12px rgba(250,204,21,0.38))',
                }}
              >
                <CustomerSprite type={vipOrder.type} size={108} />
              </div>
              {/* Golden VIP 3D Floor Spotlight Halo + Dynamic Contact Shadow */}
              <div
                aria-hidden="true"
                className="-mt-4 w-28 h-5 rounded-full blur-[3px] animate-vip-aura pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(250,204,21,0.65) 0%, rgba(250,204,21,0.18) 65%, transparent 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="-mt-4 w-20 h-3.5 rounded-full blur-[2px] animate-shadow-customer pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(15,23,42,0.62) 0%, rgba(15,23,42,0.22) 65%, transparent 100%)',
                }}
              />
            </div>
          </button>
        ) : (
          <div className="flex flex-col items-center pointer-events-none">
            <div className="relative mb-0.5 px-3 py-1.5 rounded-2xl bg-[#FFFDF7] border-[2.5px] border-[#2B1B17] shadow-md flex items-center gap-2">
              <PizzaArt recipeId={wantedRecipe} size={34} />
              <div className="text-right">
                <div className="text-[11px] font-bold text-[#78350F] leading-tight">
                  {currentCustomer.name}
                </div>
                <div className="text-xs font-extrabold text-[#2B1B17] leading-tight">
                  {worldDef.customerCraving}
                </div>
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-[#FFFDF7] border-b-[2.5px] border-r-[2.5px] border-[#2B1B17] rotate-45" />
            </div>

            <div className="relative flex flex-col items-center">
              <div
                key={customerJoyKey}
                className={`actor-3d ${
                  customerJoyKey > 0 ? 'animate-customer-joy' : 'animate-customer-bob'
                }`}
                style={{
                  filter: isDarkStage
                    ? 'drop-shadow(0 8px 10px rgba(56,189,248,0.24))'
                    : 'drop-shadow(0 8px 8px rgba(43,27,23,0.24))',
                }}
              >
                <CustomerSprite type={currentCustomer.id} size={98} />
              </div>
              {/* Synchronized Inverse-Phase Floor Contact Shadow */}
              <div
                key={`shadow-${customerJoyKey}`}
                aria-hidden="true"
                className={`-mt-3.5 w-20 h-3.5 rounded-full blur-[2px] ${
                  customerJoyKey > 0 ? 'animate-shadow-joy' : 'animate-shadow-customer'
                }`}
                style={{
                  background: isDarkStage
                    ? 'radial-gradient(ellipse at center, rgba(2,6,23,0.85) 0%, rgba(56,189,248,0.18) 65%, transparent 100%)'
                    : 'radial-gradient(ellipse at center, rgba(43,27,23,0.58) 0%, rgba(43,27,23,0.18) 65%, transparent 100%)',
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Floating Coin Numbers (+25 🪙) */}
      <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
        {floatingPopups.map((p) => (
          <div
            key={p.id}
            className={`absolute animate-float-coin flex items-center gap-1 font-display font-black tabular-nums drop-shadow-sm ${
              p.isGolden
                ? 'text-xl sm:text-2xl text-[#FEF08A] [text-shadow:0_2px_0_#92400E]'
                : 'text-base sm:text-lg text-[#FFFDF7] [text-shadow:0_2px_0_#2B1B17]'
            }`}
            style={{ left: `${p.xPercent}%`, top: `${p.yPercent}%` }}
          >
            <span dir="ltr">{p.text}</span>
            <CoinIcon className="w-5 h-5" />
          </div>
        ))}
      </div>

      {/* Celebration Confetti Shower */}
      {confetti.length > 0 && (
        <div className="absolute inset-0 pointer-events-none z-[35] overflow-hidden">
          {confetti.map((c) => (
            <div
              key={c.id}
              className="absolute top-0 w-3 h-3 rounded-sm animate-confetti"
              style={{
                left: `${c.left}%`,
                backgroundColor: c.color,
                animationDelay: `${c.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* ACTIVE ROBOTIC PET ROAMING ON STAGE (travels with you to every restaurant!) */}
      {activePetDef && (
        <button
          type="button"
          data-testid={`stage-pet-${activePetDef.id}`}
          onClick={onCuddlePet}
          aria-label={
            canCuddleActivePet
              ? `לטף את ${activePetDef.name} "${activePetDef.nickname}" לקבלת מטבעות בונוס`
              : `${activePetDef.name} "${activePetDef.nickname}" מתרוצץ במסעדה`
          }
          className="absolute bottom-2.5 right-3 sm:right-6 z-25 flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15] rounded-2xl p-1"
        >
          {canCuddleActivePet && (
            <span className="mb-0.5 px-2 py-0.5 rounded-full bg-[#FEF08A] text-[#991B1B] border-2 border-[#92400E] font-display font-black text-[10px] sm:text-xs shadow-sm whitespace-nowrap pointer-events-none">
              ❤️ לטף אותי!
            </span>
          )}
          <span
            key={petJoyKey}
            className={`actor-3d block pointer-events-none ${
              petJoyKey > 0 ? 'animate-customer-joy' : 'animate-pet-trot'
            }`}
            style={{
              filter: isDarkStage
                ? 'drop-shadow(0 6px 8px rgba(56,189,248,0.25))'
                : 'drop-shadow(0 6px 6px rgba(43,27,23,0.22))',
            }}
          >
            <PetSprite id={activePetDef.id} size={72} />
          </span>
          {/* Synchronized Roaming Ground Shadow */}
          <span
            key={`pet-shadow-${petJoyKey}`}
            aria-hidden="true"
            className={`-mt-2.5 block w-14 h-3 rounded-full blur-[2px] pointer-events-none ${
              petJoyKey > 0 ? 'animate-shadow-joy' : 'animate-shadow-pet'
            }`}
            style={{
              background: isDarkStage
                ? 'radial-gradient(ellipse at center, rgba(2,6,23,0.82) 0%, rgba(56,189,248,0.16) 65%, transparent 100%)'
                : 'radial-gradient(ellipse at center, rgba(43,27,23,0.52) 0%, rgba(43,27,23,0.16) 65%, transparent 100%)',
            }}
          />
        </button>
      )}

      {/* FEVER PARTY x3 CELEBRATION OVERLAY */}
      {isFever && (
        <>
          <div
            data-testid="stage-fever-overlay"
            className="absolute inset-0 pointer-events-none z-15 border-[5px] border-[#C084FC] rounded-3xl animate-fever-pulse"
            style={{
              background:
                'radial-gradient(circle at 50% 0%, rgba(192,132,252,0.32), rgba(250,204,21,0.12) 45%, transparent 75%)',
            }}
          />
          <div className="absolute inset-0 pointer-events-none z-[18] overflow-hidden" aria-hidden="true">
            {feverDrops.map((drop, i) => (
              <span
                key={i}
                className="absolute -top-6 text-xl sm:text-2xl animate-pizza-rain"
                style={{ left: drop.left, animationDelay: drop.delay }}
              >
                {drop.emoji}
              </span>
            ))}
          </div>
          <div
            data-testid="stage-fever-ribbon"
            className={`absolute ${topOverlayClass} left-1/2 -translate-x-1/2 z-[45] px-3 py-1 rounded-xl bg-[#7C3AED] text-[#FEF08A] border-2 border-[#FEF08A] font-display font-black text-xs sm:text-sm whitespace-nowrap shadow-lg tabular-nums`}
          >
            🎉 {worldDef.feverTitle} ({feverSecondsLeft}שנ׳)
          </div>
        </>
      )}

      {/* Active 2x Boost Ribbon inside stage */}
      {state.boostEndsAt > Date.now() && mushroomCartSecondsLeft === 0 && (
        <div
          className={`absolute ${topOverlayClass} left-3 z-[45] px-3 py-1 rounded-xl bg-[#FACC15] text-[#2B1B17] border-2 border-[#2B1B17] font-display font-black text-xs sm:text-sm flex items-center gap-1.5 shadow`}
        >
          <span>⚡ בוסט x2 פעיל!</span>
        </div>
      )}

      <div className="sr-only">
        עולם {worldDef.name}, סניף רמה {state.branchLevel}, סה״כ {formatNumber(state.coins)} מטבעות
      </div>
      </div>
    </DynamicShadowContext.Provider>
  );
};
