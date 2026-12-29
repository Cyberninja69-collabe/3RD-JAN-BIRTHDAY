import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import type { BirthdayConfig } from '../../config/customization';
import { MilkBottle3D } from '../MilkBottle3D';
import { useBirthdayAudio } from '../AudioController';

interface MilkPrankSceneProps {
  config: BirthdayConfig;
  showHubLink?: boolean;
  onBackToWorld: () => void;
  onNextStop: () => void;
  onConfettiBurst: () => void;
}

const KITTEN_PRANK_IMAGE = '/assets/aistudio/image_419e824e.png';

export const MilkPrankScene: React.FC<MilkPrankSceneProps> = ({
  config,
  showHubLink = false,
  onBackToWorld,
  onNextStop,
  onConfettiBurst,
}) => {
  const { playSfx, triggerPrankDuck } = useBirthdayAudio();
  const [stage, setStage] = useState<'teaser' | 'shaking' | 'revealed'>('teaser');
  const [countdown, setCountdown] = useState(3);
  const [bottleWiggling, setBottleWiggling] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const handleOpenMystery = () => {
    if (stage !== 'teaser') return;
    clearTimers();
    playSfx('whoosh');
    setStage('shaking');
    setCountdown(3);

    timersRef.current.push(
      window.setTimeout(() => {
        playSfx('pop');
        setCountdown(2);
      }, 420)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        playSfx('pop');
        setCountdown(1);
      }, 840)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        triggerPrankDuck();
        playSfx('prankDuck');
        onConfettiBurst();
        setStage('revealed');
      }, 1260)
    );
  };

  const handleReplay = () => {
    clearTimers();
    playSfx('pop');
    setStage('teaser');
  };

  const handleBottlePoke = () => {
    playSfx('pop');
    setBottleWiggling(true);
    window.setTimeout(() => setBottleWiggling(false), 620);
  };

  return (
    <section
      aria-label="Special mystery surprise"
      data-testid="milk-prank-scene"
      data-revealed={stage === 'revealed' ? 'true' : 'false'}
      data-stage={stage}
      className="animate-scene-enter relative z-10 mx-auto flex min-h-[calc(100dvh-4.5rem)] w-full max-w-4xl flex-col justify-between px-4 py-3 sm:px-6 sm:py-6"
    >
      {/* Top Heading */}
      <div className="mx-auto max-w-xl text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D94F83] sm:text-xs">
          06 · One Last Surprise
        </p>
        <h1 className="heading-3d font-display mt-1 text-balance text-2xl font-bold text-[#261F33] sm:text-4xl">
          {stage === 'revealed'
            ? 'SURPRISE!! OMENDRA EDITION 😂🍼'
            : stage === 'shaking'
              ? `Wait For It… ${countdown}! 👀`
              : 'Wait… Ek Last Secret! 👀'}
        </h1>
      </div>

      {/* ZERO-SCROLL Single-Screen Center Stage */}
      <div className="my-auto flex flex-1 flex-col items-center justify-center py-3">
        {stage !== 'revealed' ? (
          <div className="relative flex w-full max-w-md flex-col items-center text-center">
            {/* Mystery Anticipation Glow */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,216,138,0.65)_0%,rgba(249,168,212,0.42)_48%,transparent_72%)] blur-xl transition-all duration-500 ${
                stage === 'shaking' ? 'scale-125 opacity-100' : 'scale-90 opacity-70'
              }`}
            />

            <p className="relative z-10 max-w-xs text-[14.5px] font-medium leading-relaxed text-[#56435E] sm:max-w-sm sm:text-base">
              {stage === 'shaking'
                ? 'Bottle shake ho rahi hai… ready raho! 😂'
                : 'Mood bahut achha ho gaya hoga na? Chalo dekhte hain is secret bottle ke andar kya chhupa hai…'}
            </p>

            {/* Big Prominent Mystery 3D Milk Bottle (NO spoilers on label!) */}
            <div className="relative z-10 my-3 flex items-center justify-center sm:my-4">
              <MilkBottle3D
                size="lg"
                badgeTitle={stage === 'shaking' ? '?! ?!' : 'SECRET'}
                badgeSub={stage === 'shaking' ? 'Opening…' : 'Tap To Reveal'}
                wiggling={stage === 'shaking'}
                onClick={handleOpenMystery}
                ariaLabel="Tap secret 3D milk bottle to reveal the final surprise"
              />
            </div>

            <button
              type="button"
              onClick={handleOpenMystery}
              disabled={stage === 'shaking'}
              data-testid="milk-open-btn"
              className="btn-3d-primary relative z-10 mt-1 inline-flex min-h-12 items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white disabled:opacity-80"
            >
              <Sparkles className="h-4 w-4" />
              <span>{stage === 'shaking' ? `Revealing in ${countdown}...` : 'SHAKE & OPEN! 🍼'}</span>
            </button>
          </div>
        ) : (
          /* IN-PLACE REVEAL — Fits completely in 1 screen on BOTH mobile & desktop! */
          <div
            data-testid="milk-prank-reveal"
            className="animate-mascot-pop relative mx-auto flex w-full max-w-2xl flex-col items-center rounded-[2rem] border-2 border-[#E6B1C9] bg-gradient-to-b from-[#FFF5F9] via-[#FFFFFF] to-[#FCEAF2] px-4 py-4 text-center shadow-[0_24px_50px_-18px_rgba(169,45,91,0.34)] sm:px-7 sm:py-6"
          >
            <h2 className="caption-3d-fun font-display text-balance text-xl font-extrabold leading-snug sm:text-3xl">
              Finally {config.recipientName}! Tumne Omendra ka cute sa kitten adopt kar liya—officially cat-mom ban gayi ho ab! 😂🐱🍼
            </h2>

            <div className="relative mt-3 flex w-full items-center justify-center gap-2 sm:gap-5">
              <img
                src={KITTEN_PRANK_IMAGE}
                alt="Pink cat mascot proudly holding a cute baby kitten drinking from a milk bottle"
                draggable={false}
                className="max-h-[210px] w-auto max-w-[72%] object-contain mix-blend-multiply drop-shadow-[0_14px_22px_rgba(140,42,80,0.2)] sm:max-h-[260px]"
              />
              <div className="shrink-0 -rotate-6">
                <MilkBottle3D
                  size="sm"
                  wiggling={bottleWiggling}
                  onClick={handleBottlePoke}
                  ariaLabel="Tap Omendra mini milk bottle"
                />
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#E5B86D] bg-[#FFF9EC] px-3 py-1 text-[11px] font-bold text-[#9A5B14]">
                <Sparkles className="h-3 w-3 text-[#D99B26]" />
                Omendra’s Special Desi Royal Milk
              </span>
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1 rounded-full border border-[#ECC9DC] bg-white px-3 py-1 text-[11px] font-semibold text-[#8C3758] hover:border-[#D94F83]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Replay</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Chapter Footer */}
      <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-3 border-t border-[#EAD8E8] pt-3.5 sm:pt-4">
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
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A8AB2] sm:text-xs">
            Chapter 6 of 6
          </span>
        )}

        <button
          type="button"
          onClick={() => {
            playSfx('chime');
            onNextStop();
          }}
          className="btn-3d-primary inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-bold text-white sm:min-h-12 sm:px-7 sm:py-3.5"
        >
          <span>Next: Grand Finale!</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
