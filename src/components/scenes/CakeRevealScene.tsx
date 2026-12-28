import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import type { BirthdayConfig } from '../../config/customization';
import { formatTemplateText } from '../../utils/birthdayLogic';
import { Mascot } from '../Mascot';
import { useBirthdayAudio } from '../AudioController';

interface CakeRevealSceneProps {
  config: BirthdayConfig;
  showHubLink?: boolean;
  onBackToWorld: () => void;
  onFinishJourney: () => void;
  onCelebrationBurst: () => void;
  onWishBurst: () => void;
}

export const CakeRevealScene: React.FC<CakeRevealSceneProps> = ({
  config,
  showHubLink = false,
  onBackToWorld,
  onFinishJourney,
  onCelebrationBurst,
  onWishBurst,
}) => {
  const { playSfx, muted } = useBirthdayAudio();
  const [stage, setStage] = useState<'ready' | 'playing' | 'revealed'>('ready');
  const [wishMade, setWishMade] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prankVideoRef = useRef<HTMLVideoElement | null>(null);
  const prankCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    const prankEl = prankVideoRef.current;
    return () => {
      if (el) el.pause();
      if (prankEl) prankEl.pause();
    };
  }, []);

  const startCakeReveal = () => {
    setStage('playing');
    playSfx('whoosh');
    const el = videoRef.current;
    if (el) {
      el.currentTime = 0;
      el.muted = muted;
      void el.play().catch(() => {
        el.muted = true;
        void el.play().catch(() => {});
      });
    }
  };

  const handleVideoEnded = () => {
    const el = videoRef.current;
    if (el && el.duration && el.currentTime < el.duration - 0.25) {
      el.currentTime = Math.max(0, el.duration - 0.15);
      el.pause();
    }
    setStage('revealed');
    playSfx('celebrate');
    onCelebrationBurst();
  };

  const playPrankClip = () => {
    const prankEl = prankVideoRef.current;
    if (!prankEl) return;
    prankEl.currentTime = 0;
    prankEl.muted = muted;
    void prankEl.play().catch(() => {
      prankEl.muted = true;
      void prankEl.play().catch(() => {});
    });
  };

  const handleMakeWish = () => {
    setWishMade(true);
    playSfx('wish');
    onWishBurst();
    window.setTimeout(() => {
      playPrankClip();
      prankCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const headline = formatTemplateText(
    config.cake.celebrationHeadline,
    config.recipientName
  );
  const wishGranted = formatTemplateText(
    config.cake.wishGrantedMessage,
    config.recipientName
  );

  return (
    <section
      aria-label="The birthday cake reveal"
      data-testid="cake-reveal-scene"
      className="animate-scene-enter relative z-10 mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#D94F83]">05 · Cake &amp; Wish</p>
          <h1 className="heading-3d font-display mt-1 text-3xl font-semibold text-[#261F33] sm:text-4xl">
            {stage === 'revealed' ? headline : 'A Sweet Moment Awaits'}
          </h1>
        </div>
      </div>

      {stage === 'ready' ? (
        <div className="flex flex-col items-center rounded-[2rem] border border-[#EED8E5] bg-[#FFFDF9]/95 px-6 py-10 text-center shadow-sm sm:py-12">
          <div className="relative flex flex-col items-center justify-center sm:flex-row">
            <Mascot
              mood="waving"
              videos={config.media.mascotVideos}
              neutralImage={config.media.mascotNeutralImage}
              speechBubble={`Cake time, ${config.recipientName}! Zero calories count today!`}
              size="lg"
            />
            <div className="-mt-2 flex items-center justify-center gap-12 sm:contents">
              <img
                src={config.media.customStickers.aadvika.cheer}
                alt="Cheering Aadvika sticker"
                draggable={false}
                className="animate-float-slow pointer-events-none z-20 h-[84px] w-[84px] -rotate-[8deg] object-contain drop-shadow-[0_10px_14px_rgba(169,45,91,0.24)] sm:absolute sm:-left-26 sm:bottom-4 sm:h-24 sm:w-24"
              />
              <img
                src={config.media.customStickers.rudransh.cheer}
                alt="Cheering Rudransh sticker"
                draggable={false}
                style={{ animationDelay: '0.5s' }}
                className="animate-float-gentle pointer-events-none z-20 h-[84px] w-[84px] rotate-[8deg] object-contain drop-shadow-[0_10px_14px_rgba(74,40,98,0.24)] sm:absolute sm:-right-26 sm:bottom-4 sm:h-24 sm:w-24"
              />
            </div>
          </div>

          <p className="mt-6 max-w-md text-base font-medium text-[#564A6A]">
            {config.cake.introLabel}
          </p>

          <button
            type="button"
            onClick={startCakeReveal}
            className="btn-3d-primary mt-7 inline-flex min-h-12 items-center gap-2.5 whitespace-nowrap rounded-full px-8 py-4 text-sm font-bold tracking-wide text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94F83]"
          >
            <Sparkles className="h-4 w-4" />
            <span>REVEAL THE CAKE!</span>
          </button>
        </div>
      ) : null}

      <div
        className={`relative overflow-hidden rounded-[2rem] border border-[#E8D5E2] bg-[#F4D9E6] shadow-[0_24px_60px_-24px_rgba(93,68,125,0.35)] transition-opacity duration-500 ${
          stage === 'ready' || wishMade ? 'pointer-events-none hidden' : 'block'
        }`}
      >
        <div className="relative aspect-video w-full">
          <video
            ref={videoRef}
            src={config.media.cakeVideo}
            playsInline
            preload="metadata"
            onEnded={handleVideoEnded}
            aria-label="3D animated strawberry birthday cake reveal with lit candles"
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      {stage === 'playing' ? (
        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-[#5D5370]">
            Lighting the candles with extra sparkle...
          </p>
          <button
            type="button"
            onClick={handleVideoEnded}
            className="text-xs font-semibold text-[#D94F83] hover:text-[#261F33]"
          >
            Skip to celebration
          </button>
        </div>
      ) : null}

      {/* Prank Cake-Throw Video + Big 3D Hinglish Caption Revealed on "MAKE A BIRTHDAY WISH" */}
      {stage === 'revealed' && wishMade ? (
        <div
          ref={prankCardRef}
          data-testid="cake-prank-reveal"
          className="animate-mascot-pop card-3d-luxe relative mb-7 overflow-hidden rounded-[2rem] border-2 border-[#E6A9C4] bg-gradient-to-b from-[#FFF2F7] via-[#FFFDF9] to-[#FCE6F0] p-4 sm:p-6"
        >
          {/* Subtle glossy sweep across prank header */}
          <div
            aria-hidden="true"
            className="animate-glint-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
          />

          <div className="relative mb-4 text-center">
            <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
              <img
                src={config.media.customStickers.couple.fight}
                alt="Playful couple fight sticker"
                draggable={false}
                className="animate-playful-wiggle h-18 w-18 shrink-0 object-contain drop-shadow-[0_10px_14px_rgba(169,45,91,0.26)] sm:h-22 sm:w-22"
              />
              <div className="text-center sm:text-left">
                <span className="bubble-3d inline-flex items-center gap-1.5 rounded-full border border-[#F0BBD1] bg-white/95 px-4 py-1 text-xs font-extrabold uppercase tracking-[0.16em] text-[#B83262]">
                  <Sparkles className="h-3.5 w-3.5 text-[#E5A324]" />
                  Special Treat Delivery
                  <Sparkles className="h-3.5 w-3.5 text-[#E5A324]" />
                </span>
                <h2
                  data-testid="wish-prank-caption"
                  className="caption-3d-fun font-display mt-2.5 text-balance text-2xl font-extrabold leading-snug sm:text-[32px]"
                >
                  Sharam nahi aati?! Apne hi birthday pe mere se itna kuch le liya aur kuch diya bhi nahi! 😂🎂
                </h2>
              </div>
            </div>
          </div>

          <div className="relative mx-auto aspect-video max-w-3xl overflow-hidden rounded-[1.4rem] border-2 border-[#E8B6CB] bg-[#F7DFE8] shadow-[0_18px_34px_-14px_rgba(145,32,76,0.34)]">
            <video
              ref={prankVideoRef}
              data-testid="cake-prank-video"
              src={config.media.cakePrankVideo}
              playsInline
              autoPlay
              controls
              preload="auto"
              muted={muted}
              aria-label="Cute cake throw prank animation where blue mascot throws cake, runs away, and shouts sorry while pink mascot chases"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="relative mt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={playPrankClip}
              className="btn-3d-secondary inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-[#E5B8CC] px-5 py-2.5 text-xs font-bold text-[#8C3758] hover:border-[#D94F83] sm:text-sm"
            >
              <RotateCcw className="h-4 w-4 text-[#D94F83]" />
              <span>Replay Cake Prank</span>
            </button>
          </div>
        </div>
      ) : null}

      {stage === 'revealed' ? (
        <div className="animate-text-rise card-3d-luxe mt-6 grid grid-cols-1 items-center gap-6 rounded-[2rem] border border-[#EED8E5] bg-[#FFFDF9]/96 p-6 sm:p-8 md:grid-cols-12">
          <div className="flex justify-center md:col-span-4">
            <Mascot
              mood="celebrating"
              videos={config.media.mascotVideos}
              neutralImage={config.media.mascotNeutralImage}
              speechBubble={
                wishMade
                  ? 'Hehe sorry sorry! Gussa mat hona yaar! 😂🎂'
                  : 'Make your wish before the candles melt!'
              }
              size="sm"
            />
          </div>

          <div className="text-center md:col-span-8 md:text-left">
            <p className="text-base font-medium leading-relaxed text-[#463C59]">
              {wishMade ? wishGranted : config.cake.wishPrompt}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <button
                type="button"
                onClick={handleMakeWish}
                data-testid="make-wish-btn"
                className="btn-3d-primary inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-bold text-white"
              >
                <Sparkles className="h-4 w-4" />
                <span>{wishMade ? 'PLAY CAKE SURPRISE AGAIN' : 'MAKE A WISH'}</span>
              </button>

              <button
                type="button"
                onClick={onFinishJourney}
                className="btn-3d-secondary inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-[#E8C8DC] px-6 py-3.5 text-sm font-bold text-[#261F33] hover:border-[#D94F83]"
              >
                <span>Next: One Last Surprise</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="mt-8 flex items-center justify-between border-t border-[#EAD8E8] pt-6">
        {showHubLink ? (
          <button
            type="button"
            onClick={onBackToWorld}
            className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#5D5370] hover:text-[#261F33]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Hub</span>
          </button>
        ) : (
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A8AB2]">
            Chapter 5 of 6
          </span>
        )}
      </div>
    </section>
  );
};
