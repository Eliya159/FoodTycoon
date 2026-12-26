import React from 'react';
import { RecipeId, WorldId } from '../../game/types';

export const CoinIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="14" fill="#B45309" />
    <circle cx="16" cy="15" r="12.5" fill="#F59E0B" stroke="#78350F" strokeWidth="1.8" />
    <circle cx="16" cy="15" r="9.2" fill="#FCD34D" />
    <path d="M12 10.5C13.5 9.2 15.5 8.8 18 9.2" stroke="#FFFBEB" strokeWidth="2" strokeLinecap="round" fill="none" />
    <text
      x="16"
      y="19.5"
      textAnchor="middle"
      fontSize="12"
      fontWeight="900"
      fill="#92400E"
      fontFamily="Rubik, sans-serif"
    >
      ₪
    </text>
  </svg>
);

export const DiamondIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <polygon
      points="9,5 23,5 29,13 16,28 3,13"
      fill="#0284C7"
      stroke="#0C4A6E"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <polygon points="9,5 23,5 19,13 13,13" fill="#7DD3FC" />
    <polygon points="13,13 19,13 16,28" fill="#38BDF8" />
    <polygon points="9,5 13,13 3,13" fill="#BAE6FD" />
    <path d="M11 8L15 8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const FlameIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path
      d="M16 3C16 3 25 10.5 25 19C25 24.5 21 29 16 29C11 29 7 24.5 7 19C7 14.5 10 10.8 11.5 9C11.5 12 13 13 13.8 12.2C14.8 11.2 14.2 6.8 16 3Z"
      fill="#EA580C"
      stroke="#7C2D12"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M16 12C16 12 21 16.5 21 21C21 24.2 18.8 26.8 16 26.8C13.2 26.8 11 24.2 11 21C11 18.2 13.2 15.2 16 12Z"
      fill="#FACC15"
    />
  </svg>
);

interface PizzaArtProps {
  recipeId: RecipeId;
  size?: number;
  locked?: boolean;
  className?: string;
}

const BURGER_RECIPES = new Set<RecipeId>([
  'classic_cheese_burger',
  'double_crispy_burger',
  'volcano_burger',
  'tropical_rainbow_burger',
  'golden_mega_burger',
]);

const SUSHI_RECIPES = new Set<RecipeId>([
  'maki_avocado',
  'glowing_salmon_nigiri',
  'rainbow_tokyo_roll',
  'neon_dragon_roll',
  'diamond_emperor_platter',
]);

const ICECREAM_RECIPES = new Set<RecipeId>([
  'vanilla_berry_cone',
  'cotton_cloud_gelato',
  'choco_banana_sundae',
  'unicorn_rainbow_cone',
  'cosmic_star_parfait',
]);

const BAKERY_RECIPES = new Set<RecipeId>([
  'pink_classic_donut',
  'choco_sprinkle_cupcake',
  'galaxy_glaze_donut',
  'golden_crown_cupcake',
  'royal_tier_cake',
]);

export const PizzaArt: React.FC<PizzaArtProps> = ({
  recipeId,
  size = 56,
  locked = false,
  className = '',
}) => {
  if (locked) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="27" fill="#3B2B26" opacity="0.22" />
        <circle cx="32" cy="32" r="24" fill="#4B3832" stroke="#2B1B17" strokeWidth="2.5" strokeDasharray="5 4" />
        <text
          x="32"
          y="41"
          textAnchor="middle"
          fontSize="26"
          fontWeight="900"
          fill="#FDE68A"
          fontFamily="Rubik, sans-serif"
        >
          ?
        </text>
      </svg>
    );
  }

  // ==================== BURGER RECIPES ====================
  if (BURGER_RECIPES.has(recipeId)) {
    const isGolden = recipeId === 'golden_mega_burger';
    const isRainbow = recipeId === 'tropical_rainbow_burger';
    const isVolcano = recipeId === 'volcano_burger';
    const isDouble = recipeId === 'double_crispy_burger' || isGolden;
    const bunFill = isGolden ? '#FACC15' : isRainbow ? '#F472B6' : isVolcano ? '#EA580C' : '#F59E0B';

    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
        {/* Bottom bun */}
        <rect x="10" y="45" width="44" height="10" rx="5" fill={bunFill} stroke="#78350F" strokeWidth="2.4" />
        {/* Main patty */}
        <rect x="8" y="37" width="48" height="9" rx="4.5" fill="#7C2D12" stroke="#451A03" strokeWidth="2.2" />
        {/* Melted cheese drip */}
        <polygon
          points="10,37 54,37 49,43 42,39 34,44 26,39 17,43"
          fill={isVolcano ? '#F97316' : '#FDE047'}
          stroke="#B45309"
          strokeWidth="1.2"
        />
        {/* Extra layer for double / mega */}
        {isDouble && (
          <rect x="10" y="29" width="44" height="8" rx="4" fill="#9A3412" stroke="#451A03" strokeWidth="2" />
        )}
        {/* Lettuce & Tomato */}
        <path
          d="M9 32 Q15 27 21 32 Q27 27 33 32 Q39 27 45 32 Q51 27 55 32"
          fill="none"
          stroke="#22C55E"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {isRainbow && (
          <rect x="14" y="25" width="36" height="5" rx="2.5" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.2" />
        )}
        {/* Top bun */}
        <path
          d="M11 28 C11 12 53 12 53 28 Z"
          fill={bunFill}
          stroke="#78350F"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Sesame seeds / sparkles */}
        <ellipse cx="23" cy="19" rx="2.5" ry="1.3" fill="#FFFBEB" />
        <ellipse cx="33" cy="16" rx="2.5" ry="1.3" fill="#FFFBEB" />
        <ellipse cx="42" cy="20" rx="2.5" ry="1.3" fill="#FFFBEB" />
        {isVolcano && (
          <path d="M32 4 C36 9 37 13 32 15 C27 13 28 9 32 4 Z" fill="#EF4444" stroke="#FDE047" strokeWidth="1.5" />
        )}
        {isGolden && (
          <polygon points="24,13 27,5 32,10 37,5 40,13" fill="#FEF08A" stroke="#B45309" strokeWidth="1.8" />
        )}
      </svg>
    );
  }

  // ==================== SUSHI RECIPES ====================
  if (SUSHI_RECIPES.has(recipeId)) {
    if (recipeId === 'glowing_salmon_nigiri') {
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="32" cy="43" rx="22" ry="11" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.5" />
          <path
            d="M10 36 C12 20 52 20 54 36 C44 40 20 40 10 36 Z"
            fill="#FB923C"
            stroke="#9A3412"
            strokeWidth="2.5"
          />
          <path d="M19 26 L26 36 M29 24 L36 36 M39 25 L46 35" stroke="#FED7AA" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="27" y="22" width="10" height="28" rx="2" fill="#0F172A" />
        </svg>
      );
    }

    if (recipeId === 'diamond_emperor_platter') {
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Boat platter */}
          <path d="M6 38 L58 38 L50 52 L14 52 Z" fill="#7C3AED" stroke="#2B1B17" strokeWidth="2.5" />
          <line x1="12" y1="44" x2="52" y2="44" stroke="#FACC15" strokeWidth="2.5" />
          {/* 3 royal sushi rolls */}
          <circle cx="20" cy="30" r="9" fill="#0F172A" stroke="#FACC15" strokeWidth="2" />
          <circle cx="20" cy="30" r="6" fill="#FFFFFF" />
          <circle cx="20" cy="30" r="3" fill="#FB923C" />
          <circle cx="44" cy="30" r="9" fill="#0F172A" stroke="#FACC15" strokeWidth="2" />
          <circle cx="44" cy="30" r="6" fill="#FFFFFF" />
          <circle cx="44" cy="30" r="3" fill="#22C55E" />
          <circle cx="32" cy="24" r="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.2" />
          <circle cx="32" cy="24" r="7" fill="#FFFFFF" />
          <polygon points="32,18 36,24 32,30 28,24" fill="#38BDF8" />
        </svg>
      );
    }

    const coreColor =
      recipeId === 'maki_avocado'
        ? '#22C55E'
        : recipeId === 'rainbow_tokyo_roll'
          ? '#FACC15'
          : '#A855F7';
    const outerStroke = recipeId === 'neon_dragon_roll' ? '#34D399' : '#0F172A';

    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
        {/* Back maki roll */}
        <rect x="12" y="24" width="40" height="24" rx="10" fill="#0F172A" stroke={outerStroke} strokeWidth="2.5" />
        <ellipse cx="32" cy="24" rx="20" ry="12" fill="#0F172A" stroke={outerStroke} strokeWidth="2.5" />
        <ellipse cx="32" cy="24" rx="15" ry="9" fill="#FFFFFF" />
        <ellipse cx="32" cy="24" rx="8" ry="5" fill={coreColor} />
        <circle cx="29" cy="23" r="3" fill="#FB923C" />
        {recipeId === 'rainbow_tokyo_roll' && (
          <>
            <circle cx="36" cy="24" r="3" fill="#EC4899" />
            <circle cx="32" cy="26" r="2.6" fill="#22C55E" />
          </>
        )}
        {recipeId === 'neon_dragon_roll' && (
          <path d="M16 37 Q24 32 32 37 Q40 42 48 37" stroke="#FACC15" strokeWidth="2.6" fill="none" />
        )}
      </svg>
    );
  }

  // ==================== ICE CREAM RECIPES ====================
  if (ICECREAM_RECIPES.has(recipeId)) {
    if (recipeId === 'choco_banana_sundae' || recipeId === 'cosmic_star_parfait') {
      const isCosmic = recipeId === 'cosmic_star_parfait';
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          {/* Tall parfait glass / bowl */}
          <path d="M14 32 L50 32 L42 52 L22 52 Z" fill={isCosmic ? '#312E81' : '#E0F2FE'} stroke="#0C4A6E" strokeWidth="2.5" />
          <rect x="20" y="52" width="24" height="5" rx="2.5" fill="#7DD3FC" stroke="#0C4A6E" strokeWidth="2" />
          {/* Scoops */}
          <circle cx="24" cy="28" r="10" fill={isCosmic ? '#A855F7' : '#FEF08A'} stroke="#2B1B17" strokeWidth="2" />
          <circle cx="40" cy="28" r="10" fill={isCosmic ? '#38BDF8' : '#78350F'} stroke="#2B1B17" strokeWidth="2" />
          <circle cx="32" cy="20" r="10" fill={isCosmic ? '#F472B6' : '#FFFDF7'} stroke="#2B1B17" strokeWidth="2" />
          {isCosmic ? (
            <polygon points="32,5 34.5,11 41,11.5 36,15.5 37.5,21.5 32,18 26.5,21.5 28,15.5 23,11.5 29.5,11" fill="#FDE047" stroke="#B45309" strokeWidth="1.2" />
          ) : (
            <circle cx="32" cy="11" r="4.5" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" />
          )}
        </svg>
      );
    }

    const scoop1 =
      recipeId === 'vanilla_berry_cone'
        ? '#FFFDF7'
        : recipeId === 'cotton_cloud_gelato'
          ? '#7DD3FC'
          : '#C084FC';
    const scoop2 =
      recipeId === 'vanilla_berry_cone'
        ? '#F472B6'
        : recipeId === 'cotton_cloud_gelato'
          ? '#F9A8D4'
          : '#38BDF8';

    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
        {/* Waffle cone */}
        <polygon points="18,32 46,32 32,60" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="23" y1="38" x2="39" y2="44" stroke="#B45309" strokeWidth="1.6" />
        <line x1="41" y1="38" x2="25" y2="44" stroke="#B45309" strokeWidth="1.6" />
        {/* Two big scoops */}
        <circle cx="24" cy="28" r="10" fill={scoop1} stroke="#2B1B17" strokeWidth="2.2" />
        <circle cx="40" cy="28" r="10" fill={scoop2} stroke="#2B1B17" strokeWidth="2.2" />
        <circle cx="32" cy="17" r="10.5" fill={recipeId === 'unicorn_rainbow_cone' ? '#FDE047' : scoop2} stroke="#2B1B17" strokeWidth="2.2" />
        {/* Sprinkles */}
        <circle cx="29" cy="15" r="2" fill="#EF4444" />
        <circle cx="36" cy="17" r="2" fill="#22C55E" />
        <circle cx="32" cy="21" r="2" fill="#3B82F6" />
      </svg>
    );
  }

  // ==================== BAKERY RECIPES ====================
  if (BAKERY_RECIPES.has(recipeId)) {
    if (recipeId === 'pink_classic_donut' || recipeId === 'galaxy_glaze_donut') {
      const isGalaxy = recipeId === 'galaxy_glaze_donut';
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="25" fill="#F59E0B" stroke="#78350F" strokeWidth="2.6" />
          <circle cx="32" cy="31" r="21" fill={isGalaxy ? '#4C1D95' : '#F472B6'} />
          <circle cx="32" cy="32" r="8.5" fill="#FFF8EC" stroke="#78350F" strokeWidth="2.4" />
          {/* Sprinkles / stars */}
          <rect x="20" y="18" width="6" height="2.6" rx="1.3" transform="rotate(-25 20 18)" fill={isGalaxy ? '#FDE047' : '#FFFFFF'} />
          <rect x="38" y="17" width="6" height="2.6" rx="1.3" transform="rotate(28 38 17)" fill="#38BDF8" />
          <rect x="43" y="33" width="6" height="2.6" rx="1.3" transform="rotate(-35 43 33)" fill="#FACC15" />
          <rect x="17" y="38" width="6" height="2.6" rx="1.3" transform="rotate(20 17 38)" fill="#4ADE80" />
          <circle cx="32" cy="46" r="2.2" fill={isGalaxy ? '#F472B6' : '#FEF08A'} />
        </svg>
      );
    }

    if (recipeId === 'royal_tier_cake') {
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="10" y="42" width="44" height="15" rx="4" fill="#F9A8D4" stroke="#831843" strokeWidth="2.4" />
          <rect x="16" y="28" width="32" height="14" rx="4" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.4" />
          <rect x="22" y="17" width="20" height="11" rx="3" fill="#C084FC" stroke="#581C87" strokeWidth="2.2" />
          <polygon points="32,4 34.5,10 41,10.5 36,14 37.5,19 32,16 26.5,19 28,14 23,10.5 29.5,10" fill="#FACC15" stroke="#92400E" strokeWidth="1.4" />
          <circle cx="20" cy="49" r="2.5" fill="#FDE047" />
          <circle cx="32" cy="49" r="2.5" fill="#38BDF8" />
          <circle cx="44" cy="49" r="2.5" fill="#FDE047" />
        </svg>
      );
    }

    const isCrown = recipeId === 'golden_crown_cupcake';
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
        {/* Cupcake liner */}
        <polygon points="15,35 49,35 43,57 21,57" fill={isCrown ? '#F59E0B' : '#EC4899'} stroke="#2B1B17" strokeWidth="2.5" />
        <line x1="25" y1="36" x2="27" y2="56" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.6" />
        <line x1="39" y1="36" x2="37" y2="56" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.6" />
        {/* Frosting swirl */}
        <path
          d="M14 35 C12 24 22 20 26 20 C26 12 38 12 38 20 C42 20 52 24 50 35 Z"
          fill={isCrown ? '#FFFDF7' : '#F472B6'}
          stroke="#2B1B17"
          strokeWidth="2.4"
        />
        {isCrown ? (
          <polygon points="24,18 26,8 32,14 38,8 40,18" fill="#FACC15" stroke="#92400E" strokeWidth="1.8" />
        ) : (
          <circle cx="32" cy="13" r="4" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" />
        )}
        <circle cx="23" cy="28" r="2" fill="#38BDF8" />
        <circle cx="33" cy="27" r="2" fill="#FACC15" />
        <circle cx="42" cy="29" r="2" fill="#4ADE80" />
      </svg>
    );
  }

  // ==================== PIZZA RECIPES (10 PIZZAS) ====================
  const crustFill =
    recipeId === 'golden_legend'
      ? '#F59E0B'
      : recipeId === 'cosmic_diamond'
        ? '#38BDF8'
        : recipeId === 'bubble_galaxy'
          ? '#6D28D9'
          : recipeId === 'fire_dragon'
            ? '#DC2626'
            : recipeId === 'unicorn_sparkle'
              ? '#F472B6'
              : recipeId === 'choco_marshmallow'
                ? '#D99B66'
                : '#E59A4B';

  const sauceFill =
    recipeId === 'choco_marshmallow'
      ? '#5C3317'
      : recipeId === 'meteor_spicy' || recipeId === 'fire_dragon'
        ? '#B91C1C'
        : recipeId === 'golden_legend'
          ? '#FDE047'
          : recipeId === 'unicorn_sparkle'
            ? '#FBCFE8'
            : recipeId === 'bubble_galaxy'
              ? '#312E81'
              : recipeId === 'cosmic_diamond'
                ? '#0284C7'
                : '#DC2626';

  const cheeseFill =
    recipeId === 'golden_legend'
      ? '#FEF08A'
      : recipeId === 'meteor_spicy' || recipeId === 'fire_dragon'
        ? '#F97316'
        : recipeId === 'unicorn_sparkle'
          ? '#E9D5FF'
          : recipeId === 'bubble_galaxy'
            ? '#4C1D95'
            : recipeId === 'cosmic_diamond'
              ? '#BAE6FD'
              : '#FCD34D';

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Crust */}
      <circle cx="32" cy="32" r="28" fill={crustFill} stroke="#78350F" strokeWidth="2.5" />
      {/* Sauce / Base */}
      <circle cx="32" cy="32" r="22.5" fill={sauceFill} />
      {/* Cheese */}
      {recipeId !== 'choco_marshmallow' && <circle cx="32" cy="32" r="20.5" fill={cheeseFill} />}

      {/* Slice lines */}
      <g stroke="#92400E" strokeWidth="1" opacity="0.28">
        <line x1="32" y1="10" x2="32" y2="54" />
        <line x1="10" y1="32" x2="54" y2="32" />
        <line x1="16" y1="16" x2="48" y2="48" />
        <line x1="48" y1="16" x2="16" y2="48" />
      </g>

      {recipeId === 'margherita' && (
        <g>
          <circle cx="22" cy="24" r="4" fill="#EF4444" />
          <circle cx="42" cy="23" r="4" fill="#EF4444" />
          <circle cx="32" cy="39" r="4" fill="#EF4444" />
          <ellipse cx="26" cy="35" rx="4.5" ry="2.5" transform="rotate(-25 26 35)" fill="#16A34A" />
          <ellipse cx="40" cy="36" rx="4.5" ry="2.5" transform="rotate(30 40 36)" fill="#16A34A" />
          <ellipse cx="32" cy="20" rx="4" ry="2.2" fill="#22C55E" />
        </g>
      )}

      {recipeId === 'corn_olives' && (
        <g>
          <circle cx="22" cy="23" r="4.2" fill="#4D7C0F" />
          <circle cx="22" cy="23" r="1.8" fill="#EF4444" />
          <circle cx="42" cy="26" r="4.2" fill="#4D7C0F" />
          <circle cx="42" cy="26" r="1.8" fill="#EF4444" />
          <circle cx="29" cy="43" r="4.2" fill="#4D7C0F" />
          <circle cx="29" cy="43" r="1.8" fill="#EF4444" />
          <circle cx="33" cy="20" r="2.8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="37" cy="37" r="2.8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="21" cy="35" r="2.8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="32" cy="30" r="2.8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
          <circle cx="43" cy="39" r="2.8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1" />
        </g>
      )}

      {recipeId === 'rainbow' && (
        <g>
          <path d="M16 32 A16 16 0 0 1 48 32" fill="none" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M19 34 A13 13 0 0 1 45 34" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M22 36 A10 10 0 0 1 42 36" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M25 38 A7 7 0 0 1 39 38" fill="none" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="22" cy="43" r="2.5" fill="#EC4899" />
          <circle cx="32" cy="46" r="2.5" fill="#A855F7" />
          <circle cx="42" cy="43" r="2.5" fill="#06B6D4" />
        </g>
      )}

      {recipeId === 'choco_marshmallow' && (
        <g>
          <rect x="19" y="19" width="8" height="7" rx="3" fill="#FFFDF7" stroke="#E5E7EB" strokeWidth="1" />
          <rect x="37" y="20" width="8" height="7" rx="3" fill="#FBCFE8" stroke="#F472B6" strokeWidth="1" />
          <rect x="27" y="31" width="9" height="7" rx="3" fill="#FFFDF7" stroke="#E5E7EB" strokeWidth="1" />
          <rect x="18" y="36" width="8" height="7" rx="3" fill="#FBCFE8" stroke="#F472B6" strokeWidth="1" />
          <rect x="39" y="36" width="8" height="7" rx="3" fill="#FFFDF7" stroke="#E5E7EB" strokeWidth="1" />
          <circle cx="32" cy="21" r="2" fill="#38BDF8" />
          <circle cx="24" cy="31" r="2" fill="#FACC15" />
          <circle cx="42" cy="31" r="2" fill="#FB7185" />
        </g>
      )}

      {recipeId === 'meteor_spicy' && (
        <g>
          <path d="M20 26 C22 20 28 20 28 25 C25 27 23 28 20 26 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.2" />
          <path d="M36 22 C41 20 46 24 44 29 C40 28 38 26 36 22 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.2" />
          <path d="M26 42 C30 37 37 38 38 43 C34 45 29 45 26 42 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.2" />
          <polygon points="32,26 34,30 38,31 35,34 36,38 32,36 28,38 29,34 26,31 30,30" fill="#FEF08A" />
          <circle cx="20" cy="36" r="2.2" fill="#FEF08A" />
          <circle cx="44" cy="36" r="2.2" fill="#FEF08A" />
        </g>
      )}

      {recipeId === 'golden_legend' && (
        <g>
          <polygon points="32,16 35,23 42,24 37,29 38,36 32,33 26,36 27,29 22,24 29,23" fill="#F59E0B" stroke="#92400E" strokeWidth="1.4" />
          <polygon points="22,40 24,44 28,45 25,48 26,51 22,49 18,51 19,48 16,45 20,44" fill="#38BDF8" />
          <polygon points="42,40 44,44 48,45 45,48 46,51 42,49 38,51 39,48 36,45 40,44" fill="#38BDF8" />
          <circle cx="20" cy="23" r="2.4" fill="#FFFFFF" />
          <circle cx="44" cy="23" r="2.4" fill="#FFFFFF" />
          <circle cx="32" cy="45" r="2.6" fill="#FFFFFF" />
        </g>
      )}

      {recipeId === 'unicorn_sparkle' && (
        <g>
          <polygon points="32,14 36,28 28,28" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
          <circle cx="21" cy="32" r="4" fill="#F472B6" />
          <circle cx="43" cy="32" r="4" fill="#38BDF8" />
          <circle cx="32" cy="42" r="4" fill="#A855F7" />
          <circle cx="23" cy="21" r="2.2" fill="#FFFFFF" />
          <circle cx="41" cy="21" r="2.2" fill="#FFFFFF" />
        </g>
      )}

      {recipeId === 'fire_dragon' && (
        <g>
          <path d="M32 14 C38 22 44 27 40 38 C36 45 28 45 24 38 C20 27 26 22 32 14 Z" fill="#FDE047" stroke="#DC2626" strokeWidth="2" />
          <path d="M32 22 C35 28 38 31 36 37 C34 40 30 40 28 37 C26 31 29 28 32 22 Z" fill="#EA580C" />
          <circle cx="20" cy="25" r="2.5" fill="#FEF08A" />
          <circle cx="44" cy="25" r="2.5" fill="#FEF08A" />
        </g>
      )}

      {recipeId === 'bubble_galaxy' && (
        <g>
          <circle cx="32" cy="32" r="10" fill="#7C3AED" stroke="#38BDF8" strokeWidth="2" />
          <ellipse cx="32" cy="32" rx="18" ry="6" transform="rotate(-22 32 32)" fill="none" stroke="#F472B6" strokeWidth="2.5" />
          <circle cx="20" cy="22" r="2.5" fill="#FDE047" />
          <circle cx="44" cy="42" r="2.5" fill="#38BDF8" />
          <circle cx="43" cy="20" r="2" fill="#FFFFFF" />
        </g>
      )}

      {recipeId === 'cosmic_diamond' && (
        <g>
          <polygon points="24,20 40,20 47,29 32,48 17,29" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="2" />
          <polygon points="24,20 40,20 36,29 28,29" fill="#E0F2FE" />
          <polygon points="28,29 36,29 32,48" fill="#0284C7" />
          <circle cx="19" cy="20" r="2.2" fill="#FFFFFF" />
          <circle cx="45" cy="20" r="2.2" fill="#FFFFFF" />
        </g>
      )}
    </svg>
  );
};

export const WorldEmblemSvg: React.FC<{ worldId: WorldId; size?: number; className?: string }> = ({
  worldId,
  size = 54,
  className = '',
}) => {
  const sampleRecipe: Record<WorldId, RecipeId> = {
    pizza: 'margherita',
    burger: 'classic_cheese_burger',
    sushi: 'glowing_salmon_nigiri',
    icecream: 'vanilla_berry_cone',
    bakery: 'pink_classic_donut',
  };
  return <PizzaArt recipeId={sampleRecipe[worldId]} size={size} className={className} />;
};

/**
 * Bespoke inline SVG Title Emblem for the Title Screen
 */
export const TitleEmblem: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 420 150"
    className={className}
    role="img"
    aria-label="רובו-פיצה – טייקון אימפריית המסעדות הרובוטיות"
  >
    <defs>
      <filter id="emblemShadow" x="-15%" y="-15%" width="130%" height="140%">
        <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#1E293B" floodOpacity="0.32" />
      </filter>
      <radialGradient id="emblemRed3D" cx="32%" cy="24%" r="74%">
        <stop offset="0%" stopColor="#FCA5A5" />
        <stop offset="36%" stopColor="#EF4444" />
        <stop offset="82%" stopColor="#991B1B" />
        <stop offset="100%" stopColor="#DC2626" />
      </radialGradient>
      <radialGradient id="emblemGold3D" cx="32%" cy="24%" r="74%">
        <stop offset="0%" stopColor="#FEF9C3" />
        <stop offset="40%" stopColor="#FDE047" />
        <stop offset="85%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#FACC15" />
      </radialGradient>
      <radialGradient id="emblemHat3D" cx="34%" cy="24%" r="72%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#F1F5F9" />
        <stop offset="92%" stopColor="#CBD5E1" />
        <stop offset="100%" stopColor="#E2E8F0" />
      </radialGradient>
      <linearGradient id="emblemVisor3D" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="40%" stopColor="#0F172A" />
        <stop offset="100%" stopColor="#020617" />
      </linearGradient>
    </defs>

    {/* 3D Sculpted Robo-Pizza Mascot Crest behind title */}
    <g transform="translate(210, 42)" filter="url(#emblemShadow)">
      <circle cx="0" cy="0" r="33" fill="url(#emblemRed3D)" stroke="#7F1D1D" strokeWidth="1.2" />
      <circle cx="0" cy="0" r="25" fill="url(#emblemGold3D)" />
      <ellipse cx="-6" cy="-14" rx="11" ry="4" fill="#FFFFFF" opacity="0.45" />
      {/* Glossy 3D Visor + Glowing Cyan Optics */}
      <rect x="-16" y="-10" width="32" height="17" rx="8.5" fill="url(#emblemVisor3D)" stroke="#E2E8F0" strokeWidth="1.2" />
      <circle cx="-6.5" cy="-1.5" r="3.8" fill="#38BDF8" />
      <circle cx="6.5" cy="-1.5" r="3.8" fill="#38BDF8" />
      <circle cx="-7.8" cy="-2.8" r="1.3" fill="#FFFFFF" />
      <circle cx="5.2" cy="-2.8" r="1.3" fill="#FFFFFF" />
      <path d="M-12 -6.5 Q0 -9 12 -6.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.55" />
      {/* Sculpted 3D Pleated Chef Hat */}
      <path
        d="M-17 -24 C-23 -37 -8 -44 -1 -35 C4 -45 19 -41 17 -24 Z"
        fill="url(#emblemHat3D)"
        stroke="#64748B"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <rect x="-15.5" y="-26.5" width="31" height="7.5" rx="3.2" fill="url(#emblemHat3D)" stroke="#94A3B8" strokeWidth="0.9" />
    </g>

    {/* Ribbon Banner */}
    <g filter="url(#emblemShadow)">
      <path
        d="M42 74 L378 74 L394 102 L378 130 L42 130 L26 102 Z"
        fill="#FFFDF7"
        stroke="#2B1B17"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M48 80 L372 80 L385 102 L372 124 L48 124 L35 102 Z"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2.5"
      />
    </g>

    {/* Bold Hebrew Title */}
    <text
      x="210"
      y="114"
      textAnchor="middle"
      fontSize="44"
      fontWeight="900"
      fontFamily="Rubik, Heebo, sans-serif"
      fill="#E53935"
      stroke="#2B1B17"
      strokeWidth="2.5"
      paintOrder="stroke fill"
    >
      רובו-פיצה
    </text>
  </svg>
);
