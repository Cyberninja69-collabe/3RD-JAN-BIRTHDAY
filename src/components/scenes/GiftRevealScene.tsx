import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Crown,
  Gift,
  Heart,
  MousePointerClick,
  RotateCw,
  Sparkles,
  Star,
} from 'lucide-react';
import type { BirthdayConfig } from '../../config/customization';
import { formatTemplateText } from '../../utils/birthdayLogic';
import { DualMascotStage } from '../DualMascotStage';
import { MilkBottle3D } from '../MilkBottle3D';
import { useBirthdayAudio } from '../AudioController';

interface GiftRevealSceneProps {
  config: BirthdayConfig;
  showHubLink?: boolean;
  onBackToWorld: () => void;
  onNextStop: () => void;
  onConfettiBurst: () => void;
}

export const GiftRevealScene: React.FC<GiftRevealSceneProps> = ({
  config,
  showHubLink = false,
  onBackToWorld,
  onNextStop,
  onConfettiBurst,
}) => {
  const { playSfx } = useBirthdayAudio();
  const [stage, setStage] = useState<'wrapped' | 'orbit' | 'popping' | 'unwrapped'>('wrapped');
  const [passFlipped, setPassFlipped] = useState(false);
  const [bottleWiggling, setBottleWiggling] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleOpenGift = () => {
    if (stage !== 'wrapped') return;
    playSfx('pop');
    setStage('orbit');

    timersRef.current.push(
      window.setTimeout(() => {
        playSfx('whoosh');
        setStage('popping');
      }, 920)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setStage('unwrapped');
        playSfx('giftSparkle');
        onConfettiBurst();
      }, 2100)
    );
  };

  return (
    <section
      aria-label="3D Mystery gift reveal"
      data-testid="gift-scene"
      data-stage={stage}
      className="animate-scene-enter relative z-10 mx-auto w-full max-w-4xl px-4 py-5 sm:px-6 sm:py-8"
    >
      <div className="mb-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D94F83]">
          04 · 3D Mystery Gift Box
        </p>
        <h1 className="heading-3d font-display mt-1 text-2xl font-semibold text-[#261F33] sm:text-4xl">
          {config.gift.title}
        </h1>
      </div>

      {stage !== 'unwrapped' ? (
        /* FULL 360-ROTATING 3D GIFT BOX + RICH VELVET INTERIOR & RISING VIP PASS REVEAL */
        <div className="relative flex flex-col items-center py-6 text-center sm:py-8">
          <p className="mb-8 max-w-sm text-[15px] font-medium text-[#564A6A] sm:text-base">
            {stage === 'wrapped'
              ? 'Tap this spinning 3D gift box to see what I hid inside!'
              : stage === 'orbit'
                ? 'Untying the golden ribbon...'
                : 'Your VIP Pass is rising out!'}
          </p>

          <div className="relative flex h-[284px] w-full max-w-[340px] flex-col items-center justify-center sm:h-[316px]">
          <button
            type="button"
            onClick={handleOpenGift}
            aria-label="Open 3D mystery birthday gift box"
            className="gift-stage-3d group relative flex h-full w-full cursor-pointer flex-col items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94F83]"
          >
            {/* Radiant Golden Burst emerging from inside */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,229,138,0.95)_0%,rgba(249,168,212,0.55)_45%,transparent_72%)] blur-lg transition-all duration-700 ${
                stage === 'popping' ? 'scale-150 opacity-100' : 'scale-50 opacity-0'
              }`}
            />

            <Sparkles
              aria-hidden="true"
              className="animate-sparkle-twinkle pointer-events-none absolute left-6 top-6 z-40 h-6 w-6 text-[#E5A324]"
            />
            <Sparkles
              aria-hidden="true"
              style={{ animationDelay: '0.7s' }}
              className="animate-sparkle-twinkle pointer-events-none absolute bottom-10 right-6 z-40 h-5 w-5 text-[#D94F83]"
            />

            <img
              src={config.media.customStickers.rudransh.cool}
              alt="Cool Rudransh sticker"
              draggable={false}
              className="animate-float-slow pointer-events-none hidden sm:block absolute -left-28 bottom-8 z-30 h-28 w-28 -rotate-[8deg] object-contain drop-shadow-[0_12px_16px_rgba(74,40,98,0.26)]"
            />
            <img
              src={config.media.customStickers.aadvika.excited}
              alt="Excited Aadvika sticker"
              draggable={false}
              style={{ animationDelay: '0.5s' }}
              className="animate-float-gentle pointer-events-none hidden sm:block absolute -right-28 bottom-8 z-30 h-28 w-28 rotate-[8deg] object-contain drop-shadow-[0_12px_16px_rgba(169,45,91,0.26)]"
            />

            <div
              className={`gift-camera-rig ${
                stage === 'orbit'
                  ? 'is-orbiting'
                  : stage === 'popping'
                    ? 'is-popping'
                    : 'is-idle'
              }`}
            >
              <div aria-hidden="true" className="gift-floor-shadow" />

              <div className="gift-cube">
                <div className="gift-face gift-front">
                  <div className="gift-ribbon-v" />
                  <div className="gift-ribbon-h" />
                </div>
                <div className="gift-face gift-back">
                  <div className="gift-ribbon-v" />
                  <div className="gift-ribbon-h" />
                </div>
                <div className="gift-face gift-right">
                  <div className="gift-ribbon-v" />
                  <div className="gift-ribbon-h" />
                </div>
                <div className="gift-face gift-left">
                  <div className="gift-ribbon-v" />
                  <div className="gift-ribbon-h" />
                </div>
                <div className="gift-face gift-bottom" />

                {/* Rich Plush Burgundy-Velvet Cushion & Golden Spotlight Lining Inside */}
                <div className="gift-face gift-inside">
                  <div className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_42%,#FFE8A6_0%,#D98B38_26%,#6D153B_74%,#3D0820_100%)] shadow-[inset_0_0_26px_rgba(255,220,140,0.65)]">
                    <div className="h-[76%] w-[76%] rounded-xl border border-[#F5CF82]/75 bg-[radial-gradient(circle,#FFF2C4_0%,#B82B64_75%,#5E1032_100%)] opacity-95" />
                  </div>
                </div>
              </div>

              {/* Flush 3D Lid Assembly */}
              <div
                className={`gift-lid-assembly ${
                  stage === 'popping' ? 'is-lifted' : ''
                }`}
              >
                <div className="gift-lid-face gift-lid-front">
                  <div className="gift-ribbon-v" />
                </div>
                <div className="gift-lid-face gift-lid-back">
                  <div className="gift-ribbon-v" />
                </div>
                <div className="gift-lid-face gift-lid-right">
                  <div className="gift-ribbon-v" />
                </div>
                <div className="gift-lid-face gift-lid-left">
                  <div className="gift-ribbon-v" />
                </div>
                <div className="gift-lid-face gift-lid-top">
                  <div className="gift-ribbon-cross-v" />
                  <div className="gift-ribbon-cross-h" />
                  <div className="gift-bow-3d">
                    <span className="bow-loop bow-loop-1" />
                    <span className="bow-loop bow-loop-2" />
                    <span className="bow-loop bow-loop-3" />
                    <span className="bow-loop bow-loop-4" />
                    <span className="bow-loop bow-loop-5" />
                    <span className="bow-loop bow-loop-6" />
                    <span className="bow-loop bow-loop-7" />
                    <span className="bow-loop bow-loop-8" />
                    <span className="bow-tail bow-tail-left" />
                    <span className="bow-tail bow-tail-right" />
                    <span className="bow-knot" />
                  </div>
                </div>
              </div>
            </div>

          </button>

            {/* Rising VIP Card rendered OUTSIDE the preserve-3d button so .gift-front and lid can NEVER clip through it */}
            <div
              aria-hidden="true"
              data-testid="gift-rising-pass"
              style={{
                transform:
                  stage === 'popping'
                    ? 'translate3d(-50%, -170px, 0) scale(1.04)'
                    : 'translate3d(-50%, -12px, 0) scale(0.32)',
                opacity: stage === 'popping' ? 1 : 0,
                transition:
                  'transform 760ms cubic-bezier(0.22, 1, 0.36, 1) 80ms, opacity 260ms ease 50ms',
              }}
              className="pointer-events-none absolute left-1/2 top-1/2 z-50 flex h-26 w-40 flex-col items-center justify-between rounded-2xl border-2 border-[#FFE6A3] bg-gradient-to-br from-[#611B3D] via-[#8E2656] to-[#4A112C] p-3 text-[#FFF4D6] shadow-[0_24px_44px_rgba(74,18,44,0.68)]"
            >
              <div className="flex w-full items-center justify-between text-[9px] font-bold uppercase tracking-widest text-[#F9DC97]">
                <Crown className="h-3.5 w-3.5 fill-[#F9DC97]" />
                <span>VIP PASS</span>
              </div>
              <Heart className="h-7 w-7 fill-[#FF7CA9] text-[#FFE8B4]" />
              <span className="text-[10px] font-semibold tracking-wider text-[#FFEAC2]">
                For {config.recipientName}
              </span>
            </div>
          </div>

          {/* Full-size mobile sticker pair neatly centered under the 3D gift box */}
          <div className="mt-2 flex items-center justify-center gap-14 sm:hidden">
            <img
              src={config.media.customStickers.rudransh.cool}
              alt="Cool Rudransh sticker"
              draggable={false}
              className="animate-float-slow pointer-events-none h-24 w-24 -rotate-[8deg] object-contain drop-shadow-[0_12px_16px_rgba(74,40,98,0.26)]"
            />
            <img
              src={config.media.customStickers.aadvika.excited}
              alt="Excited Aadvika sticker"
              draggable={false}
              style={{ animationDelay: '0.5s' }}
              className="animate-float-gentle pointer-events-none h-24 w-24 rotate-[8deg] object-contain drop-shadow-[0_12px_16px_rgba(169,45,91,0.26)]"
            />
          </div>

          <button
            type="button"
            onClick={handleOpenGift}
            disabled={stage !== 'wrapped'}
            className="btn-3d-primary mt-6 inline-flex min-h-12 items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white disabled:opacity-75"
          >
            <Gift className="h-4 w-4" />
            <span>
              {stage === 'wrapped'
                ? 'UNWRAP 3D GIFT BOX!'
                : stage === 'orbit'
                  ? 'Untying Ribbon...'
                  : 'Revealing VIP Pass...'}
            </span>
          </button>
        </div>
      ) : (
        /* FLIPPABLE HOLOGRAPHIC VIP PASS + 3D ANIMATED MILK BOTTLE BESIDE IT */
        <div className="animate-mascot-pop mx-auto flex max-w-5xl flex-col items-center gap-7 lg:flex-row lg:items-center lg:justify-center">
          <div className="flex justify-center lg:w-[30%]">
            <DualMascotStage
              config={config}
              blueMood="celebrating"
              pinkClip={passFlipped ? 'hug_heart' : 'excited_halo'}
              speechBubble={
                passFlipped
                  ? 'VIP Pass terms + bagal wali special bottle dekh li? Hehehe 😂'
                  : 'VIP Pass unlocked! Flip karo aur bagal wali bottle dekho! 😂'
              }
              compact
            />
          </div>

          <div className="flex w-full flex-col items-center justify-center gap-5 sm:flex-row sm:items-center lg:w-[70%]">
            <div className="card-perspective w-full max-w-[354px] sm:max-w-[420px] sm:flex-1">
              <button
                type="button"
                onClick={() => {
                  playSfx('pop');
                  setPassFlipped((p) => !p);
                }}
                aria-label="Flip VIP Birthday Pass to view secret back note"
                className={`card-inner-3d relative block h-[320px] w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A466] sm:h-[306px] ${
                  passFlipped ? 'is-flipped' : ''
                }`}
              >
                {/* FRONT */}
                <div className="card-face-back vip-luxury-card absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.75rem] border-2 border-[#E6BE78] px-6 py-5 text-[#FFF7E8] shadow-[0_30px_64px_-18px_rgba(74,18,44,0.62)] sm:p-6">
                  <span aria-hidden="true" className="absolute -left-3 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#FCECF4] sm:h-6 sm:w-6" />
                  <span aria-hidden="true" className="absolute -right-3 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#FCECF4] sm:h-6 sm:w-6" />

                  <div
                    aria-hidden="true"
                    className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FFE8B6]/35 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-[1.35rem] border border-[#E6BE78]/50"
                  />

                  <div className="relative flex items-center justify-between gap-2">
                    <span className="inline-flex min-w-0 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5D692] sm:text-[11px] sm:tracking-[0.2em]">
                      <Crown className="h-3.5 w-3.5 shrink-0 fill-[#F5D692] sm:h-4 sm:w-4" />
                      <span className="truncate">{config.gift.eyebrow}</span>
                    </span>
                    <span className="shrink-0 text-[10px] font-semibold tracking-widest text-[#F4D1DC] tabular-nums sm:text-[11px]">
                      NO. 001
                    </span>
                  </div>

                  <div className="relative my-auto py-2 pr-1 pl-1">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F3B9CE] sm:text-xs sm:tracking-[0.18em]">
                      Exclusively For {config.recipientName}
                    </p>
                    <h2 className="font-display mt-1.5 text-balance text-[23px] font-semibold leading-tight text-[#FFF7E6] drop-shadow-xs sm:text-[27px]">
                      {config.gift.revealTitle}
                    </h2>
                    <div className="mt-3 flex items-center gap-2 text-[#F5D692]">
                      <Star className="h-3.5 w-3.5 shrink-0 fill-[#F5D692]" />
                      <span className="h-px flex-1 bg-gradient-to-r from-[#F5D692]/70 to-transparent" />
                      <span className="shrink-0 text-[10px] font-semibold uppercase tracking-widest sm:text-[11px]">
                        Lifetime Access
                      </span>
                    </div>
                  </div>

                  <div className="relative flex items-center justify-between gap-2 border-t border-dashed border-[#E6BE78]/55 pt-3">
                    <span className="inline-flex animate-pulse items-center gap-1.5 rounded-full border border-[#FFE5A8]/70 bg-[#FFF5DA]/18 px-3 py-1 text-[11px] font-semibold text-[#FFE8B4] sm:text-xs">
                      <MousePointerClick className="h-3.5 w-3.5 text-[#FFE5A8]" />
                      <span>Click Here to Flip</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FFE7B3] sm:text-xs">
                      <RotateCw className="h-3.5 w-3.5" />
                      <span>Turn</span>
                    </span>
                  </div>
                </div>

                {/* BACK */}
                <div className="card-face-front vip-luxury-back absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[1.75rem] border-2 border-[#E6BE78] px-6 py-5 text-[#421B2D] shadow-[0_30px_64px_-18px_rgba(74,18,44,0.4)] sm:p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-[1.35rem] border border-[#D4A466]/55"
                  />

                  <div className="relative flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9E2B57] sm:gap-1.5 sm:text-[11px] sm:tracking-[0.18em]">
                      <Heart className="h-3 w-3 shrink-0 fill-[#E06C98] sm:h-3.5 sm:w-3.5" />
                      <span>VIP Birthday Terms</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-[#9E2B57] sm:text-xs">
                      <MousePointerClick className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      <span>Flip Back</span>
                    </span>
                  </div>

                  <p className="relative my-auto text-[13.5px] leading-[1.6] text-[#3F1E2E] sm:text-[15.5px] sm:leading-[1.68]">
                    {formatTemplateText(config.gift.revealMessage, config.recipientName)}
                  </p>

                  <div className="relative flex items-center justify-between gap-2 border-t border-dashed border-[#D4A466]/65 pt-2.5">
                    <span className="text-[10.5px] font-semibold leading-tight text-[#8C3758] sm:text-[11px]">
                      {config.gift.voucherLabel}
                    </span>
                    <img
                      src={config.media.customStickers.couple.heartHands}
                      alt="Couple heart hands badge"
                      draggable={false}
                      className="h-11 w-11 shrink-0 object-contain drop-shadow-[0_4px_8px_rgba(169,45,91,0.22)] sm:h-12 sm:w-12"
                    />
                  </div>
                </div>
              </button>
            </div>

            {/* Sloshing 3D Desi Milk Bottle Right Beside the VIP Pass */}
            <div
              data-testid="gift-milk-bottle-companion"
              className="flex w-full max-w-[210px] shrink-0 flex-col items-center rounded-3xl border border-[#ECC9DC] bg-[#FFFDF9]/92 px-4 py-3 shadow-[0_14px_30px_-14px_rgba(140,42,80,0.28)] sm:w-auto"
            >
              <MilkBottle3D
                size="md"
                badgeTitle="OMENDRA"
                badgeSub="Desi Edition"
                wiggling={bottleWiggling}
                onClick={() => {
                  playSfx('pop');
                  setBottleWiggling(true);
                  window.setTimeout(() => setBottleWiggling(false), 620);
                }}
                ariaLabel="Shake special Desi Omendra milk bottle beside VIP pass"
              />
              <span className="mt-1 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-[#A92D5B]">
                Free With Pass! 😂
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Chapter Footer */}
      <div className="mx-auto mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAD8E8] pt-5">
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
            Chapter 4 of 6
          </span>
        )}

        <button
          type="button"
          onClick={onNextStop}
          className="btn-3d-primary inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-bold text-white"
        >
          <span>Next: 3D Birthday Cake</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
