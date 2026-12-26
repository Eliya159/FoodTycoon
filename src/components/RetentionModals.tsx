import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Gift,
  RotateCcw,
  Target,
  Trophy,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { DAILY_STREAK_REWARDS, RECIPES, TROPHIES, WORLDS } from '../game/config';
import {
  canClaimDailyChest,
  encodeSaveCode,
  formatDurationHebrew,
  formatNumber,
  getNextStreakDay,
  getWorldRecipes,
} from '../game/engine';
import {
  DailyChestReward,
  GameState,
  OfflineEarningsReport,
} from '../game/types';
import { CoinIcon, DiamondIcon, PizzaArt } from './svg/PizzaIcons';

interface ModalShellProps {
  title: string;
  emoji: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({ title, emoji, onClose, children }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2B1B17]/65"
    >
      <div className="relative w-full max-w-lg max-h-[88vh] flex flex-col bg-[#FFFDF7] rounded-3xl border-[3px] border-[#2B1B17] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#FFF1D6] border-b-[3px] border-[#2B1B17]">
          <h2 className="font-display font-black text-xl text-[#2B1B17] flex items-center gap-2">
            <span aria-hidden="true">{emoji}</span>
            <span>{title}</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגור חלון"
            className="w-10 h-10 rounded-xl bg-[#FFFDF7] hover:bg-[#FEE2E2] border-2 border-[#2B1B17] flex items-center justify-center text-[#2B1B17] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
};

/* ---------------- OFFLINE EARNINGS MODAL ---------------- */
export const OfflineEarningsModal: React.FC<{
  report: OfflineEarningsReport;
  onCollect: () => void;
}> = ({ report, onCollect }) => (
  <ModalShell title="ברוך שובך, שף!" emoji="🤖" onClose={onCollect}>
    <div className="text-center space-y-4">
      <div className="text-5xl" aria-hidden="true">
        🍕🪙🎉
      </div>
      <p className="text-base sm:text-lg font-bold text-[#2B1B17] leading-relaxed">
        בזמן שלא היית ({formatDurationHebrew(report.elapsedSeconds)}), הרובוטים שלך עבדו קשה והרוויחו לך:
      </p>
      <div className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#FEF3C7] border-[3px] border-[#D97706] font-display font-black text-3xl text-[#92400E] tabular-nums">
        <span>+{formatNumber(report.coinsEarned)}</span>
        <CoinIcon className="w-8 h-8" />
      </div>
      {report.cappedAtTwelveHours && (
        <p className="text-xs font-bold text-[#78350F]">
          התנורים עבדו במלוא המרץ עד תקרת 12 שעות!
        </p>
      )}
      <button
        type="button"
        onClick={onCollect}
        className="w-full py-3.5 px-6 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-display font-black text-xl border-[3px] border-[#14532D] btn-tactile cursor-pointer"
      >
        אסוף הכול! 🪙
      </button>
    </div>
  </ModalShell>
);

/* ---------------- DAILY GIFT & 7-DAY STREAK MODAL ---------------- */
export const DailyGiftModal: React.FC<{
  state: GameState;
  justClaimedReward: DailyChestReward | null;
  onClaim: () => void;
  onClose: () => void;
}> = ({ state, justClaimedReward, onClaim, onClose }) => {
  const claimable = canClaimDailyChest(state);
  const currentDay = getNextStreakDay(state);

  return (
    <ModalShell title="תיבת המתנה היומית" emoji="🎁" onClose={onClose}>
      <div className="space-y-4">
        <p className="text-sm font-bold text-[#6B4E42]">
          חזרו בכל יום לפיצרייה כדי לפתוח תיבת הפתעה ולבנות רצף עד הפרס הענק ביום 7!
        </p>

        {/* 7-Day Streak Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {DAILY_STREAK_REWARDS.map((item) => {
            const isPast =
              claimable ? item.day < currentDay : item.day <= state.dailyStreak;
            const isTodayTarget = claimable && item.day === currentDay;
            const isDay7 = item.day === 7;

            return (
              <div
                key={item.day}
                className={`p-2 rounded-2xl border-2 text-center flex flex-col items-center justify-between min-h-[82px] ${
                  isPast
                    ? 'bg-[#DCFCE7] border-[#16A34A]'
                    : isTodayTarget
                      ? 'bg-[#FEF08A] border-[#D97706] shadow-md'
                      : isDay7
                        ? 'bg-[#FFEDD5] border-[#EA580C]'
                        : 'bg-[#FAF5EB] border-[#E5D3B3]'
                }`}
              >
                <span className="text-[11px] font-display font-black text-[#2B1B17]">
                  יום {item.day}
                </span>
                <span className="text-xl" aria-hidden="true">
                  {isPast ? '✅' : isDay7 ? '👑' : '🎁'}
                </span>
                <span className="text-[10px] font-bold text-[#6B4E42] leading-tight">
                  {isDay7 ? 'פרס ענק!' : `${formatNumber(item.coins)} 🪙`}
                </span>
              </div>
            );
          })}
        </div>

        {/* Reward reveal banner */}
        {justClaimedReward && (
          <div className="p-4 rounded-2xl bg-[#DCFCE7] border-2 border-[#16A34A] text-center space-y-1">
            <div className="font-display font-black text-lg text-[#14532D]">
              🎉 {justClaimedReward.headline}
            </div>
            <div className="flex items-center justify-center gap-4 font-display font-extrabold text-base text-[#2B1B17] tabular-nums">
              <span className="inline-flex items-center gap-1">
                +{formatNumber(justClaimedReward.coins)}
                <CoinIcon className="w-5 h-5" />
              </span>
              <span className="inline-flex items-center gap-1 text-[#0369A1]">
                +{justClaimedReward.diamonds}
                <DiamondIcon className="w-5 h-5" />
              </span>
              {justClaimedReward.boostSeconds > 0 && (
                <span className="text-[#B45309]">⚡ בוסט x2!</span>
              )}
            </div>
          </div>
        )}

        <button
          type="button"
          disabled={!claimable}
          onClick={onClaim}
          className={`w-full py-3.5 px-6 rounded-2xl font-display font-black text-lg border-[3px] flex items-center justify-center gap-2 ${
            claimable
              ? 'bg-[#E53935] hover:bg-[#C62828] text-white border-[#7F1D1D] btn-tactile cursor-pointer'
              : 'bg-[#E7DDD0] text-[#78655B] border-[#C9B9A6] cursor-not-allowed'
          }`}
        >
          <Gift className="w-5 h-5" />
          <span>{claimable ? `פתח את תיבת יום ${currentDay}!` : 'נפתח להיום! חזרו מחר 🌟'}</span>
        </button>
      </div>
    </ModalShell>
  );
};

/* ---------------- DAILY MISSIONS MODAL ---------------- */
export const MissionsModal: React.FC<{
  state: GameState;
  onClaimMission: (missionId: string) => void;
  onClose: () => void;
}> = ({ state, onClaimMission, onClose }) => (
  <ModalShell title="3 המשימות היומיות" emoji="🎯" onClose={onClose}>
    <div className="space-y-3">
      <p className="text-sm font-bold text-[#6B4E42]">
        השלימו משימות יומיות וקבלו מטבעות ויהלומי פיצה! בכל יום מתחלפות המשימות.
      </p>

      {state.missions.map((mission) => {
        const pct = Math.min(100, Math.round((mission.progress / mission.target) * 100));
        const isComplete = mission.progress >= mission.target;

        return (
          <div
            key={mission.id}
            className={`p-3.5 rounded-2xl border-2 ${
              mission.claimed
                ? 'bg-[#F0FDF4] border-[#86EFAC]'
                : isComplete
                  ? 'bg-[#FEF9C3] border-[#EAB308]'
                  : 'bg-[#FAF5EB] border-[#E5D3B3]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-[#E53935] shrink-0" />
                <h3 className="font-display font-extrabold text-base text-[#2B1B17]">
                  {mission.title}
                </h3>
              </div>
              <span className="text-xs font-black text-[#6B4E42] tabular-nums">
                {formatNumber(mission.progress)} / {formatNumber(mission.target)}
              </span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-3 mt-2 rounded-full bg-[#E5D3B3] overflow-hidden border border-[#C9B9A6]">
              <div
                className="h-full bg-[#16A34A] transition-transform duration-200 origin-right"
                style={{ transform: `scaleX(${pct / 100})` }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 text-xs font-extrabold text-[#2B1B17] tabular-nums">
                <span className="inline-flex items-center gap-1">
                  +{formatNumber(mission.rewardCoins)}
                  <CoinIcon className="w-4 h-4" />
                </span>
                <span className="inline-flex items-center gap-1 text-[#0369A1]">
                  +{mission.rewardDiamonds}
                  <DiamondIcon className="w-4 h-4" />
                </span>
              </div>

              {mission.claimed ? (
                <span className="text-xs font-display font-extrabold text-[#15803D]">
                  ✓ הפרס נאסף!
                </span>
              ) : isComplete ? (
                <button
                  type="button"
                  onClick={() => onClaimMission(mission.id)}
                  className="px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-display font-extrabold text-sm border-2 border-[#14532D] btn-tactile cursor-pointer"
                >
                  קבל פרס
                </button>
              ) : (
                <span className="text-xs font-bold text-[#78655B]">בתהליך...</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  </ModalShell>
);

/* ---------------- PIZZA BOOK & TROPHIES COLLECTION MODAL ---------------- */
const TIER_STYLES: Record<
  'bronze' | 'silver' | 'gold' | 'diamond',
  { medallion: string; label: string; cardBg: string }
> = {
  bronze: {
    medallion: 'bg-gradient-to-br from-[#FDBA74] to-[#C2410C] border-[#7C2D12] text-white',
    label: 'ארד',
    cardBg: 'bg-[#FFF7ED] border-[#FB923C]',
  },
  silver: {
    medallion: 'bg-gradient-to-br from-[#E2E8F0] to-[#64748B] border-[#334155] text-white',
    label: 'כסף',
    cardBg: 'bg-[#F8FAFC] border-[#94A3B8]',
  },
  gold: {
    medallion: 'bg-gradient-to-br from-[#FEF08A] to-[#D97706] border-[#92400E] text-[#451A03]',
    label: 'זהב',
    cardBg: 'bg-[#FEFCE8] border-[#EAB308]',
  },
  diamond: {
    medallion: 'bg-gradient-to-br from-[#BAE6FD] to-[#0284C7] border-[#0C4A6E] text-white',
    label: 'יהלום',
    cardBg: 'bg-[#F0F9FF] border-[#38BDF8]',
  },
};

export const CollectionModal: React.FC<{
  state: GameState;
  initialTab?: 'trophies' | 'pizzas';
  onClaimTrophy: (trophyId: string) => void;
  onSelectTitle: (trophyId: string) => void;
  onClose: () => void;
}> = ({ state, initialTab = 'trophies', onClaimTrophy, onSelectTitle, onClose }) => {
  const [tab, setTab] = useState<'trophies' | 'pizzas'>(initialTab);
  const unlockedCount = TROPHIES.filter((t) => t.check(state)).length;
  const activeTitleDef = TROPHIES.find((t) => t.id === state.selectedTitleId);
  const activeTitleText = activeTitleDef ? activeTitleDef.chefTitle : 'שף צעיר 🍕';

  return (
    <ModalShell title="גביעים, תארים וספר המנות" emoji="🏆" onClose={onClose}>
      <div className="space-y-4">
        <div
          role="tablist"
          className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-[#FFF1D6] border-2 border-[#2B1B17]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'trophies'}
            onClick={() => setTab('trophies')}
            className={`py-2.5 px-3 rounded-xl font-display font-extrabold text-sm cursor-pointer transition-colors ${
              tab === 'trophies'
                ? 'bg-[#E53935] text-white shadow-sm'
                : 'text-[#2B1B17] hover:bg-[#FFE9C2]'
            }`}
          >
            🏆 גביעים ({unlockedCount}/{TROPHIES.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'pizzas'}
            onClick={() => setTab('pizzas')}
            className={`py-2.5 px-3 rounded-xl font-display font-extrabold text-sm cursor-pointer transition-colors ${
              tab === 'pizzas'
                ? 'bg-[#E53935] text-white shadow-sm'
                : 'text-[#2B1B17] hover:bg-[#FFE9C2]'
            }`}
          >
            📖 ספר המנות ({state.unlockedRecipes.length}/{RECIPES.length})
          </button>
        </div>

        {tab === 'pizzas' ? (
          <div className="space-y-4">
            {WORLDS.map((world) => {
              const worldRecipes = getWorldRecipes(world.id);
              const worldUnlocked = state.unlockedWorlds.includes(world.id);
              const unlockedInWorld = worldRecipes.filter((r) =>
                state.unlockedRecipes.includes(r.id)
              ).length;

              return (
                <div key={world.id} className="space-y-2">
                  <div
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-2xl border-2"
                    style={{
                      backgroundColor: world.badgeBg,
                      borderColor: worldUnlocked ? world.accentColor : '#D6C7B2',
                    }}
                  >
                    <h3 className="font-display font-black text-sm sm:text-base text-[#2B1B17] flex items-center gap-1.5">
                      <span aria-hidden="true">{world.emoji}</span>
                      <span>{world.name}</span>
                    </h3>
                    <span className="text-xs font-extrabold text-[#6B4E42] tabular-nums">
                      {worldUnlocked
                        ? `${unlockedInWorld}/${worldRecipes.length} פתוחות`
                        : '🔒 פתחו במפת העולמות'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {worldRecipes.map((recipe) => {
                      const unlocked = state.unlockedRecipes.includes(recipe.id);
                      return (
                        <div
                          key={recipe.id}
                          className={`p-3 rounded-2xl border-2 text-center flex flex-col items-center ${
                            unlocked
                              ? 'bg-[#FFF9EB] border-[#D99B43]'
                              : 'bg-[#EDE6DA] border-[#C9B9A6]'
                          }`}
                        >
                          <PizzaArt recipeId={recipe.id} size={62} locked={!unlocked} />
                          <h4 className="font-display font-extrabold text-sm text-[#2B1B17] mt-2">
                            {unlocked ? recipe.name : 'מנה מסתורית ???'}
                          </h4>
                          <p className="text-xs text-[#6B4E42] mt-1 leading-snug">
                            {unlocked
                              ? recipe.flavorNote
                              : worldUnlocked
                                ? 'פתחו בחנות המתכונים כדי לגלות!'
                                : `פתחו את ${world.shortName} כדי לגלות!`}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3.5">
            {/* Chef Showcase Banner + Overall Trophy Cabinet Progress */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-l from-[#FEF3C7] to-[#FFEDD5] border-[2.5px] border-[#D97706] space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#FACC15] border-2 border-[#92400E] flex items-center justify-center text-[#78350F] shadow-sm">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-[#92400E]">התואר הפעיל של השף</div>
                    <div
                      data-testid="modal-active-chef-title"
                      className="font-display font-black text-base text-[#2B1B17]"
                    >
                      {activeTitleText}
                    </div>
                  </div>
                </div>
                <div className="text-xs font-display font-black text-[#92400E] tabular-nums">
                  {unlockedCount} / {TROPHIES.length} גביעים
                </div>
              </div>

              {/* Overall completion bar */}
              <div className="w-full h-3 rounded-full bg-white/80 border border-[#D97706] overflow-hidden">
                <div
                  className="h-full bg-gradient-to-l from-[#F59E0B] to-[#16A34A] transition-transform duration-300 origin-right"
                  style={{ transform: `scaleX(${Math.max(0.03, unlockedCount / TROPHIES.length)})` }}
                />
              </div>
            </div>

            {/* Visual Trophy Cards */}
            <div className="space-y-2.5">
              {TROPHIES.map((trophy) => {
                const achieved = trophy.check(state);
                const claimed = state.claimedTrophies.includes(trophy.id);
                const isEquipped = state.selectedTitleId === trophy.id;
                const { current, target } = trophy.getProgress(state);
                const pct = Math.min(100, Math.round((current / target) * 100));
                const tierStyle = TIER_STYLES[trophy.tier];

                return (
                  <div
                    key={trophy.id}
                    data-testid={`trophy-card-${trophy.id}`}
                    className={`p-3 rounded-2xl border-2 transition-colors ${
                      claimed
                        ? tierStyle.cardBg
                        : achieved
                          ? 'bg-[#FEF9C3] border-[#EAB308] shadow-sm'
                          : 'bg-[#FAF5EB] border-[#E5D3B3]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        {/* Visual Tier Medallion */}
                        <div
                          className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center shrink-0 border-2 shadow-sm ${
                            achieved
                              ? tierStyle.medallion
                              : 'bg-[#E7DDD0] border-[#C9B9A6] grayscale opacity-75'
                          }`}
                        >
                          <span className="text-xl leading-none" aria-hidden="true">
                            {trophy.icon}
                          </span>
                          <span className="text-[9px] font-display font-black leading-none mt-0.5">
                            {tierStyle.label}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display font-extrabold text-sm sm:text-base text-[#2B1B17] truncate">
                              {trophy.title}
                            </h3>
                            <span className="text-[11px] font-extrabold text-[#6B4E42] tabular-nums shrink-0">
                              {formatNumber(current)}/{formatNumber(target)}
                            </span>
                          </div>
                          <p className="text-xs text-[#6B4E42] leading-snug mt-0.5">
                            {trophy.description}
                          </p>

                          {/* Progress bar */}
                          <div className="w-full h-2 mt-1.5 rounded-full bg-[#E5D3B3]/80 overflow-hidden">
                            <div
                              className={`h-full transition-transform duration-200 origin-right ${
                                achieved ? 'bg-[#16A34A]' : 'bg-[#F59E0B]'
                              }`}
                              style={{ transform: `scaleX(${pct / 100})` }}
                            />
                          </div>

                          {/* Unlockable Chef Title row */}
                          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-[#92400E]">
                              תואר שף: <strong className="text-[#2B1B17]">{trophy.chefTitle}</strong>
                            </span>

                            {claimed ? (
                              isEquipped ? (
                                <span className="text-xs font-display font-black text-[#15803D]">
                                  ★ תואר פעיל
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => onSelectTitle(trophy.id)}
                                  aria-label={`בחר תואר ${trophy.chefTitle}`}
                                  className="px-2.5 py-1 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-display font-extrabold text-xs border border-[#0C4A6E] cursor-pointer"
                                >
                                  בחר תואר
                                </button>
                              )
                            ) : achieved ? (
                              <button
                                type="button"
                                onClick={() => onClaimTrophy(trophy.id)}
                                aria-label={`קבל פרס גביע ${trophy.title}`}
                                className="px-3 py-1.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-display font-extrabold text-xs border-2 border-[#14532D] flex items-center gap-1 btn-tactile cursor-pointer"
                              >
                                <span>קבל</span>
                                <span dir="ltr">+{trophy.rewardDiamonds}</span>
                                <DiamondIcon className="w-3.5 h-3.5" />
                              </button>
                            ) : (
                              <span className="text-xs font-bold text-[#78655B] flex items-center gap-1 tabular-nums">
                                <span>פרס:</span>
                                <span dir="ltr">+{trophy.rewardDiamonds}</span>
                                <DiamondIcon className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </ModalShell>
  );
};

/* ---------------- SETTINGS & EXPORT/IMPORT MODAL ---------------- */
export const SettingsModal: React.FC<{
  state: GameState;
  onToggleMute: () => void;
  onImportCode: (code: string) => boolean;
  onResetGame: () => void;
  onClose: () => void;
}> = ({ state, onToggleMute, onImportCode, onResetGame, onClose }) => {
  const [exportCode, setExportCode] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [importInput, setImportInput] = useState('');
  const [importMessage, setImportMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmResetStep, setConfirmResetStep] = useState<0 | 1>(0);

  const handleGenerateExport = () => {
    const code = encodeSaveCode(state);
    setExportCode(code);
    setCopied(false);
  };

  const handleCopyCode = async () => {
    const codeToCopy = exportCode || encodeSaveCode(state);
    if (!exportCode) setExportCode(codeToCopy);
    try {
      await navigator.clipboard.writeText(codeToCopy);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!importInput.trim()) {
      setImportMessage({ ok: false, text: 'נא להדביק קוד שמירה תקין לפני הטעינה.' });
      return;
    }
    const ok = onImportCode(importInput);
    if (ok) {
      setImportMessage({ ok: true, text: 'הפיצרייה נטענה בהצלחה! 🎉' });
      setImportInput('');
    } else {
      setImportMessage({
        ok: false,
        text: 'הקוד שהודבק אינו תקין. בדקו שהעתקתם את כל הקוד מהתחלה עד הסוף.',
      });
    }
  };

  return (
    <ModalShell title="הגדרות ושמירת קוד" emoji="⚙️" onClose={onClose}>
      <div className="space-y-5">
        {/* Sound Toggle */}
        <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FAF5EB] border-2 border-[#E5D3B3]">
          <div className="flex items-center gap-2.5">
            {state.muted ? (
              <VolumeX className="w-5 h-5 text-[#DC2626]" />
            ) : (
              <Volume2 className="w-5 h-5 text-[#16A34A]" />
            )}
            <span className="font-display font-extrabold text-base text-[#2B1B17]">
              אפקטים קוליים
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleMute}
            className={`px-4 py-2 rounded-xl font-display font-extrabold text-sm border-2 cursor-pointer ${
              state.muted
                ? 'bg-[#FEE2E2] text-[#991B1B] border-[#DC2626]'
                : 'bg-[#DCFCE7] text-[#14532D] border-[#16A34A]'
            }`}
          >
            {state.muted ? 'מושתק' : 'פועל'}
          </button>
        </div>

        {/* Export Save Code */}
        <div className="p-4 rounded-2xl bg-[#FFF9EB] border-2 border-[#D99B43] space-y-2.5">
          <h3 className="font-display font-extrabold text-base text-[#2B1B17]">
            📤 העברת פיצרייה למכשיר אחר (ייצוא קוד)
          </h3>
          <p className="text-xs text-[#6B4E42]">
            צרו קוד שמירה והעתיקו אותו כדי להמשיך לשחק ממחשב או מטלפון אחר!
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleGenerateExport}
              className="px-4 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-display font-extrabold text-sm border-2 border-[#0C4A6E] cursor-pointer"
            >
              צור קוד שמירה
            </button>
            {exportCode && (
              <button
                type="button"
                onClick={handleCopyCode}
                className="px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-display font-extrabold text-sm border-2 border-[#14532D] flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'הועתק!' : 'העתק קוד'}</span>
              </button>
            )}
          </div>
          {exportCode && (
            <textarea
              readOnly
              value={exportCode}
              aria-label="קוד השמירה שלך"
              rows={3}
              dir="ltr"
              className="w-full p-2.5 rounded-xl bg-white border-2 border-[#D99B43] font-mono text-xs text-[#2B1B17] select-all"
            />
          )}
        </div>

        {/* Import Save Code */}
        <form
          onSubmit={handleImportSubmit}
          className="p-4 rounded-2xl bg-[#FAF5EB] border-2 border-[#E5D3B3] space-y-2.5"
        >
          <label
            htmlFor="import-save-code"
            className="block font-display font-extrabold text-base text-[#2B1B17]"
          >
            📥 טעינת פיצרייה מקוד (ייבוא)
          </label>
          <textarea
            id="import-save-code"
            value={importInput}
            onChange={(e) => {
              setImportInput(e.target.value);
              setImportMessage(null);
            }}
            placeholder="הדביקו כאן קוד שמירה שמתחיל ב-RP1-..."
            rows={2}
            dir="ltr"
            className="w-full p-2.5 rounded-xl bg-white border-2 border-[#C9B9A6] font-mono text-xs text-[#2B1B17] focus:outline-none focus:border-[#0284C7]"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-display font-extrabold text-sm border-2 border-[#7C2D12] flex items-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>טען קוד שמירה</span>
          </button>
          {importMessage && (
            <p
              role="status"
              className={`text-xs font-extrabold ${
                importMessage.ok ? 'text-[#15803D]' : 'text-[#DC2626]'
              }`}
            >
              {importMessage.text}
            </p>
          )}
        </form>

        {/* Double-Confirmation Reset Game */}
        <div className="p-4 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] space-y-2.5">
          <h3 className="font-display font-extrabold text-base text-[#991B1B]">
            ⚠️ איפוס משחק
          </h3>
          {confirmResetStep === 0 ? (
            <button
              type="button"
              onClick={() => setConfirmResetStep(1)}
              className="px-4 py-2 rounded-xl bg-white hover:bg-[#FEE2E2] text-[#B91C1C] font-display font-extrabold text-sm border-2 border-[#DC2626] flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>איפוס משחק והתחלה מחדש</span>
            </button>
          ) : (
            <div className="space-y-2.5">
              <p className="text-sm font-extrabold text-[#991B1B]">
                בטוח לגמרי? כל המטבעות, הרובוטים והמתכונים יימחקו!
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetGame();
                    setConfirmResetStep(0);
                    onClose();
                  }}
                  className="px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-display font-extrabold text-sm border-2 border-[#7F1D1D] cursor-pointer"
                >
                  כן, אפס הכול!
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetStep(0)}
                  className="px-4 py-2 rounded-xl bg-white text-[#2B1B17] font-display font-extrabold text-sm border-2 border-[#2B1B17] cursor-pointer"
                >
                  ביטול – השאר הכול
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ModalShell>
  );
};
