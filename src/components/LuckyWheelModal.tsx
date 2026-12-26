import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { WHEEL_DIAMOND_COST, WHEEL_SLICES } from '../game/config';
import { formatNumber, getWheelSpinCostType } from '../game/engine';
import { GameState, WheelSpinResult } from '../game/types';
import { soundEngine } from '../utils/sound';
import { CoinIcon, DiamondIcon } from './svg/PizzaIcons';

interface LuckyWheelModalProps {
  state: GameState;
  onSpin: () => WheelSpinResult | null;
  onSpinFinished: (result: WheelSpinResult) => void;
  onClose: () => void;
}

const SLICE_COUNT = WHEEL_SLICES.length;
const SLICE_ANGLE = 360 / SLICE_COUNT;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createSlicePath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
}

export const LuckyWheelModal: React.FC<LuckyWheelModalProps> = ({
  state,
  onSpin,
  onSpinFinished,
  onClose,
}) => {
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastResult, setLastResult] = useState<WheelSpinResult | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSpinning) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [isSpinning, onClose]);

  const costType = getWheelSpinCostType(state);

  const handleSpinClick = () => {
    if (isSpinning || !costType) return;
    const outcome = onSpin();
    if (!outcome) return;

    setLastResult(null);
    setIsSpinning(true);

    // Calculate target angle so the chosen slice lands cleanly under the top pointer (0 deg)
    const sliceCenterDeg = outcome.sliceIndex * SLICE_ANGLE + SLICE_ANGLE / 2;
    const desiredMod = (360 - sliceCenterDeg) % 360;
    const currentMod = ((rotationDeg % 360) + 360) % 360;
    const deltaToTarget = (desiredMod - currentMod + 360) % 360;
    const extraFullSpins = 5 * 360;
    const nextRotation = rotationDeg + extraFullSpins + deltaToTarget;

    setRotationDeg(nextRotation);

    // Clear previous sound timers & schedule decelerating tick sounds
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const tickDelaysMs = [
      120, 230, 350, 480, 620, 780, 960, 1160, 1390, 1650, 1950, 2290, 2670, 3080,
    ];
    tickDelaysMs.forEach((delay, idx) => {
      const tid = window.setTimeout(() => {
        soundEngine.playWheelTick(idx % 4);
      }, delay);
      timersRef.current.push(tid);
    });

    const finishId = window.setTimeout(() => {
      setIsSpinning(false);
      setRotationDeg((prev) => ((prev % 360) + 360) % 360);
      setLastResult(outcome);
      onSpinFinished(outcome);
    }, 3450);
    timersRef.current.push(finishId);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#1F120E]/70"
      role="dialog"
      aria-modal="true"
      aria-label="גלגל המזל היומי"
    >
      <div className="relative w-full max-w-lg max-h-[92vh] flex flex-col bg-[#FFFDF7] rounded-3xl border-[3px] border-[#2B1B17] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 bg-[#FEF3C7] border-b-[3px] border-[#2B1B17]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-[#9333EA]" />
            <h2 className="font-display font-black text-xl sm:text-2xl text-[#2B1B17]">
              גלגל המזל של רובו-פיצה!
            </h2>
          </div>
          <button
            type="button"
            disabled={isSpinning}
            onClick={onClose}
            aria-label="סגור גלגל מזל"
            className="w-10 h-10 rounded-full bg-[#FFFDF7] hover:bg-[#FEE2E2] text-[#2B1B17] border-2 border-[#2B1B17] flex items-center justify-center cursor-pointer disabled:opacity-40"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 overflow-y-auto flex flex-col items-center gap-4">
          <div className="text-center text-xs sm:text-sm font-bold text-[#6B4E42]">
            סיבוב חינם אחד בכל יום · כרטיס בונוס בכל מסיבת פיצה שלישית!
            {state.bonusWheelTickets > 0 && (
              <span className="mr-2 font-black text-[#7C3AED]">
                🎟️ כרטיסים: {state.bonusWheelTickets}
              </span>
            )}
          </div>

          {/* Wheel Stage */}
          <div className="relative flex items-center justify-center my-1">
            {/* Top Pointer Arrow */}
            <div
              className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
              aria-hidden="true"
            >
              <svg width="34" height="34" viewBox="0 0 36 36">
                <polygon
                  points="18,34 4,6 32,6"
                  fill="#E53935"
                  stroke="#2B1B17"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <circle cx="18" cy="11" r="4" fill="#FACC15" />
              </svg>
            </div>

            {/* Spinning SVG Wheel */}
            <div
              data-testid="lucky-wheel-spinner"
              className="w-[260px] h-[260px] sm:w-[296px] sm:h-[296px] rounded-full p-1.5 bg-[#2B1B17] shadow-xl"
            >
              <svg
                viewBox="0 0 280 280"
                className="w-full h-full"
                style={{
                  transform: `rotate(${rotationDeg}deg)`,
                  transition: isSpinning
                    ? 'transform 3.4s cubic-bezier(0.12, 0.85, 0.16, 1)'
                    : 'none',
                }}
                aria-hidden="true"
              >
                {/* Outer golden rim */}
                <circle cx="140" cy="140" r="136" fill="#FACC15" stroke="#2B1B17" strokeWidth="4" />

                {/* 8 Slices */}
                {WHEEL_SLICES.map((slice, idx) => {
                  const start = idx * SLICE_ANGLE;
                  const end = start + SLICE_ANGLE;
                  const mid = start + SLICE_ANGLE / 2;
                  const textPos = polarToCartesian(140, 140, 98, mid);
                  const iconPos = polarToCartesian(140, 140, 62, mid);

                  return (
                    <g key={slice.id}>
                      <path
                        d={createSlicePath(140, 140, 126, start, end)}
                        fill={slice.color}
                        stroke="#2B1B17"
                        strokeWidth="2.5"
                      />
                      <text
                        x={textPos.x}
                        y={textPos.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="11.5"
                        fontWeight="900"
                        fill={slice.textColor}
                        fontFamily="Rubik, sans-serif"
                        transform={`rotate(${mid}, ${textPos.x}, ${textPos.y})`}
                      >
                        {slice.shortLabel}
                      </text>
                      <text
                        x={iconPos.x}
                        y={iconPos.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="22"
                        transform={`rotate(${mid}, ${iconPos.x}, ${iconPos.y})`}
                      >
                        {slice.icon}
                      </text>
                    </g>
                  );
                })}

                {/* Rim Bulbs */}
                {Array.from({ length: 16 }).map((_, idx) => {
                  const pt = polarToCartesian(140, 140, 131, idx * (360 / 16));
                  return (
                    <circle
                      key={idx}
                      cx={pt.x}
                      cy={pt.y}
                      r="3.2"
                      fill={idx % 2 === 0 ? '#FFFFFF' : '#E53935'}
                    />
                  );
                })}

                {/* Center Hub */}
                <circle cx="140" cy="140" r="24" fill="#FFFDF7" stroke="#2B1B17" strokeWidth="4" />
                <text
                  x="140"
                  y="141"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="20"
                >
                  🍕
                </text>
              </svg>
            </div>
          </div>

          {/* Result Banner */}
          {lastResult && !isSpinning && (
            <div
              data-testid="wheel-result-banner"
              className="w-full p-3.5 rounded-2xl bg-[#FEF9C3] border-[2.5px] border-[#CA8A04] text-center space-y-1.5"
            >
              <div className="font-display font-black text-lg sm:text-xl text-[#2B1B17]">
                {lastResult.slice.icon} {lastResult.headline}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-display font-black tabular-nums">
                {lastResult.coinsAwarded > 0 && (
                  <span className="inline-flex items-center gap-1 text-[#92400E]">
                    <span dir="ltr">+{formatNumber(lastResult.coinsAwarded)}</span>
                    <CoinIcon className="w-4 h-4" />
                  </span>
                )}
                {lastResult.diamondsAwarded > 0 && (
                  <span className="inline-flex items-center gap-1 text-[#0284C7]">
                    <span dir="ltr">+{lastResult.diamondsAwarded}</span>
                    <DiamondIcon className="w-4 h-4" />
                  </span>
                )}
                {lastResult.boostSecondsAwarded > 0 && (
                  <span className="text-[#EA580C]">⚡ טורבו x2 ({lastResult.boostSecondsAwarded}שנ׳)</span>
                )}
                {lastResult.triggeredFever && (
                  <span className="text-[#7C3AED]">🎉 מסיבת פיצה x3 הופעלה!</span>
                )}
              </div>
            </div>
          )}

          {/* Spin CTA Button */}
          <div className="w-full space-y-2">
            <button
              type="button"
              data-testid="spin-wheel-btn"
              disabled={isSpinning || !costType}
              onClick={handleSpinClick}
              className={`w-full py-3.5 px-5 rounded-2xl font-display font-black text-lg sm:text-xl border-[3px] flex items-center justify-center gap-2 ${
                isSpinning
                  ? 'bg-[#E9D5FF] text-[#6B21A8] border-[#9333EA] cursor-wait'
                  : costType === 'free_daily'
                    ? 'bg-[#16A34A] hover:bg-[#15803D] text-white border-[#14532D] btn-tactile cursor-pointer'
                    : costType === 'ticket'
                      ? 'bg-[#9333EA] hover:bg-[#7E22CE] text-white border-[#581C87] btn-tactile cursor-pointer'
                      : costType === 'diamonds'
                        ? 'bg-[#0284C7] hover:bg-[#0369A1] text-white border-[#0C4A6E] btn-tactile cursor-pointer'
                        : 'bg-[#E7DDD0] text-[#78655B] border-[#C9B9A6] cursor-not-allowed'
              }`}
            >
              {isSpinning ? (
                <span>מסתובב... מחזיקים אצבעות! 🍀</span>
              ) : costType === 'free_daily' ? (
                <span>🎡 סובב עכשיו בחינם!</span>
              ) : costType === 'ticket' ? (
                <span>🎟️ סובב בכרטיס בונוס!</span>
              ) : costType === 'diamonds' ? (
                <>
                  <span>סובב שוב ב-{WHEEL_DIAMOND_COST}</span>
                  <DiamondIcon className="w-5 h-5" />
                </>
              ) : (
                <span>נדרשים {WHEEL_DIAMOND_COST} יהלומים לסיבוב נוסף</span>
              )}
            </button>

            {lastResult?.triggeredFever && !isSpinning && (
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 rounded-2xl bg-[#9333EA] hover:bg-[#7E22CE] text-white border-2 border-[#2B1B17] font-display font-black text-base cursor-pointer btn-tactile"
              >
                🎉 רוץ לבמה לחגוג את המסיבה!
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
