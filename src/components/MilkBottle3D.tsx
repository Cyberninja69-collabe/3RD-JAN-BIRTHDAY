import React from 'react';

interface MilkBottle3DProps {
  /** Label printed across the front bottle badge */
  badgeTitle?: string;
  badgeSub?: string;
  /** Visual scale preset */
  size?: 'sm' | 'md' | 'lg';
  /** Playful bounce/wiggle when tapped */
  wiggling?: boolean;
  /** Optional click handler to trigger prank reveal or sound */
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
}

export const MilkBottle3D: React.FC<MilkBottle3DProps> = ({
  badgeTitle = 'OMENDRA',
  badgeSub = 'Special Desi Milk',
  size = 'lg',
  wiggling = false,
  onClick,
  ariaLabel = 'Interactive 3D animated milk bottle',
  className = '',
}) => {
  const sizeClass =
    size === 'sm'
      ? 'h-32 w-20'
      : size === 'md'
        ? 'h-48 w-28'
        : 'h-64 w-40 sm:h-76 sm:w-48';

  const reactId = React.useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const clipId = `milkBottleGlassClip-${reactId}`;
  const content = (
    <div
      className={`milk-bottle-3d relative select-none ${sizeClass} ${
        wiggling ? 'is-wiggling' : 'is-swaying'
      } ${className}`}
    >
      {/* Grounded studio drop shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 left-1/2 h-5 w-[78%] -translate-x-1/2 rounded-full bg-[#6A2848]/28 blur-md"
      />

      <svg
        viewBox="0 0 180 280"
        className="relative z-10 h-full w-full overflow-visible drop-shadow-[0_18px_28px_rgba(92,32,58,0.28)]"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            {/* Inner bottle cavity for sloshing milk */}
            <path d="M 54 92 C 42 102 36 118 36 138 L 36 232 C 36 250 48 260 66 260 L 114 260 C 132 260 144 250 144 232 L 144 138 C 144 118 138 102 126 92 Z" />
          </clipPath>

          <linearGradient id={`${clipId}-glass`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E6F4FF" stopOpacity="0.88" />
            <stop offset="20%" stopColor="#FFFFFF" stopOpacity="0.62" />
            <stop offset="55%" stopColor="#F5FAFF" stopOpacity="0.32" />
            <stop offset="86%" stopColor="#FDEAF2" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#DCEBF8" stopOpacity="0.88" />
          </linearGradient>

          <linearGradient id={`${clipId}-milk`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#FFFBF0" />
            <stop offset="100%" stopColor="#F7ECD8" />
          </linearGradient>

          <linearGradient id={`${clipId}-cap`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D96592" />
            <stop offset="32%" stopColor="#FFA4C6" />
            <stop offset="68%" stopColor="#E56F9C" />
            <stop offset="100%" stopColor="#B84371" />
          </linearGradient>

          <linearGradient id={`${clipId}-nipple`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#F6E3C3" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#DFBD8B" stopOpacity="0.92" />
          </linearGradient>

          <linearGradient id={`${clipId}-gold`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C98A28" />
            <stop offset="45%" stopColor="#FFE9A3" />
            <stop offset="100%" stopColor="#B5751C" />
          </linearGradient>

          <linearGradient id={`${clipId}-label`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF9F2" />
            <stop offset="100%" stopColor="#FDEAF2" />
          </linearGradient>
        </defs>

        {/* Silicone translucent nipple tip */}
        <path
          d="M 76 62 C 74 44 79 34 80 26 C 81 18 85 13 90 13 C 95 13 99 18 100 26 C 101 34 106 44 104 62 Z"
          fill={`url(#${clipId}-nipple)`}
          stroke="#DFBF94"
          strokeWidth="1.4"
        />
        {/* Specular shine on nipple */}
        <path
          d="M 83 50 C 82 38 85 28 87 21"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.72"
        />

        {/* Baby-pink threaded screw collar + gold trim ring */}
        <rect
          x="50"
          y="60"
          width="80"
          height="24"
          rx="9"
          fill={`url(#${clipId}-cap)`}
          stroke="#B54672"
          strokeWidth="1.5"
        />
        <rect
          x="54"
          y="64"
          width="72"
          height="4"
          rx="2"
          fill="#FFFFFF"
          opacity="0.4"
        />
        <rect
          x="48"
          y="80"
          width="84"
          height="8"
          rx="4"
          fill={`url(#${clipId}-gold)`}
          stroke="#FFF4CC"
          strokeWidth="1"
        />

        {/* Glass bottle back wall */}
        <path
          d="M 54 88 C 40 99 32 117 32 138 L 32 232 C 32 253 46 266 66 266 L 114 266 C 134 266 148 253 148 232 L 148 138 C 148 117 140 99 126 88 Z"
          fill={`url(#${clipId}-glass)`}
          stroke="#FFFFFF"
          strokeWidth="2.8"
        />

        {/* Animated Sloshing Creamy Milk Inside Clipped Cavity */}
        <g clipPath={`url(#${clipId})`}>
          <g className="milk-wave-layer">
            {/* Back cream wave */}
            <path
              d="M -60 152 Q -25 138 10 152 T 80 152 T 150 152 T 220 152 L 220 280 L -60 280 Z"
              fill="#F1E4CF"
              opacity="0.88"
            />
          </g>
          <g className="milk-wave-layer milk-wave-front">
            {/* Front bright milk wave */}
            <path
              d="M -60 156 Q -20 144 20 156 T 100 156 T 180 156 T 260 156 L 260 280 L -60 280 Z"
              fill={`url(#${clipId}-milk)`}
            />
            {/* Glossy top milk meniscus sheen */}
            <path
              d="M -60 156 Q -20 144 20 156 T 100 156 T 180 156 T 260 156"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4"
              opacity="0.92"
            />
          </g>

          {/* Subtle rising milk micro-bubbles */}
          <circle cx="58" cy="238" r="3.2" fill="#FFFFFF" opacity="0.85" className="milk-bubble" />
          <circle
            cx="118"
            cy="244"
            r="2.4"
            fill="#FFFFFF"
            opacity="0.8"
            className="milk-bubble"
            style={{ animationDelay: '0.8s' }}
          />
          <circle
            cx="88"
            cy="250"
            r="2.8"
            fill="#FFFFFF"
            opacity="0.78"
            className="milk-bubble"
            style={{ animationDelay: '1.5s' }}
          />
          <circle
            cx="104"
            cy="228"
            r="2"
            fill="#FFFFFF"
            opacity="0.82"
            className="milk-bubble"
            style={{ animationDelay: '2.1s' }}
          />

          {/* Warm bottom glass base refraction */}
          <rect x="34" y="246" width="112" height="18" fill="#EBD8C3" opacity="0.45" />
        </g>

        {/* Measurement tick marks on side of bottle */}
        <g stroke="#B589A0" strokeWidth="1.6" strokeLinecap="round" opacity="0.62">
          <line x1="42" y1="142" x2="54" y2="142" />
          <line x1="42" y1="162" x2="50" y2="162" />
          <line x1="42" y1="182" x2="54" y2="182" />
          <line x1="42" y1="202" x2="50" y2="202" />
          <line x1="42" y1="222" x2="54" y2="222" />
        </g>

        {/* Tilted Glossy Vintage Label Sticker */}
        {size !== 'sm' ? (
          <g transform="rotate(-3, 90, 200)">
            <rect
              x="49"
              y="174"
              width="82"
              height="52"
              rx="10"
              fill={`url(#${clipId}-label)`}
              stroke="#DFB36B"
              strokeWidth="2"
              filter="drop-shadow(0 4px 6px rgba(140,42,80,0.18))"
            />
            <text
              x="90"
              y="194"
              textAnchor="middle"
              fill="#B83262"
              fontSize="11.5"
              fontWeight="800"
              letterSpacing="1.2"
            >
              {badgeTitle}
            </text>
            <line x1="59" y1="200" x2="121" y2="200" stroke="#E5C085" strokeWidth="1" />
            <text
              x="90"
              y="214"
              textAnchor="middle"
              fill="#6E3B50"
              fontSize="6.5"
              fontWeight="700"
            >
              {badgeSub}
            </text>
          </g>
        ) : null}

        {/* Crisp Curved Glass Specular Highlights */}
        <path
          d="M 48 112 C 42 126 42 146 42 224"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.62"
        />
        <path
          d="M 134 126 C 138 142 138 176 138 220"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Crisp outer rim outline */}
        <path
          d="M 54 88 C 40 99 32 117 32 138 L 32 232 C 32 253 46 266 66 266 L 114 266 C 134 266 148 253 148 232 L 148 138 C 148 117 140 99 126 88 Z"
          fill="none"
          stroke="#E5B9CD"
          strokeWidth="2"
        />
      </svg>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className="group cursor-pointer rounded-3xl p-1 transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94F83]"
      >
        {content}
      </button>
    );
  }

  return content;
};
