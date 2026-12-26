import React, { useEffect } from 'react';
import { Globe2, Lock, MapPin, Sparkles, X } from 'lucide-react';
import { WORLDS } from '../game/config';
import {
  canUnlockWorld,
  formatNumber,
  getEmpireWorldBonusPercent,
  getPassiveCps,
  getWorldPassiveCps,
  getWorldRecipes,
  getWorldRobots,
} from '../game/engine';
import { GameState, WorldId } from '../game/types';
import { CoinIcon, DiamondIcon, WorldEmblemSvg } from './svg/PizzaIcons';

interface WorldMapModalProps {
  state: GameState;
  onUnlockWorld: (worldId: WorldId) => void;
  onSwitchWorld: (worldId: WorldId) => void;
  onClose: () => void;
}

export const WorldMapModal: React.FC<WorldMapModalProps> = ({
  state,
  onUnlockWorld,
  onSwitchWorld,
  onClose,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const now = Date.now();
  const totalEmpireCps = getPassiveCps(state, now);
  const empireBonusPct = getEmpireWorldBonusPercent(state);

  return (
    <div
      data-testid="world-map-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#1F120E]/70"
      role="dialog"
      aria-modal="true"
      aria-label="מפת עולמות אימפריית רובו-פוד"
    >
      <div className="relative w-full max-w-2xl max-h-[92vh] flex flex-col bg-[#FFFDF7] rounded-3xl border-[3px] border-[#2B1B17] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 bg-[#FEF3C7] border-b-[3px] border-[#2B1B17]">
          <div className="flex items-center gap-2.5">
            <Globe2 className="w-6 h-6 text-[#0284C7]" />
            <h2 className="font-display font-black text-xl sm:text-2xl text-[#2B1B17]">
              מפת העולמות ({state.unlockedWorlds.length}/{WORLDS.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור מפת עולמות"
            className="w-10 h-10 rounded-full bg-[#FFFDF7] hover:bg-[#FEE2E2] text-[#2B1B17] border-2 border-[#2B1B17] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Empire Summary Strip */}
        <div className="px-4 sm:px-5 py-2.5 bg-[#F0F9FF] border-b-2 border-[#BAE6FD] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[#0C4A6E]">
          <span>כל המסעדות הפתוחות עובדות יחד ומכניסות מטבעות לאותו ארנק!</span>
          <div className="flex items-center gap-3 font-display font-black tabular-nums">
            <span className="text-[#15803D]">
              ⚡ סה״כ רשת: <span dir="ltr">+{formatNumber(totalEmpireCps)}</span>/שנ׳
            </span>
            {empireBonusPct > 0 && (
              <span className="text-[#7C3AED]">
                <Sparkles className="w-3.5 h-3.5 inline ml-1" />
                בונוס אימפריה: <span dir="ltr">+{empireBonusPct}%</span>
              </span>
            )}
          </div>
        </div>

        {/* Worlds List */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3">
          {WORLDS.map((world) => {
            const isUnlocked = state.unlockedWorlds.includes(world.id);
            const isActive = state.activeWorldId === world.id;
            const meetsReq = isUnlocked || world.checkRequirement(state);
            const canBuy = canUnlockWorld(state, world.id);
            const worldCps = getWorldPassiveCps(state, world.id, now);
            const worldRobots = getWorldRobots(world.id);
            const ownedRobotsCount = worldRobots.filter((r) => (state.robots[r.id] || 0) > 0).length;
            const worldRecipes = getWorldRecipes(world.id);
            const ownedRecipesCount = worldRecipes.filter((r) =>
              state.unlockedRecipes.includes(r.id)
            ).length;

            return (
              <div
                key={world.id}
                data-testid={`world-card-${world.id}`}
                className={`flex flex-col sm:flex-row sm:items-center gap-3 p-3.5 rounded-2xl border-2 transition-colors ${
                  isActive
                    ? 'bg-[#F0FDF4] border-[#16A34A] shadow-sm'
                    : isUnlocked
                      ? 'bg-[#FFFDF7] border-[#D99B43]'
                      : canBuy
                        ? 'bg-[#FEF9C3] border-[#CA8A04]'
                        : 'bg-[#FAF5EB] border-[#E8D8BE]'
                }`}
              >
                {/* Emblem + Info */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div
                    className="shrink-0 w-15 h-15 rounded-2xl border-2 flex items-center justify-center shadow-xs"
                    style={{
                      backgroundColor: world.badgeBg,
                      borderColor: isUnlocked ? world.accentColor : '#D6C7B2',
                    }}
                  >
                    <WorldEmblemSvg worldId={world.id} size={48} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display font-black text-base sm:text-lg text-[#2B1B17]">
                        {world.emoji} {world.name}
                      </h3>
                      {world.empireBonusPercent > 0 && (
                        <span className="text-xs font-extrabold text-[#7C3AED]">
                          +{world.empireBonusPercent}% לכל האימפריה
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#6B4E42] leading-snug mt-0.5">{world.tagline}</p>

                    {isUnlocked ? (
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-extrabold text-[#15803D] tabular-nums">
                        <span>
                          הכנסה: <span dir="ltr">+{formatNumber(worldCps)}</span>/שנ׳
                        </span>
                        <span className="text-[#6B4E42]">·</span>
                        <span className="text-[#0369A1]">
                          🤖 {ownedRobotsCount}/{worldRobots.length} רובוטים
                        </span>
                        <span className="text-[#6B4E42]">·</span>
                        <span className="text-[#B45309]">
                          📖 {ownedRecipesCount}/{worldRecipes.length} מנות
                        </span>
                      </div>
                    ) : !meetsReq && world.requirementText ? (
                      <div className="mt-1.5 text-xs font-extrabold text-[#B91C1C] flex items-center gap-1">
                        <Lock className="w-3.5 h-3.5 shrink-0" />
                        <span>{world.requirementText}</span>
                      </div>
                    ) : (
                      <div className="mt-1.5 text-xs font-extrabold text-[#15803D]">
                        ✨ כולל מתכון פתיחה מתנה + 5 רובוטים ייחודיים!
                      </div>
                    )}
                  </div>
                </div>

                {/* Action CTA */}
                <div className="shrink-0 sm:min-w-[132px]">
                  {isActive ? (
                    <div className="w-full py-2.5 px-3 rounded-2xl bg-[#DCFCE7] text-[#14532D] border-2 border-[#16A34A] font-display font-black text-sm flex items-center justify-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      <span>אתה כאן!</span>
                    </div>
                  ) : isUnlocked ? (
                    <button
                      type="button"
                      data-testid={`visit-world-${world.id}`}
                      onClick={() => {
                        onSwitchWorld(world.id);
                        onClose();
                      }}
                      className="w-full py-2.5 px-3.5 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white border-2 border-[#0C4A6E] font-display font-black text-sm btn-tactile cursor-pointer whitespace-nowrap"
                    >
                      בקר במסעדה 🚀
                    </button>
                  ) : (
                    <button
                      type="button"
                      data-testid={`unlock-world-${world.id}`}
                      disabled={!canBuy}
                      onClick={() => {
                        onUnlockWorld(world.id);
                        onClose();
                      }}
                      className={`w-full py-2 px-3 rounded-2xl border-2 font-display font-black text-sm flex flex-col items-center justify-center ${
                        canBuy
                          ? 'bg-[#16A34A] hover:bg-[#15803D] text-white border-[#14532D] btn-tactile cursor-pointer'
                          : 'bg-[#E7DDD0] text-[#78655B] border-[#C9B9A6] cursor-not-allowed'
                      }`}
                    >
                      <span>פתח עולם!</span>
                      <span className="flex items-center gap-2 text-xs tabular-nums mt-0.5">
                        {world.coinCost > 0 && (
                          <span className="inline-flex items-center gap-0.5">
                            <span dir="ltr">{formatNumber(world.coinCost)}</span>
                            <CoinIcon className="w-3.5 h-3.5" />
                          </span>
                        )}
                        {world.diamondCost > 0 && (
                          <span className="inline-flex items-center gap-0.5">
                            <span dir="ltr">{world.diamondCost}</span>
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
      </div>
    </div>
  );
};
