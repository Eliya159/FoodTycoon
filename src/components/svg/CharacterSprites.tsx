import React from 'react';
import { CustomerTypeId, DecorId, PetId, RobotHatId, RobotId, VipTypeId } from '../../game/types';

export const RobotHatIcon: React.FC<{ id: RobotHatId; size?: number; className?: string }> = ({
  id,
  size = 48,
  className = '',
}) => {
  switch (id) {
    case 'chef_hat':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M16 38 C10 22 24 12 32 18 C40 12 54 22 48 38 Z"
            fill="#FFFFFF"
            stroke="#2B1B17"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <rect x="17" y="37" width="30" height="12" rx="4" fill="#FEF3C7" stroke="#2B1B17" strokeWidth="3" />
          <line x1="25" y1="39" x2="25" y2="47" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="39" y1="39" x2="39" y2="47" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'pirate_hat':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M8 44 Q32 10 56 44 L50 50 L14 50 Z"
            fill="#1E293B"
            stroke="#0F172A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M12 44 Q32 38 52 44" stroke="#FACC15" strokeWidth="3" fill="none" />
          <circle cx="32" cy="31" r="6" fill="#FFFFFF" />
          <circle cx="30" cy="30" r="1.4" fill="#0F172A" />
          <circle cx="34" cy="30" r="1.4" fill="#0F172A" />
          <path d="M24 39 L40 25 M24 25 L40 39" stroke="#F8FAFC" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
        </svg>
      );

    case 'star_glasses':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon
            points="18,17 21,25 30,25 23,31 26,40 18,34 10,40 13,31 6,25 15,25"
            fill="#FACC15"
            stroke="#92400E"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <polygon
            points="46,17 49,25 58,25 51,31 54,40 46,34 38,40 41,31 34,25 43,25"
            fill="#38BDF8"
            stroke="#0C4A6E"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <line x1="27" y1="29" x2="37" y2="29" stroke="#2B1B17" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'pizza_crown':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon
            points="10,48 15,20 26,33 32,14 38,33 49,20 54,48"
            fill="#FACC15"
            stroke="#92400E"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="34" r="4.5" fill="#E53935" stroke="#7F1D1D" strokeWidth="1.5" />
          <circle cx="20" cy="39" r="3" fill="#38BDF8" />
          <circle cx="44" cy="39" r="3" fill="#38BDF8" />
        </svg>
      );

    case 'space_helmet':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="34" r="22" fill="#E0F2FE" fillOpacity="0.6" stroke="#0284C7" strokeWidth="3.5" />
          <path d="M18 26 Q25 17 38 19" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="48" cy="18" r="4" fill="#FDE047" stroke="#92400E" strokeWidth="1.8" />
          <line x1="44" y1="22" x2="48" y2="18" stroke="#0284C7" strokeWidth="2.5" />
        </svg>
      );

    case 'hero_cape':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M18 18 L46 18 L56 54 Q32 46 8 54 Z"
            fill="#E53935"
            stroke="#7F1D1D"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <polygon
            points="32,23 34.8,30.5 43,30.5 36.4,35.2 39,43 32,38.2 25,43 27.6,35.2 21,30.5 29.2,30.5"
            fill="#FACC15"
            stroke="#92400E"
            strokeWidth="1.5"
          />
          <circle cx="22" cy="18" r="4" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
          <circle cx="42" cy="18" r="4" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
        </svg>
      );
  }
};

function renderHatOnRobot(hatId: RobotHatId | null | undefined, anchorX: number, anchorY: number, scale = 1) {
  if (!hatId) return null;
  const tx = anchorX - 32 * scale;
  const ty = anchorY - 32 * scale;

  switch (hatId) {
    case 'chef_hat':
      return (
        <g transform={`translate(${tx}, ${ty - 8 * scale}) scale(${scale})`}>
          <path d="M16 38 C10 22 24 12 32 18 C40 12 54 22 48 38 Z" fill="#FFFFFF" stroke="#2B1B17" strokeWidth="3" />
          <rect x="17" y="37" width="30" height="10" rx="3" fill="#FEF3C7" stroke="#2B1B17" strokeWidth="2.5" />
        </g>
      );
    case 'pirate_hat':
      return (
        <g transform={`translate(${tx}, ${ty - 6 * scale}) scale(${scale})`}>
          <path d="M8 44 Q32 12 56 44 L50 50 L14 50 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
          <path d="M12 44 Q32 39 52 44" stroke="#FACC15" strokeWidth="2.8" fill="none" />
          <circle cx="32" cy="32" r="5" fill="#FFFFFF" />
        </g>
      );
    case 'pizza_crown':
      return (
        <g transform={`translate(${tx}, ${ty - 8 * scale}) scale(${scale})`}>
          <polygon points="12,48 16,22 26,34 32,16 38,34 48,22 52,48" fill="#FACC15" stroke="#92400E" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="32" cy="36" r="4" fill="#E53935" />
        </g>
      );
    case 'star_glasses':
      return (
        <g transform={`translate(${tx}, ${ty + 18 * scale}) scale(${scale})`}>
          <polygon points="19,17 21.5,24 29,24 23,29 25.5,36 19,31.5 12.5,36 15,29 9,24 16.5,24" fill="#FACC15" stroke="#92400E" strokeWidth="2.4" />
          <polygon points="45,17 47.5,24 55,24 49,29 51.5,36 45,31.5 38.5,36 41,29 35,24 42.5,24" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="2.4" />
          <line x1="27" y1="27" x2="37" y2="27" stroke="#2B1B17" strokeWidth="3.5" />
        </g>
      );
    case 'space_helmet':
      return (
        <g transform={`translate(${tx}, ${ty + 14 * scale}) scale(${scale * 1.08})`}>
          <circle cx="32" cy="32" r="24" fill="#BAE6FD" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="3.2" />
          <path d="M16 24 Q24 14 38 17" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.85" />
        </g>
      );
    case 'hero_cape':
      return (
        <g transform={`translate(${tx}, ${ty - 6 * scale}) scale(${scale})`}>
          <polygon points="32,16 35,25 45,25 37,31 40,40 32,34.5 24,40 27,31 19,25 29,25" fill="#FACC15" stroke="#B91C1C" strokeWidth="2.5" />
        </g>
      );
  }
}

export const RobotSprite: React.FC<{
  id: RobotId;
  size?: number;
  className?: string;
  hatId?: RobotHatId | null;
}> = ({ id, size = 64, className = '', hatId = null }) => {
  const showCapeBackdrop = hatId === 'hero_cape';

  switch (id) {
    case 'dough_bot':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {showCapeBackdrop && (
            <path d="M22 50 L58 50 L70 76 Q40 70 10 76 Z" fill="#E53935" stroke="#7F1D1D" strokeWidth="2.2" />
          )}
          {/* Tossing dough */}
          <g className="animate-dough-toss" style={{ transformOrigin: '40px 18px' }}>
            <ellipse cx="40" cy="14" rx="18" ry="6" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
            <ellipse cx="40" cy="13" rx="12" ry="3" fill="#FEF3C7" />
          </g>
          {/* Antenna */}
          <line x1="40" y1="24" x2="40" y2="30" stroke="#0369A1" strokeWidth="3" />
          <circle cx="40" cy="23" r="3.5" fill="#FACC15" stroke="#0C4A6E" strokeWidth="1.5" />
          {/* Head */}
          <rect x="22" y="29" width="36" height="24" rx="10" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="2.5" />
          <rect x="27" y="34" width="26" height="12" rx="5" fill="#0F172A" />
          <circle cx="34" cy="40" r="3" fill="#7DD3FC" />
          <circle cx="46" cy="40" r="3" fill="#7DD3FC" />
          {/* Body */}
          <rect x="25" y="54" width="30" height="20" rx="6" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.5" />
          <rect x="33" y="59" width="14" height="10" rx="3" fill="#FFFFFF" />
          {/* Arms raised */}
          <path d="M24 58 L14 44" stroke="#0C4A6E" strokeWidth="5" strokeLinecap="round" />
          <path d="M56 58 L66 44" stroke="#0C4A6E" strokeWidth="5" strokeLinecap="round" />
          <circle cx="13" cy="42" r="4" fill="#F59E0B" />
          <circle cx="67" cy="42" r="4" fill="#F59E0B" />
          {renderHatOnRobot(hatId, 40, 27, 0.62)}
        </svg>
      );

    case 'sauce_bot':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {showCapeBackdrop && (
            <path d="M22 46 L58 46 L70 74 Q40 68 10 74 Z" fill="#FACC15" stroke="#92400E" strokeWidth="2.2" />
          )}
          {/* Default Chef hat if no custom hat equipped */}
          {!hatId && (
            <path d="M28 24 C24 14 36 10 40 16 C44 10 56 14 52 24 Z" fill="#FFFFFF" stroke="#7F1D1D" strokeWidth="2" />
          )}
          {/* Head */}
          <rect x="23" y="24" width="34" height="23" rx="9" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
          <rect x="28" y="29" width="24" height="11" rx="5" fill="#1E293B" />
          <circle cx="35" cy="34.5" r="2.8" fill="#FDE047" />
          <circle cx="45" cy="34.5" r="2.8" fill="#FDE047" />
          {/* Body */}
          <rect x="26" y="48" width="28" height="24" rx="7" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
          <circle cx="40" cy="60" r="6" fill="#FCD34D" />
          {/* Swirling ladle arm */}
          <g className="animate-sauce-swirl" style={{ transformOrigin: '56px 56px' }}>
            <path d="M54 55 L68 48" stroke="#7F1D1D" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="70" cy="47" r="5" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="1.5" />
            <circle cx="70" cy="46" r="2" fill="#FCA5A5" />
          </g>
          {renderHatOnRobot(hatId, 40, 22, 0.62)}
        </svg>
      );

    case 'turbo_oven':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {showCapeBackdrop && (
            <path d="M16 44 L64 44 L74 74 Q40 68 6 74 Z" fill="#E53935" stroke="#7F1D1D" strokeWidth="2.2" />
          )}
          {/* Chimney */}
          <rect x="33" y="10" width="14" height="15" rx="3" fill="#9A3412" stroke="#431407" strokeWidth="2.5" />
          {/* Steam puffs */}
          <circle cx="40" cy="7" r="4" fill="#FFFFFF" opacity="0.75" className="animate-steam" />
          {/* Oven Dome */}
          <path
            d="M14 54 C14 26 66 26 66 54 L66 72 L14 72 Z"
            fill="#EA580C"
            stroke="#431407"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Glowing mouth */}
          <path
            d="M24 68 L24 52 C24 41 56 41 56 52 L56 68 Z"
            fill="#1C1917"
            stroke="#431407"
            strokeWidth="2"
          />
          {/* Animated fire glow */}
          <g className="animate-oven-pulse" style={{ transformOrigin: '40px 60px' }}>
            <path d="M30 66 Q35 50 40 60 Q45 48 50 66 Z" fill="#F97316" />
            <path d="M34 66 Q40 54 46 66 Z" fill="#FDE047" />
          </g>
          {/* Turbo gauge */}
          <circle cx="58" cy="38" r="6" fill="#FEF3C7" stroke="#431407" strokeWidth="1.8" />
          <line x1="58" y1="38" x2="61" y2="35" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
          {renderHatOnRobot(hatId, 40, 22, 0.56)}
        </svg>
      );

    case 'delivery_drone':
      return (
        <svg width={size} height={size} viewBox="0 0 84 68" className={className} aria-hidden="true">
          {showCapeBackdrop && (
            <path d="M24 34 L60 34 L68 54 Q42 48 16 54 Z" fill="#E53935" stroke="#7F1D1D" strokeWidth="2" />
          )}
          {/* Rotors */}
          <ellipse cx="18" cy="18" rx="14" ry="3.5" fill="#99F6E4" opacity="0.85" />
          <ellipse cx="66" cy="18" rx="14" ry="3.5" fill="#99F6E4" opacity="0.85" />
          <line x1="18" y1="18" x2="26" y2="28" stroke="#115E59" strokeWidth="3.5" />
          <line x1="66" y1="18" x2="58" y2="28" stroke="#115E59" strokeWidth="3.5" />
          {/* Drone body */}
          <rect x="22" y="23" width="40" height="18" rx="9" fill="#14B8A6" stroke="#115E59" strokeWidth="2.5" />
          <rect x="30" y="27" width="24" height="9" rx="4.5" fill="#0F172A" />
          <circle cx="37" cy="31.5" r="2.4" fill="#5EEAD4" />
          <circle cx="47" cy="31.5" r="2.4" fill="#5EEAD4" />
          {/* Carried Pizza Box */}
          <line x1="32" y1="41" x2="32" y2="49" stroke="#115E59" strokeWidth="2.5" />
          <line x1="52" y1="41" x2="52" y2="49" stroke="#115E59" strokeWidth="2.5" />
          <rect x="24" y="48" width="36" height="13" rx="3" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
          <circle cx="42" cy="54.5" r="3.5" fill="#EF4444" />
          {renderHatOnRobot(hatId, 42, 18, 0.52)}
        </svg>
      );

    case 'holo_chef':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Hologram base emitter */}
          <ellipse cx="40" cy="72" rx="22" ry="5" fill="#312E81" stroke="#A78BFA" strokeWidth="2" />
          <polygon points="22,70 58,70 48,50 32,50" fill="#8B5CF6" opacity="0.28" />
          {/* Floating holo chef */}
          <g className="animate-holo-hover" style={{ transformOrigin: '40px 42px' }}>
            {showCapeBackdrop && (
              <path d="M26 42 L54 42 L62 64 Q40 58 18 64 Z" fill="#E53935" stroke="#7F1D1D" strokeWidth="2" />
            )}
            {!hatId && (
              <path d="M27 25 C22 14 36 10 40 16 C44 10 58 14 53 25 Z" fill="#E0E7FF" stroke="#6366F1" strokeWidth="2" />
            )}
            <circle cx="40" cy="37" r="14" fill="#A78BFA" stroke="#4F46E5" strokeWidth="2.2" />
            <circle cx="35" cy="36" r="2.8" fill="#FFFFFF" />
            <circle cx="45" cy="36" r="2.8" fill="#FFFFFF" />
            {/* Cute mustache */}
            <path d="M33 42 Q40 46 47 42" stroke="#EEF2FF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Sparkles */}
            <circle cx="18" cy="28" r="3" fill="#FDE047" />
            <circle cx="63" cy="34" r="2.5" fill="#38BDF8" />
            {renderHatOnRobot(hatId, 40, 22, 0.58)}
          </g>
        </svg>
      );

    // ==================== 3 NEW PIZZA ULTRA-ROBOTS ====================
    case 'rocket_courier':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          <g className="animate-holo-hover" style={{ transformOrigin: '40px 40px' }}>
            {showCapeBackdrop && (
              <path d="M22 44 L58 44 L68 70 Q40 64 12 70 Z" fill="#FACC15" stroke="#92400E" strokeWidth="2.2" />
            )}
            {/* Rocket booster flames */}
            <path d="M25 66 L29 77 L33 66 Z" fill="#F97316" />
            <path d="M47 66 L51 77 L55 66 Z" fill="#F97316" />
            <path d="M27 66 L29 73 L31 66 Z" fill="#FDE047" />
            <path d="M49 66 L51 73 L53 66 Z" fill="#FDE047" />
            {/* Side jetpacks */}
            <rect x="16" y="42" width="12" height="24" rx="5" fill="#991B1B" stroke="#450A0A" strokeWidth="2.2" />
            <rect x="52" y="42" width="12" height="24" rx="5" fill="#991B1B" stroke="#450A0A" strokeWidth="2.2" />
            {/* Head */}
            <rect x="23" y="21" width="34" height="23" rx="10" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.5" />
            <rect x="28" y="26" width="24" height="11" rx="5" fill="#0F172A" />
            <circle cx="35" cy="31.5" r="3" fill="#38BDF8" />
            <circle cx="45" cy="31.5" r="3" fill="#38BDF8" />
            {/* Body with pizza speed emblem */}
            <rect x="26" y="45" width="28" height="21" rx="6" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
            <polygon points="40,49 46,61 34,61" fill="#FACC15" stroke="#92400E" strokeWidth="1.5" />
            {renderHatOnRobot(hatId, 40, 19, 0.6)}
          </g>
        </svg>
      );

    case 'quantum_factory':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {showCapeBackdrop && (
            <path d="M18 44 L62 44 L72 74 Q40 68 8 74 Z" fill="#E53935" stroke="#7F1D1D" strokeWidth="2.2" />
          )}
          {/* Orbiting quantum ring */}
          <ellipse cx="40" cy="40" rx="34" ry="11" transform="rotate(-18 40 40)" fill="none" stroke="#38BDF8" strokeWidth="2.8" />
          <circle cx="14" cy="48" r="3.5" fill="#FDE047" />
          <circle cx="66" cy="32" r="3.5" fill="#F472B6" />
          {/* Quantum core cube */}
          <rect x="20" y="22" width="40" height="44" rx="10" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2.8" />
          <rect x="26" y="28" width="28" height="14" rx="5" fill="#0F172A" />
          <circle cx="34" cy="35" r="3.2" fill="#34D399" />
          <circle cx="46" cy="35" r="3.2" fill="#34D399" />
          {/* Pizza hologram window */}
          <circle cx="40" cy="54" r="8" fill="#1E3A8A" stroke="#7DD3FC" strokeWidth="2" />
          <circle cx="40" cy="54" r="5" fill="#FCD34D" />
          <circle cx="39" cy="53" r="1.4" fill="#DC2626" />
          <circle cx="42" cy="55" r="1.4" fill="#DC2626" />
          {renderHatOnRobot(hatId, 40, 20, 0.6)}
        </svg>
      );

    case 'galactic_mega_chef':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          <g className="animate-holo-hover" style={{ transformOrigin: '40px 42px' }}>
            {showCapeBackdrop && (
              <path d="M18 44 L62 44 L74 74 Q40 66 6 74 Z" fill="#E53935" stroke="#7F1D1D" strokeWidth="2.2" />
            )}
            {/* Golden galactic aura */}
            <circle cx="40" cy="42" r="31" fill="#FEF08A" opacity="0.22" />
            {!hatId && (
              <polygon points="24,25 28,11 35,20 40,8 45,20 52,11 56,25" fill="#FACC15" stroke="#92400E" strokeWidth="2.4" strokeLinejoin="round" />
            )}
            {/* Head */}
            <rect x="22" y="25" width="36" height="24" rx="11" fill="#F59E0B" stroke="#78350F" strokeWidth="2.6" />
            <rect x="27" y="30" width="26" height="12" rx="5" fill="#1E1B4B" />
            <circle cx="34" cy="36" r="3.2" fill="#FDE047" />
            <circle cx="46" cy="36" r="3.2" fill="#FDE047" />
            {/* Armored body */}
            <rect x="24" y="50" width="32" height="23" rx="8" fill="#D97706" stroke="#78350F" strokeWidth="2.6" />
            <polygon points="40,54 43,60 49,61 44.5,65 45.5,71 40,68 34.5,71 35.5,65 31,61 37,60" fill="#FEF08A" />
            {renderHatOnRobot(hatId, 40, 23, 0.62)}
          </g>
        </svg>
      );

    // ==================== 20 WORLD-EXCLUSIVE ROBOTS ====================
    default: {
      const worldStyleMap: Record<
        string,
        {
          head: string;
          body: string;
          stroke: string;
          eye: string;
          badge: string;
          prop: 'spatula' | 'fries' | 'grill' | 'shake' | 'crown' | 'rice' | 'katana' | 'conveyor' | 'salmon' | 'dragon' | 'scoop' | 'waffle' | 'snow' | 'drone' | 'wand' | 'glaze' | 'pipe' | 'oven' | 'confetti' | 'royal';
        }
      > = {
        // Burger
        patty_flipper: { head: '#FB923C', body: '#EA580C', stroke: '#7C2D12', eye: '#FEF08A', badge: '#FDE047', prop: 'spatula' },
        fries_bot: { head: '#FACC15', body: '#DC2626', stroke: '#7F1D1D', eye: '#38BDF8', badge: '#FEF08A', prop: 'fries' },
        laser_grill: { head: '#EF4444', body: '#991B1B', stroke: '#450A0A', eye: '#FDE047', badge: '#FB923C', prop: 'grill' },
        shake_mixer: { head: '#F472B6', body: '#DB2777', stroke: '#831843', eye: '#FFFFFF', badge: '#FBCFE8', prop: 'shake' },
        mega_burger_bot: { head: '#F59E0B', body: '#B45309', stroke: '#451A03', eye: '#4ADE80', badge: '#FDE047', prop: 'crown' },
        // Sushi
        rice_bot: { head: '#F8FAFC', body: '#0D9488', stroke: '#134E4A', eye: '#38BDF8', badge: '#CCFBF1', prop: 'rice' },
        ninja_slicer: { head: '#312E81', body: '#1E1B4B', stroke: '#0F172A', eye: '#F43F5E', badge: '#38BDF8', prop: 'katana' },
        conveyor_turbo: { head: '#0EA5E9', body: '#0369A1', stroke: '#0C4A6E', eye: '#FEF08A', badge: '#34D399', prop: 'conveyor' },
        salmon_chef: { head: '#FB923C', body: '#EA580C', stroke: '#7C2D12', eye: '#FFFFFF', badge: '#FED7AA', prop: 'salmon' },
        dragon_sushi_master: { head: '#9333EA', body: '#581C87', stroke: '#2E1065', eye: '#34D399', badge: '#FACC15', prop: 'dragon' },
        // Ice Cream
        scoop_bot: { head: '#38BDF8', body: '#0284C7', stroke: '#0C4A6E', eye: '#FFFFFF', badge: '#F9A8D4', prop: 'scoop' },
        waffle_bot: { head: '#FBBF24', body: '#D97706', stroke: '#78350F', eye: '#FEF08A', badge: '#FEF3C7', prop: 'waffle' },
        rainbow_freezer: { head: '#F472B6', body: '#A855F7', stroke: '#581C87', eye: '#FEF08A', badge: '#38BDF8', prop: 'snow' },
        sprinkle_drone: { head: '#A78BFA', body: '#7C3AED', stroke: '#4C1D95', eye: '#5EEAD4', badge: '#F472B6', prop: 'drone' },
        frost_wizard_bot: { head: '#7DD3FC', body: '#0369A1', stroke: '#0C4A6E', eye: '#FDE047', badge: '#E0F2FE', prop: 'wand' },
        // Bakery
        frosting_bot: { head: '#F9A8D4', body: '#DB2777', stroke: '#831843', eye: '#FFFFFF', badge: '#FEF08A', prop: 'glaze' },
        piping_bot: { head: '#C084FC', body: '#9333EA', stroke: '#581C87', eye: '#FEF08A', badge: '#FBCFE8', prop: 'pipe' },
        cupcake_oven: { head: '#FB923C', body: '#EA580C', stroke: '#7C2D12', eye: '#FEF08A', badge: '#FDE047', prop: 'oven' },
        confetti_baker: { head: '#2DD4BF', body: '#0D9488', stroke: '#134E4A', eye: '#FFFFFF', badge: '#F472B6', prop: 'confetti' },
        royal_patissier_bot: { head: '#FACC15', body: '#CA8A04', stroke: '#713F12', eye: '#FFFFFF', badge: '#F472B6', prop: 'royal' },
      };

      const cfg = worldStyleMap[id] || worldStyleMap.patty_flipper;
      const isFloating = cfg.prop === 'drone' || cfg.prop === 'wand' || cfg.prop === 'royal' || cfg.prop === 'dragon';

      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          <g className={isFloating ? 'animate-holo-hover' : ''} style={{ transformOrigin: '40px 42px' }}>
            {showCapeBackdrop && (
              <path d="M22 46 L58 46 L70 74 Q40 68 10 74 Z" fill="#E53935" stroke="#7F1D1D" strokeWidth="2.2" />
            )}

            {/* Top decorative accent if no custom hat */}
            {!hatId && cfg.prop === 'fries' && (
              <g>
                <rect x="29" y="12" width="5" height="14" rx="2" fill="#FDE047" stroke="#92400E" strokeWidth="1.5" />
                <rect x="37" y="9" width="5" height="17" rx="2" fill="#FACC15" stroke="#92400E" strokeWidth="1.5" />
                <rect x="45" y="13" width="5" height="13" rx="2" fill="#FDE047" stroke="#92400E" strokeWidth="1.5" />
              </g>
            )}
            {!hatId && cfg.prop === 'drone' && (
              <g>
                <ellipse cx="22" cy="18" rx="12" ry="3" fill="#BAE6FD" />
                <ellipse cx="58" cy="18" rx="12" ry="3" fill="#BAE6FD" />
                <line x1="22" y1="18" x2="29" y2="26" stroke={cfg.stroke} strokeWidth="3" />
                <line x1="58" y1="18" x2="51" y2="26" stroke={cfg.stroke} strokeWidth="3" />
              </g>
            )}
            {!hatId && (cfg.prop === 'crown' || cfg.prop === 'royal') && (
              <polygon points="27,25 30,13 36,20 40,10 44,20 50,13 53,25" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
            )}
            {!hatId && cfg.prop === 'dragon' && (
              <g>
                <polygon points="26,25 22,12 33,21" fill="#FACC15" stroke="#92400E" strokeWidth="1.8" />
                <polygon points="54,25 58,12 47,21" fill="#FACC15" stroke="#92400E" strokeWidth="1.8" />
              </g>
            )}
            {!hatId && cfg.prop !== 'fries' && cfg.prop !== 'drone' && cfg.prop !== 'crown' && cfg.prop !== 'royal' && cfg.prop !== 'dragon' && (
              <g>
                <line x1="40" y1="18" x2="40" y2="25" stroke={cfg.stroke} strokeWidth="3" />
                <circle cx="40" cy="16" r="4" fill={cfg.badge} stroke={cfg.stroke} strokeWidth="1.6" />
              </g>
            )}

            {/* Robot Head */}
            <rect x="22" y="25" width="36" height="23" rx="10" fill={cfg.head} stroke={cfg.stroke} strokeWidth="2.5" />
            {cfg.prop === 'katana' && <rect x="22" y="28" width="36" height="5" fill="#EF4444" />}
            {cfg.prop === 'glaze' && (
              <path d="M23 30 Q30 36 37 30 Q44 36 51 30 L57 29 L57 25 L23 25 Z" fill="#EC4899" opacity="0.6" />
            )}
            <rect x="27" y="31" width="26" height="11" rx="5" fill="#0F172A" />
            <circle cx="34" cy="36.5" r="3" fill={cfg.eye} />
            <circle cx="46" cy="36.5" r="3" fill={cfg.eye} />

            {/* Robot Body */}
            <rect x="25" y="49" width="30" height="23" rx="7" fill={cfg.body} stroke={cfg.stroke} strokeWidth="2.5" />
            <circle cx="40" cy="60" r="6.5" fill={cfg.badge} stroke={cfg.stroke} strokeWidth="1.6" />

            {/* Animated Prop Arm */}
            <g className="animate-sauce-swirl" style={{ transformOrigin: '55px 56px' }}>
              <path d="M55 56 L67 45" stroke={cfg.stroke} strokeWidth="4.5" strokeLinecap="round" />
              {(cfg.prop === 'spatula' || cfg.prop === 'grill') && (
                <rect x="64" y="36" width="10" height="10" rx="2" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.6" />
              )}
              {cfg.prop === 'katana' && (
                <line x1="66" y1="45" x2="75" y2="26" stroke="#E2E8F0" strokeWidth="3.5" strokeLinecap="round" />
              )}
              {(cfg.prop === 'scoop' || cfg.prop === 'snow' || cfg.prop === 'wand') && (
                <circle cx="69" cy="41" r="6" fill="#F472B6" stroke="#831843" strokeWidth="1.8" />
              )}
              {(cfg.prop === 'pipe' || cfg.prop === 'confetti' || cfg.prop === 'glaze' || cfg.prop === 'royal') && (
                <polygon points="65,45 75,35 72,49" fill="#FEF08A" stroke="#92400E" strokeWidth="1.6" />
              )}
              {(cfg.prop === 'shake' || cfg.prop === 'rice' || cfg.prop === 'salmon' || cfg.prop === 'waffle' || cfg.prop === 'oven' || cfg.prop === 'conveyor' || cfg.prop === 'fries' || cfg.prop === 'crown' || cfg.prop === 'dragon' || cfg.prop === 'drone') && (
                <circle cx="69" cy="43" r="4.8" fill={cfg.badge} stroke={cfg.stroke} strokeWidth="1.6" />
              )}
            </g>

            {/* Left balancing arm */}
            <path d="M25 56 L15 62" stroke={cfg.stroke} strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="14" cy="63" r="3.5" fill={cfg.badge} stroke={cfg.stroke} strokeWidth="1.4" />

            {renderHatOnRobot(hatId, 40, 23, 0.6)}
          </g>
        </svg>
      );
    }
  }
};

export const PetSprite: React.FC<{ id: PetId; size?: number; className?: string }> = ({
  id,
  size = 64,
  className = '',
}) => {
  switch (id) {
    case 'robo_puppy':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Wagging tail */}
          <path
            d="M58 54 Q70 42 66 34"
            stroke="#EA580C"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            className="animate-sauce-swirl"
            style={{ transformOrigin: '58px 54px' }}
          />
          {/* Body */}
          <rect x="24" y="45" width="36" height="20" rx="10" fill="#FB923C" stroke="#7C2D12" strokeWidth="2.8" />
          {/* Little legs */}
          <rect x="28" y="61" width="7" height="12" rx="3.5" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.2" />
          <rect x="49" y="61" width="7" height="12" rx="3.5" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.2" />
          {/* Collar with pizza tag */}
          <rect x="24" y="43" width="22" height="5" rx="2.5" fill="#E53935" />
          <circle cx="35" cy="49" r="4" fill="#FACC15" stroke="#92400E" strokeWidth="1.5" />
          {/* Floppy ears */}
          <ellipse cx="17" cy="32" rx="6" ry="11" fill="#C2410C" stroke="#7C2D12" strokeWidth="2.5" transform="rotate(14 17 32)" />
          <ellipse cx="49" cy="32" rx="6" ry="11" fill="#C2410C" stroke="#7C2D12" strokeWidth="2.5" transform="rotate(-14 49 32)" />
          {/* Head */}
          <rect x="18" y="18" width="30" height="26" rx="11" fill="#FDBA74" stroke="#7C2D12" strokeWidth="2.8" />
          {/* Antenna */}
          <line x1="33" y1="18" x2="33" y2="11" stroke="#7C2D12" strokeWidth="2.5" />
          <circle cx="33" cy="10" r="3" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="1.5" />
          {/* Screen face */}
          <rect x="22" y="23" width="22" height="12" rx="5" fill="#1E293B" />
          <circle cx="28" cy="29" r="2.6" fill="#38BDF8" />
          <circle cx="38" cy="29" r="2.6" fill="#38BDF8" />
          {/* Nose & happy tongue */}
          <ellipse cx="33" cy="37" rx="3" ry="2" fill="#7C2D12" />
          <path d="M31 39 Q33 44 35 39" fill="#FB7185" />
        </svg>
      );

    case 'robo_cat':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={className} aria-hidden="true">
          {/* Swishing tail */}
          <path
            d="M56 58 Q72 52 68 34"
            stroke="#7C3AED"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
            className="animate-sauce-swirl"
            style={{ transformOrigin: '56px 58px' }}
          />
          {/* Body */}
          <rect x="25" y="44" width="32" height="24" rx="12" fill="#A78BFA" stroke="#4C1D95" strokeWidth="2.8" />
          <circle cx="41" cy="56" r="6" fill="#EDE9FE" />
          {/* Paws */}
          <ellipse cx="32" cy="69" rx="5.5" ry="4" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2" />
          <ellipse cx="50" cy="69" rx="5.5" ry="4" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2" />
          {/* Pointy Cat Ears */}
          <polygon points="23,28 26,11 36,21" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="59,28 56,11 46,21" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2.8" strokeLinejoin="round" />
          {/* Head */}
          <circle cx="41" cy="33" r="17" fill="#C4B5FD" stroke="#4C1D95" strokeWidth="2.8" />
          {/* Visor eyes */}
          <rect x="28" y="26" width="26" height="11" rx="5.5" fill="#0F172A" />
          <path d="M33 32 Q35.5 29 38 32" stroke="#FDE047" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M44 32 Q46.5 29 49 32" stroke="#FDE047" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          {/* Cute whiskers & pink nose */}
          <polygon points="39,39 43,39 41,41.5" fill="#EC4899" />
          <line x1="18" y1="36" x2="26" y2="37" stroke="#4C1D95" strokeWidth="2" strokeLinecap="round" />
          <line x1="56" y1="37" x2="64" y2="36" stroke="#4C1D95" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'dragon_bot':
      return (
        <svg width={size} height={size} viewBox="0 0 84 80" className={className} aria-hidden="true">
          <g className="animate-holo-hover" style={{ transformOrigin: '42px 40px' }}>
            {/* Wings */}
            <path d="M26 42 L8 24 L14 48 Z" fill="#FACC15" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M58 42 L76 24 L70 48 Z" fill="#FACC15" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
            {/* Body */}
            <ellipse cx="42" cy="52" rx="16" ry="15" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2.8" />
            <ellipse cx="42" cy="54" rx="9" ry="10" fill="#FEF08A" />
            {/* Little horns */}
            <polygon points="30,22 25,10 36,18" fill="#FACC15" stroke="#7F1D1D" strokeWidth="2.2" />
            <polygon points="54,22 59,10 48,18" fill="#FACC15" stroke="#7F1D1D" strokeWidth="2.2" />
            {/* Dragon Head */}
            <rect x="26" y="18" width="32" height="24" rx="11" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.8" />
            {/* Glowing visor */}
            <rect x="31" y="23" width="22" height="10" rx="4.5" fill="#1C1917" />
            <circle cx="37" cy="28" r="2.8" fill="#FDE047" />
            <circle cx="47" cy="28" r="2.8" fill="#FDE047" />
            {/* Flame puff */}
            <circle cx="42" cy="39" r="3" fill="#FB923C" className="animate-flame" />
          </g>
        </svg>
      );
  }
};

export const CustomerSprite: React.FC<{
  type: CustomerTypeId | VipTypeId;
  size?: number;
  className?: string;
}> = ({ type, size = 96, className = '' }) => {
  switch (type) {
    case 'mini_robot':
      return (
        <svg width={size} height={size} viewBox="0 0 90 90" className={className} aria-hidden="true">
          <line x1="45" y1="14" x2="45" y2="24" stroke="#334155" strokeWidth="3.5" />
          <circle cx="45" cy="12" r="5" fill="#F43F5E" stroke="#1E293B" strokeWidth="2" />
          <rect x="22" y="23" width="46" height="34" rx="12" fill="#94A3B8" stroke="#1E293B" strokeWidth="3" />
          <rect x="29" y="30" width="32" height="16" rx="6" fill="#0F172A" />
          <circle cx="38" cy="38" r="4" fill="#38BDF8" />
          <circle cx="52" cy="38" r="4" fill="#38BDF8" />
          <path d="M39 50 Q45 54 51 50" stroke="#1E293B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <rect x="28" y="59" width="34" height="24" rx="8" fill="#64748B" stroke="#1E293B" strokeWidth="3" />
          <circle cx="45" cy="70" r="5" fill="#FACC15" />
        </svg>
      );

    case 'astronaut':
      return (
        <svg width={size} height={size} viewBox="0 0 90 90" className={className} aria-hidden="true">
          {/* Helmet */}
          <circle cx="45" cy="36" r="23" fill="#F8FAFC" stroke="#1E293B" strokeWidth="3" />
          {/* Visor */}
          <ellipse cx="45" cy="37" rx="16" ry="13" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.5" />
          <path d="M35 31 Q41 27 48 29" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.85" />
          {/* Cute smile reflection */}
          <circle cx="40" cy="38" r="2.2" fill="#0F172A" />
          <circle cx="50" cy="38" r="2.2" fill="#0F172A" />
          <path d="M41 43 Q45 46 49 43" stroke="#0F172A" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Space suit */}
          <rect x="25" y="57" width="40" height="26" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
          <rect x="36" y="64" width="18" height="11" rx="3" fill="#EF4444" />
          <circle cx="41" cy="69.5" r="2" fill="#FDE047" />
          <circle cx="49" cy="69.5" r="2" fill="#38BDF8" />
        </svg>
      );

    case 'dinosaur':
      return (
        <svg width={size} height={size} viewBox="0 0 90 90" className={className} aria-hidden="true">
          {/* Spikes */}
          <polygon points="36,15 41,24 31,24" fill="#F59E0B" stroke="#14532D" strokeWidth="2" />
          <polygon points="48,14 53,23 43,23" fill="#F59E0B" stroke="#14532D" strokeWidth="2" />
          <polygon points="58,20 63,29 53,28" fill="#F59E0B" stroke="#14532D" strokeWidth="2" />
          {/* Head */}
          <rect x="20" y="22" width="48" height="32" rx="14" fill="#22C55E" stroke="#14532D" strokeWidth="3" />
          {/* Eyes */}
          <circle cx="34" cy="34" r="4.5" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.5" />
          <circle cx="34" cy="34" r="2.2" fill="#14532D" />
          <circle cx="50" cy="34" r="4.5" fill="#FFFFFF" stroke="#14532D" strokeWidth="1.5" />
          <circle cx="50" cy="34" r="2.2" fill="#14532D" />
          {/* Big happy dino grin */}
          <path d="M29 44 Q42 52 56 44" stroke="#14532D" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <polygon points="35,46 38,46 36.5,49" fill="#FFFFFF" />
          <polygon points="48,46 51,46 49.5,49" fill="#FFFFFF" />
          {/* Body */}
          <rect x="26" y="54" width="38" height="29" rx="12" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
          <ellipse cx="45" cy="70" rx="12" ry="11" fill="#BBF7D0" />
        </svg>
      );

    case 'cool_cat':
      return (
        <svg width={size} height={size} viewBox="0 0 90 90" className={className} aria-hidden="true">
          {/* Cat ears */}
          <polygon points="22,32 27,13 39,24" fill="#FB923C" stroke="#7C2D12" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="68,32 63,13 51,24" fill="#FB923C" stroke="#7C2D12" strokeWidth="3" strokeLinejoin="round" />
          {/* Head */}
          <circle cx="45" cy="40" r="22" fill="#FB923C" stroke="#7C2D12" strokeWidth="3" />
          {/* Cool Sunglasses */}
          <rect x="24" y="32" width="19" height="12" rx="4" fill="#0F172A" stroke="#FACC15" strokeWidth="2" />
          <rect x="47" y="32" width="19" height="12" rx="4" fill="#0F172A" stroke="#FACC15" strokeWidth="2" />
          <line x1="43" y1="36" x2="47" y2="36" stroke="#FACC15" strokeWidth="2.5" />
          <line x1="28" y1="35" x2="34" y2="35" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <line x1="51" y1="35" x2="57" y2="35" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          {/* Nose & smile */}
          <polygon points="42,46 48,46 45,49" fill="#EC4899" />
          <path d="M40 52 Q45 55 50 52" stroke="#7C2D12" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Jacket */}
          <rect x="26" y="61" width="38" height="23" rx="10" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="3" />
          <rect x="41" y="61" width="8" height="22" fill="#FACC15" />
        </svg>
      );

    case 'pirate':
      return (
        <svg width={size} height={size} viewBox="0 0 90 90" className={className} aria-hidden="true">
          {/* Pirate Hat */}
          <path d="M16 30 Q45 4 74 30 L68 35 L22 35 Z" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="45" cy="22" r="5" fill="#F8FAFC" />
          {/* Head */}
          <circle cx="45" cy="44" r="19" fill="#FDBA74" stroke="#7C2D12" strokeWidth="3" />
          {/* Eye patch */}
          <line x1="28" y1="38" x2="62" y2="41" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="37" cy="41" r="5.5" fill="#0F172A" />
          <circle cx="53" cy="41" r="3" fill="#0F172A" />
          {/* Beard & grin */}
          <path d="M31 51 Q45 64 59 51" fill="#7C2D12" />
          <path d="M38 51 Q45 55 52 51" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Striped shirt */}
          <rect x="27" y="62" width="36" height="22" rx="9" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
          <line x1="28" y1="70" x2="62" y2="70" stroke="#FFFFFF" strokeWidth="4" />
          <line x1="28" y1="78" x2="62" y2="78" stroke="#FFFFFF" strokeWidth="4" />
        </svg>
      );

    case 'pizza_king':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" className={className} aria-hidden="true">
          {/* Golden aura */}
          <circle cx="48" cy="48" r="44" fill="#FDE047" opacity="0.25" />
          {/* Royal Crown */}
          <polygon
            points="24,30 30,10 42,22 48,7 54,22 66,10 72,30"
            fill="#FACC15"
            stroke="#92400E"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="19" r="3.5" fill="#EF4444" />
          {/* Face */}
          <circle cx="48" cy="47" r="20" fill="#FED7AA" stroke="#7C2D12" strokeWidth="3" />
          <circle cx="41" cy="44" r="3" fill="#1E293B" />
          <circle cx="55" cy="44" r="3" fill="#1E293B" />
          <path d="M37 53 Q48 61 59 53" stroke="#7C2D12" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Royal Cape */}
          <path d="M22 65 L74 65 L80 90 L16 90 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
          <rect x="42" y="65" width="12" height="24" fill="#FEF3C7" />
        </svg>
      );

    case 'galaxy_chef':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="44" fill="#38BDF8" opacity="0.25" />
          {/* Star Chef Hat */}
          <path
            d="M28 32 C22 14 40 8 48 16 C56 8 74 14 68 32 Z"
            fill="#FFFFFF"
            stroke="#1D4ED8"
            strokeWidth="2.8"
          />
          <polygon points="48,15 50,20 55,20 51,23 52,28 48,25 44,28 45,23 41,20 46,20" fill="#FACC15" />
          {/* Cosmic Head */}
          <circle cx="48" cy="48" r="20" fill="#6366F1" stroke="#1E1B4B" strokeWidth="3" />
          <circle cx="41" cy="46" r="3.5" fill="#FEF08A" />
          <circle cx="55" cy="46" r="3.5" fill="#FEF08A" />
          <path d="M39 55 Q48 61 57 55" stroke="#FFFFFF" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          {/* Chef Coat */}
          <rect x="26" y="66" width="44" height="24" rx="10" fill="#0EA5E9" stroke="#0C4A6E" strokeWidth="3" />
          <circle cx="42" cy="75" r="2.5" fill="#FEF08A" />
          <circle cx="54" cy="75" r="2.5" fill="#FEF08A" />
        </svg>
      );
  }
};

export const DecorIcon: React.FC<{ id: DecorId; size?: number; className?: string }> = ({
  id,
  size = 48,
  className = '',
}) => {
  switch (id) {
    case 'neon_sign':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="6" y="16" width="52" height="32" rx="8" fill="#1E1B4B" stroke="#F43F5E" strokeWidth="3" />
          <text x="32" y="37" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FDE047" fontFamily="Rubik, sans-serif">
            PIZZA
          </text>
        </svg>
      );
    case 'slushie_machine':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="14" y="12" width="16" height="24" rx="4" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="2.2" />
          <rect x="34" y="12" width="16" height="24" rx="4" fill="#FB7185" stroke="#881337" strokeWidth="2.2" />
          <rect x="10" y="36" width="44" height="18" rx="4" fill="#E2E8F0" stroke="#334155" strokeWidth="2.5" />
          <rect x="19" y="42" width="6" height="8" rx="2" fill="#0284C7" />
          <rect x="39" y="42" width="6" height="8" rx="2" fill="#E11D48" />
        </svg>
      );
    case 'red_carpet':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon points="18,12 46,12 56,54 8,54" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
          <polygon points="22,14 42,14 50,52 14,52" fill="none" stroke="#FACC15" strokeWidth="2" />
          <polygon points="32,24 34,30 40,30 35,34 37,40 32,36 27,40 29,34 24,30 30,30" fill="#FEF08A" />
        </svg>
      );
    case 'disco_ball':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
          <line x1="32" y1="4" x2="32" y2="16" stroke="#475569" strokeWidth="3" />
          <circle cx="32" cy="36" r="20" fill="#CBD5E1" stroke="#334155" strokeWidth="2.5" />
          <rect x="22" y="24" width="7" height="7" fill="#38BDF8" />
          <rect x="34" y="24" width="7" height="7" fill="#F472B6" />
          <rect x="26" y="35" width="7" height="7" fill="#FACC15" />
          <rect x="37" y="36" width="7" height="7" fill="#A78BFA" />
          <circle cx="14" cy="20" r="3" fill="#FDE047" />
          <circle cx="52" cy="24" r="2.5" fill="#38BDF8" />
        </svg>
      );
  }
};
