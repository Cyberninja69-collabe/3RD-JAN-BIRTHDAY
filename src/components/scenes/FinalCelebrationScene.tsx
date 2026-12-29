import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, RotateCcw, Compass, Sparkles } from 'lucide-react';
import type { BirthdayConfig } from '../../config/customization';
import { formatTemplateText } from '../../utils/birthdayLogic';
import { DualMascotStage } from '../DualMascotStage';
import { useBirthdayAudio } from '../AudioController';
import {
  FireworksCanvas,
  type FireworksCanvasHandle,
} from '../FireworksCanvas';

interface FinalCelebrationSceneProps {
  config: BirthdayConfig;
  onReplay: () => void;
  onReturnToWorld: () => void;
  onGoToEnd: () => void;
}

export const FinalCelebrationScene: React.FC<FinalCelebrationSceneProps> = ({
  config,
  onReplay,
  onReturnToWorld,
  onGoToEnd,
}) => {
  const { playSfx, getNearbyBeatAccent } = useBirthdayAudio();
  const [burstCount, setBurstCount] = useState(0);
  const fireworksRef = useRef<FireworksCanvasHandle | null>(null);
  const lastAccentRef = useRef<number | null>(null);

  useEffect(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 900;
    const h = typeof window !== 'undefined' ? window.innerHeight : 700;
    const t1 = window.setTimeout(() => fireworksRef.current?.launchAt(w * 0.2, h * 0.22), 260);
    const t2 = window.setTimeout(() => fireworksRef.current?.launchAt(w * 0.8, h * 0.2), 620);
    const t3 = window.setTimeout(() => fireworksRef.current?.launchAt(w * 0.5, h * 0.14), 1020);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  // Optional subtle beat-synced firework accent on real detected strong beats (never blocks taps!)
  useEffect(() => {
    let lastLaunchAt = 0;
    const id = window.setInterval(() => {
      const accent = getNearbyBeatAccent();
      if (accent === null || accent === lastAccentRef.current) return;
      const now = Date.now();
      if (now - lastLaunchAt < 1800) return;
      lastAccentRef.current = accent;
      lastLaunchAt = now;
      const w = window.innerWidth;
      const h = window.innerHeight;
      fireworksRef.current?.launchAt(
        w * (0.18 + Math.random() * 0.64),
        h * (0.14 + Math.random() * 0.28)
      );
    }, 65);
    return () => window.clearInterval(id);
  }, [getNearbyBeatAccent]);

  const handleStageTap = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, textarea, label, [data-no-firework="true"]')) {
      return;
    }
    fireworksRef.current?.launchAt(e.clientX, e.clientY);
    playSfx('chime');
  };

  const handleLaunchShow = () => {
    playSfx('celebrate');
    fireworksRef.current?.launchShow();
  };

  const headline = formatTemplateText(config.finale.headline, config.recipientName);

  return (
    <section
      aria-label="Final birthday celebration"
      data-testid="finale-scene"
      data-burst-count={burstCount}
      onPointerDown={handleStageTap}
      className="animate-scene-enter relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-3xl cursor-pointer flex-col items-center justify-center px-5 py-8 text-center sm:px-6 sm:py-10"
    >
      <FireworksCanvas
        ref={fireworksRef}
        styleMode="mix"
        onBurstCountChange={setBurstCount}
      />
      <div className="relative z-20">
        <Sparkles
          aria-hidden="true"
          className="animate-float-sparkle pointer-events-none absolute -left-2 top-4 h-5 w-5 text-[#E5A324] sm:-left-6 sm:top-6"
        />
        <Sparkles
          aria-hidden="true"
          style={{ animationDelay: '0.8s' }}
          className="animate-float-sparkle pointer-events-none absolute -right-2 top-8 h-5 w-5 text-[#D94F83] sm:-right-5 sm:top-10"
        />
        <DualMascotStage
          config={config}
          blueMood="celebrating"
          pinkClip="hug_heart"
          speechBubble={`Always stay this awesome, ${config.recipientName}! 💖`}
          excited
        />
      </div>

      <p className="relative z-20 mt-7 text-sm font-semibold tracking-wide text-[#C43C72] sm:text-base">
        {config.finale.eyebrow}
      </p>

      <h1 className="caption-3d-fun font-display relative z-20 mt-3 text-balance text-4xl font-bold tracking-tight sm:text-6xl">
        {headline}
      </h1>

      <p className="relative z-20 mt-5 max-w-xl text-base font-medium leading-relaxed text-[#564A6A] sm:text-lg">
        {formatTemplateText(config.finale.message, config.recipientName)}
      </p>

      <div
        aria-label="Aadvika and Rudransh keepsake stickers"
        className="relative z-20 mt-6 flex flex-wrap items-end justify-center gap-2 sm:flex-nowrap sm:gap-3"
      >
        <img
          src={config.media.customStickers.couple.kiss}
          alt="Couple kiss sticker"
          draggable={false}
          className="h-18 w-18 -rotate-[6deg] object-contain drop-shadow-[0_10px_14px_rgba(169,45,91,0.22)] transition-transform duration-300 hover:scale-110 hover:rotate-0 sm:h-22 sm:w-22"
        />
        <img
          src={config.media.customStickers.aadvika.blush}
          alt="Blushing Aadvika sticker"
          draggable={false}
          className="h-18 w-18 rotate-[4deg] object-contain drop-shadow-[0_10px_14px_rgba(169,45,91,0.22)] transition-transform duration-300 hover:scale-110 hover:rotate-0 sm:h-22 sm:w-22"
        />
        <img
          src={config.media.customStickers.couple.forever}
          alt="Together Forever Aadvika and Rudransh sticker"
          draggable={false}
          className="animate-gentle-bob-3d h-24 w-24 object-contain drop-shadow-[0_14px_20px_rgba(169,45,91,0.28)] transition-transform duration-300 hover:scale-110 sm:h-28 sm:w-28"
        />
        <img
          src={config.media.customStickers.rudransh.blush}
          alt="Blushing Rudransh sticker"
          draggable={false}
          className="h-18 w-18 -rotate-[4deg] object-contain drop-shadow-[0_10px_14px_rgba(74,40,98,0.22)] transition-transform duration-300 hover:scale-110 hover:rotate-0 sm:h-22 sm:w-22"
        />
        <img
          src={config.media.customStickers.couple.backHug}
          alt="Couple back hug sticker"
          draggable={false}
          className="h-18 w-18 rotate-[6deg] object-contain drop-shadow-[0_10px_14px_rgba(169,45,91,0.22)] transition-transform duration-300 hover:scale-110 hover:rotate-0 sm:h-22 sm:w-22"
        />
      </div>

      {/* Compact Auto-Mix Fireworks Launcher */}
      <div
        data-no-firework="true"
        className="relative z-20 mt-6 flex w-full max-w-sm flex-col items-center gap-2.5 rounded-3xl border border-[#F0CDE0] bg-[#FFFDF9]/92 px-5 py-4 shadow-[0_12px_28px_-14px_rgba(169,45,91,0.28)] backdrop-blur-xs"
      >
        <button
          type="button"
          data-testid="launch-fireworks-btn"
          onClick={handleLaunchShow}
          className="btn-3d-primary inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold text-white sm:text-sm"
        >
          <Sparkles className="h-4 w-4" />
          <span>Launch Firework Show</span>
        </button>
        <p className="text-[11px] font-medium text-[#7B4B62]">
          Tap anywhere around the screen for fireworks!
        </p>
      </div>

      <div className="relative z-20 mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          data-testid="go-to-end-btn"
          onClick={() => {
            playSfx('chime');
            onGoToEnd();
          }}
          className="btn-3d-primary inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94F83]"
        >
          <span>See Final Page</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => {
            playSfx('chime');
            onReplay();
          }}
          className="btn-3d-secondary inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full border border-[#E8C8DC] px-6 py-3.5 text-sm font-bold text-[#261F33] hover:border-[#D94F83]"
        >
          <RotateCcw className="h-4 w-4 text-[#D94F83]" />
          <span>{config.finale.replayLabel}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playSfx('pop');
            onReturnToWorld();
          }}
          className="btn-3d-secondary inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full border border-[#E8C8DC] px-6 py-3.5 text-sm font-bold text-[#261F33] hover:border-[#D94F83]"
        >
          <Compass className="h-4 w-4 text-[#D94F83]" />
          <span>Explore Hub</span>
        </button>
      </div>
    </section>
  );
};
