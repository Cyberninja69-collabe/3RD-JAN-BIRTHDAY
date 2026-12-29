import React, { useEffect, useState } from 'react';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import type { BirthdayConfig } from '../../config/customization';
import { formatTemplateText, type MascotMood } from '../../utils/birthdayLogic';
import { Mascot } from '../Mascot';
import { useBirthdayAudio } from '../AudioController';

interface IntroSceneProps {
  config: BirthdayConfig;
  onStart: () => void;
}

const INTRO_EXPRESSION_CYCLE: MascotMood[] = [
  'waving',
  'loving',
  'celebrating',
  'waving',
];

export const IntroScene: React.FC<IntroSceneProps> = ({ config, onStart }) => {
  const { playSfx, startMusicFromGesture } = useBirthdayAudio();
  const [stage, setStage] = useState(0);
  const [expressionIndex, setExpressionIndex] = useState(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setStage(1), 160);
    const t2 = window.setTimeout(() => setStage(2), 340);
    const t3 = window.setTimeout(() => setStage(3), 500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  // Gentle happy facial expression shifts throughout the intro sequence
  useEffect(() => {
    const interval = window.setInterval(() => {
      setExpressionIndex((prev) => (prev + 1) % INTRO_EXPRESSION_CYCLE.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  const greeting = formatTemplateText(config.intro.greeting, config.recipientName);
  const activeMood = INTRO_EXPRESSION_CYCLE[expressionIndex];

  return (
    <section
      aria-label="Birthday introduction"
      className="animate-scene-enter relative z-10 mx-auto flex min-h-[calc(100dvh-4.5rem)] w-full max-w-3xl flex-col items-center justify-center px-5 py-6 text-center sm:px-6 sm:py-10"
    >
      <div className="relative mb-5 flex flex-col items-center justify-center sm:mb-6 sm:flex-row">
        <Sparkles
          aria-hidden="true"
          className="animate-float-sparkle pointer-events-none absolute left-1 top-2 h-5 w-5 text-[#E5A324] sm:-left-10"
        />
        <Sparkles
          aria-hidden="true"
          style={{ animationDelay: '0.9s' }}
          className="animate-float-sparkle pointer-events-none absolute right-2 top-6 h-4 w-4 text-[#D94F83] sm:-right-8"
        />

        <Mascot
          mood={activeMood}
          videos={config.media.mascotVideos}
          neutralImage={config.media.mascotNeutralImage}
          enableBlinking
          size="lg"
        />

        <div className="-mt-3 flex items-center justify-center gap-12 sm:contents">
          {/* Aadvika die-cut sticker flanking left */}
          <img
            src={config.media.customStickers.aadvika.cheer}
            alt="Cheering Aadvika sticker"
            draggable={false}
            className="animate-float-slow pointer-events-none z-20 h-[84px] w-[84px] -rotate-[8deg] object-contain drop-shadow-[0_12px_18px_rgba(169,45,91,0.28)] transition-transform duration-300 hover:scale-110 sm:absolute sm:-left-28 sm:bottom-4 sm:h-[108px] sm:w-[108px]"
          />

          {/* Rudransh die-cut sticker flanking right */}
          <img
            src={config.media.customStickers.rudransh.point}
            alt="Winking Rudransh sticker"
            draggable={false}
            style={{ animationDelay: '0.55s' }}
            className="animate-float-gentle pointer-events-none z-20 h-[84px] w-[84px] rotate-[8deg] object-contain drop-shadow-[0_12px_18px_rgba(74,40,98,0.28)] transition-transform duration-300 hover:scale-110 sm:absolute sm:-right-28 sm:bottom-4 sm:h-[108px] sm:w-[108px]"
          />
        </div>
      </div>

      <p className="animate-text-rise inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tracking-wide text-[#C43C72] sm:gap-2 sm:text-base">
        <Heart className="animate-pulse-soft h-3.5 w-3.5 shrink-0 fill-[#F07AA7] text-[#D94F83] sm:h-4 sm:w-4" />
        <span>{config.intro.kicker}</span>
      </p>

      <h1
        className={`heading-3d font-display mt-3 text-balance text-5xl font-bold tracking-tight transition-all duration-500 sm:text-7xl ${
          stage >= 1 ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        {greeting}
      </h1>

      <p
        className={`mt-4 max-w-lg text-[16px] font-medium leading-relaxed text-[#564A6A] transition-all duration-500 sm:text-lg ${
          stage >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        {config.intro.subtitle}
      </p>

      <p
        className={`mt-3 text-xs font-bold uppercase tracking-[0.18em] text-[#9E2B57]/85 transition-all duration-500 sm:text-[13px] ${
          stage >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        From {config.senderName} · For {config.recipientName}
      </p>

      <div
        className={`mt-8 transition-all duration-500 ${
          stage >= 3 ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            startMusicFromGesture();
            playSfx('chime');
            onStart();
          }}
          className="btn-3d-primary group inline-flex min-h-12 items-center gap-3 whitespace-nowrap rounded-full px-8 py-4 text-sm font-bold tracking-wide text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94F83]"
        >
          <span>{config.intro.ctaLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </section>
  );
};
