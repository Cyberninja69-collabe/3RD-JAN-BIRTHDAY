import React, { useEffect, useRef, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import type { MascotMood } from '../utils/birthdayLogic';

interface MascotProps {
  mood: MascotMood;
  videos: {
    waving: string;
    celebrating: string;
    shocked: string;
    sleepy: string;
    dramatic_crying: string;
    loving: string;
  };
  neutralImage: string;
  speechBubble?: string;
  size?: 'sm' | 'md' | 'lg';
  enableBlinking?: boolean;
  className?: string;
}

interface ResolvedMascotAsset {
  src: string;
  motionClass: string;
  haloTint: string;
  ringColor: string;
  auraEffect: 'hearts' | 'dramatic' | 'electric' | 'calm';
  label: string;
}

function resolveMascotAsset(
  mood: MascotMood,
  videos: MascotProps['videos']
): ResolvedMascotAsset {
  switch (mood) {
    case 'waving':
    case 'happy':
    case 'neutral':
      return {
        src: videos.waving,
        motionClass: 'animate-mascot-breathe',
        haloTint: 'from-[#FAD0E4]/55 via-[#E9DAFA]/45 to-[#FCE5F0]/55',
        ringColor: 'border-[#E7BDD3]',
        auraEffect: 'calm',
        label: 'Animated waving blue companion mascot',
      };
    case 'celebrating':
    case 'excited':
    case 'dancing':
      return {
        src: videos.celebrating,
        motionClass: 'animate-float-gentle',
        haloTint: 'from-[#FFD97D]/45 via-[#FF99C8]/50 to-[#D6B8FC]/45',
        ringColor: 'border-[#F0A3C3]',
        auraEffect: 'hearts',
        label: 'Celebrating blue companion mascot with sparkles',
      };
    case 'shocked':
    case 'angry':
      return {
        src: videos.shocked,
        motionClass: 'animate-mascot-wobble',
        haloTint: 'from-[#FF9EB5]/55 via-[#FFD6A5]/45 to-[#E2C2FF]/45',
        ringColor: 'border-[#E67E9F]',
        auraEffect: 'electric',
        label: 'Shocked and playfully dramatic blue companion mascot',
      };
    case 'pleading':
    case 'loving':
      return {
        src: videos.loving,
        motionClass: 'animate-float-slow',
        haloTint: 'from-[#FF9EC6]/55 via-[#FCE1EC]/50 to-[#DFC8FA]/50',
        ringColor: 'border-[#EC9AC0]',
        auraEffect: 'hearts',
        label: 'Affectionate blue companion mascot holding a heart',
      };
    case 'sleepy':
      return {
        src: videos.sleepy,
        motionClass: 'animate-mascot-breathe',
        haloTint: 'from-[#DFD2F8]/55 via-[#E5EEF9]/45 to-[#FADCEB]/45',
        ringColor: 'border-[#CBB7EB]',
        auraEffect: 'calm',
        label: 'Sleepy blue companion mascot',
      };
    case 'crying':
    case 'dramatic_crying':
      return {
        src: videos.dramatic_crying,
        motionClass: 'animate-mascot-wobble',
        haloTint: 'from-[#B8E1FF]/55 via-[#DFC9FA]/50 to-[#F9C6DE]/45',
        ringColor: 'border-[#9CC3EB]',
        auraEffect: 'dramatic',
        label: 'Dramatically crying blue companion mascot',
      };
  }
}

const SIZE_CLASSES: Record<NonNullable<MascotProps['size']>, string> = {
  sm: 'w-34 h-32 sm:w-40 sm:h-36',
  md: 'w-48 h-40 sm:w-56 sm:h-48',
  lg: 'w-56 h-48 sm:w-68 sm:h-58',
};

export const Mascot: React.FC<MascotProps> = ({
  mood,
  videos,
  neutralImage,
  speechBubble,
  size = 'md',
  enableBlinking = false,
  className = '',
}) => {
  const asset = resolveMascotAsset(mood, videos);
  // Keep every mood video mounted and preloaded in a stacked crossfade layer so
  // switching moods (like clicking "Send a Smile Back") NEVER blanks or disappears!
  const uniqueSources = Array.from(
    new Set([
      videos.waving,
      videos.celebrating,
      videos.shocked,
      videos.sleepy,
      videos.dramatic_crying,
      videos.loving,
    ])
  );
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [loadedSrcs, setLoadedSrcs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const activeEl = videoRefs.current[asset.src];
    if (activeEl) {
      activeEl.muted = true;
      try {
        activeEl.currentTime = 0;
      } catch {
        // Ignore seek error before metadata ready
      }
      void activeEl.play().catch(() => {});
    }
    // Pause inactive loops gently to save battery on phones while staying buffered
    Object.entries(videoRefs.current).forEach(([src, el]) => {
      if (el && src !== asset.src && !el.paused) {
        el.pause();
      }
    });
  }, [asset.src, mood]);

  const activeLoaded = Boolean(loadedSrcs[asset.src]);

  return (
    <div
      data-testid="mascot-container"
      data-mood={mood}
      className={`relative flex flex-col items-center select-none ${className}`}
    >
      {speechBubble ? (
        <div
          key={speechBubble}
          className="animate-bubble-pop relative z-10 mb-3 max-w-xs rounded-2xl border border-[#ECC9DC] bg-[#FFFDF9]/96 px-4 py-2.5 text-center text-sm font-semibold text-[#261F33] shadow-[0_12px_28px_-14px_rgba(217,79,131,0.35)] sm:text-base"
        >
          <span>{speechBubble}</span>
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-[#ECC9DC] bg-[#FFFDF9]"
          />
        </div>
      ) : null}

      <div className="relative">
        {/* Soft rotating 3D stage aura behind mascot */}
        <div
          aria-hidden="true"
          className={`animate-orbit-slow pointer-events-none absolute -inset-3 rounded-[2.6rem] bg-gradient-to-tr ${asset.haloTint} blur-md transition-colors duration-300`}
        />

        {/* Orbiting corner sparkles */}
        <Sparkles
          aria-hidden="true"
          className="animate-sparkle-twinkle pointer-events-none absolute -left-2.5 -top-2.5 z-20 h-5 w-5 text-[#E5A324]"
        />
        <Sparkles
          aria-hidden="true"
          style={{ animationDelay: '0.9s' }}
          className="animate-sparkle-twinkle pointer-events-none absolute -bottom-2 -right-2.5 z-20 h-5 w-5 text-[#D94F83]"
        />

        {/* Mood-specific animated floating accents */}
        {asset.auraEffect === 'hearts' ? (
          <>
            <Heart
              aria-hidden="true"
              className="animate-float-gentle pointer-events-none absolute -right-3 top-3 z-20 h-5 w-5 fill-[#FF7AA8] text-[#D94F83]"
            />
            <Heart
              aria-hidden="true"
              style={{ animationDelay: '1.1s' }}
              className="animate-float-slow pointer-events-none absolute -left-3 bottom-4 z-20 h-4 w-4 fill-[#C9A7F5] text-[#7C5CBF]"
            />
          </>
        ) : null}

        {asset.auraEffect === 'dramatic' ? (
          <>
            <span
              aria-hidden="true"
              className="animate-tear-drop pointer-events-none absolute -left-2 top-8 z-20 h-3 w-2 rounded-full bg-[#60B6F7] shadow-xs"
            />
            <span
              aria-hidden="true"
              style={{ animationDelay: '0.6s' }}
              className="animate-tear-drop pointer-events-none absolute -right-2 top-10 z-20 h-3 w-2 rounded-full bg-[#60B6F7] shadow-xs"
            />
          </>
        ) : null}

        <div
          className={`relative overflow-hidden rounded-[2.1rem] border-2 bg-[#FFF8FB] shadow-[0_22px_48px_-18px_rgba(217,79,131,0.34)] transition-all duration-300 ${asset.ringColor} ${SIZE_CLASSES[size]} ${asset.motionClass}`}
        >
          {/* Persistent static fallback underneath so the mascot is NEVER blank */}
          <img
            src={neutralImage || '/assets/mascot/blue_cutout.png'}
            alt={asset.label}
            aria-hidden={activeLoaded}
            className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ${
              activeLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          />

          {/* Warm preloaded video pool — instant zero-flicker mood switch */}
          {uniqueSources.map((src) => {
            const isActive = src === asset.src;
            return (
              <video
                key={src}
                ref={(el) => {
                  videoRefs.current[src] = el;
                }}
                src={src}
                muted
                loop
                autoPlay={isActive}
                playsInline
                preload="auto"
                onLoadedData={() =>
                  setLoadedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }))
                }
                aria-label={isActive ? asset.label : undefined}
                aria-hidden={!isActive}
                className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ${
                  isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
                }`}
              />
            );
          })}

          {/* Subtle natural blinking eyelids & warm rosy happy blush */}
          {enableBlinking && (mood === 'waving' || mood === 'happy' || mood === 'neutral' || mood === 'loving' || mood === 'celebrating') ? (
            <div
              aria-hidden="true"
              data-testid="mascot-blink-layer"
              className="pointer-events-none absolute inset-0 z-15"
            >
              <span className="animate-eye-blink absolute left-[34%] top-[33%] h-[11%] w-[12%] rounded-full bg-gradient-to-b from-[#FFFFFF]/95 via-[#FCE8F0]/90 to-[#5BA7C6]/35 shadow-2xs" />
              <span className="animate-eye-blink absolute left-[52.5%] top-[33%] h-[11%] w-[12%] rounded-full bg-gradient-to-b from-[#FFFFFF]/95 via-[#FCE8F0]/90 to-[#5BA7C6]/35 shadow-2xs" />
              <span className="animate-blush-pulse absolute left-[29%] top-[44%] h-[7%] w-[11%] rounded-full bg-[#FF7EA8]/35 blur-[2px]" />
              <span className="animate-blush-pulse absolute left-[59%] top-[44%] h-[7%] w-[11%] rounded-full bg-[#FF7EA8]/35 blur-[2px]" />
            </div>
          ) : null}

          {/* Subtle glossy sweep sheen */}
          <div
            aria-hidden="true"
            className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
        </div>
      </div>
    </div>
  );
};
