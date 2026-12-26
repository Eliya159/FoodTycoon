import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MUSHROOM_GAME_DURATION_SECONDS } from '../game/config';
import { calculateMushroomReward, formatNumber } from '../game/engine';
import { GameState, MushroomGameResult } from '../game/types';
import { CoinIcon, DiamondIcon } from './svg/PizzaIcons';
import { soundEngine } from '../utils/sound';

interface ActiveMushroom {
  id: number;
  xPercent: number;
  yPercent: number;
  isGolden: boolean;
  expiresAt: number;
}

interface PopEffect {
  id: number;
  xPercent: number;
  yPercent: number;
  label: string;
  isGolden: boolean;
}

export const MushroomCartSvg: React.FC<{ className?: string }> = ({ className = 'w-14 h-12' }) => (
  <svg viewBox="0 0 84 68" className={className} aria-hidden="true">
    {/* Bouncing mushrooms peeking out of cart */}
    <g className="animate-mushroom-hop" style={{ transformOrigin: '30px 26px' }}>
      <rect x="26" y="22" width="8" height="12" rx="3" fill="#FEF3C7" stroke="#78350F" strokeWidth="1.8" />
      <path d="M16 24 C16 11 44 11 44 24 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
      <circle cx="25" cy="18" r="2.6" fill="#FFFFFF" />
      <circle cx="35" cy="17" r="2.2" fill="#FFFFFF" />
    </g>
    <g className="animate-mushroom-hop" style={{ transformOrigin: '54px 26px', animationDelay: '0.25s' }}>
      <rect x="50" y="22" width="8" height="12" rx="3" fill="#FEF9C3" stroke="#92400E" strokeWidth="1.8" />
      <path d="M40 24 C40 11 68 11 68 24 Z" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
      <circle cx="50" cy="17" r="2.4" fill="#FFFBEB" />
      <circle cx="59" cy="19" r="2" fill="#FFFBEB" />
    </g>
    {/* Wooden cart body */}
    <path
      d="M12 30 L72 30 L66 52 L18 52 Z"
      fill="#B45309"
      stroke="#451A03"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    <line x1="16" y1="40" x2="68" y2="40" stroke="#78350F" strokeWidth="2" />
    {/* Cart handle */}
    <path d="M72 32 L80 24" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
    {/* Wheels */}
    <circle cx="26" cy="56" r="8" fill="#451A03" stroke="#FDE68A" strokeWidth="2.5" />
    <circle cx="26" cy="56" r="2.5" fill="#FDE68A" />
    <circle cx="58" cy="56" r="8" fill="#451A03" stroke="#FDE68A" strokeWidth="2.5" />
    <circle cx="58" cy="56" r="2.5" fill="#FDE68A" />
  </svg>
);

const BouncingMushroomSvg: React.FC<{ isGolden: boolean }> = ({ isGolden }) => (
  <svg viewBox="0 0 64 64" className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-md" aria-hidden="true">
    {isGolden && <circle cx="32" cy="30" r="28" fill="#FEF08A" opacity="0.45" />}
    {/* Stem */}
    <rect
      x="22"
      y="30"
      width="20"
      height="25"
      rx="9"
      fill={isGolden ? '#FEF9C3' : '#FFFBEB'}
      stroke={isGolden ? '#92400E' : '#57362A'}
      strokeWidth="2.8"
    />
    {/* Cap */}
    <path
      d="M8 34 C8 12 56 12 56 34 C56 38 51 40 32 40 C13 40 8 38 8 34 Z"
      fill={isGolden ? '#FACC15' : '#EF4444'}
      stroke={isGolden ? '#92400E' : '#7F1D1D'}
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    {/* Cute Cap Spots */}
    <circle cx="21" cy="24" r="4.5" fill={isGolden ? '#FFFDF7' : '#FFFFFF'} />
    <circle cx="36" cy="20" r="3.8" fill={isGolden ? '#FFFDF7' : '#FFFFFF'} />
    <circle cx="46" cy="28" r="3.5" fill={isGolden ? '#FFFDF7' : '#FFFFFF'} />
    {/* Happy Eyes & Smile on stem */}
    <circle cx="28" cy="43" r="2.3" fill="#2B1B17" />
    <circle cx="36" cy="43" r="2.3" fill="#2B1B17" />
    <path
      d="M29 48 Q32 51 35 48"
      stroke="#2B1B17"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    {isGolden && (
      <polygon
        points="52,8 54,13 59,14 55,17 56,22 52,19 48,22 49,17 45,14 50,13"
        fill="#FEF08A"
        stroke="#B45309"
        strokeWidth="1"
      />
    )}
  </svg>
);

interface MushroomMiniGameProps {
  state: GameState;
  onComplete: (result: MushroomGameResult) => void;
}

export const MushroomMiniGameModal: React.FC<MushroomMiniGameProps> = ({
  state,
  onComplete,
}) => {
  const [timeLeftMs, setTimeLeftMs] = useState(MUSHROOM_GAME_DURATION_SECONDS * 1000);
  const [caughtCount, setCaughtCount] = useState(0);
  const [goldenCaught, setGoldenCaught] = useState(0);
  const [mushrooms, setMushrooms] = useState<ActiveMushroom[]>([]);
  const [pops, setPops] = useState<PopEffect[]>([]);
  const [finishedResult, setFinishedResult] = useState<MushroomGameResult | null>(null);

  const nextIdRef = useRef(1);
  const caughtRef = useRef(0);
  const goldenRef = useRef(0);
  const stateRef = useRef(state);
  stateRef.current = state;

  const createMushroom = useCallback((existing: ActiveMushroom[], now: number): ActiveMushroom => {
    // Pick a spot that avoids crowding existing mushrooms
    let bestX = 16 + Math.random() * 68;
    let bestY = 18 + Math.random() * 60;
    for (let attempt = 0; attempt < 6; attempt++) {
      const candX = 14 + Math.random() * 72;
      const candY = 16 + Math.random() * 62;
      const tooClose = existing.some(
        (m) => Math.hypot(m.xPercent - candX, m.yPercent - candY) < 22
      );
      if (!tooClose) {
        bestX = candX;
        bestY = candY;
        break;
      }
    }
    const isGolden = Math.random() < 0.2;
    const lifetimeMs = isGolden ? 1450 : 1850;
    return {
      id: nextIdRef.current++,
      xPercent: bestX,
      yPercent: bestY,
      isGolden,
      expiresAt: now + lifetimeMs,
    };
  }, []);

  // Initialize starting mushrooms & run 10s countdown loop
  useEffect(() => {
    const startMs = Date.now();
    const initial: ActiveMushroom[] = [];
    for (let i = 0; i < 4; i++) {
      initial.push(createMushroom(initial, startMs));
    }
    setMushrooms(initial);

    let finished = false;
    const tickId = window.setInterval(() => {
      const now = Date.now();
      const remaining = Math.max(0, MUSHROOM_GAME_DURATION_SECONDS * 1000 - (now - startMs));
      setTimeLeftMs(remaining);

      if (remaining <= 0 && !finished) {
        finished = true;
        window.clearInterval(tickId);
        setMushrooms([]);
        const summary = calculateMushroomReward(
          stateRef.current,
          caughtRef.current,
          goldenRef.current,
          now
        );
        setFinishedResult(summary);
        soundEngine.playCelebration();
        return;
      }

      // Prune expired mushrooms and keep 4–5 lively targets on screen
      setMushrooms((prev) => {
        const alive = prev.filter((m) => m.expiresAt > now);
        const next = [...alive];
        while (next.length < 4) {
          next.push(createMushroom(next, now));
        }
        if (next.length < 5 && Math.random() < 0.35) {
          next.push(createMushroom(next, now));
        }
        return next;
      });
    }, 100);

    return () => window.clearInterval(tickId);
  }, [createMushroom]);

  const handleCatch = (m: ActiveMushroom) => {
    if (finishedResult) return;

    caughtRef.current += 1;
    if (m.isGolden) goldenRef.current += 1;

    setCaughtCount(caughtRef.current);
    setGoldenCaught(goldenRef.current);
    soundEngine.playMushroomCatch(m.isGolden);

    const popId = nextIdRef.current++;
    setPops((prev) => [
      ...prev.slice(-8),
      {
        id: popId,
        xPercent: m.xPercent,
        yPercent: m.yPercent,
        label: m.isGolden ? '✨ זהב!' : '+1 🍄',
        isGolden: m.isGolden,
      },
    ]);
    window.setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== popId));
    }, 650);

    setMushrooms((prev) => {
      const rest = prev.filter((item) => item.id !== m.id);
      rest.push(createMushroom(rest, Date.now()));
      return rest;
    });
  };

  const timeProgress = Math.max(0, Math.min(1, timeLeftMs / (MUSHROOM_GAME_DURATION_SECONDS * 1000)));
  const secondsFormatted = (timeLeftMs / 1000).toFixed(1);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="מיני-משחק עגלת הפטריות הקופצות"
      data-testid="mushroom-minigame-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#2B1B17]/75"
    >
      <div className="w-full max-w-lg bg-[#FFFDF7] rounded-3xl border-[3px] border-[#2B1B17] shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-4 sm:px-5 py-3 bg-gradient-to-l from-[#FEF08A] to-[#FFEDD5] border-b-[3px] border-[#2B1B17] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden="true">🍄</span>
            <div>
              <h2 className="font-display font-black text-lg sm:text-xl text-[#2B1B17] leading-tight">
                עגלת הפטריות הקופצות!
              </h2>
              <p className="text-xs font-bold text-[#78350F]">
                לחצו מהר על הפטריות לפני שהזמן נגמר!
              </p>
            </div>
          </div>

          <div
            data-testid="mushroom-caught-counter"
            className="px-3 py-1.5 rounded-2xl bg-[#FFFDF7] border-2 border-[#2B1B17] font-display font-black text-base text-[#DC2626] tabular-nums shrink-0"
          >
            🍄 {caughtCount}
          </div>
        </div>

        {!finishedResult ? (
          <div className="p-3 sm:p-4 space-y-3">
            {/* 10-second countdown bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-display font-extrabold text-[#2B1B17]">
                <span>⏱️ זמן שנותר</span>
                <span className="tabular-nums text-sm font-black text-[#DC2626]">
                  {secondsFormatted} שנ׳
                </span>
              </div>
              <div className="w-full h-4 rounded-full bg-[#F3E5CE] border-2 border-[#2B1B17] overflow-hidden">
                <div
                  className={`h-full transition-transform duration-100 origin-right ${
                    timeProgress > 0.45
                      ? 'bg-[#16A34A]'
                      : timeProgress > 0.2
                        ? 'bg-[#F59E0B]'
                        : 'bg-[#DC2626]'
                  }`}
                  style={{ transform: `scaleX(${timeProgress})` }}
                />
              </div>
            </div>

            {/* Interactive Bouncing Mushroom Arena */}
            <div
              data-testid="mushroom-arena"
              className="relative w-full h-[290px] sm:h-[330px] rounded-2xl border-[3px] border-[#14532D] overflow-hidden select-none bg-gradient-to-b from-[#7DD3FC] via-[#BAE6FD] to-[#86EFAC]"
            >
              {/* Meadow hills */}
              <div className="absolute bottom-0 inset-x-0 h-[44%] bg-[#4ADE80] border-t-2 border-[#22C55E]" />
              {/* Wooden Mushroom Cart parked at bottom center */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 opacity-85 pointer-events-none">
                <MushroomCartSvg className="w-24 h-20" />
              </div>

              {/* Clickable Bouncing Mushrooms */}
              {mushrooms.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  data-testid="bouncing-mushroom-btn"
                  onClick={() => handleCatch(m)}
                  aria-label={m.isGolden ? 'תפוס פטריית זהב!' : 'תפוס פטרייה קופצת!'}
                  style={{ left: `${m.xPercent}%`, top: `${m.yPercent}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 min-w-[64px] min-h-[64px] flex items-center justify-center cursor-pointer active:scale-75 transition-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15] rounded-full"
                >
                  <span className="animate-mushroom-hop pointer-events-none">
                    <BouncingMushroomSvg isGolden={m.isGolden} />
                  </span>
                </button>
              ))}

              {/* Pop effects */}
              {pops.map((p) => (
                <div
                  key={p.id}
                  style={{ left: `${p.xPercent}%`, top: `${p.yPercent}%` }}
                  className={`absolute -translate-x-1/2 pointer-events-none animate-float-coin font-display font-black text-base ${
                    p.isGolden
                      ? 'text-[#FEF08A] [text-shadow:0_2px_0_#92400E]'
                      : 'text-white [text-shadow:0_2px_0_#2B1B17]'
                  }`}
                >
                  {p.label}
                </div>
              ))}
            </div>

            <div className="text-center text-xs font-bold text-[#6B4E42]">
              טיפ: פטריות זהובות ✨ שוות פי 2 יהלומים! תפסו 10+ פטריות לבוסט x2!
            </div>
          </div>
        ) : (
          /* End of 10-second round summary */
          <div className="p-5 text-center space-y-4">
            <div className="text-5xl" aria-hidden="true">
              {finishedResult.caughtCount >= 10 ? '🏆🍄💎' : '🍄✨'}
            </div>
            <div>
              <h3 className="font-display font-black text-2xl text-[#2B1B17]">
                {finishedResult.caughtCount > 0
                  ? `כל הכבוד! תפסת ${finishedResult.caughtCount} פטריות!`
                  : 'נגמר הזמן – נסה שוב בעגלה הבאה!'}
              </h3>
              {finishedResult.goldenCaught > 0 && (
                <p className="text-sm font-extrabold text-[#B45309] mt-1">
                  מתוכן {finishedResult.goldenCaught} פטריות זהב נוצצות! ✨
                </p>
              )}
            </div>

            {finishedResult.caughtCount > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-3">
                <div className="px-4 py-2.5 rounded-2xl bg-[#E0F2FE] border-2 border-[#0284C7] font-display font-black text-xl text-[#0C4A6E] tabular-nums flex items-center gap-1.5">
                  <span dir="ltr">+{finishedResult.rewardDiamonds}</span>
                  <DiamondIcon className="w-6 h-6" />
                </div>
                <div className="px-4 py-2.5 rounded-2xl bg-[#FEF3C7] border-2 border-[#D97706] font-display font-black text-xl text-[#92400E] tabular-nums flex items-center gap-1.5">
                  <span dir="ltr">+{formatNumber(finishedResult.rewardCoins)}</span>
                  <CoinIcon className="w-6 h-6" />
                </div>
                {finishedResult.boostSeconds > 0 && (
                  <div className="px-4 py-2 rounded-2xl bg-[#FEF08A] border-2 border-[#92400E] font-display font-black text-sm text-[#2B1B17]">
                    ⚡ בוסט x2 ל-{finishedResult.boostSeconds} שנ׳!
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              data-testid="mushroom-collect-btn"
              onClick={() => onComplete(finishedResult)}
              className="w-full py-3.5 px-6 rounded-2xl bg-[#16A34A] hover:bg-[#15803D] text-white font-display font-black text-xl border-[3px] border-[#14532D] btn-tactile cursor-pointer"
            >
              {finishedResult.caughtCount > 0 ? 'אסוף את הפרסים! 💎' : 'חזור לפיצרייה 🍕'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
