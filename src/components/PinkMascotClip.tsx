import React, { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import type { PinkClipKey } from '../utils/birthdayLogic';
import type { PinkMascotVideos } from '../config/customization';

interface PinkMascotClipProps {
  clipKey: PinkClipKey;
  videos: PinkMascotVideos;
  fallbackImage: string;
  speechBubble?: string;
  motionClass?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<PinkMascotClipProps['size']>, string> = {
  sm: 'h-36 w-34 sm:h-40 sm:w-36',
  md: 'h-48 w-44 sm:h-56 sm:w-48',
  lg: 'h-56 w-52 sm:h-68 sm:w-58',
};

export const PinkMascotClip: React.FC<PinkMascotClipProps> = ({
  clipKey,
  videos,
  fallbackImage,
  speechBubble,
  motionClass = 'animate-float-slow',
  size = 'lg',
  className = '',
}) => {
  const src = videos[clipKey];
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    void el.play().catch(() => {});
    return () => {
      el.pause();
    };
  }, [src, clipKey]);

  return (
    <div
      data-testid="pink-mascot"
      data-clip={clipKey}
      className={`relative flex flex-col items-center select-none ${className}`}
    >
      {speechBubble ? (
        <div
          key={speechBubble}
          className="animate-bubble-pop relative z-20 mb-3 max-w-[290px] rounded-2xl border border-[#ECC9DC] bg-[#FFFDF9]/96 px-4 py-2.5 text-center text-[15px] font-semibold leading-snug text-[#261F33] shadow-[0_12px_28px_-14px_rgba(217,79,131,0.34)] sm:max-w-xs sm:text-base"
        >
          <span>{speechBubble}</span>
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-[#ECC9DC] bg-[#FFFDF9]"
          />
        </div>
      ) : null}

      <div key={clipKey} className="animate-mascot-pop relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-[2.6rem] bg-gradient-to-tr from-[#FAD0E4]/55 via-[#E9DAFA]/45 to-[#FCE5F0]/55 blur-md"
        />

        <Sparkles
          aria-hidden="true"
          className="animate-sparkle-twinkle pointer-events-none absolute -left-2 -top-2 z-20 h-5 w-5 text-[#E5A324]"
        />
        <Sparkles
          aria-hidden="true"
          style={{ animationDelay: '0.8s' }}
          className="animate-sparkle-twinkle pointer-events-none absolute -bottom-2 -right-2 z-20 h-4 w-4 text-[#D94F83]"
        />

        <div
          className={`relative overflow-hidden rounded-[2.1rem] border-2 border-[#ECC9DC] bg-[#E3B4BE] shadow-[0_22px_48px_-18px_rgba(217,79,131,0.35)] ${SIZE_CLASSES[size]} ${motionClass}`}
        >
          <video
            key={src}
            ref={videoRef}
            src={src}
            poster={fallbackImage}
            muted
            loop
            autoPlay
            playsInline
            preload="auto"
            aria-label={`Animated pink mascot reaction: ${clipKey}`}
            className="h-full w-full scale-[1.03] object-cover object-bottom"
          />
        </div>
      </div>
    </div>
  );
};
