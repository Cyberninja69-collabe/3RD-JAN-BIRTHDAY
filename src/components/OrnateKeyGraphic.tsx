import React from 'react';

// Intricate Royal Heart-Crown Filigree Key silhouette (even-odd cutouts for transparent heart gem & curls at 0%)
export const ORNATE_KEY_SILHOUETTE_PATH = [
  // Outer bow (heart-crown with sculpted side wings & scrolled shoulders) + shaft + fluted collar + royal stepped teeth
  'M 60 12',
  'C 54 12 49 16 49 21',
  'C 42 18 33 18 26 24',
  'C 16 32 16 48 25 58',
  'C 31 65 40 70 48 74',
  'L 44 79 C 40 79 38 83 41 86 L 47 89',
  'L 47 94 C 42 94 40 98 43 101 L 50 103',
  'L 51 206',
  'C 51 215 55 222 60 222',
  'C 65 222 69 215 69 206',
  'L 69 199 L 87 199 C 91 199 94 196 94 192 C 94 188 91 185 87 185 L 77 185 L 77 179 L 84 179 C 87 179 89 177 89 174 C 89 171 87 169 84 169 L 69 169',
  'L 69 159 L 89 159 C 93 159 95 156 95 152 C 95 148 93 145 89 145 L 69 145',
  'L 70 103 L 77 101 C 80 98 78 94 73 94 L 73 89 L 79 86 C 82 83 80 79 76 79 L 72 74',
  'C 80 70 89 65 95 58',
  'C 104 48 104 32 94 24',
  'C 87 18 78 18 71 21',
  'C 71 16 66 12 60 12 Z',
  // Inner hollow heart-jewel window inside the bow (cut out via even-odd)
  'M 60 33',
  'C 65 26 77 26 82 34',
  'C 86 41 81 51 60 63',
  'C 39 51 34 41 38 34',
  'C 43 26 55 26 60 33 Z',
].join(' ');

interface OrnateLiquidKeyProps {
  fillPercent: number;
  completed: boolean;
  clipId?: string;
}

export const OrnateLiquidKey: React.FC<OrnateLiquidKeyProps> = ({
  fillPercent,
  completed,
  clipId = 'ornateKeyFluidClip',
}) => {
  // Shaft + bow range spans y=12..222 (210px height)
  const liquidTopY = 222 - (fillPercent / 100) * 210;

  return (
    <svg
      viewBox="0 0 120 236"
      className="h-full w-full overflow-visible drop-shadow-[0_8px_14px_rgba(148,54,96,0.18)]"
      role="img"
      aria-label={`Memory Book key fill progress: ${fillPercent}%`}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={ORNATE_KEY_SILHOUETTE_PATH} clipRule="evenodd" />
        </clipPath>
        <linearGradient id={`${clipId}-waveBack`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FF97C2" />
          <stop offset="52%" stopColor="#E64D86" />
          <stop offset="100%" stopColor="#D97724" />
        </linearGradient>
        <linearGradient id={`${clipId}-waveFront`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE484" />
          <stop offset="48%" stopColor="#FF6CA8" />
          <stop offset="100%" stopColor="#C9346B" />
        </linearGradient>
      </defs>

      {/* Completely uncolored translucent outline interior at 0% */}
      <path
        d={ORNATE_KEY_SILHOUETTE_PATH}
        fillRule="evenodd"
        fill="rgba(255, 255, 255, 0.24)"
      />

      {/* Animated fluid waves clipped cleanly inside the ornate key */}
      <g clipPath={`url(#${clipId})`}>
        <g
          style={{
            transform: `translate3d(0, ${liquidTopY}px, 0)`,
            opacity: fillPercent > 0 ? 1 : 0,
            transition: 'transform 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease',
          }}
        >
          <path
            className="animate-liquid-wave-2"
            d="M -20 4 Q 10 -6 40 4 T 100 4 T 160 4 T 220 4 T 280 4 L 280 250 L -20 250 Z"
            fill={`url(#${clipId}-waveBack)`}
            opacity="0.72"
          />
          <path
            className="animate-liquid-wave-1"
            d="M -20 6 Q 10 15 40 6 T 100 6 T 160 6 T 220 6 T 280 6 L 280 250 L -20 250 Z"
            fill={`url(#${clipId}-waveFront)`}
            opacity="0.95"
          />
          <circle cx="58" cy="24" r="2.6" fill="#FFF7D6" opacity="0.82" />
          <circle cx="66" cy="46" r="2" fill="#FFF7D6" opacity="0.68" />
          <circle cx="55" cy="76" r="2.8" fill="#FFF7D6" opacity="0.74" />
        </g>
      </g>

      {/* Subtle inner shaft fluting & bow filigree details */}
      <path
        d="M 44 37 C 47 32 54 31 60 36 C 66 31 73 32 76 37"
        fill="none"
        stroke={completed ? '#FFEBB8' : '#C889A5'}
        strokeOpacity={completed ? '0.68' : '0.4'}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="60"
        y1="106"
        x2="60"
        y2="208"
        stroke={completed ? '#FFEBB8' : '#C889A5'}
        strokeOpacity={completed ? '0.65' : '0.35'}
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Crisp double-bevel outline stroke */}
      <path
        d={ORNATE_KEY_SILHOUETTE_PATH}
        fillRule="evenodd"
        fill="none"
        stroke={completed ? '#C98A1C' : '#9B3561'}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d={ORNATE_KEY_SILHOUETTE_PATH}
        fillRule="evenodd"
        fill="none"
        stroke="#FFF7EA"
        strokeWidth="0.95"
        strokeOpacity="0.65"
      />
    </svg>
  );
};

interface Ornate3DKeyProps {
  className?: string;
}

export const Ornate3DKey: React.FC<Ornate3DKeyProps> = ({ className = '' }) => {
  return (
    <svg
      viewBox="0 0 120 236"
      className={`overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="key3dMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF7C8" />
          <stop offset="28%" stopColor="#FFD269" />
          <stop offset="65%" stopColor="#E69A28" />
          <stop offset="100%" stopColor="#A65E0E" />
        </linearGradient>
        <linearGradient id="key3dRim" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF2" />
          <stop offset="100%" stopColor="#F5B642" />
        </linearGradient>
        <radialGradient id="key3dRuby" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFC2DB" />
          <stop offset="55%" stopColor="#E64D86" />
          <stop offset="100%" stopColor="#8F1845" />
        </radialGradient>
      </defs>

      {/* Extruded 3D thickness shadow layer */}
      <path
        d={ORNATE_KEY_SILHOUETTE_PATH}
        fillRule="evenodd"
        transform="translate(2.5, 3)"
        fill="#733D09"
        opacity="0.72"
      />

      {/* Main metallic 3D gold body */}
      <path
        d={ORNATE_KEY_SILHOUETTE_PATH}
        fillRule="evenodd"
        fill="url(#key3dMetal)"
        stroke="#7D430A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Glowing rose-pink crystal gem bridge around bow */}
      <circle cx="60" cy="21" r="4.5" fill="url(#key3dRuby)" stroke="#FFF3C8" strokeWidth="1.2" />
      <circle cx="31" cy="39" r="3" fill="url(#key3dRuby)" stroke="#FFF3C8" strokeWidth="1" />
      <circle cx="89" cy="39" r="3" fill="url(#key3dRuby)" stroke="#FFF3C8" strokeWidth="1" />

      {/* Center shaft specular bevel */}
      <line
        x1="58"
        y1="106"
        x2="58"
        y2="206"
        stroke="url(#key3dRim)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <line
        x1="63"
        y1="106"
        x2="63"
        y2="206"
        stroke="#8C4B0C"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Crisp top specular highlight */}
      <path
        d={ORNATE_KEY_SILHOUETTE_PATH}
        fillRule="evenodd"
        fill="none"
        stroke="#FFFDF2"
        strokeWidth="1.2"
        strokeOpacity="0.8"
      />
    </svg>
  );
};
