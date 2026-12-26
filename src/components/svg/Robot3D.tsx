import React, { useId } from 'react';
import { DecorId, RobotHatId, RobotId } from '../../game/types';
import { CylinderGradient, StudioSharedDefs, VolumetricGradient } from './Character3DDefs';

/**
 * 3D Sculpted Hats & Costumes icon for the Style Shop.
 */
export const RobotHatIcon3D: React.FC<{ id: RobotHatId; size?: number; className?: string }> = ({
  id,
  size = 48,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <StudioSharedDefs uid={uid} />
        <VolumetricGradient id={`${uid}-leather`} color="#1E293B" rimTint="#94A3B8" />
        <VolumetricGradient id={`${uid}-sapphire`} color="#38BDF8" rimTint="#E0F2FE" />
      </defs>
      <g filter={`url(#${uid}-drop)`}>
        {id === 'chef_hat' && (
          <>
            <path
              d="M15 39 C8 22 23 10 32 17 C41 10 56 22 49 39 Z"
              fill={`url(#${uid}-ceramic)`}
              stroke="#64748B"
              strokeWidth="0.9"
            />
            <ellipse cx="26" cy="21" rx="6" ry="3.2" fill="#FFFFFF" opacity="0.8" />
            <rect
              x="16.5"
              y="37"
              width="31"
              height="12"
              rx="4"
              fill={`url(#${uid}-ceramic)`}
              stroke="#94A3B8"
              strokeWidth="0.9"
            />
            <line x1="25" y1="39" x2="25" y2="47" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="39" y1="39" x2="39" y2="47" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}

        {id === 'pirate_hat' && (
          <>
            <path
              d="M7 44 Q32 9 57 44 L50 51 Q32 45 14 51 Z"
              fill={`url(#${uid}-leather)`}
              stroke="#020617"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path d="M13 44 Q32 37 51 44" stroke={`url(#${uid}-gold)`} strokeWidth="3" fill="none" strokeLinecap="round" />
            <circle cx="32" cy="31" r="6" fill={`url(#${uid}-ceramic)`} />
            <circle cx="30" cy="30" r="1.3" fill="#0F172A" />
            <circle cx="34" cy="30" r="1.3" fill="#0F172A" />
            <path d="M24 38 L40 25 M24 25 L40 38" stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
          </>
        )}

        {id === 'star_glasses' && (
          <>
            <polygon
              points="18,16 21,24.5 30,24.5 23,30.5 26,39.5 18,34 10,39.5 13,30.5 6,24.5 15,24.5"
              fill={`url(#${uid}-gold)`}
              stroke="#92400E"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <polygon
              points="46,16 49,24.5 58,24.5 51,30.5 54,39.5 46,34 38,39.5 41,30.5 34,24.5 43,24.5"
              fill={`url(#${uid}-sapphire)`}
              stroke="#0C4A6E"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <line x1="27" y1="28.5" x2="37" y2="28.5" stroke={`url(#${uid}-chrome)`} strokeWidth="3.8" strokeLinecap="round" />
            <path d="M14 27 L20 22" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
            <path d="M42 27 L48 22" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          </>
        )}

        {id === 'pizza_crown' && (
          <>
            <polygon
              points="9,49 14,19 26,33 32,12 38,33 50,19 55,49"
              fill={`url(#${uid}-gold)`}
              stroke="#92400E"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <rect x="9" y="43" width="46" height="7" rx="2.5" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.9" />
            <circle cx="32" cy="34" r="4.8" fill="#EF4444" stroke="#7F1D1D" strokeWidth="0.8" />
            <circle cx="30.6" cy="32.6" r="1.4" fill="#FFFFFF" opacity="0.85" />
            <circle cx="20" cy="40" r="3.2" fill="#38BDF8" />
            <circle cx="44" cy="40" r="3.2" fill="#38BDF8" />
          </>
        )}

        {id === 'space_helmet' && (
          <>
            <circle cx="32" cy="34" r="22" fill="#BAE6FD" fillOpacity="0.45" stroke={`url(#${uid}-chrome)`} strokeWidth="2.8" />
            <path d="M16 25 Q24 15 39 18" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.88" />
            <circle cx="49" cy="17" r="4.5" fill={`url(#${uid}-gold)`} filter={`url(#${uid}-softglow)`} />
            <line x1="44" y1="22" x2="48" y2="18" stroke={`url(#${uid}-chrome)`} strokeWidth="2.5" />
          </>
        )}

        {id === 'hero_cape' && (
          <>
            <path
              d="M17 17 L47 17 L57 55 Q32 46 7 55 Z"
              fill={`url(#${uid}-crimson)`}
              stroke="#7F1D1D"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <polygon
              points="32,23 34.8,30.5 43,30.5 36.4,35.2 39,43 32,38.2 25,43 27.6,35.2 21,30.5 29.2,30.5"
              fill={`url(#${uid}-gold)`}
            />
            <circle cx="21" cy="18" r="4.2" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.9" />
            <circle cx="43" cy="18" r="4.2" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.9" />
          </>
        )}
      </g>
    </svg>
  );
};

function renderHat3D(
  hatId: RobotHatId | null | undefined,
  uid: string,
  anchorX: number,
  anchorY: number,
  scale = 1
) {
  if (!hatId) return null;
  const tx = anchorX - 32 * scale;
  const ty = anchorY - 32 * scale;

  switch (hatId) {
    case 'chef_hat':
      return (
        <g transform={`translate(${tx}, ${ty - 9 * scale}) scale(${scale})`}>
          <ellipse cx="32" cy="45" rx="16" ry="3.5" fill={`url(#${uid}-ao)`} opacity="0.55" />
          <path d="M15 39 C8 22 23 10 32 17 C41 10 56 22 49 39 Z" fill={`url(#${uid}-ceramic)`} stroke="#64748B" strokeWidth="1" />
          <rect x="17" y="36" width="30" height="10" rx="3" fill={`url(#${uid}-ceramic)`} stroke="#94A3B8" strokeWidth="0.9" />
        </g>
      );
    case 'pirate_hat':
      return (
        <g transform={`translate(${tx}, ${ty - 7 * scale}) scale(${scale})`}>
          <path d="M8 44 Q32 10 56 44 L50 50 Q32 45 14 50 Z" fill="#1E293B" stroke="#020617" strokeWidth="1.2" />
          <path d="M13 44 Q32 38 51 44" stroke={`url(#${uid}-gold)`} strokeWidth="2.8" fill="none" />
          <circle cx="32" cy="32" r="5" fill={`url(#${uid}-ceramic)`} />
        </g>
      );
    case 'pizza_crown':
      return (
        <g transform={`translate(${tx}, ${ty - 9 * scale}) scale(${scale})`}>
          <polygon points="11,48 16,20 26,33 32,14 38,33 48,20 53,48" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="32" cy="36" r="4.2" fill="#EF4444" />
        </g>
      );
    case 'star_glasses':
      return (
        <g transform={`translate(${tx}, ${ty + 21 * scale}) scale(${scale})`}>
          <polygon points="19,17 21.5,24 29,24 23,29 25.5,36 19,31.5 12.5,36 15,29 9,24 16.5,24" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="1.1" />
          <polygon points="45,17 47.5,24 55,24 49,29 51.5,36 45,31.5 38.5,36 41,29 35,24 42.5,24" fill="#38BDF8" stroke="#0C4A6E" strokeWidth="1.1" />
          <line x1="27" y1="27" x2="37" y2="27" stroke={`url(#${uid}-chrome)`} strokeWidth="3.2" />
        </g>
      );
    case 'space_helmet':
      return (
        <g transform={`translate(${tx}, ${ty + 17 * scale}) scale(${scale * 1.12})`}>
          <circle cx="32" cy="32" r="24" fill="#BAE6FD" fillOpacity="0.26" stroke={`url(#${uid}-chrome)`} strokeWidth="2.2" />
          <path d="M16 24 Q24 14 39 17" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.82" />
        </g>
      );
    case 'hero_cape':
      return (
        <g transform={`translate(${tx}, ${ty - 6 * scale}) scale(${scale})`}>
          <polygon points="32,16 35,25 45,25 37,31 40,40 32,34.5 24,40 27,31 19,25 29,25" fill={`url(#${uid}-gold)`} filter={`url(#${uid}-softglow)`} />
        </g>
      );
  }
}

/**
 * Pixar/Blender-grade 3D metallic & ceramic robots across all 5 restaurant worlds.
 * Replaces flat 2D rectangles with volumetric automotive paint, brushed chrome joints,
 * curved glass visors, glowing OLED eyes, articulated arms, and grounded shadows.
 */
export const RobotSprite3D: React.FC<{
  id: RobotId;
  size?: number;
  className?: string;
  hatId?: RobotHatId | null;
}> = ({ id, size = 64, className = '', hatId = null }) => {
  const uid = useId().replace(/:/g, '');
  const showCapeBackdrop = hatId === 'hero_cape';

  switch (id) {
    case 'dough_bot':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-sky`} color="#38BDF8" rimTint="#E0F2FE" />
            <CylinderGradient id={`${uid}-body`} color="#0284C7" rimTint="#7DD3FC" />
            <VolumetricGradient id={`${uid}-dough`} color="#FDE68A" rimTint="#FFFBEB" />
          </defs>
          <ellipse cx="48" cy="89" rx="25" ry="5.5" fill={`url(#${uid}-ground)`} />
          <g filter={`url(#${uid}-drop)`}>
            {showCapeBackdrop && (
              <path d="M26 57 L70 57 L82 88 Q48 80 14 88 Z" fill={`url(#${uid}-crimson)`} />
            )}
            {/* Spinning 3D Flour-Dusted Pizza Dough */}
            <g
              className="animate-dough-toss"
              style={{ transformOrigin: hatId ? '48px 10px' : '48px 18px' }}
              transform={hatId ? 'translate(0, -6)' : undefined}
            >
              <ellipse cx="48" cy="14.5" rx="21" ry="6.5" fill={`url(#${uid}-dough)`} stroke="#B45309" strokeWidth="0.9" />
              <ellipse cx="46" cy="13" rx="13" ry="3.2" fill="#FFFBEB" opacity="0.85" />
            </g>

            {/* Articulated 3D Raised Arms + Chrome Shoulder Spheres + Mechanical Hands */}
            <g>
              <circle cx="28" cy="63" r="5" fill={`url(#${uid}-chrome)`} />
              <path d="M26 62 L15 47" stroke={`url(#${uid}-chrome)`} strokeWidth="6" strokeLinecap="round" />
              <circle cx="14" cy="45" r="5.5" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />
              <circle cx="68" cy="63" r="5" fill={`url(#${uid}-chrome)`} />
              <path d="M70 62 L81 47" stroke={`url(#${uid}-chrome)`} strokeWidth="6" strokeLinecap="round" />
              <circle cx="82" cy="45" r="5.5" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />
            </g>

            {/* Cylindrical 3D Torso + Ceramic Apron Plate */}
            <rect x="30" y="59" width="36" height="26" rx="11" fill={`url(#${uid}-body)`} stroke="#0C4A6E" strokeWidth="0.9" />
            <rect x="38" y="64" width="20" height="15" rx="5" fill={`url(#${uid}-ceramic)`} stroke="#94A3B8" strokeWidth="0.7" />
            <circle cx="48" cy="71.5" r="3.2" fill="#38BDF8" filter={`url(#${uid}-softglow)`} />

            {/* Titanium Neck + AO */}
            <rect x="42" y="54" width="12" height="6" rx="2.5" fill={`url(#${uid}-titanium)`} />
            <ellipse cx="48" cy="60" rx="16" ry="3.5" fill={`url(#${uid}-ao)`} />

            {/* Chrome Antenna */}
            <rect x="46.6" y="23" width="2.8" height="9" rx="1.4" fill={`url(#${uid}-chrome)`} />
            <circle cx="48" cy="22" r="4" fill={`url(#${uid}-gold)`} filter={`url(#${uid}-softglow)`} />

            {/* Side Audio Pods */}
            <rect x="20" y="37" width="6.5" height="12" rx="3.2" fill={`url(#${uid}-chrome)`} />
            <rect x="69.5" y="37" width="6.5" height="12" rx="3.2" fill={`url(#${uid}-chrome)`} />

            {/* Sculpted Glossy Sky-Blue 3D Head */}
            <rect x="25" y="29" width="46" height="29" rx="13" fill={`url(#${uid}-sky)`} stroke="#0C4A6E" strokeWidth="0.9" />
            <ellipse cx="42" cy="33" rx="14" ry="3.2" fill="#FFFFFF" opacity="0.52" />

            {/* Curved Obsidian OLED Visor */}
            <rect x="31" y="35" width="34" height="16" rx="7.5" fill={`url(#${uid}-visor)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.2" />
            <g filter={`url(#${uid}-glow)`}>
              <circle cx="41" cy="43" r="3.6" fill="#38BDF8" />
              <circle cx="55" cy="43" r="3.6" fill="#38BDF8" />
            </g>
            <circle cx="39.8" cy="41.8" r="1.3" fill="#FFFFFF" />
            <circle cx="53.8" cy="41.8" r="1.3" fill="#FFFFFF" />
            <path d="M34 38 Q48 35.5 62 38" stroke={`url(#${uid}-glass-shine)`} strokeWidth="2.1" strokeLinecap="round" fill="none" />

            {renderHat3D(hatId, uid, 48, 27, 0.72)}
          </g>
        </svg>
      );

    case 'sauce_bot':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-red`} color="#EF4444" rimTint="#FEF08A" />
            <CylinderGradient id={`${uid}-redBody`} color="#DC2626" rimTint="#FCA5A5" />
          </defs>
          <ellipse cx="48" cy="89" rx="25" ry="5.5" fill={`url(#${uid}-ground)`} />
          <g filter={`url(#${uid}-drop)`}>
            {showCapeBackdrop && (
              <path d="M26 55 L70 55 L82 88 Q48 80 14 88 Z" fill={`url(#${uid}-gold)`} />
            )}

            {/* Left Balancing Chrome Arm */}
            <circle cx="28" cy="62" r="4.8" fill={`url(#${uid}-chrome)`} />
            <path d="M26 63 L17 72" stroke={`url(#${uid}-chrome)`} strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="16" cy="73" r="4.5" fill={`url(#${uid}-titanium)`} />

            {/* Sculpted Red Metallic Torso */}
            <rect x="30" y="56" width="36" height="29" rx="11" fill={`url(#${uid}-redBody)`} stroke="#7F1D1D" strokeWidth="0.9" />
            <circle cx="48" cy="70" r="7.5" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.9" />
            <ellipse cx="46" cy="67.5" rx="2.8" ry="1.4" fill="#FFFFFF" opacity="0.7" />

            {/* Animated Chrome Ladle Arm with Glossy Tomato Sauce */}
            <g className="animate-sauce-swirl" style={{ transformOrigin: '67px 63px' }}>
              <circle cx="67" cy="63" r="4.8" fill={`url(#${uid}-chrome)`} />
              <path d="M68 62 L82 51" stroke={`url(#${uid}-chrome)`} strokeWidth="5.5" strokeLinecap="round" />
              <circle cx="84" cy="49.5" r="6.5" fill={`url(#${uid}-crimson)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.4" />
              <ellipse cx="82.5" cy="47.5" rx="2.4" ry="1.3" fill="#FCA5A5" opacity="0.85" />
            </g>

            <rect x="42" y="51" width="12" height="6" rx="2.5" fill={`url(#${uid}-titanium)`} />
            <ellipse cx="48" cy="57" rx="16" ry="3.5" fill={`url(#${uid}-ao)`} />

            {/* Sculpted 3D Chef Toque if no custom hat */}
            {!hatId && (
              <g>
                <path d="M32 28 C26 15 42 10 48 16 C54 10 70 15 64 28 Z" fill={`url(#${uid}-ceramic)`} stroke="#64748B" strokeWidth="0.9" />
                <ellipse cx="43" cy="18" rx="6" ry="2.6" fill="#FFFFFF" opacity="0.85" />
              </g>
            )}

            {/* Glossy Crimson Head */}
            <rect x="26" y="26" width="44" height="28" rx="13" fill={`url(#${uid}-red)`} stroke="#7F1D1D" strokeWidth="0.9" />
            <ellipse cx="43" cy="30" rx="13" ry="3" fill="#FFFFFF" opacity="0.48" />
            <rect x="32" y="32" width="32" height="15" rx="7" fill={`url(#${uid}-visor)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.2" />
            <g filter={`url(#${uid}-glow)`}>
              <circle cx="41.5" cy="39.5" r="3.4" fill="#FDE047" />
              <circle cx="54.5" cy="39.5" r="3.4" fill="#FDE047" />
            </g>
            <circle cx="40.5" cy="38.5" r="1.2" fill="#FFFFFF" />
            <circle cx="53.5" cy="38.5" r="1.2" fill="#FFFFFF" />
            <path d="M35 35 Q48 32.5 61 35" stroke={`url(#${uid}-glass-shine)`} strokeWidth="2" strokeLinecap="round" fill="none" />

            {renderHat3D(hatId, uid, 48, 24, 0.72)}
          </g>
        </svg>
      );

    case 'turbo_oven':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-dome`} color="#EA580C" rimTint="#FDE68A" />
            <CylinderGradient id={`${uid}-copper`} color="#B45309" rimTint="#FEF08A" />
            <radialGradient id={`${uid}-firebox`} cx="50%" cy="80%" r="70%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="45%" stopColor="#F97316" />
              <stop offset="85%" stopColor="#431407" />
              <stop offset="100%" stopColor="#1C1917" />
            </radialGradient>
          </defs>
          <ellipse cx="48" cy="89" rx="34" ry="6" fill={`url(#${uid}-ground)`} />
          <g filter={`url(#${uid}-drop)`}>
            {showCapeBackdrop && (
              <path d="M18 52 L78 52 L88 86 Q48 79 8 86 Z" fill={`url(#${uid}-crimson)`} />
            )}

            {/* Rising Translucent Steam Puffs */}
            <g className="animate-steam">
              <circle cx="48" cy="11" r="5" fill="#FFFFFF" opacity="0.65" />
              <circle cx="54" cy="7" r="3.5" fill="#FFFFFF" opacity="0.45" />
            </g>

            {/* Brushed Copper Chimney */}
            <rect x="40" y="13" width="16" height="19" rx="3.5" fill={`url(#${uid}-copper)`} stroke="#431407" strokeWidth="0.9" />
            <rect x="38" y="12" width="20" height="4.5" rx="2" fill={`url(#${uid}-chrome)`} />

            {/* Artisan 3D Copper & Brick Oven Dome */}
            <path
              d="M16 64 C16 28 80 28 80 64 L80 83 C80 86 77 87 74 87 L22 87 C19 87 16 86 16 83 Z"
              fill={`url(#${uid}-dome)`}
              stroke="#431407"
              strokeWidth="1"
            />
            {/* Glossy dome specular arc */}
            <path d="M26 48 Q38 34 55 37" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.34" />

            {/* Chrome Hearth Base Ledge */}
            <rect x="13" y="81" width="70" height="7" rx="3.5" fill={`url(#${uid}-chrome)`} stroke="#475569" strokeWidth="0.8" />

            {/* Recessed Glowing Firebox Arch */}
            <path
              d="M27 81 L27 61 C27 46 69 46 69 61 L69 81 Z"
              fill={`url(#${uid}-firebox)`}
              stroke={`url(#${uid}-titanium)`}
              strokeWidth="2.4"
            />

            {/* Volumetric Animated Oven Flames */}
            <g className="animate-oven-pulse" style={{ transformOrigin: '48px 74px' }} filter={`url(#${uid}-softglow)`}>
              <path d="M35 80 Q41 58 48 70 Q55 56 61 80 Z" fill="#F97316" />
              <path d="M40 80 Q48 62 56 80 Z" fill="#FEF08A" />
            </g>

            {/* Brushed Brass Turbo Temperature Gauge */}
            <circle cx="69" cy="45" r="7.5" fill={`url(#${uid}-ceramic)`} stroke={`url(#${uid}-gold)`} strokeWidth="2" />
            <line x1="69" y1="45" x2="73" y2="41.5" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="69" cy="45" r="1.5" fill="#1E293B" />

            {renderHat3D(hatId, uid, 48, 26, 0.68)}
          </g>
        </svg>
      );

    case 'delivery_drone':
      return (
        <svg width={size} height={size} viewBox="0 0 100 84" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-teal`} color="#14B8A6" rimTint="#CCFBF1" />
            <CylinderGradient id={`${uid}-box`} color="#FDE68A" rimTint="#FFFBEB" />
          </defs>
          <g filter={`url(#${uid}-drop)`}>
            {showCapeBackdrop && (
              <path d="M28 40 L72 40 L82 64 Q50 56 18 64 Z" fill={`url(#${uid}-crimson)`} />
            )}

            {/* Spinning Translucent Carbon Rotors */}
            <ellipse cx="20" cy="19" rx="17" ry="4" fill="#99F6E4" opacity="0.72" />
            <ellipse cx="20" cy="19" rx="9" ry="1.8" fill="#FFFFFF" opacity="0.8" />
            <ellipse cx="80" cy="19" rx="17" ry="4" fill="#99F6E4" opacity="0.72" />
            <ellipse cx="80" cy="19" rx="9" ry="1.8" fill="#FFFFFF" opacity="0.8" />

            {/* Chrome Rotor Arms */}
            <path d="M20 20 L31 32 M80 20 L69 32" stroke={`url(#${uid}-chrome)`} strokeWidth="4.2" strokeLinecap="round" />
            <circle cx="20" cy="19" r="3.2" fill={`url(#${uid}-titanium)`} />
            <circle cx="80" cy="19" r="3.2" fill={`url(#${uid}-titanium)`} />

            {/* Aerodynamic 3D Drone Chassis */}
            <rect x="24" y="26" width="52" height="23" rx="11.5" fill={`url(#${uid}-teal)`} stroke="#115E59" strokeWidth="0.9" />
            <ellipse cx="44" cy="30" rx="15" ry="2.8" fill="#FFFFFF" opacity="0.5" />

            {/* Curved Glass Cockpit Visor */}
            <rect x="33" y="31" width="34" height="12.5" rx="6.2" fill={`url(#${uid}-visor)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.1" />
            <g filter={`url(#${uid}-glow)`}>
              <circle cx="43" cy="37.2" r="3.2" fill="#5EEAD4" />
              <circle cx="57" cy="37.2" r="3.2" fill="#5EEAD4" />
            </g>
            <circle cx="42" cy="36.2" r="1.1" fill="#FFFFFF" />
            <circle cx="56" cy="36.2" r="1.1" fill="#FFFFFF" />
            <path d="M36 33.5 Q50 31.5 64 33.5" stroke={`url(#${uid}-glass-shine)`} strokeWidth="1.8" strokeLinecap="round" fill="none" />

            {/* Suspension Cables + 3D Shaded Pizza Box */}
            <line x1="36" y1="49" x2="36" y2="59" stroke={`url(#${uid}-chrome)`} strokeWidth="2.8" />
            <line x1="64" y1="49" x2="64" y2="59" stroke={`url(#${uid}-chrome)`} strokeWidth="2.8" />
            <rect x="27" y="58" width="46" height="16" rx="3.5" fill={`url(#${uid}-box)`} stroke="#B45309" strokeWidth="1" />
            <rect x="27" y="58" width="46" height="5" rx="2" fill="#FFFBEB" opacity="0.85" />
            <circle cx="50" cy="68" r="4.2" fill={`url(#${uid}-crimson)`} />

            {renderHat3D(hatId, uid, 50, 22, 0.62)}
          </g>
        </svg>
      );

    case 'holo_chef':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <linearGradient id={`${uid}-beam`} x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.62" />
              <stop offset="55%" stopColor="#A78BFA" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.02" />
            </linearGradient>
            <radialGradient id={`${uid}-holo`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#F5F3FF" />
              <stop offset="45%" stopColor="#A78BFA" />
              <stop offset="85%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#38BDF8" />
            </radialGradient>
          </defs>
          <ellipse cx="48" cy="89" rx="28" ry="5.5" fill={`url(#${uid}-ground)`} />
          {/* Brushed Chrome Hologram Emitter Pedestal */}
          <ellipse cx="48" cy="84" rx="26" ry="6.5" fill={`url(#${uid}-titanium)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.2" />
          <ellipse cx="48" cy="82.5" rx="16" ry="3.5" fill="#38BDF8" filter={`url(#${uid}-softglow)`} />

          {/* Volumetric Holographic Light Cone */}
          <polygon points="31,82 65,82 77,32 19,32" fill={`url(#${uid}-beam)`} />

          {/* Floating Luminous 3D Hologram Chef */}
          <g className="animate-holo-hover" style={{ transformOrigin: '48px 46px' }} filter={`url(#${uid}-drop)`}>
            {showCapeBackdrop && (
              <path d="M29 50 L67 50 L75 74 Q48 68 21 74 Z" fill={`url(#${uid}-crimson)`} opacity="0.9" />
            )}
            {!hatId && (
              <path d="M31 30 C25 16 42 10 48 18 C54 10 71 16 65 30 Z" fill="#EEF2FF" fillOpacity="0.92" stroke="#818CF8" strokeWidth="1" />
            )}
            <circle cx="48" cy="44" r="17.5" fill={`url(#${uid}-holo)`} stroke="#C4B5FD" strokeWidth="1.2" />
            <ellipse cx="42" cy="34" rx="8" ry="3.2" fill="#FFFFFF" opacity="0.45" />
            <g filter={`url(#${uid}-glow)`}>
              <circle cx="42" cy="43" r="3.4" fill="#FFFFFF" />
              <circle cx="54" cy="43" r="3.4" fill="#FFFFFF" />
            </g>
            {/* Holographic Master Mustache */}
            <path d="M38 51 Q43 47.5 48 51 Q53 47.5 58 51" stroke="#E0E7FF" strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* Orbiting Quantum Sparkles */}
            <circle cx="21" cy="35" r="3.2" fill="#FEF08A" filter={`url(#${uid}-softglow)`} />
            <circle cx="75" cy="42" r="2.8" fill="#38BDF8" filter={`url(#${uid}-softglow)`} />
            {renderHat3D(hatId, uid, 48, 26, 0.68)}
          </g>
        </svg>
      );

    case 'rocket_courier':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-rocket`} color="#EF4444" rimTint="#FDE047" />
            <CylinderGradient id={`${uid}-pack`} color="#991B1B" rimTint="#FCA5A5" />
          </defs>
          <g className="animate-holo-hover" style={{ transformOrigin: '48px 46px' }} filter={`url(#${uid}-drop)`}>
            {showCapeBackdrop && (
              <path d="M26 52 L70 52 L80 82 Q48 74 16 82 Z" fill={`url(#${uid}-gold)`} />
            )}
            {/* Volumetric Plasma Booster Flames */}
            <g className="animate-flame" style={{ transformOrigin: '48px 80px' }} filter={`url(#${uid}-softglow)`}>
              <path d="M26 76 L31 92 L36 76 Z" fill="#F97316" />
              <path d="M60 76 L65 92 L70 76 Z" fill="#F97316" />
              <path d="M28.5 76 L31 86 L33.5 76 Z" fill="#FEF08A" />
              <path d="M62.5 76 L65 86 L67.5 76 Z" fill="#FEF08A" />
            </g>

            {/* Twin Brushed-Titanium Jetpack Boosters */}
            <rect x="20" y="48" width="14" height="29" rx="6" fill={`url(#${uid}-pack)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.2" />
            <rect x="62" y="48" width="14" height="29" rx="6" fill={`url(#${uid}-pack)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.2" />

            {/* Sculpted Racing Torso */}
            <rect x="31" y="52" width="34" height="26" rx="9" fill={`url(#${uid}-rocket)`} stroke="#7F1D1D" strokeWidth="0.9" />
            <polygon points="48,57 55,71 41,71" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />

            {/* Aerodynamic Helmet Head */}
            <rect x="26" y="23" width="44" height="28" rx="13" fill={`url(#${uid}-rocket)`} stroke="#7F1D1D" strokeWidth="0.9" />
            <ellipse cx="42" cy="27" rx="13" ry="3" fill="#FFFFFF" opacity="0.5" />
            <rect x="32" y="29" width="32" height="15" rx="7" fill={`url(#${uid}-visor)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.2" />
            <g filter={`url(#${uid}-glow)`}>
              <circle cx="41.5" cy="36.5" r="3.6" fill="#38BDF8" />
              <circle cx="54.5" cy="36.5" r="3.6" fill="#38BDF8" />
            </g>
            <circle cx="40.5" cy="35.3" r="1.2" fill="#FFFFFF" />
            <circle cx="53.5" cy="35.3" r="1.2" fill="#FFFFFF" />
            <path d="M35 32 Q48 29.5 61 32" stroke={`url(#${uid}-glass-shine)`} strokeWidth="2" strokeLinecap="round" fill="none" />

            {renderHat3D(hatId, uid, 48, 21, 0.7)}
          </g>
        </svg>
      );

    case 'quantum_factory':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-qblue`} color="#2563EB" rimTint="#7DD3FC" />
          </defs>
          <ellipse cx="48" cy="90" rx="28" ry="5.5" fill={`url(#${uid}-ground)`} />
          <g filter={`url(#${uid}-drop)`}>
            {showCapeBackdrop && (
              <path d="M22 52 L74 52 L84 86 Q48 79 12 86 Z" fill={`url(#${uid}-crimson)`} />
            )}

            {/* Back Orbiting Quantum Energy Ring */}
            <ellipse cx="48" cy="48" rx="40" ry="13" transform="rotate(-18 48 48)" fill="none" stroke="#38BDF8" strokeWidth="3.2" opacity="0.85" filter={`url(#${uid}-softglow)`} />

            {/* Sculpted Sapphire Quantum Core Chassis */}
            <rect x="24" y="24" width="48" height="55" rx="14" fill={`url(#${uid}-qblue)`} stroke="#1E3A8A" strokeWidth="1" />
            <ellipse cx="41" cy="29" rx="14" ry="3.2" fill="#FFFFFF" opacity="0.45" />

            {/* Recessed Emerald OLED Optic Panel */}
            <rect x="31" y="32" width="34" height="16" rx="7" fill={`url(#${uid}-visor)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.2" />
            <g filter={`url(#${uid}-glow)`}>
              <circle cx="41" cy="40" r="3.8" fill="#34D399" />
              <circle cx="55" cy="40" r="3.8" fill="#34D399" />
            </g>
            <circle cx="39.8" cy="38.8" r="1.3" fill="#FFFFFF" />
            <circle cx="53.8" cy="38.8" r="1.3" fill="#FFFFFF" />

            {/* Glowing Holographic Pizza Containment Chamber */}
            <circle cx="48" cy="63" r="10.5" fill={`url(#${uid}-visor)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.6" />
            <circle cx="48" cy="63" r="6.8" fill={`url(#${uid}-gold)`} filter={`url(#${uid}-softglow)`} />
            <circle cx="46.2" cy="61.5" r="1.6" fill="#EF4444" />
            <circle cx="50.5" cy="64.5" r="1.6" fill="#EF4444" />

            {/* Orbiting Luminous Quantum Particles */}
            <circle cx="15" cy="59" r="4" fill="#FEF08A" filter={`url(#${uid}-softglow)`} />
            <circle cx="81" cy="37" r="4" fill="#F472B6" filter={`url(#${uid}-softglow)`} />

            {renderHat3D(hatId, uid, 48, 22, 0.7)}
          </g>
        </svg>
      );

    case 'galactic_mega_chef':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-imperial`} color="#F59E0B" rimTint="#FEF9C3" />
            <CylinderGradient id={`${uid}-armor`} color="#D97706" rimTint="#FDE047" />
          </defs>
          <circle cx="48" cy="48" r="42" fill="#FEF08A" opacity="0.16" />
          <ellipse cx="48" cy="91" rx="28" ry="5" fill={`url(#${uid}-ground)`} opacity="0.7" />
          <g className="animate-holo-hover" style={{ transformOrigin: '48px 48px' }} filter={`url(#${uid}-drop)`}>
            {showCapeBackdrop && (
              <path d="M22 52 L74 52 L86 86 Q48 77 10 86 Z" fill={`url(#${uid}-crimson)`} />
            )}

            {/* Golden Armored Shoulder Pauldrons */}
            <ellipse cx="22" cy="63" rx="8" ry="10" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.9" />
            <ellipse cx="74" cy="63" rx="8" ry="10" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.9" />

            {/* Imperial Armored Torso */}
            <rect x="27" y="57" width="42" height="29" rx="11" fill={`url(#${uid}-armor)`} stroke="#78350F" strokeWidth="1" />
            <polygon
              points="48,61 51.5,68 59,69 53.5,74 54.8,81.5 48,77.8 41.2,81.5 42.5,74 37,69 44.5,68"
              fill="#FEF08A"
              filter={`url(#${uid}-softglow)`}
            />

            <ellipse cx="48" cy="58" rx="17" ry="3.5" fill={`url(#${uid}-ao)`} />

            {/* Royal Galactic Crown if no custom hat */}
            {!hatId && (
              <polygon
                points="28,29 33,12 41,22 48,8 55,22 63,12 68,29"
                fill={`url(#${uid}-gold)`}
                stroke="#92400E"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
            )}

            {/* Beveled Golden Mecha Head */}
            <rect x="25" y="27" width="46" height="30" rx="14" fill={`url(#${uid}-imperial)`} stroke="#78350F" strokeWidth="1" />
            <ellipse cx="42" cy="31" rx="14" ry="3.2" fill="#FFFFFF" opacity="0.55" />
            <rect x="31" y="34" width="34" height="15" rx="7" fill={`url(#${uid}-visor)`} stroke={`url(#${uid}-gold)`} strokeWidth="1.3" />
            <g filter={`url(#${uid}-glow)`}>
              <circle cx="41" cy="41.5" r="3.8" fill="#FEF08A" />
              <circle cx="55" cy="41.5" r="3.8" fill="#FEF08A" />
            </g>
            <circle cx="39.8" cy="40.3" r="1.3" fill="#FFFFFF" />
            <circle cx="53.8" cy="40.3" r="1.3" fill="#FFFFFF" />
            <path d="M34 36.8 Q48 34.2 62 36.8" stroke={`url(#${uid}-glass-shine)`} strokeWidth="2.1" strokeLinecap="round" fill="none" />

            {renderHat3D(hatId, uid, 48, 25, 0.72)}
          </g>
        </svg>
      );

    // ==================== 20 WORLD-EXCLUSIVE 3D ROBOTS (BURGER, SUSHI, ICE CREAM, BAKERY) ====================
    default: {
      const worldStyleMap: Record<
        string,
        {
          head: string;
          body: string;
          rim: string;
          eye: string;
          badge: string;
          prop:
            | 'spatula'
            | 'fries'
            | 'grill'
            | 'shake'
            | 'crown'
            | 'rice'
            | 'katana'
            | 'conveyor'
            | 'salmon'
            | 'dragon'
            | 'scoop'
            | 'waffle'
            | 'snow'
            | 'drone'
            | 'wand'
            | 'glaze'
            | 'pipe'
            | 'oven'
            | 'confetti'
            | 'royal';
        }
      > = {
        // Burger
        patty_flipper: { head: '#FB923C', body: '#EA580C', rim: '#FEF08A', eye: '#FEF08A', badge: '#FDE047', prop: 'spatula' },
        fries_bot: { head: '#FACC15', body: '#DC2626', rim: '#FEF9C3', eye: '#38BDF8', badge: '#FEF08A', prop: 'fries' },
        laser_grill: { head: '#EF4444', body: '#991B1B', rim: '#FDE047', eye: '#FDE047', badge: '#FB923C', prop: 'grill' },
        shake_mixer: { head: '#F472B6', body: '#DB2777', rim: '#FCE7F3', eye: '#FFFFFF', badge: '#FBCFE8', prop: 'shake' },
        mega_burger_bot: { head: '#F59E0B', body: '#B45309', rim: '#FEF08A', eye: '#4ADE80', badge: '#FDE047', prop: 'crown' },
        // Sushi
        rice_bot: { head: '#F8FAFC', body: '#0D9488', rim: '#CCFBF1', eye: '#38BDF8', badge: '#99F6E4', prop: 'rice' },
        ninja_slicer: { head: '#312E81', body: '#1E1B4B', rim: '#38BDF8', eye: '#F43F5E', badge: '#38BDF8', prop: 'katana' },
        conveyor_turbo: { head: '#0EA5E9', body: '#0369A1', rim: '#BAE6FD', eye: '#FEF08A', badge: '#34D399', prop: 'conveyor' },
        salmon_chef: { head: '#FB923C', body: '#EA580C', rim: '#FED7AA', eye: '#FFFFFF', badge: '#FDBA74', prop: 'salmon' },
        dragon_sushi_master: { head: '#9333EA', body: '#581C87', rim: '#38BDF8', eye: '#34D399', badge: '#FACC15', prop: 'dragon' },
        // Ice Cream
        scoop_bot: { head: '#38BDF8', body: '#0284C7', rim: '#E0F2FE', eye: '#FFFFFF', badge: '#F9A8D4', prop: 'scoop' },
        waffle_bot: { head: '#FBBF24', body: '#D97706', rim: '#FEF3C7', eye: '#FEF08A', badge: '#FDE68A', prop: 'waffle' },
        rainbow_freezer: { head: '#F472B6', body: '#A855F7', rim: '#E0F2FE', eye: '#FEF08A', badge: '#38BDF8', prop: 'snow' },
        sprinkle_drone: { head: '#A78BFA', body: '#7C3AED', rim: '#FBCFE8', eye: '#5EEAD4', badge: '#F472B6', prop: 'drone' },
        frost_wizard_bot: { head: '#7DD3FC', body: '#0369A1', rim: '#FFFFFF', eye: '#FDE047', badge: '#E0F2FE', prop: 'wand' },
        // Bakery
        frosting_bot: { head: '#F9A8D4', body: '#DB2777', rim: '#FFF1F2', eye: '#FFFFFF', badge: '#FEF08A', prop: 'glaze' },
        piping_bot: { head: '#C084FC', body: '#9333EA', rim: '#F5D0FE', eye: '#FEF08A', badge: '#FBCFE8', prop: 'pipe' },
        cupcake_oven: { head: '#FB923C', body: '#EA580C', rim: '#FEF08A', eye: '#FEF08A', badge: '#FDE047', prop: 'oven' },
        confetti_baker: { head: '#2DD4BF', body: '#0D9488', rim: '#CCFBF1', eye: '#FFFFFF', badge: '#F472B6', prop: 'confetti' },
        royal_patissier_bot: { head: '#FACC15', body: '#CA8A04', rim: '#FEF9C3', eye: '#FFFFFF', badge: '#F472B6', prop: 'royal' },
      };

      const cfg = worldStyleMap[id] || worldStyleMap.patty_flipper;
      const isFloating =
        cfg.prop === 'drone' || cfg.prop === 'wand' || cfg.prop === 'royal' || cfg.prop === 'dragon';

      return (
        <svg width={size} height={size} viewBox="0 0 96 96" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-head`} color={cfg.head} rimTint={cfg.rim} />
            <CylinderGradient id={`${uid}-body`} color={cfg.body} rimTint={cfg.rim} />
            <VolumetricGradient id={`${uid}-badge`} color={cfg.badge} rimTint="#FFFFFF" />
          </defs>

          <ellipse cx="48" cy="90" rx={isFloating ? 20 : 25} ry="5.2" fill={`url(#${uid}-ground)`} opacity={isFloating ? 0.65 : 1} />

          <g
            className={isFloating ? 'animate-holo-hover' : ''}
            style={{ transformOrigin: '48px 48px' }}
            filter={`url(#${uid}-drop)`}
          >
            {showCapeBackdrop && (
              <path d="M25 54 L71 54 L83 87 Q48 79 13 87 Z" fill={`url(#${uid}-crimson)`} />
            )}

            {/* Luminous Dragon / Royal Energy Wings for Elite World Boss Robots */}
            {cfg.prop === 'dragon' && (
              <g opacity="0.9">
                <path d="M30 62 L6 38 L14 70 L28 70 Z" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.9" />
                <path d="M66 62 L90 38 L82 70 L68 70 Z" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.9" />
              </g>
            )}
            {(cfg.prop === 'crown' || cfg.prop === 'royal' || cfg.prop === 'wand') && (
              <g>
                <ellipse cx="24" cy="61" rx="7.5" ry="9" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />
                <ellipse cx="72" cy="61" rx="7.5" ry="9" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />
              </g>
            )}

            {/* Left Articulated Chrome Arm */}
            <circle cx="28" cy="63" r="4.8" fill={`url(#${uid}-chrome)`} />
            <path d="M26 64 L16 73" stroke={`url(#${uid}-chrome)`} strokeWidth="5.2" strokeLinecap="round" />
            <circle cx="15" cy="74" r="4.5" fill={`url(#${uid}-badge)`} stroke="#334155" strokeWidth="0.7" />

            {/* Sculpted 3D Cylindrical Robot Torso */}
            <rect x="29" y="57" width="38" height="28" rx="11" fill={`url(#${uid}-body)`} stroke="#0F172A" strokeOpacity="0.45" strokeWidth="0.9" />
            {/* Chest Reactor / Emblem */}
            <circle cx="48" cy="71" r="8.2" fill={`url(#${uid}-titanium)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.2" />
            <circle cx="48" cy="71" r="5.5" fill={`url(#${uid}-badge)`} />
            <ellipse cx="46.2" cy="69" rx="2" ry="1.1" fill="#FFFFFF" opacity="0.75" />

            {/* Animated Articulated 3D Prop Arm */}
            <g className="animate-sauce-swirl" style={{ transformOrigin: '68px 63px' }}>
              <circle cx="68" cy="63" r="4.8" fill={`url(#${uid}-chrome)`} />
              <path d="M69 62 L81 49" stroke={`url(#${uid}-chrome)`} strokeWidth="5.2" strokeLinecap="round" />

              {(cfg.prop === 'spatula' || cfg.prop === 'grill') && (
                <g>
                  <rect x="76" y="38" width="13" height="12" rx="2.5" fill={`url(#${uid}-chrome)`} stroke="#334155" strokeWidth="0.8" />
                  <ellipse cx="82.5" cy="44" rx="4.5" ry="2.2" fill="#7C2D12" />
                </g>
              )}
              {cfg.prop === 'katana' && (
                <path d="M79 50 L91 24" stroke={`url(#${uid}-chrome)`} strokeWidth="4" strokeLinecap="round" />
              )}
              {(cfg.prop === 'scoop' || cfg.prop === 'snow' || cfg.prop === 'wand') && (
                <g>
                  <circle cx="83" cy="45" r="7" fill="#F472B6" stroke="#FFFFFF" strokeWidth="0.9" />
                  <ellipse cx="80.8" cy="42.5" rx="2.4" ry="1.3" fill="#FFFFFF" opacity="0.75" />
                </g>
              )}
              {(cfg.prop === 'pipe' || cfg.prop === 'confetti' || cfg.prop === 'glaze' || cfg.prop === 'royal') && (
                <polygon points="77,50 90,37 86,54" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />
              )}
              {(cfg.prop === 'shake' ||
                cfg.prop === 'rice' ||
                cfg.prop === 'salmon' ||
                cfg.prop === 'waffle' ||
                cfg.prop === 'oven' ||
                cfg.prop === 'conveyor' ||
                cfg.prop === 'fries' ||
                cfg.prop === 'crown' ||
                cfg.prop === 'dragon' ||
                cfg.prop === 'drone') && (
                <circle cx="83" cy="47" r="5.5" fill={`url(#${uid}-badge)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.2" />
              )}
            </g>

            {/* Titanium Neck + AO */}
            <rect x="42" y="52" width="12" height="6" rx="2.5" fill={`url(#${uid}-titanium)`} />
            <ellipse cx="48" cy="58" rx="16" ry="3.5" fill={`url(#${uid}-ao)`} />

            {/* Bespoke 3D Head Crests (when no custom hat equipped) */}
            {!hatId && cfg.prop === 'fries' && (
              <g>
                <rect x="34" y="13" width="6.5" height="17" rx="2.5" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.7" />
                <rect x="44.5" y="9" width="6.5" height="21" rx="2.5" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.7" />
                <rect x="55" y="14" width="6.5" height="16" rx="2.5" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.7" />
              </g>
            )}
            {!hatId && cfg.prop === 'drone' && (
              <g>
                <ellipse cx="26" cy="20" rx="14" ry="3.5" fill="#BAE6FD" opacity="0.8" />
                <ellipse cx="70" cy="20" rx="14" ry="3.5" fill="#BAE6FD" opacity="0.8" />
                <path d="M26 20 L34 30 M70 20 L62 30" stroke={`url(#${uid}-chrome)`} strokeWidth="3.5" />
              </g>
            )}
            {!hatId && (cfg.prop === 'crown' || cfg.prop === 'royal') && (
              <polygon points="31,29 35,14 42,22 48,10 54,22 61,14 65,29" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="1" strokeLinejoin="round" />
            )}
            {!hatId && cfg.prop === 'dragon' && (
              <g>
                <path d="M31 29 Q24 16 25 11 Q34 16 39 25 Z" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />
                <path d="M65 29 Q72 16 71 11 Q62 16 57 25 Z" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />
              </g>
            )}
            {!hatId &&
              cfg.prop !== 'fries' &&
              cfg.prop !== 'drone' &&
              cfg.prop !== 'crown' &&
              cfg.prop !== 'royal' &&
              cfg.prop !== 'dragon' && (
                <g>
                  <rect x="46.5" y="18" width="3" height="11" rx="1.5" fill={`url(#${uid}-chrome)`} />
                  <circle cx="48" cy="17" r="4.8" fill={`url(#${uid}-badge)`} filter={`url(#${uid}-softglow)`} />
                  <circle cx="46.6" cy="15.6" r="1.4" fill="#FFFFFF" opacity="0.85" />
                </g>
              )}

            {/* Side Audio Pods */}
            <rect x="20" y="36" width="6.5" height="12" rx="3.2" fill={`url(#${uid}-chrome)`} />
            <rect x="69.5" y="36" width="6.5" height="12" rx="3.2" fill={`url(#${uid}-chrome)`} />

            {/* Sculpted 3D Metallic/Ceramic Robot Head */}
            <rect x="25" y="27" width="46" height="28" rx="13" fill={`url(#${uid}-head)`} stroke="#0F172A" strokeOpacity="0.45" strokeWidth="0.9" />
            {cfg.prop === 'katana' && <rect x="25" y="30" width="46" height="5.5" fill={`url(#${uid}-crimson)`} />}
            {cfg.prop === 'glaze' && (
              <path d="M26 33 Q34 40 42 33 Q50 40 58 33 Q65 38 70 33 L70 28 L26 28 Z" fill="#EC4899" opacity="0.65" />
            )}
            <ellipse cx="42" cy="31" rx="14" ry="3" fill="#FFFFFF" opacity="0.48" />

            {/* Recessed Obsidian Curved Glass Visor */}
            <rect x="31" y="33.5" width="34" height="15" rx="7" fill={`url(#${uid}-visor)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.2" />
            <g filter={`url(#${uid}-glow)`}>
              <circle cx="41" cy="41" r="3.6" fill={cfg.eye} />
              <circle cx="55" cy="41" r="3.6" fill={cfg.eye} />
            </g>
            <circle cx="39.8" cy="39.8" r="1.3" fill="#FFFFFF" />
            <circle cx="53.8" cy="39.8" r="1.3" fill="#FFFFFF" />
            <path d="M34 36.3 Q48 33.8 62 36.3" stroke={`url(#${uid}-glass-shine)`} strokeWidth="2" strokeLinecap="round" fill="none" />

            {renderHat3D(hatId, uid, 48, 25, 0.7)}
          </g>
        </svg>
      );
    }
  }
};

/**
 * Upgraded 3D shaded Decor Icons (Neon Sign, Slushie Machine, Red Carpet, Disco Ball).
 */
export const DecorIcon3D: React.FC<{ id: DecorId; size?: number; className?: string }> = ({
  id,
  size = 48,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <StudioSharedDefs uid={uid} />
        <VolumetricGradient id={`${uid}-disco`} color="#CBD5E1" rimTint="#38BDF8" />
      </defs>
      <g filter={`url(#${uid}-drop)`}>
        {id === 'neon_sign' && (
          <>
            <rect x="5" y="15" width="54" height="34" rx="9" fill={`url(#${uid}-visor)`} stroke="#F43F5E" strokeWidth="2.8" />
            <text
              x="32"
              y="37"
              textAnchor="middle"
              fontSize="14"
              fontWeight="900"
              fill="#FDE047"
              fontFamily="Rubik, sans-serif"
              filter={`url(#${uid}-softglow)`}
            >
              PIZZA
            </text>
          </>
        )}
        {id === 'slushie_machine' && (
          <>
            <rect x="13" y="11" width="17" height="25" rx="5" fill="#38BDF8" stroke={`url(#${uid}-chrome)`} strokeWidth="1.6" />
            <rect x="16" y="14" width="4" height="18" rx="2" fill="#FFFFFF" opacity="0.45" />
            <rect x="34" y="11" width="17" height="25" rx="5" fill="#FB7185" stroke={`url(#${uid}-chrome)`} strokeWidth="1.6" />
            <rect x="37" y="14" width="4" height="18" rx="2" fill="#FFFFFF" opacity="0.45" />
            <rect x="9" y="35" width="46" height="20" rx="5" fill={`url(#${uid}-chrome)`} stroke="#475569" strokeWidth="1" />
            <rect x="18" y="42" width="7" height="9" rx="2" fill="#0284C7" />
            <rect x="39" y="42" width="7" height="9" rx="2" fill="#E11D48" />
          </>
        )}
        {id === 'red_carpet' && (
          <>
            <polygon points="18,11 46,11 57,55 7,55" fill={`url(#${uid}-crimson)`} stroke="#7F1D1D" strokeWidth="1" />
            <polygon points="22,14 42,14 51,52 13,52" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="2.2" />
            <polygon points="32,24 34.4,30 41,30 35.6,34 37.8,40.5 32,36.5 26.2,40.5 28.4,34 23,30 29.6,30" fill={`url(#${uid}-gold)`} />
          </>
        )}
        {id === 'disco_ball' && (
          <>
            <line x1="32" y1="3" x2="32" y2="16" stroke={`url(#${uid}-chrome)`} strokeWidth="3" />
            <circle cx="32" cy="36" r="20" fill={`url(#${uid}-disco)`} stroke="#475569" strokeWidth="0.9" />
            <rect x="21" y="24" width="7" height="7" rx="1" fill="#38BDF8" opacity="0.9" />
            <rect x="34" y="23" width="7" height="7" rx="1" fill="#F472B6" opacity="0.9" />
            <rect x="26" y="35" width="7" height="7" rx="1" fill="#FACC15" opacity="0.9" />
            <rect x="37" y="36" width="7" height="7" rx="1" fill="#A78BFA" opacity="0.9" />
            <ellipse cx="25" cy="24" rx="7" ry="3.5" fill="#FFFFFF" opacity="0.65" />
            <circle cx="13" cy="20" r="3" fill="#FEF08A" filter={`url(#${uid}-softglow)`} />
            <circle cx="53" cy="24" r="2.5" fill="#38BDF8" filter={`url(#${uid}-softglow)`} />
          </>
        )}
      </g>
    </svg>
  );
};
