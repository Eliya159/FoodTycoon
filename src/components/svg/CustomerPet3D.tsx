import React, { useId } from 'react';
import { CustomerTypeId, PetId, VipTypeId } from '../../game/types';
import { CylinderGradient, StudioSharedDefs, VolumetricGradient } from './Character3DDefs';

/**
 * Pixar-grade 3D sculpted robotic pets with ceramic/metallic shading,
 * articulated joints, glowing OLED visors, specular highlights, and contact shadows.
 */
export const PetSprite3D: React.FC<{ id: PetId; size?: number; className?: string }> = ({
  id,
  size = 64,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');

  switch (id) {
    case 'robo_puppy':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-copper`} color="#F97316" rimTint="#FEF08A" />
            <VolumetricGradient id={`${uid}-peach`} color="#FDBA74" rimTint="#FFFBEB" />
            <CylinderGradient id={`${uid}-ear`} color="#C2410C" rimTint="#FED7AA" />
            <CylinderGradient id={`${uid}-leg`} color="#EA580C" rimTint="#FDE68A" />
          </defs>

          {/* Soft 3D Ground Contact Shadow */}
          <ellipse cx="48" cy="86" rx="28" ry="6.5" fill={`url(#${uid}-ground)`} />

          <g filter={`url(#${uid}-drop)`}>
            {/* Wagging Segmented Metal Tail */}
            <g className="animate-sauce-swirl" style={{ transformOrigin: '67px 61px' }}>
              <path
                d="M67 61 Q81 48 77 37"
                stroke={`url(#${uid}-chrome)`}
                strokeWidth="6.5"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="77" cy="36" r="4.5" fill={`url(#${uid}-copper)`} />
              <ellipse cx="75.5" cy="34.5" rx="1.6" ry="1.1" fill="#FFFFFF" opacity="0.7" />
            </g>

            {/* Back Legs (recessed darker depth) */}
            <rect x="38" y="69" width="9" height="15" rx="4.5" fill="#9A3412" />
            <rect x="57" y="69" width="9" height="15" rx="4.5" fill="#9A3412" />

            {/* Sculpted 3D Ceramic Torso */}
            <rect
              x="27"
              y="49"
              width="44"
              height="26"
              rx="13"
              fill={`url(#${uid}-copper)`}
              stroke="#7C2D12"
              strokeWidth="0.9"
            />
            {/* Glossy top-back ceramic highlight */}
            <ellipse cx="52" cy="53" rx="14" ry="3.5" fill="#FFFFFF" opacity="0.34" />
            {/* Metallic chest plate */}
            <ellipse cx="36" cy="63" rx="9" ry="7.5" fill={`url(#${uid}-ceramic)`} opacity="0.92" />

            {/* Front Articulated Legs + Rubber Paw Pads */}
            <g>
              <circle cx="34" cy="68" r="4.5" fill={`url(#${uid}-titanium)`} />
              <rect x="29.5" y="68" width="9.5" height="16" rx="4.5" fill={`url(#${uid}-leg)`} stroke="#7C2D12" strokeWidth="0.7" />
              <ellipse cx="34" cy="83.5" rx="6" ry="3.2" fill={`url(#${uid}-titanium)`} />

              <circle cx="62" cy="68" r="4.5" fill={`url(#${uid}-titanium)`} />
              <rect x="57.5" y="68" width="9.5" height="16" rx="4.5" fill={`url(#${uid}-leg)`} stroke="#7C2D12" strokeWidth="0.7" />
              <ellipse cx="62" cy="83.5" rx="6" ry="3.2" fill={`url(#${uid}-titanium)`} />
            </g>

            {/* Red Collar + 3D Gold Medallion */}
            <path d="M27 51 Q39 58 51 50" stroke={`url(#${uid}-crimson)`} strokeWidth="6" strokeLinecap="round" fill="none" />
            <circle cx="38" cy="57.5" r="5.2" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />
            <ellipse cx="36.5" cy="55.8" rx="1.8" ry="1" fill="#FFFFFF" opacity="0.75" />

            {/* Ambient occlusion under head */}
            <ellipse cx="39" cy="50" rx="15" ry="4" fill={`url(#${uid}-ao)`} />

            {/* Hinged 3D Floppy Robot Ears */}
            <g>
              <circle cx="19" cy="31" r="4" fill={`url(#${uid}-chrome)`} />
              <ellipse
                cx="16"
                cy="39"
                rx="6.8"
                ry="13"
                fill={`url(#${uid}-ear)`}
                stroke="#7C2D12"
                strokeWidth="0.8"
                transform="rotate(14 16 39)"
              />
              <ellipse cx="14.5" cy="34" rx="2" ry="5.5" fill="#FFFFFF" opacity="0.25" transform="rotate(14 14.5 34)" />

              <circle cx="59" cy="31" r="4" fill={`url(#${uid}-chrome)`} />
              <ellipse
                cx="62"
                cy="39"
                rx="6.8"
                ry="13"
                fill={`url(#${uid}-ear)`}
                stroke="#7C2D12"
                strokeWidth="0.8"
                transform="rotate(-14 62 39)"
              />
              <ellipse cx="60.5" cy="34" rx="2" ry="5.5" fill="#FFFFFF" opacity="0.25" transform="rotate(-14 60.5 34)" />
            </g>

            {/* Glowing Antenna */}
            <rect x="37.5" y="12" width="3.2" height="10" rx="1.5" fill={`url(#${uid}-chrome)`} />
            <circle cx="39" cy="11" r="4.2" fill="#38BDF8" filter={`url(#${uid}-softglow)`} />
            <circle cx="37.7" cy="9.7" r="1.4" fill="#FFFFFF" opacity="0.9" />

            {/* Sculpted 3D Rounded Head */}
            <rect
              x="20"
              y="20"
              width="38"
              height="32"
              rx="14"
              fill={`url(#${uid}-peach)`}
              stroke="#9A3412"
              strokeWidth="0.9"
            />
            {/* Forehead glossy specular highlight */}
            <ellipse cx="34" cy="24" rx="11" ry="3.2" fill="#FFFFFF" opacity="0.52" />

            {/* Recessed Obsidian Glass OLED Visor */}
            <rect
              x="24.5"
              y="26.5"
              width="29"
              height="15"
              rx="7.5"
              fill={`url(#${uid}-visor)`}
              stroke={`url(#${uid}-chrome)`}
              strokeWidth="1.2"
            />
            {/* Glowing Cyan 3D Puppy Eyes */}
            <g filter={`url(#${uid}-glow)`}>
              <circle cx="33" cy="34" r="3.8" fill="#38BDF8" />
              <circle cx="45" cy="34" r="3.8" fill="#38BDF8" />
            </g>
            <circle cx="33" cy="34" r="2.2" fill="#E0F2FE" />
            <circle cx="45" cy="34" r="2.2" fill="#E0F2FE" />
            <circle cx="31.8" cy="32.6" r="1.2" fill="#FFFFFF" />
            <circle cx="43.8" cy="32.6" r="1.2" fill="#FFFFFF" />
            {/* Curved glass reflection arc */}
            <path d="M27.5 29.2 Q39 27 50.5 29.2" stroke={`url(#${uid}-glass-shine)`} strokeWidth="2.2" strokeLinecap="round" fill="none" />

            {/* Sculpted 3D Muzzle, Glossy Nose & Happy Silicone Tongue */}
            <ellipse cx="39" cy="46.2" rx="10" ry="5.2" fill="#FFF7ED" opacity="0.9" />
            <ellipse cx="39" cy="44" rx="4.2" ry="2.7" fill={`url(#${uid}-titanium)`} />
            <ellipse cx="37.8" cy="43.2" rx="1.4" ry="0.7" fill="#FFFFFF" opacity="0.75" />
            <path d="M36 46.8 Q39 53.5 42 46.8 Z" fill="#FB7185" stroke="#BE123C" strokeWidth="0.6" />
            <ellipse cx="38.5" cy="48.8" rx="1.2" ry="0.6" fill="#FFE4E6" opacity="0.7" />
          </g>
        </svg>
      );

    case 'robo_cat':
      return (
        <svg width={size} height={size} viewBox="0 0 96 96" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-lav`} color="#A78BFA" rimTint="#FCE7F3" />
            <VolumetricGradient id={`${uid}-lavHead`} color="#C4B5FD" rimTint="#F0F9FF" />
            <CylinderGradient id={`${uid}-purple`} color="#7C3AED" rimTint="#E9D5FF" />
          </defs>

          <ellipse cx="48" cy="86" rx="25" ry="6" fill={`url(#${uid}-ground)`} />

          <g filter={`url(#${uid}-drop)`}>
            {/* Sleek Articulated Swishing Tail */}
            <path
              d="M64 68 Q83 60 79 38"
              stroke={`url(#${uid}-purple)`}
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
              className="animate-sauce-swirl"
              style={{ transformOrigin: '64px 68px' }}
            />
            <circle cx="79" cy="37" r="4" fill="#F472B6" filter={`url(#${uid}-softglow)`} />

            {/* Sculpted Pearlescent Cat Body */}
            <path
              d="M31 55 C31 48 65 48 65 55 L63 77 C63 83 33 83 33 77 Z"
              fill={`url(#${uid}-lav)`}
              stroke="#4C1D95"
              strokeWidth="0.9"
            />
            {/* Pearl chest oval */}
            <ellipse cx="48" cy="67" rx="10" ry="10.5" fill={`url(#${uid}-ceramic)`} opacity="0.95" />
            {/* Metallic Collar & 3D Gold Bell */}
            <path d="M34 53 Q48 59 62 53" stroke="#EC4899" strokeWidth="4.2" strokeLinecap="round" fill="none" />
            <circle cx="48" cy="58.5" r="4.8" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.7" />
            <circle cx="46.8" cy="57" r="1.4" fill="#FFFFFF" opacity="0.8" />

            {/* Rounded Sculpted Paws */}
            <ellipse cx="38" cy="82" rx="7.2" ry="4.5" fill={`url(#${uid}-ceramic)`} stroke="#5B21B6" strokeWidth="0.7" />
            <ellipse cx="58" cy="82" rx="7.2" ry="4.5" fill={`url(#${uid}-ceramic)`} stroke="#5B21B6" strokeWidth="0.7" />

            {/* AO under chin */}
            <ellipse cx="48" cy="54" rx="14" ry="3.5" fill={`url(#${uid}-ao)`} />

            {/* Sculpted 3D Cyber Cat Ears with Glowing Pink Inner LEDs */}
            <polygon points="26,35 28,12 42,24" fill={`url(#${uid}-purple)`} stroke="#4C1D95" strokeWidth="0.9" strokeLinejoin="round" />
            <polygon points="30,31 31,18 39,25" fill="#F472B6" opacity="0.88" />
            <polygon points="70,35 68,12 54,24" fill={`url(#${uid}-purple)`} stroke="#4C1D95" strokeWidth="0.9" strokeLinejoin="round" />
            <polygon points="66,31 65,18 57,25" fill="#F472B6" opacity="0.88" />

            {/* 3D Spherical Pearlescent Head */}
            <ellipse cx="48" cy="38" rx="22" ry="19.5" fill={`url(#${uid}-lavHead)`} stroke="#4C1D95" strokeWidth="0.9" />
            <ellipse cx="41" cy="24.5" rx="11" ry="4" fill="#FFFFFF" opacity="0.52" />

            {/* Glossy Obsidian Curved Visor */}
            <rect
              x="31"
              y="30"
              width="34"
              height="15"
              rx="7.5"
              fill={`url(#${uid}-visor)`}
              stroke={`url(#${uid}-chrome)`}
              strokeWidth="1.2"
            />
            {/* Happy Golden Crescent OLED Eyes */}
            <g filter={`url(#${uid}-glow)`}>
              <path d="M36.5 38.5 Q40 33 43.5 38.5" stroke="#FDE047" strokeWidth="3.2" fill="none" strokeLinecap="round" />
              <path d="M52.5 38.5 Q56 33 59.5 38.5" stroke="#FDE047" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            </g>
            <path d="M34 32.8 Q48 30.2 62 32.8" stroke={`url(#${uid}-glass-shine)`} strokeWidth="2" strokeLinecap="round" fill="none" />

            {/* Sculpted Rose-Gold Nose + Laser Whiskers */}
            <polygon points="45.5,47 50.5,47 48,50" fill="#F472B6" />
            <path d="M44 51.5 Q48 54 52 51.5" stroke="#4C1D95" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            <g stroke="#E9D5FF" strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
              <line x1="20" y1="42" x2="29" y2="43.5" />
              <line x1="21" y1="47" x2="29" y2="46.5" />
              <line x1="76" y1="42" x2="67" y2="43.5" />
              <line x1="75" y1="47" x2="67" y2="46.5" />
            </g>
          </g>
        </svg>
      );

    case 'dragon_bot':
      return (
        <svg width={size} height={size} viewBox="0 0 100 96" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-ruby`} color="#EF4444" rimTint="#FDE047" />
            <VolumetricGradient id={`${uid}-deepRuby`} color="#B91C1C" rimTint="#FB923C" />
            <linearGradient id={`${uid}-wing`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#EA580C" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Soft hover shadow */}
          <ellipse cx="50" cy="88" rx="22" ry="5" fill={`url(#${uid}-ground)`} opacity="0.7" />

          <g className="animate-holo-hover" style={{ transformOrigin: '50px 46px' }} filter={`url(#${uid}-drop)`}>
            {/* Translucent Luminous Mechanical Wings */}
            <path d="M33 49 L9 24 L15 56 L30 58 Z" fill={`url(#${uid}-wing)`} stroke="#92400E" strokeWidth="1.1" strokeLinejoin="round" />
            <path d="M32 49 L14 34 M31 53 L16 46" stroke="#FEF9C3" strokeWidth="1.3" opacity="0.7" />

            <path d="M67 49 L91 24 L85 56 L70 58 Z" fill={`url(#${uid}-wing)`} stroke="#92400E" strokeWidth="1.1" strokeLinejoin="round" />
            <path d="M68 49 L86 34 M69 53 L84 46" stroke="#FEF9C3" strokeWidth="1.3" opacity="0.7" />

            {/* Armored 3D Dragon Body */}
            <ellipse cx="50" cy="60" rx="19" ry="18" fill={`url(#${uid}-ruby)`} stroke="#7F1D1D" strokeWidth="0.9" />
            {/* Segmented Golden Belly Plates */}
            <ellipse cx="50" cy="63" rx="11" ry="12.5" fill={`url(#${uid}-gold)`} />
            <path d="M41 58 Q50 61 59 58 M40 64 Q50 67 60 64 M42 70 Q50 73 58 70" stroke="#92400E" strokeWidth="1.2" fill="none" opacity="0.55" />

            {/* Chubby Armored Claws */}
            <ellipse cx="38" cy="76" rx="5.5" ry="4" fill={`url(#${uid}-deepRuby)`} />
            <ellipse cx="62" cy="76" rx="5.5" ry="4" fill={`url(#${uid}-deepRuby)`} />

            {/* AO under dragon jaw */}
            <ellipse cx="50" cy="46" rx="15" ry="3.8" fill={`url(#${uid}-ao)`} />

            {/* Curved 3D Metallic Gold Horns */}
            <path d="M36 25 Q28 14 27 8 Q36 14 42 22 Z" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />
            <path d="M64 25 Q72 14 73 8 Q64 14 58 22 Z" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.8" />

            {/* Sculpted Dragon Mecha Head */}
            <rect x="30" y="20" width="40" height="27" rx="13" fill={`url(#${uid}-ruby)`} stroke="#7F1D1D" strokeWidth="0.9" />
            <ellipse cx="44" cy="24.5" rx="12" ry="3.2" fill="#FFFFFF" opacity="0.45" />

            {/* Armored Obsidian Visor + Glowing Fiery Eyes */}
            <rect x="35" y="26.5" width="30" height="12.5" rx="6" fill={`url(#${uid}-visor)`} stroke={`url(#${uid}-gold)`} strokeWidth="1.2" />
            <g filter={`url(#${uid}-glow)`}>
              <ellipse cx="43" cy="32.8" rx="3.8" ry="3" fill="#FDE047" />
              <ellipse cx="57" cy="32.8" rx="3.8" ry="3" fill="#FDE047" />
            </g>
            <circle cx="42" cy="31.8" r="1.2" fill="#FFFFFF" />
            <circle cx="56" cy="31.8" r="1.2" fill="#FFFFFF" />
            <path d="M38 28.8 Q50 26.8 62 28.8" stroke={`url(#${uid}-glass-shine)`} strokeWidth="1.8" strokeLinecap="round" fill="none" />

            {/* Glowing Volumetric Flame Puff */}
            <g className="animate-flame" style={{ transformOrigin: '50px 45px' }} filter={`url(#${uid}-softglow)`}>
              <path d="M44 45 Q50 37 56 45 Q53 53 50 51 Q47 53 44 45 Z" fill="#F97316" />
              <path d="M47 45 Q50 40 53 45 Q50 49 47 45 Z" fill="#FEF08A" />
            </g>
          </g>
        </svg>
      );
  }
};

/**
 * Pixar/Blender-quality 3D sculpted Customers & VIPs with volumetric skin/fur/metal,
 * glossy catchlight eyes, realistic clothing folds, ambient occlusion, and ground shadows.
 */
export const CustomerSprite3D: React.FC<{
  type: CustomerTypeId | VipTypeId;
  size?: number;
  className?: string;
}> = ({ type, size = 96, className = '' }) => {
  const uid = useId().replace(/:/g, '');

  switch (type) {
    case 'mini_robot':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-blue`} color="#38BDF8" rimTint="#E0F2FE" />
            <CylinderGradient id={`${uid}-torso`} color="#64748B" rimTint="#BAE6FD" />
          </defs>

          <ellipse cx="50" cy="92" rx="28" ry="6" fill={`url(#${uid}-ground)`} />

          <g filter={`url(#${uid}-drop)`}>
            {/* Articulated 3D Floating Arms */}
            <g>
              <circle cx="24" cy="67" r="5" fill={`url(#${uid}-chrome)`} />
              <ellipse cx="19" cy="74" rx="5.5" ry="9" fill={`url(#${uid}-ceramic)`} stroke="#64748B" strokeWidth="0.7" transform="rotate(14 19 74)" />
              <circle cx="76" cy="67" r="5" fill={`url(#${uid}-chrome)`} />
              <ellipse cx="81" cy="74" rx="5.5" ry="9" fill={`url(#${uid}-ceramic)`} stroke="#64748B" strokeWidth="0.7" transform="rotate(-14 81 74)" />
            </g>

            {/* Brushed Titanium Torso Chassis */}
            <rect
              x="28"
              y="59"
              width="44"
              height="30"
              rx="14"
              fill={`url(#${uid}-ceramic)`}
              stroke="#64748B"
              strokeWidth="0.9"
            />
            {/* Metallic chest armor plate */}
            <rect x="33" y="64" width="34" height="20" rx="9" fill={`url(#${uid}-torso)`} />
            {/* Glowing Golden Heart/Power Core */}
            <circle cx="50" cy="74" r="6.5" fill={`url(#${uid}-titanium)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.2" />
            <circle cx="50" cy="74" r="4.2" fill="#FACC15" filter={`url(#${uid}-softglow)`} />
            <circle cx="48.5" cy="72.5" r="1.4" fill="#FFFFFF" opacity="0.9" />

            {/* Titanium Neck Joint + AO */}
            <rect x="43" y="54" width="14" height="7" rx="3" fill={`url(#${uid}-titanium)`} />
            <ellipse cx="50" cy="60" rx="18" ry="4" fill={`url(#${uid}-ao)`} />

            {/* Chrome Antenna with Glowing Ruby Beacon */}
            <rect x="48.2" y="12" width="3.6" height="12" rx="1.8" fill={`url(#${uid}-chrome)`} />
            <circle cx="50" cy="11" r="5.5" fill="#F43F5E" filter={`url(#${uid}-softglow)`} />
            <ellipse cx="48.2" cy="9.2" rx="2" ry="1.3" fill="#FFFFFF" opacity="0.85" />

            {/* Side Ear Audio Pods */}
            <rect x="17" y="34" width="8" height="15" rx="4" fill={`url(#${uid}-chrome)`} stroke="#475569" strokeWidth="0.7" />
            <rect x="75" y="34" width="8" height="15" rx="4" fill={`url(#${uid}-chrome)`} stroke="#475569" strokeWidth="0.7" />
            <circle cx="21" cy="41.5" r="2.2" fill="#38BDF8" />
            <circle cx="79" cy="41.5" r="2.2" fill="#38BDF8" />

            {/* Pixar Pearl-White 3D Sculpted Dome Head */}
            <rect
              x="23"
              y="22"
              width="54"
              height="36"
              rx="17"
              fill={`url(#${uid}-ceramic)`}
              stroke="#64748B"
              strokeWidth="0.9"
            />
            {/* Top glossy ceramic highlight */}
            <ellipse cx="43" cy="26.5" rx="16" ry="4" fill="#FFFFFF" opacity="0.8" />

            {/* Curved Obsidian Glass Faceplate */}
            <rect
              x="29"
              y="29"
              width="42"
              height="22"
              rx="10"
              fill={`url(#${uid}-visor)`}
              stroke={`url(#${uid}-chrome)`}
              strokeWidth="1.3"
            />
            {/* Glowing Holographic Cyan Eyes + Happy Smile */}
            <g filter={`url(#${uid}-glow)`}>
              <ellipse cx="41" cy="39" rx="4.4" ry="5" fill="#38BDF8" />
              <ellipse cx="59" cy="39" rx="4.4" ry="5" fill="#38BDF8" />
              <path d="M45 45.5 Q50 49 55 45.5" stroke="#7DD3FC" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            </g>
            {/* Bright inner optic catchlights */}
            <circle cx="39.5" cy="37" r="1.6" fill="#FFFFFF" />
            <circle cx="57.5" cy="37" r="1.6" fill="#FFFFFF" />
            {/* Curved glass reflection sweep */}
            <path d="M33 32.5 Q50 29.5 67 32.5" stroke={`url(#${uid}-glass-shine)`} strokeWidth="2.6" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      );

    case 'astronaut':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <radialGradient id={`${uid}-visorGlass`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="35%" stopColor="#0284C7" />
              <stop offset="78%" stopColor="#0C4A6E" />
              <stop offset="100%" stopColor="#38BDF8" />
            </radialGradient>
            <CylinderGradient id={`${uid}-suit`} color="#F1F5F9" rimTint="#BAE6FD" />
          </defs>

          <ellipse cx="50" cy="92" rx="29" ry="6" fill={`url(#${uid}-ground)`} />

          <g filter={`url(#${uid}-drop)`}>
            {/* Quilted 3D Spacesuit Sleeves */}
            <ellipse cx="22" cy="76" rx="8.5" ry="13" fill={`url(#${uid}-ceramic)`} stroke="#94A3B8" strokeWidth="0.8" transform="rotate(14 22 76)" />
            <ellipse cx="78" cy="76" rx="8.5" ry="13" fill={`url(#${uid}-ceramic)`} stroke="#94A3B8" strokeWidth="0.8" transform="rotate(-14 78 76)" />
            {/* Red mission arm bands */}
            <path d="M16 74 L26 76" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M74 76 L84 74" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />

            {/* Sculpted EVA Spacesuit Torso */}
            <rect x="26" y="61" width="48" height="30" rx="14" fill={`url(#${uid}-suit)`} stroke="#94A3B8" strokeWidth="0.9" />
            {/* Chest Control Module */}
            <rect x="37" y="68" width="26" height="15" rx="4.5" fill={`url(#${uid}-titanium)`} stroke={`url(#${uid}-chrome)`} strokeWidth="1.2" />
            <rect x="40" y="71" width="9" height="9" rx="2" fill="#EF4444" />
            <circle cx="53.5" cy="73.5" r="2.3" fill="#4ADE80" filter={`url(#${uid}-softglow)`} />
            <circle cx="59" cy="73.5" r="2.3" fill="#38BDF8" filter={`url(#${uid}-softglow)`} />
            <rect x="52" y="77.5" width="9" height="2.4" rx="1.2" fill="#FDE047" />

            {/* Machined Aluminum Neck Ring + AO */}
            <ellipse cx="50" cy="61" rx="19" ry="5.5" fill={`url(#${uid}-chrome)`} stroke="#475569" strokeWidth="0.8" />
            <ellipse cx="50" cy="62" rx="17" ry="3.5" fill={`url(#${uid}-ao)`} opacity="0.5" />

            {/* Helmet Side Comms Pods */}
            <rect x="19" y="34" width="7" height="14" rx="3.5" fill={`url(#${uid}-crimson)`} />
            <rect x="74" y="34" width="7" height="14" rx="3.5" fill={`url(#${uid}-crimson)`} />

            {/* Glossy Pearl-White 3D EVA Space Helmet */}
            <circle cx="50" cy="39" r="26.5" fill={`url(#${uid}-ceramic)`} stroke="#94A3B8" strokeWidth="0.9" />
            {/* Top helmet specular dome highlight */}
            <ellipse cx="42" cy="21" rx="13" ry="5" fill="#FFFFFF" opacity="0.85" />

            {/* Metallic Gold Helmet Visor Frame */}
            <ellipse cx="50" cy="40" rx="19.5" ry="15.5" fill={`url(#${uid}-visorGlass)`} stroke={`url(#${uid}-gold)`} strokeWidth="2.2" />

            {/* Cute 3D Human Astronaut Face Visible Inside Visor */}
            <ellipse cx="50" cy="43" rx="13" ry="10.5" fill={`url(#${uid}-skin)`} opacity="0.92" />
            <ellipse cx="41" cy="45" rx="3.2" ry="1.9" fill={`url(#${uid}-blush)`} />
            <ellipse cx="59" cy="45" rx="3.2" ry="1.9" fill={`url(#${uid}-blush)`} />
            {/* Glossy expressive eyes */}
            <circle cx="44" cy="41" r="2.7" fill="#0F172A" />
            <circle cx="56" cy="41" r="2.7" fill="#0F172A" />
            <circle cx="43.2" cy="40" r="1" fill="#FFFFFF" />
            <circle cx="55.2" cy="40" r="1" fill="#FFFFFF" />
            <path d="M45.5 47 Q50 50.5 54.5 47" stroke="#7C2D12" strokeWidth="1.9" fill="none" strokeLinecap="round" />

            {/* Translucent Blue Visor Tint + Curved Glass Reflection */}
            <ellipse cx="50" cy="40" rx="18.5" ry="14.5" fill="#38BDF8" opacity="0.18" />
            <path d="M35 33 Q44 26.5 59 29.5" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.72" />
            <circle cx="64" cy="35" r="2.2" fill="#FFFFFF" opacity="0.55" />
          </g>
        </svg>
      );

    case 'dinosaur':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-dino`} color="#22C55E" rimTint="#BEF264" />
            <VolumetricGradient id={`${uid}-dinoDark`} color="#16A34A" rimTint="#86EFAC" />
            <VolumetricGradient id={`${uid}-belly`} color="#FEF08A" rimTint="#FFFFFF" />
            <VolumetricGradient id={`${uid}-spike`} color="#F59E0B" rimTint="#FEF08A" />
          </defs>

          <ellipse cx="50" cy="92" rx="29" ry="6" fill={`url(#${uid}-ground)`} />

          <g filter={`url(#${uid}-drop)`}>
            {/* Curved 3D Dorsal Spines */}
            <path d="M34 22 Q39 10 44 21 Z" fill={`url(#${uid}-spike)`} stroke="#92400E" strokeWidth="0.7" />
            <path d="M46 19 Q52 8 56 20 Z" fill={`url(#${uid}-spike)`} stroke="#92400E" strokeWidth="0.7" />
            <path d="M58 23 Q66 14 67 27 Z" fill={`url(#${uid}-spike)`} stroke="#92400E" strokeWidth="0.7" />

            {/* Chubby 3D T-Rex Torso */}
            <path
              d="M28 57 C25 84 32 91 50 91 C68 91 75 84 72 57 Z"
              fill={`url(#${uid}-dinoDark)`}
              stroke="#14532D"
              strokeWidth="0.8"
            />
            {/* Ridged 3D Cream Belly Scales */}
            <ellipse cx="50" cy="75" rx="14.5" ry="13.5" fill={`url(#${uid}-belly)`} />
            <path d="M39 70 Q50 73 61 70 M38 77 Q50 80 62 77 M41 84 Q50 86 59 84" stroke="#CA8A04" strokeWidth="1.2" fill="none" opacity="0.45" />

            {/* Cute Shaded T-Rex Arms */}
            <ellipse cx="26" cy="70" rx="6.5" ry="4.5" fill={`url(#${uid}-dino)`} transform="rotate(-24 26 70)" />
            <ellipse cx="74" cy="70" rx="6.5" ry="4.5" fill={`url(#${uid}-dino)`} transform="rotate(24 74 70)" />

            {/* AO under jaw */}
            <ellipse cx="50" cy="59" rx="20" ry="4.5" fill={`url(#${uid}-ao)`} />

            {/* Sculpted Volumetric 3D T-Rex Head & Snout */}
            <rect
              x="21"
              y="22"
              width="58"
              height="37"
              rx="18"
              fill={`url(#${uid}-dino)`}
              stroke="#14532D"
              strokeWidth="0.9"
            />
            {/* Brow ridge & snout specular sheen */}
            <ellipse cx="42" cy="27" rx="16" ry="4.5" fill="#FFFFFF" opacity="0.34" />
            {/* Cute Cheek Spots & Blush */}
            <ellipse cx="29" cy="44" rx="4.5" ry="2.6" fill={`url(#${uid}-blush)`} />
            <ellipse cx="71" cy="44" rx="4.5" ry="2.6" fill={`url(#${uid}-blush)`} />
            {/* Sculpted Nostrils */}
            <ellipse cx="44" cy="39" rx="1.7" ry="1.2" fill="#14532D" opacity="0.7" />
            <ellipse cx="56" cy="39" rx="1.7" ry="1.2" fill="#14532D" opacity="0.7" />

            {/* Glossy Multi-Layered 3D Pixar Eyes */}
            <g>
              <circle cx="37" cy="34" r="6.4" fill="#FFFFFF" stroke="#15803D" strokeWidth="0.8" />
              <circle cx="37.5" cy="34.2" r="4.1" fill="#0F172A" />
              <circle cx="37.5" cy="34.2" r="2.9" fill="#0284C7" opacity="0.45" />
              <circle cx="37.5" cy="34.2" r="2.2" fill="#020617" />
              <circle cx="35.6" cy="32.1" r="1.8" fill="#FFFFFF" />
              <circle cx="39.4" cy="36.2" r="0.8" fill="#FFFFFF" opacity="0.8" />

              <circle cx="63" cy="34" r="6.4" fill="#FFFFFF" stroke="#15803D" strokeWidth="0.8" />
              <circle cx="62.5" cy="34.2" r="4.1" fill="#0F172A" />
              <circle cx="62.5" cy="34.2" r="2.9" fill="#0284C7" opacity="0.45" />
              <circle cx="62.5" cy="34.2" r="2.2" fill="#020617" />
              <circle cx="60.6" cy="32.1" r="1.8" fill="#FFFFFF" />
              <circle cx="64.4" cy="36.2" r="0.8" fill="#FFFFFF" opacity="0.8" />
            </g>

            {/* Big Joyful 3D Open Grin with Pearly Teeth */}
            <path d="M33 45.5 Q50 56 67 45.5 Q50 50 33 45.5 Z" fill="#991B1B" />
            <path d="M33 45.5 Q50 55 67 45.5" stroke="#14532D" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <polygon points="39,47 43,47.5 41,51" fill="#FFFFFF" />
            <polygon points="57,47.5 61,47 59,51" fill="#FFFFFF" />
          </g>
        </svg>
      );

    case 'cool_cat':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-fur`} color="#FB923C" rimTint="#FEF08A" />
            <VolumetricGradient id={`${uid}-jacket`} color="#2563EB" rimTint="#93C5FD" />
            <linearGradient id={`${uid}-lens`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="32%" stopColor="#0F172A" />
              <stop offset="78%" stopColor="#020617" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
          </defs>

          <ellipse cx="50" cy="92" rx="28" ry="6" fill={`url(#${uid}-ground)`} />

          <g filter={`url(#${uid}-drop)`}>
            {/* Tailored 3D Varsity Bomber Jacket + Cream Sleeves */}
            <ellipse cx="22" cy="77" rx="8" ry="12" fill={`url(#${uid}-ceramic)`} stroke="#94A3B8" strokeWidth="0.7" transform="rotate(14 22 77)" />
            <ellipse cx="78" cy="77" rx="8" ry="12" fill={`url(#${uid}-ceramic)`} stroke="#94A3B8" strokeWidth="0.7" transform="rotate(-14 78 77)" />
            <rect x="26" y="63" width="48" height="27" rx="12" fill={`url(#${uid}-jacket)`} stroke="#1E3A8A" strokeWidth="0.9" />
            {/* Gold stripe tee & metallic zipper */}
            <rect x="44" y="63" width="12" height="27" fill={`url(#${uid}-gold)`} />
            <line x1="50" y1="64" x2="50" y2="90" stroke="#92400E" strokeWidth="1.4" strokeDasharray="2.5 2" />
            {/* Ribbed collar */}
            <path d="M35 63 Q50 69 65 63" stroke="#1E3A8A" strokeWidth="3.5" fill="none" strokeLinecap="round" />

            <ellipse cx="50" cy="64" rx="16" ry="3.8" fill={`url(#${uid}-ao)`} />

            {/* Sculpted 3D Cat Ears with Soft Pink Inner Depth */}
            <polygon points="24,35 28,12 43,24" fill={`url(#${uid}-fur)`} stroke="#9A3412" strokeWidth="0.8" strokeLinejoin="round" />
            <polygon points="29,31 31,18 39,25" fill="#FBCFE8" />
            <polygon points="76,35 72,12 57,24" fill={`url(#${uid}-fur)`} stroke="#9A3412" strokeWidth="0.8" strokeLinejoin="round" />
            <polygon points="71,31 69,18 61,25" fill="#FBCFE8" />

            {/* Volumetric 3D Tabby Cat Head */}
            <ellipse cx="50" cy="43" rx="25" ry="22" fill={`url(#${uid}-fur)`} stroke="#9A3412" strokeWidth="0.9" />
            {/* Tabby forehead stripes */}
            <path d="M46 22 L47 28 M50 21 L50 29 M54 22 L53 28" stroke="#C2410C" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
            <ellipse cx="42" cy="27" rx="12" ry="4" fill="#FFFFFF" opacity="0.34" />

            {/* Plump 3D Cream Muzzle + Wet Pink Nose */}
            <ellipse cx="44.5" cy="53" rx="6.5" ry="5" fill="#FFF7ED" opacity="0.92" />
            <ellipse cx="55.5" cy="53" rx="6.5" ry="5" fill="#FFF7ED" opacity="0.92" />
            <polygon points="46.5,48.5 53.5,48.5 50,52.2" fill="#EC4899" />
            <ellipse cx="49" cy="49.5" rx="1.4" ry="0.6" fill="#FFFFFF" opacity="0.7" />
            <path d="M44 55.5 Q50 59 56 55.5" stroke="#7C2D12" strokeWidth="1.7" fill="none" strokeLinecap="round" />

            {/* Delicate Whiskers */}
            <g stroke="#7C2D12" strokeWidth="1.3" strokeLinecap="round" opacity="0.6">
              <line x1="22" y1="49" x2="33" y2="51" />
              <line x1="23" y1="54" x2="33" y2="54" />
              <line x1="78" y1="49" x2="67" y2="51" />
              <line x1="77" y1="54" x2="67" y2="54" />
            </g>

            {/* Glossy Gold-Rimmed 3D Aviator Sunglasses with Sky Reflection */}
            <g filter={`url(#${uid}-drop)`}>
              <rect x="25.5" y="34" width="21.5" height="14" rx="5.5" fill={`url(#${uid}-lens)`} stroke={`url(#${uid}-gold)`} strokeWidth="2" />
              <rect x="53" y="34" width="21.5" height="14" rx="5.5" fill={`url(#${uid}-lens)`} stroke={`url(#${uid}-gold)`} strokeWidth="2" />
              <path d="M47 38.5 Q50 36.5 53 38.5" stroke={`url(#${uid}-gold)`} strokeWidth="2.4" fill="none" />
              {/* Diagonal lens shine reflections */}
              <path d="M29 44 L36 36 M34 45 L40 38" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
              <path d="M56.5 44 L63.5 36 M61.5 45 L67.5 38" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
            </g>
          </g>
        </svg>
      );

    case 'pirate':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <VolumetricGradient id={`${uid}-leather`} color="#1E293B" rimTint="#94A3B8" />
            <VolumetricGradient id={`${uid}-beard`} color="#7C2D12" rimTint="#FDBA74" />
          </defs>

          <ellipse cx="50" cy="92" rx="28" ry="6" fill={`url(#${uid}-ground)`} />

          <g filter={`url(#${uid}-drop)`}>
            {/* Striped Nautical Tunic + Leather Baldric */}
            <rect x="27" y="65" width="46" height="25" rx="11" fill={`url(#${uid}-crimson)`} stroke="#7F1D1D" strokeWidth="0.8" />
            <rect x="28" y="72" width="44" height="4.5" fill="#FFFBEB" opacity="0.92" />
            <rect x="29" y="81" width="42" height="4.5" fill="#FFFBEB" opacity="0.92" />
            {/* Diagonal leather strap & gold buckle */}
            <path d="M34 65 L65 89" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
            <rect x="46" y="73" width="9" height="8" rx="2" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="2.2" />

            <ellipse cx="50" cy="66" rx="16" ry="4" fill={`url(#${uid}-ao)`} />

            {/* Ears + Gold Pirate Earring */}
            <circle cx="28" cy="48" r="5" fill={`url(#${uid}-skin)`} />
            <circle cx="72" cy="48" r="5" fill={`url(#${uid}-skin)`} />
            <circle cx="26.5" cy="54" r="3" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="1.8" />

            {/* Sculpted 3D Captain Face */}
            <ellipse cx="50" cy="48" rx="21" ry="20" fill={`url(#${uid}-skin)`} stroke="#9A3412" strokeWidth="0.7" />
            <ellipse cx="38" cy="51" rx="4" ry="2.2" fill={`url(#${uid}-blush)`} />
            <ellipse cx="62" cy="51" rx="4" ry="2.2" fill={`url(#${uid}-blush)`} />

            {/* Volumetric Layered Auburn Beard & Curled Mustache */}
            <path d="M31 53 C32 71 68 71 69 53 C62 59 38 59 31 53 Z" fill={`url(#${uid}-beard)`} />
            <path d="M38 55 Q44 52 50 56 Q56 52 62 55" stroke="#9A3412" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            {/* Happy gleaming grin */}
            <path d="M43 58.5 Q50 63 57 58.5" stroke="#FFFFFF" strokeWidth="2.6" fill="none" strokeLinecap="round" />
            {/* Sculpted Nose */}
            <ellipse cx="50" cy="50" rx="3.5" ry="2.6" fill="#EA9B68" />
            <ellipse cx="49" cy="49" rx="1.2" ry="0.7" fill="#FFF7ED" opacity="0.7" />

            {/* Leather Eyepatch & Expressive Right Eye */}
            <path d="M30 41 L70 44" stroke="#0F172A" strokeWidth="2.4" />
            <ellipse cx="41" cy="44.5" rx="6.2" ry="5.5" fill={`url(#${uid}-leather)`} stroke="#475569" strokeWidth="0.8" />
            <ellipse cx="39.2" cy="42.5" rx="2" ry="1.1" fill="#FFFFFF" opacity="0.35" />

            <circle cx="59" cy="44.5" r="4.6" fill="#FFFFFF" />
            <circle cx="59" cy="44.5" r="2.7" fill="#1E293B" />
            <circle cx="58" cy="43.3" r="1.1" fill="#FFFFFF" />

            {/* Hat AO Shadow on forehead */}
            <ellipse cx="50" cy="36" rx="21" ry="4.5" fill={`url(#${uid}-ao)`} />

            {/* Sculpted 3D Leather Tricorn Pirate Hat with Gold Trim */}
            <path
              d="M14 34 Q50 5 86 34 L77 41 Q50 34 23 41 Z"
              fill={`url(#${uid}-leather)`}
              stroke="#020617"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path d="M21 36 Q50 28 79 36" stroke={`url(#${uid}-gold)`} strokeWidth="2.8" fill="none" strokeLinecap="round" />
            {/* Ivory Embossed Skull Crest */}
            <circle cx="50" cy="23.5" r="5.5" fill={`url(#${uid}-ceramic)`} />
            <circle cx="48.2" cy="23" r="1.2" fill="#0F172A" />
            <circle cx="51.8" cy="23" r="1.2" fill="#0F172A" />
            <path d="M44 29 L56 19 M44 19 L56 29" stroke="#F8FAFC" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
          </g>
        </svg>
      );

    case 'pizza_king':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <radialGradient id={`${uid}-aura`} cx="50%" cy="46%" r="50%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.6" />
              <stop offset="65%" stopColor="#FACC15" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#FACC15" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="50" cy="48" r="46" fill={`url(#${uid}-aura)`} />
          <ellipse cx="50" cy="93" rx="30" ry="6" fill={`url(#${uid}-ground)`} />

          <g filter={`url(#${uid}-drop)`}>
            {/* Plush Royal Crimson Velvet Mantle */}
            <path d="M20 64 L80 64 L86 92 L14 92 Z" fill={`url(#${uid}-crimson)`} stroke="#7F1D1D" strokeWidth="0.9" />
            {/* Ermine Fur Trim Collar & Center Band */}
            <rect x="43" y="64" width="14" height="28" fill={`url(#${uid}-ceramic)`} />
            <circle cx="48" cy="72" r="1.4" fill="#1E293B" />
            <circle cx="52" cy="80" r="1.4" fill="#1E293B" />
            <circle cx="48" cy="86" r="1.4" fill="#1E293B" />
            <path d="M25 65 Q50 74 75 65" stroke={`url(#${uid}-ceramic)`} strokeWidth="7" strokeLinecap="round" fill="none" />
            {/* Royal Gold Clasp Medallion */}
            <circle cx="50" cy="69" r="5" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.9" />
            <circle cx="50" cy="69" r="2.2" fill="#EF4444" />

            {/* Royal 3D Warm Sculpted Face */}
            <ellipse cx="50" cy="49" rx="20.5" ry="19.5" fill={`url(#${uid}-skin)`} stroke="#B45309" strokeWidth="0.7" />
            <ellipse cx="38" cy="51" rx="4.2" ry="2.4" fill={`url(#${uid}-blush)`} />
            <ellipse cx="62" cy="51" rx="4.2" ry="2.4" fill={`url(#${uid}-blush)`} />

            {/* Expressive Sparkling Royal Eyes */}
            <circle cx="42" cy="45" r="4.2" fill="#FFFFFF" />
            <circle cx="42" cy="45" r="2.5" fill="#1E293B" />
            <circle cx="41" cy="43.8" r="1" fill="#FFFFFF" />
            <circle cx="58" cy="45" r="4.2" fill="#FFFFFF" />
            <circle cx="58" cy="45" r="2.5" fill="#1E293B" />
            <circle cx="57" cy="43.8" r="1" fill="#FFFFFF" />

            {/* Sculpted Snowy-White Royal Mustache & Beard */}
            <path d="M35 55 Q43 50 50 55 Q57 50 65 55 Q58 63 50 60 Q42 63 35 55 Z" fill={`url(#${uid}-ceramic)`} stroke="#94A3B8" strokeWidth="0.6" />
            <path d="M44 59 Q50 63 56 59" stroke="#7C2D12" strokeWidth="1.8" fill="none" strokeLinecap="round" />

            {/* Faceted 3D Solid Gold Crown with Jewels */}
            <ellipse cx="50" cy="34" rx="21" ry="4" fill={`url(#${uid}-ao)`} opacity="0.6" />
            <polygon
              points="25,33 30,11 42,23 50,6 58,23 70,11 75,33"
              fill={`url(#${uid}-gold)`}
              stroke="#92400E"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <rect x="25" y="29" width="50" height="6.5" rx="2.5" fill={`url(#${uid}-gold)`} stroke="#92400E" strokeWidth="0.9" />
            {/* Faceted Ruby & Sapphires */}
            <circle cx="50" cy="21" r="4" fill="#EF4444" stroke="#7F1D1D" strokeWidth="0.8" />
            <circle cx="48.8" cy="19.8" r="1.2" fill="#FFFFFF" opacity="0.85" />
            <circle cx="36" cy="32.2" r="2.6" fill="#38BDF8" />
            <circle cx="64" cy="32.2" r="2.6" fill="#38BDF8" />
            <circle cx="50" cy="32.2" r="2.6" fill="#4ADE80" />
          </g>
        </svg>
      );

    case 'galaxy_chef':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
          <defs>
            <StudioSharedDefs uid={uid} />
            <radialGradient id={`${uid}-nebula`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="45%" stopColor="#4F46E5" />
              <stop offset="85%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#38BDF8" />
            </radialGradient>
            <CylinderGradient id={`${uid}-coat`} color="#0EA5E9" rimTint="#E0F2FE" />
          </defs>

          <circle cx="50" cy="48" r="46" fill="#38BDF8" opacity="0.16" />
          <ellipse cx="50" cy="93" rx="29" ry="6" fill={`url(#${uid}-ground)`} />

          <g filter={`url(#${uid}-drop)`}>
            {/* Tailored Futuristic Double-Breasted Chef Coat */}
            <rect x="25" y="65" width="50" height="26" rx="12" fill={`url(#${uid}-coat)`} stroke="#0C4A6E" strokeWidth="0.9" />
            <path d="M40 65 L50 78 L60 65" fill={`url(#${uid}-ceramic)`} />
            <circle cx="42" cy="76" r="2.6" fill={`url(#${uid}-gold)`} />
            <circle cx="58" cy="76" r="2.6" fill={`url(#${uid}-gold)`} />
            <circle cx="42" cy="84" r="2.6" fill={`url(#${uid}-gold)`} />
            <circle cx="58" cy="84" r="2.6" fill={`url(#${uid}-gold)`} />

            {/* Cosmic Crystalline 3D Head with Swirling Starlight */}
            <ellipse cx="50" cy="50" rx="21" ry="19.5" fill={`url(#${uid}-nebula)`} stroke="#38BDF8" strokeWidth="1" />
            <circle cx="36" cy="42" r="1.2" fill="#FEF08A" opacity="0.8" />
            <circle cx="64" cy="40" r="1.4" fill="#38BDF8" opacity="0.85" />
            <circle cx="58" cy="58" r="1" fill="#F472B6" opacity="0.8" />
            <ellipse cx="42" cy="36" rx="11" ry="3.5" fill="#FFFFFF" opacity="0.28" />

            {/* Starry Glowing Golden Eyes & Radiant Smile */}
            <g filter={`url(#${uid}-glow)`}>
              <circle cx="42" cy="48" r="4" fill="#FEF08A" />
              <circle cx="58" cy="48" r="4" fill="#FEF08A" />
            </g>
            <circle cx="40.8" cy="46.8" r="1.4" fill="#FFFFFF" />
            <circle cx="56.8" cy="46.8" r="1.4" fill="#FFFFFF" />
            <path d="M41 57 Q50 63 59 57" stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />

            {/* Sculpted Tall 3D Pleated Chef Toque with Gold Star Crest */}
            <path
              d="M27 35 C18 17 37 7 50 15 C63 7 82 17 73 35 Z"
              fill={`url(#${uid}-ceramic)`}
              stroke="#64748B"
              strokeWidth="0.9"
            />
            <rect x="29" y="31" width="42" height="8" rx="3" fill={`url(#${uid}-ceramic)`} stroke="#94A3B8" strokeWidth="0.8" />
            <polygon
              points="50,15 52.3,20.5 58,20.5 53.4,24 55,29.5 50,26 45,29.5 46.6,24 42,20.5 47.7,20.5"
              fill={`url(#${uid}-gold)`}
              filter={`url(#${uid}-softglow)`}
            />
          </g>
        </svg>
      );
  }
};
