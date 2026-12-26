import React, { useEffect } from 'react';
import { Play } from 'lucide-react';
import { GameState } from '../game/types';
import { formatNumber } from '../game/engine';
import { CustomerSprite, RobotSprite } from './svg/CharacterSprites';
import { CoinIcon, PizzaArt, TitleEmblem } from './svg/PizzaIcons';

interface TitleScreenProps {
  state: GameState;
  hasExistingProgress: boolean;
  onStart: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  state,
  hasExistingProgress,
  onStart,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onStart();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onStart]);

  return (
    <div
      data-testid="title-screen"
      className="fixed inset-0 z-40 flex flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#38BDF8] via-[#BAE6FD] to-[#FDE68A] px-4 py-6 sm:py-8 select-none"
    >
      {/* Top striped pizzeria awning framing the world */}
      <div className="absolute top-0 inset-x-0 h-14 sm:h-16 flex border-b-[4px] border-[#2B1B17] pointer-events-none">
        {Array.from({ length: 14 }).map((_, i) => (
          <div
            key={i}
            className={`flex-1 h-full ${i % 2 === 0 ? 'bg-[#E53935]' : 'bg-[#FFFDF7]'} rounded-b-2xl`}
          />
        ))}
      </div>

      {/* Sun & sunlit clouds in calm upper negative space */}
      <div className="absolute top-20 right-[8%] w-16 h-16 rounded-full bg-[#FDE047] border-[3px] border-[#F59E0B] shadow-md pointer-events-none" />
      <div className="absolute top-24 left-[8%] w-28 h-9 rounded-full bg-white/85 pointer-events-none animate-float-slow" />
      <div className="absolute top-32 right-[20%] w-24 h-8 rounded-full bg-white/75 pointer-events-none animate-float-slow" />

      {/* Soft rolling neighborhood hills along horizon */}
      <div className="absolute bottom-[32%] -left-16 w-[55%] h-28 rounded-t-[100%] bg-[#86EFAC]/75 border-t-2 border-[#4ADE80] pointer-events-none" />
      <div className="absolute bottom-[32%] -right-12 w-[58%] h-32 rounded-t-[100%] bg-[#4ADE80]/65 border-t-2 border-[#22C55E] pointer-events-none" />

      {/* Warm street horizon at bottom */}
      <div className="absolute bottom-0 inset-x-0 h-[34%] bg-[#E7C89E] border-t-[4px] border-[#9A6B3F] pointer-events-none">
        <div className="w-full h-3 bg-[#D4AE7B]/60" />
      </div>

      {/* Decorative ambient robots & characters framing the lower stage */}
      <div className="absolute bottom-[13%] inset-x-4 sm:inset-x-16 max-w-5xl mx-auto flex items-end justify-between pointer-events-none">
        <div className="flex items-end gap-3 sm:gap-5">
          <RobotSprite id="dough_bot" size={104} className="w-20 h-20 sm:w-28 sm:h-28" />
          <CustomerSprite
            type="dinosaur"
            size={100}
            className="hidden sm:block animate-customer-bob"
          />
        </div>
        <div className="flex items-end gap-3 sm:gap-5">
          <CustomerSprite
            type="cool_cat"
            size={100}
            className="hidden sm:block animate-customer-bob"
          />
          <RobotSprite id="turbo_oven" size={104} className="w-20 h-20 sm:w-28 sm:h-28" />
        </div>
      </div>

      {/* Floating Delivery Drone cleanly positioned in upper-left sky */}
      <div className="hidden sm:flex absolute top-24 left-[14%] w-40 justify-center pointer-events-none">
        <div className="animate-drone-patrol">
          <RobotSprite id="delivery_drone" size={78} />
        </div>
      </div>

      {/* Center Hero Title Lockup + Primary CTA */}
      <div className="relative z-10 mt-14 sm:mt-16 flex flex-col items-center text-center max-w-xl w-full">
        <TitleEmblem className="w-full max-w-[380px] sm:max-w-[440px] h-auto" />

        <p className="mt-1 font-display font-extrabold text-lg sm:text-xl text-[#2B1B17] drop-shadow-sm">
          טייקון הפיצרייה הרובוטית
        </p>

        {/* Showcase row of colorful pizzas */}
        <div className="mt-4 flex items-center justify-center gap-3 pointer-events-none">
          <PizzaArt recipeId="margherita" size={50} className="animate-float-slow" />
          <PizzaArt recipeId="rainbow" size={56} />
          <PizzaArt recipeId="golden_legend" size={50} className="animate-float-slow" />
        </div>

        {/* Returning player quiet summary */}
        {hasExistingProgress && (
          <div className="mt-4 inline-flex items-center gap-3 px-4 py-1.5 rounded-2xl bg-[#FFFDF7]/92 border-2 border-[#2B1B17] text-sm font-display font-bold text-[#2B1B17] tabular-nums">
            <span className="inline-flex items-center gap-1">
              <span>{formatNumber(state.coins)}</span>
              <CoinIcon className="w-4 h-4" />
            </span>
            <span aria-hidden="true">·</span>
            <span>סניף רמה {state.branchLevel}</span>
            <span aria-hidden="true">·</span>
            <span>{state.totalPizzasBaked} פיצות</span>
          </div>
        )}

        {/* Primary Start CTA */}
        <button
          type="button"
          data-start="true"
          onClick={(e) => {
            e.currentTarget.blur();
            onStart();
          }}
          className="mt-6 px-10 py-4 rounded-3xl bg-[#E53935] hover:bg-[#D32F2F] text-white font-display font-black text-2xl sm:text-3xl border-[4px] border-[#2B1B17] btn-bake flex items-center gap-3 cursor-pointer"
        >
          <Play className="w-7 h-7 fill-current" />
          <span>{hasExistingProgress ? 'המשך בפיצרייה! 🍕' : 'בואו נאפה! 🍕'}</span>
        </button>
      </div>

      {/* Single flat control hint line in bottom safe margin */}
      <div className="relative z-10 text-xs sm:text-sm font-display font-bold text-[#2B1B17]/90 text-center">
        לחצו על הכפתור או על מקש הרווח כדי לאפות · מקש M להשתקת צלילים
      </div>
    </div>
  );
};
