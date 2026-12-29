import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, FastForward, Heart } from 'lucide-react';
import type { BirthdayConfig } from '../../config/customization';
import { getNoReactionForCount } from '../../utils/birthdayLogic';
import { Mascot } from '../Mascot';
import { DualMascotStage } from '../DualMascotStage';
import { useBirthdayAudio } from '../AudioController';

interface ChoiceSceneProps {
  config: BirthdayConfig;
  onAccept: () => void;
  onConfettiBurst: () => void;
}

export const ChoiceScene: React.FC<ChoiceSceneProps> = ({
  config,
  onAccept,
  onConfettiBurst,
}) => {
  const { playSfx, setAudioCue } = useBirthdayAudio();
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [playingCarry, setPlayingCarry] = useState(false);
  const [carryReady, setCarryReady] = useState(false);

  const carryVideoRef = useRef<HTMLVideoElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const finishedRef = useRef(false);
  const acceptedNavigatedRef = useRef(false);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      carryVideoRef.current?.pause();
    };
  }, [clearTimers]);

  const navigateNow = useCallback(() => {
    if (acceptedNavigatedRef.current) return;
    acceptedNavigatedRef.current = true;
    clearTimers();
    onAccept();
  }, [clearTimers, onAccept]);

  const finishCarryAndCelebrate = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearTimers();
    carryVideoRef.current?.pause();
    setPlayingCarry(false);
    setAccepted(true);
    setAudioCue('yesCelebration');
    playSfx('carryLand');
    timersRef.current.push(
      window.setTimeout(() => {
        playSfx('celebrate');
      }, 180)
    );
    onConfettiBurst();
    // Hold the happy Blue + Pink celebration clearly on screen
    const id = window.setTimeout(() => {
      navigateNow();
    }, 2600);
    timersRef.current.push(id);
  }, [clearTimers, navigateNow, onConfettiBurst, playSfx, setAudioCue]);

  const startCarrySequence = useCallback(() => {
    if (playingCarry || finishedRef.current) return;

    if (prefersReducedMotion) {
      playSfx('chime');
      finishCarryAndCelebrate();
      return;
    }

    // Smooth sparkle crossfade straight into the muted carry sequence (ZERO water curtain)
    setAudioCue('carry');
    playSfx('whoosh');
    setPlayingCarry(true);

    timersRef.current.push(
      window.setTimeout(() => {
        playSfx('carryStep');
      }, 750)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        playSfx('carryStep');
      }, 2200)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        const el = carryVideoRef.current;
        if (!el) return;
        el.currentTime = 0;
        el.muted = true;
        void el.play().catch(() => {});
      }, 80)
    );

    // Safety timeout in case a mobile browser stalls onended
    timersRef.current.push(
      window.setTimeout(() => {
        finishCarryAndCelebrate();
      }, 10800)
    );
  }, [finishCarryAndCelebrate, playSfx, playingCarry, prefersReducedMotion, setAudioCue]);

  const handleNoClick = () => {
    if (accepted || playingCarry) return;
    setAudioCue('notYet');
    playSfx('boop');
    const nextNo = noCount + 1;
    setNoCount(nextNo);
    // Tap 1: Angry / Shocked
    // Tap 2: Loving heart
    // Tap 3: Dramatic crying
    // Tap 4+: Seamless carry animation (no water curtain, no voice-over)
    if (nextNo >= 4) {
      startCarrySequence();
    }
  };

  const handleYesClick = () => {
    if (accepted || playingCarry) return;
    setAccepted(true);
    setAudioCue('yesCelebration');
    playSfx('celebrate');
    onConfettiBurst();
    // Keep the happy celebration visible long enough to enjoy (3.6s)
    const id = window.setTimeout(() => {
      navigateNow();
    }, 3600);
    timersRef.current.push(id);
  };

  const handleSkipSequence = () => {
    if (finishedRef.current) return;
    playSfx('chime');
    finishCarryAndCelebrate();
  };

  const reaction = getNoReactionForCount(noCount);
  const mascotMood = noCount > 0 ? reaction.mood : 'waving';
  const speechBubble = noCount > 0 ? reaction.bubble : undefined;

  const reactionStickerSrc = accepted
    ? config.media.customStickers.couple.forever
    : noCount === 0
      ? config.media.customStickers.couple.peace
      : noCount === 1
        ? config.media.customStickers.aadvika.grumpy
        : noCount === 2
          ? config.media.customStickers.couple.pillowPeek
          : config.media.customStickers.couple.pout;

  const reactionStickerAlt = accepted
    ? 'Aadvika and Rudransh Together Forever sticker'
    : noCount === 1
      ? 'Playfully grumpy Aadvika sticker'
      : 'Cute Aadvika and Rudransh reaction sticker';

  return (
    <section
      aria-label="The mascot's big question"
      data-testid="choice-scene"
      data-stage={accepted ? 'accepted' : playingCarry ? 'carry-sequence' : 'idle'}
      data-no-count={noCount}
      className="animate-scene-enter relative z-10 mx-auto flex min-h-[calc(100dvh-4.5rem)] w-full max-w-2xl flex-col items-center justify-center overflow-hidden px-4 py-5 text-center sm:px-6 sm:py-8"
    >
      {playingCarry && !accepted ? (
        <div className="mb-2 flex w-full max-w-xl justify-end">
          <button
            type="button"
            onClick={handleSkipSequence}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#ECC9DC] bg-[#FFFDF9]/92 px-4 py-2 text-xs font-semibold text-[#261F33] transition-colors hover:border-[#D94F83] hover:text-[#D94F83]"
          >
            <FastForward className="h-3.5 w-3.5 text-[#D94F83]" />
            <span>Skip</span>
          </button>
        </div>
      ) : null}

      <h2 className="heading-3d font-display text-balance text-3xl font-bold tracking-tight sm:text-5xl">
        {accepted
          ? 'Yay! Surprise Mode Officially On!'
          : playingCarry
            ? 'Ruko Zara, Ye Dekho!'
            : noCount === 3
              ? 'Sach Mein Phir Se "Not Yet"?!'
              : config.choice.headline}
      </h2>

      <p className="mt-2.5 max-w-md text-[16px] font-medium leading-relaxed text-[#564A6A] sm:text-lg">
        {accepted
          ? 'Good vibes, full masti aur zero boring moments—chalo shuru karte hain!'
          : playingCarry
            ? 'Seedha YES pe le ja raha hoon—koi bahana nahi chalega!'
            : config.choice.question}
      </p>

      {/* Happy Celebration State (Blue + Pink Duo held for 3.6s!) */}
      {accepted ? (
        <div className="animate-mascot-pop relative mt-5 flex flex-col items-center">
          <div className="mb-3 flex items-end justify-center gap-2 sm:gap-4">
            <img
              src={config.media.customStickers.aadvika.excited}
              alt="Excited Aadvika sticker"
              draggable={false}
              className="animate-float-slow h-22 w-22 -rotate-[8deg] object-contain drop-shadow-[0_12px_18px_rgba(169,45,91,0.28)] sm:h-28 sm:w-28"
            />
            <img
              src={reactionStickerSrc}
              alt={reactionStickerAlt}
              draggable={false}
              className="animate-gentle-bob-3d h-32 w-32 object-contain drop-shadow-[0_16px_22px_rgba(169,45,91,0.32)] sm:h-38 sm:w-38"
            />
            <img
              src={config.media.customStickers.rudransh.cheer}
              alt="Cheering sticker"
              draggable={false}
              style={{ animationDelay: '0.45s' }}
              className="animate-float-gentle h-22 w-22 rotate-[8deg] object-contain drop-shadow-[0_12px_18px_rgba(74,40,98,0.28)] sm:h-28 sm:w-28"
            />
          </div>

          <DualMascotStage
            config={config}
            blueMood="celebrating"
            pinkClip="excited_halo"
            speechBubble="Yeh hui na baat! Chalo pehle tumhara letter kholte hain! 💖"
            excited
          />

          <button
            type="button"
            onClick={navigateNow}
            className="btn-3d-primary mt-6 inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold text-white"
          >
            <span>Let’s Start</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      ) : null}

      {/* Standard Choice Mascot Stage (Tap 1: Shocked/Angry, Tap 2: Loving Heart, Tap 3: Dramatic Crying) */}
      {!playingCarry && !accepted ? (
        <div className="relative mt-6 flex flex-col items-center">
          <div className="relative flex flex-col items-center justify-center sm:flex-row">
            <Mascot
              mood={mascotMood}
              videos={config.media.mascotVideos}
              neutralImage={config.media.mascotNeutralImage}
              speechBubble={speechBubble}
              enableBlinking={noCount === 0}
              size="lg"
            />
            <img
              key={noCount}
              src={reactionStickerSrc}
              alt={reactionStickerAlt}
              draggable={false}
              className="animate-mascot-pop pointer-events-none z-20 -mt-2 h-[96px] w-[96px] rotate-[7deg] object-contain drop-shadow-[0_12px_18px_rgba(169,45,91,0.3)] sm:mt-0 sm:absolute sm:-right-26 sm:top-0 sm:h-[118px] sm:w-[118px]"
            />
          </div>

          {reaction.helperLine && noCount > 0 ? (
            <p className="mt-3 max-w-sm text-sm font-medium text-[#D94F83]">
              {reaction.helperLine}
            </p>
          ) : null}
        </div>
      ) : null}

      {/* Muted, cropped, seamlessly blended Carry Stage (NO voice-over, NO video border box) */}
      <div
        className={`relative mx-auto flex w-full items-center justify-center transition-opacity duration-500 ${
          playingCarry && !accepted
            ? 'mt-4 max-w-[660px] opacity-100'
            : 'pointer-events-none fixed -left-[9999px] h-0 w-0 opacity-0'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(247,191,214,0.5),rgba(232,208,248,0.28)_58%,transparent_76%)] blur-2xl"
        />
        <div className="seamless-video-blend relative aspect-video w-full shrink-0">
          <video
            ref={carryVideoRef}
            src={config.media.carrySequenceVideo}
            poster={config.media.carryPosterImage}
            muted
            playsInline
            preload="auto"
            onCanPlay={() => setCarryReady(true)}
            onEnded={finishCarryAndCelebrate}
            aria-label="Blue mascot gently lifting the pink mascot from Not Yet over to Yes, Show Me!"
            className={`h-full w-full object-cover transition-opacity duration-300 ${
              carryReady ? 'opacity-100' : 'opacity-95'
            }`}
          />
        </div>
      </div>

      {/* Side-by-Side Choice Buttons */}
      {!playingCarry && !accepted ? (
        <div className="relative z-20 mt-6 grid w-full max-w-[390px] grid-cols-2 items-center gap-3 sm:mt-7 sm:gap-4">
          <button
            type="button"
            onClick={handleYesClick}
            className="btn-3d-primary inline-flex min-h-12 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-3 text-[13px] font-bold tracking-wide text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CBF] sm:px-5 sm:text-sm"
          >
            <Heart className="h-3.5 w-3.5 fill-white/90" />
            <span>{config.choice.yesLabel}</span>
          </button>

          <button
            type="button"
            onClick={handleNoClick}
            className="btn-3d-secondary min-h-12 w-full whitespace-nowrap rounded-full border border-[#DEC9DB] px-3 py-3 text-[13px] font-bold tracking-wide text-[#564A6A] hover:border-[#CFA9CA] hover:text-[#261F33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CBF] sm:px-5 sm:text-sm"
          >
            {config.choice.noLabel}
          </button>
        </div>
      ) : null}
    </section>
  );
};
