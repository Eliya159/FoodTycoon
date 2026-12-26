import React from 'react';

/**
 * Mixes two hex colors (t = 0 -> hexA, t = 1 -> hexB) for physically rich 3D
 * highlights, core shadows, and bounce rim-lights without muddy grays.
 */
export function mixHex(hexA: string, hexB: string, t: number): string {
  const clean = (h: string) => h.replace('#', '');
  const a = clean(hexA);
  const b = clean(hexB);
  const ar = parseInt(a.slice(0, 2), 16);
  const ag = parseInt(a.slice(2, 4), 16);
  const ab = parseInt(a.slice(4, 6), 16);
  const br = parseInt(b.slice(0, 2), 16);
  const bg = parseInt(b.slice(2, 4), 16);
  const bb = parseInt(b.slice(4, 6), 16);
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(ar + (br - ar) * t);
  const g = clamp(ag + (bg - ag) * t);
  const bl = clamp(ab + (bb - ab) * t);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${bl.toString(16).padStart(2, '0')}`;
}

export interface StudioMaterialStops {
  peak: string;
  light: string;
  base: string;
  shadow: string;
  rim: string;
  edge: string;
}

export function create3DMaterial(baseHex: string, rimTint = '#BAE6FD'): StudioMaterialStops {
  return {
    peak: mixHex(baseHex, '#FFFFFF', 0.68),
    light: mixHex(baseHex, '#FFFDF7', 0.3),
    base: baseHex,
    shadow: mixHex(baseHex, '#0F172A', 0.48),
    rim: mixHex(baseHex, rimTint, 0.28),
    edge: mixHex(baseHex, '#0B1120', 0.62),
  };
}

export const DynamicShadowContext = React.createContext<boolean>(false);

/**
 * Shared 3D Studio Lighting & Material Definitions (namespaced per SVG via uid).
 * Provides Pixar/Blender-style volumetric chrome, titanium, gold, obsidian glass,
 * ambient occlusion, glowing LED optics, and soft grounded contact shadows.
 */
export const StudioSharedDefs: React.FC<{ uid: string }> = ({ uid }) => {
  const hideInternalGround = React.useContext(DynamicShadowContext);

  return (
    <>
      {/* Soft 3D character elevation shadow */}
      <filter id={`${uid}-drop`} x="-20%" y="-15%" width="140%" height="145%">
        <feDropShadow dx="0" dy="2.2" stdDeviation="1.8" floodColor="#0F172A" floodOpacity="0.28" />
      </filter>

      {/* Luminous OLED / neon optic bloom */}
      <filter id={`${uid}-glow`} x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="2.1" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      {/* Soft subtle bloom for small LEDs & flames */}
      <filter id={`${uid}-softglow`} x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="1.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      {/* Ground elliptical contact shadow (suppressed when live stage renders decoupled dynamic shadows) */}
      <radialGradient id={`${uid}-ground`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#0F172A" stopOpacity={hideInternalGround ? 0 : 0.42} />
        <stop offset="62%" stopColor="#0F172A" stopOpacity={hideInternalGround ? 0 : 0.18} />
        <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
      </radialGradient>

    {/* Brushed Pearl Ceramic White (Pixar robot / astronaut helmet) */}
    <radialGradient id={`${uid}-ceramic`} cx="34%" cy="24%" r="74%" fx="26%" fy="18%">
      <stop offset="0%" stopColor="#FFFFFF" />
      <stop offset="35%" stopColor="#F8FAFC" />
      <stop offset="72%" stopColor="#CBD5E1" />
      <stop offset="92%" stopColor="#94A3B8" />
      <stop offset="100%" stopColor="#E2E8F0" />
    </radialGradient>

    {/* Polished Chrome Metal (joints, cuffs, trims) */}
    <linearGradient id={`${uid}-chrome`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#F8FAFC" />
      <stop offset="28%" stopColor="#CBD5E1" />
      <stop offset="52%" stopColor="#64748B" />
      <stop offset="78%" stopColor="#E2E8F0" />
      <stop offset="100%" stopColor="#334155" />
    </linearGradient>

    {/* Dark Brushed Titanium (mechanical joints, inner frames) */}
    <linearGradient id={`${uid}-titanium`} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#64748B" />
      <stop offset="45%" stopColor="#334155" />
      <stop offset="85%" stopColor="#0F172A" />
      <stop offset="100%" stopColor="#475569" />
    </linearGradient>

    {/* Solid Faceted 3D Gold (crowns, medals, badges) */}
    <linearGradient id={`${uid}-gold`} x1="12%" y1="5%" x2="88%" y2="95%">
      <stop offset="0%" stopColor="#FEF9C3" />
      <stop offset="26%" stopColor="#FDE047" />
      <stop offset="56%" stopColor="#EAB308" />
      <stop offset="84%" stopColor="#A16207" />
      <stop offset="100%" stopColor="#FACC15" />
    </linearGradient>

    {/* Curved Obsidian Visor Glass (deep sapphire-tinted dark glass) */}
    <linearGradient id={`${uid}-visor`} x1="15%" y1="0%" x2="85%" y2="100%">
      <stop offset="0%" stopColor="#334155" />
      <stop offset="28%" stopColor="#0F172A" />
      <stop offset="75%" stopColor="#020617" />
      <stop offset="100%" stopColor="#1E293B" />
    </linearGradient>

    {/* Specular Curved Glass Reflection Overlay */}
    <linearGradient id={`${uid}-glass-shine`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
      <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.16" />
      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
    </linearGradient>

    {/* Warm 3D Skin Shading (Pirate, Astronaut, Pizza King) */}
    <radialGradient id={`${uid}-skin`} cx="35%" cy="28%" r="70%" fx="28%" fy="22%">
      <stop offset="0%" stopColor="#FFF1E6" />
      <stop offset="32%" stopColor="#FED7AA" />
      <stop offset="70%" stopColor="#FDBA74" />
      <stop offset="93%" stopColor="#C27849" />
      <stop offset="100%" stopColor="#FDBA74" />
    </radialGradient>

    {/* Rosy 3D Cheek Blush */}
    <radialGradient id={`${uid}-blush`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FB7185" stopOpacity="0.65" />
      <stop offset="100%" stopColor="#FB7185" stopOpacity="0" />
    </radialGradient>

    {/* Ambient Occlusion Band (under head/hat/chin) */}
    <linearGradient id={`${uid}-ao`} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#0F172A" stopOpacity="0.52" />
      <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
    </linearGradient>

    {/* Crimson Royal Velvet (Capes & Pirate Shirt) */}
    <radialGradient id={`${uid}-crimson`} cx="32%" cy="24%" r="74%">
      <stop offset="0%" stopColor="#F87171" />
      <stop offset="38%" stopColor="#DC2626" />
      <stop offset="82%" stopColor="#7F1D1D" />
      <stop offset="100%" stopColor="#B91C1C" />
    </radialGradient>
  </>
  );
};

/**
 * Generates a 5-stop volumetric 3D sphere/dome gradient for any base color.
 */
export const VolumetricGradient: React.FC<{
  id: string;
  color: string;
  rimTint?: string;
  cx?: string;
  cy?: string;
}> = ({ id, color, rimTint = '#E0F2FE', cx = '32%', cy = '24%' }) => {
  const m = create3DMaterial(color, rimTint);
  return (
    <radialGradient id={id} cx={cx} cy={cy} r="76%" fx="24%" fy="18%">
      <stop offset="0%" stopColor={m.peak} />
      <stop offset="28%" stopColor={m.light} />
      <stop offset="62%" stopColor={m.base} />
      <stop offset="88%" stopColor={m.shadow} />
      <stop offset="100%" stopColor={m.rim} />
    </radialGradient>
  );
};

/**
 * Generates a 3D cylindrical horizontal lighting gradient (perfect for robot
 * torsos, limbs, chimneys, and canisters).
 */
export const CylinderGradient: React.FC<{
  id: string;
  color: string;
  rimTint?: string;
}> = ({ id, color, rimTint = '#E0F2FE' }) => {
  const m = create3DMaterial(color, rimTint);
  return (
    <linearGradient id={id} x1="0%" y1="10%" x2="100%" y2="25%">
      <stop offset="0%" stopColor={m.shadow} />
      <stop offset="22%" stopColor={m.light} />
      <stop offset="38%" stopColor={m.peak} />
      <stop offset="64%" stopColor={m.base} />
      <stop offset="88%" stopColor={m.shadow} />
      <stop offset="100%" stopColor={m.rim} />
    </linearGradient>
  );
};
