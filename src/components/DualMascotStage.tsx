import React from 'react';
import { Heart } from 'lucide-react';
import type { BirthdayConfig } from '../config/customization';
import type { MascotMood, PinkClipKey } from '../utils/birthdayLogic';

interface DualMascotStageProps {
  config: BirthdayConfig;
  blueMood: MascotMood;
  pinkClip: PinkClipKey;
  speechBubble?: string;
  compact?: boolean;
  excited?: boolean;
  className?: string;
}

function resolveBlueCutout(config: BirthdayConfig, mood: MascotMood): string {
  const b = config.media.cutouts.blue;
  switch (mood) {
    case 'celebrating':
      return b.celebrating;
    case 'loving':
      return b.loving;
    case 'shocked':
    case 'dramatic_crying':
    case 'pleading':
      return b.shocked;
    case 'waving':
      return b.wave;
    case 'sleepy':
    case 'happy':
    default:
      return b.happy;
  }
}

function resolvePinkCutout(config: BirthdayConfig, clip: PinkClipKey): string {
  const p = config.media.cutouts.pink;
  switch (clip) {
    case 'hug_heart':
      return p.hug_heart;
    case 'shy':
      return p.shy;
    case 'excited_halo':
      return p.shy;
    case 'hop':
      return p.hop;
    case 'heart_reach':
      return p.hug_heart;
    case 'shocked':
      return p.surprised;
    case 'angry':
    case 'pout_side':
    case 'side_hm':
      return config.media.pinkCutoutImage;
    case 'wave':
    default:
      return p.wave;
  }
}

export const DualMascotStage: React.FC<DualMascotStageProps> = ({
  config,
  blueMood,
  pinkClip,
  speechBubble,
  compact = false,
  excited = false,
  className = '',
}) => {
  const blueSrc = resolveBlueCutout(config, blueMood);
  const pinkSrc = resolvePinkCutout(config, pinkClip);
  const imgSize = compact
    ? 'h-20 w-20 sm:h-24 sm:w-24'
    : 'h-26 w-26 sm:h-30 sm:w-30';

  return (
    <div
      data-testid="dual-mascot-stage"
      className={`relative flex flex-col items-center select-none ${className}`}
    >
      {speechBubble ? (
        <div
          key={speechBubble}
          className="animate-bubble-pop bubble-3d relative z-20 mb-2.5 max-w-[290px] rounded-2xl border border-[#ECC9DC] bg-[#FFFDF9]/98 px-3.5 py-2 text-center text-xs font-bold leading-snug text-[#261F33] sm:max-w-sm sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <span>{speechBubble}</span>
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-[#ECC9DC] bg-[#FFFDF9]"
          />
        </div>
      ) : null}

      <div
        className={`relative flex items-end justify-center ${
          compact ? 'gap-1 sm:gap-2' : 'gap-2 sm:gap-4'
        } ${excited ? 'animate-mascot-wobble' : ''}`}
      >
        <div className="animate-float-gentle -rotate-2 drop-shadow-[0_12px_18px_rgba(74,40,98,0.22)] transition-transform duration-300">
          <img
            src={blueSrc}
            alt="Blue mascot character"
            draggable={false}
            className={`${imgSize} object-contain`}
          />
        </div>

        <div
          aria-hidden="true"
          className="animate-gentle-bob-3d z-20 -mx-2 mb-7 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#F3C5D8] bg-white/98 shadow-[0_6px_14px_-4px_rgba(217,79,131,0.4)] sm:mb-9 sm:h-9 sm:w-9"
        >
          <Heart className="animate-pulse-soft h-4 w-4 fill-[#E64D86] text-[#D94F83]" />
        </div>

        <div className="animate-float-slow rotate-2 drop-shadow-[0_12px_18px_rgba(169,45,91,0.22)] transition-transform duration-300">
          <img
            src={pinkSrc}
            alt="Pink mascot character"
            draggable={false}
            className={`${imgSize} object-contain`}
          />
        </div>
      </div>
    </div>
  );
};
