import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { MEMORY_STICKERS } from '../../config/stickers';
import {
  computeKeyFillPercent,
  createShuffledMemoryDeck,
  type MemoryCardItem,
} from '../../utils/memoryGameLogic';
import type { BirthdayConfig } from '../../config/customization';
import type { MascotMood, PinkClipKey } from '../../utils/birthdayLogic';
import { DualMascotStage } from '../DualMascotStage';
import { OrnateLiquidKey } from '../OrnateKeyGraphic';
import { StickerBadge } from '../StickerBadge';
import { useBirthdayAudio } from '../AudioController';

interface MemoryMatchSceneProps {
  config: BirthdayConfig;
  bestMoves: number | null;
  showHubLink?: boolean;
  onRecordBestMoves: (moves: number) => void;
  onUnlockAllMemoryStickers: () => void;
  onResetMemoryKey?: () => void;
  onBackToWorld: () => void;
  onNextStop: () => void;
  onConfettiBurst: () => void;
}

const BURST_PARTICLES = [
  { x: '-36px', y: '-34px', r: '-24deg', size: 14, color: '#D94F83' },
  { x: '36px', y: '-36px', r: '22deg', size: 14, color: '#F07AA7' },
  { x: '0px', y: '-52px', r: '4deg', size: 16, color: '#E64D86' },
  { x: '-46px', y: '8px', r: '-32deg', size: 11, color: '#B48CE8' },
  { x: '46px', y: '6px', r: '28deg', size: 11, color: '#E5A324' },
  { x: '-20px', y: '-48px', r: '-14deg', size: 10, color: '#FF9EC6' },
  { x: '22px', y: '-46px', r: '18deg', size: 10, color: '#D94F83' },
];

const MATCH_CHEERS = [
  'Smooth! First pair matched! 😍',
  'Another clean hit! Keep it going! 💖',
  'Sharp memory today—genius vibes! ✨',
  'Halfway there! We’re cheering for you! 🎉',
  'Pro gamer energy unlocked! 💕',
  'Only 2 pairs left—so close! 🌟',
  'Last pair remaining… Golden Key almost full! ❤️',
];

export const MemoryMatchScene: React.FC<MemoryMatchSceneProps> = ({
  config,
  bestMoves,
  showHubLink = false,
  onRecordBestMoves,
  onUnlockAllMemoryStickers,
  onResetMemoryKey,
  onBackToWorld,
  onNextStop,
  onConfettiBurst,
}) => {
  const { playSfx } = useBirthdayAudio();
  const [deck, setDeck] = useState<MemoryCardItem[]>(() =>
    createShuffledMemoryDeck(MEMORY_STICKERS.map((s) => s.id))
  );
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [burstingIds, setBurstingIds] = useState<Record<string, number>>({});
  const [mascotCheerActive, setMascotCheerActive] = useState(false);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const timerRef = useRef<number | null>(null);
  const cheerTimerRef = useRef<number | null>(null);
  const burstTimersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (cheerTimerRef.current !== null) window.clearTimeout(cheerTimerRef.current);
      burstTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const stickerMap = new Map(MEMORY_STICKERS.map((s) => [s.id, s]));
  const totalPairs = MEMORY_STICKERS.length;
  const completed = matchedIds.length === totalPairs;
  const fillPercent = computeKeyFillPercent(matchedIds.length, totalPairs);

  const handleRestart = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (cheerTimerRef.current !== null) {
      window.clearTimeout(cheerTimerRef.current);
      cheerTimerRef.current = null;
    }
    playSfx('whoosh');
    onResetMemoryKey?.();
    setDeck(createShuffledMemoryDeck(MEMORY_STICKERS.map((s) => s.id)));
    setFlippedUids([]);
    setMatchedIds([]);
    setBurstingIds({});
    setMascotCheerActive(false);
    setMoves(0);
    setLocked(false);
  };

  const triggerMatchActing = () => {
    if (cheerTimerRef.current !== null) {
      window.clearTimeout(cheerTimerRef.current);
    }
    setMascotCheerActive(true);
    cheerTimerRef.current = window.setTimeout(() => {
      setMascotCheerActive(false);
      cheerTimerRef.current = null;
    }, 1700);
  };

  const triggerHeartBurst = (stickerId: string) => {
    setBurstingIds((prev) => ({
      ...prev,
      [stickerId]: (prev[stickerId] ?? 0) + 1,
    }));
    const tid = window.setTimeout(() => {
      setBurstingIds((prev) => {
        const next = { ...prev };
        delete next[stickerId];
        return next;
      });
    }, 850);
    burstTimersRef.current.push(tid);
  };

  const handleCardClick = (card: MemoryCardItem) => {
    if (locked || completed) return;
    if (flippedUids.includes(card.uid) || matchedIds.includes(card.stickerId)) {
      return;
    }

    playSfx('cardFlip');
    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const firstCard = deck.find((c) => c.uid === nextFlipped[0]);
      if (firstCard && firstCard.stickerId === card.stickerId) {
        const nextMatched = [...matchedIds, card.stickerId];
        setMatchedIds(nextMatched);
        setFlippedUids([]);
        triggerHeartBurst(card.stickerId);
        triggerMatchActing();

        if (nextMatched.length === MEMORY_STICKERS.length) {
          playSfx('celebrate');
          onConfettiBurst();
          onRecordBestMoves(nextMoves);
          onUnlockAllMemoryStickers();
        } else {
          playSfx('matchChime');
        }
      } else {
        setLocked(true);
        timerRef.current = window.setTimeout(() => {
          setFlippedUids([]);
          setLocked(false);
        }, 620);
      }
    }
  };

  // Expressive mascot acting in sync with every correct match!
  let blueMood: MascotMood = 'happy';
  let pinkClip: PinkClipKey = 'wave';
  let speechBubble = 'Match all the cute pairs—we’ll cheer for every single one!';

  if (completed) {
    blueMood = 'celebrating';
    pinkClip = 'excited_halo';
    speechBubble = `Legend! All 8 pairs cleared in just ${moves} moves!`;
  } else if (mascotCheerActive) {
    blueMood = 'celebrating';
    pinkClip = matchedIds.length % 2 === 0 ? 'hug_heart' : 'excited_halo';
    speechBubble =
      MATCH_CHEERS[Math.min(matchedIds.length - 1, MATCH_CHEERS.length - 1)] ||
      MATCH_CHEERS[0];
  } else if (matchedIds.length > 0) {
    blueMood = 'loving';
    pinkClip = 'heart_reach';
    speechBubble = `Nice streak (${matchedIds.length}/8)! Find the next match!`;
  }

  return (
    <section
      aria-label="Memory matching game"
      className="animate-scene-enter relative z-10 mx-auto w-full max-w-5xl px-4 py-3 sm:px-6 sm:py-5"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D94F83]">
            02 · Cute Card Match
          </p>
          <h1 className="heading-3d font-display mt-1 text-2xl font-semibold text-[#261F33] sm:text-4xl">
            Match All 8 Cute Pairs
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#5D5370] sm:text-sm">
          <span>
            Pairs{' '}
            <strong className="text-[#261F33] tabular-nums">
              {matchedIds.length} / {MEMORY_STICKERS.length}
            </strong>
          </span>
          <span>
            Moves <strong className="text-[#261F33] tabular-nums">{moves}</strong>
          </span>
          {bestMoves !== null ? (
            <span>
              Best <strong className="text-[#D94F83] tabular-nums">{bestMoves}</strong>
            </span>
          ) : null}
          <button
            type="button"
            onClick={handleRestart}
            aria-label="Shuffle and restart memory game"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#E5CFE0] bg-white px-4 py-2 text-xs font-semibold text-[#261F33] shadow-xs hover:border-[#D94F83]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mx-auto grid max-w-[460px] grid-cols-4 gap-2.5 sm:gap-3 lg:mx-0">
            {deck.map((card, index) => {
              const isRevealed =
                flippedUids.includes(card.uid) ||
                matchedIds.includes(card.stickerId);
              const isMatched = matchedIds.includes(card.stickerId);
              const burstKey = burstingIds[card.stickerId];
              const sticker = stickerMap.get(card.stickerId)!;

              return (
                <div key={card.uid} className="relative">
                  {burstKey ? (
                    <div
                      key={burstKey}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                    >
                      {BURST_PARTICLES.map((p, pi) => (
                        <Heart
                          key={pi}
                          style={
                            {
                              '--burst-x': p.x,
                              '--burst-y': p.y,
                              '--burst-r': p.r,
                              width: `${p.size}px`,
                              height: `${p.size}px`,
                              color: p.color,
                              fill: p.color,
                              animationDelay: `${pi * 35}ms`,
                            } as React.CSSProperties
                          }
                          className="animate-match-heart absolute drop-shadow-xs"
                        />
                      ))}
                    </div>
                  ) : null}

                  <button
                    type="button"
                    onClick={() => handleCardClick(card)}
                    aria-label={
                      isRevealed
                        ? `Card ${index + 1}: ${sticker.name}`
                        : `Card ${index + 1}: Hidden sticker`
                    }
                    aria-pressed={isRevealed}
                    className="card-perspective group aspect-square min-h-[68px] w-full touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94F83]"
                  >
                    <div
                      className={`card-inner-3d relative h-full w-full ${
                        isRevealed ? 'is-flipped' : ''
                      }`}
                    >
                      <div className="card-face-back absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 border-[#ECC9DC] bg-gradient-to-br from-[#FFF0F6] via-[#FCE7F1] to-[#F3E8FA] shadow-[0_8px_18px_-8px_rgba(184,59,107,0.34)] transition-transform duration-200 group-hover:scale-[1.03]">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/88 shadow-xs sm:h-12 sm:w-12">
                          <Heart className="h-5 w-5 fill-[#F07AA7] text-[#D94F83] sm:h-6 sm:w-6" />
                        </div>
                      </div>

                      <div
                        className={`card-face-front absolute inset-0 flex flex-col items-center justify-center rounded-2xl border-2 bg-[#FFFDF9] p-1 shadow-[0_12px_22px_-10px_rgba(184,59,107,0.36)] transition-shadow ${
                          isMatched
                            ? 'border-[#D94F83] ring-2 ring-[#FAD0E1]'
                            : 'border-[#E6C5D7]'
                        }`}
                      >
                        <StickerBadge
                          sticker={sticker}
                          unlocked
                          size="md"
                          customSrc={config.customStickerImages?.[sticker.id]}
                        />
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Side Liquid Key Gauge + Mascot Stage */}
        <div className="flex flex-col items-center gap-4 lg:col-span-5">
          {/* Ornate Outlined Liquid-Filling Key */}
          <div
            data-testid="memory-key-gauge"
            data-fill-percent={fillPercent}
            data-unlocked={completed ? 'true' : 'false'}
            className={`relative flex w-full max-w-[340px] items-center gap-4 rounded-3xl border px-4 py-3.5 shadow-sm transition-all duration-500 ${
              completed
                ? 'border-[#E6B85C] bg-gradient-to-br from-[#FFF9EB] via-[#FFF0F6] to-[#FFF6DC] shadow-[0_18px_34px_-16px_rgba(217,138,44,0.45)]'
                : 'border-[#ECC9DC] bg-[#FFFDF9]/95'
            }`}
          >
            <div
              key={matchedIds.length}
              className={`relative flex h-[132px] w-[76px] shrink-0 items-center justify-center ${
                matchedIds.length > 0 ? 'animate-key-surge' : ''
              }`}
            >
              {completed ? (
                <div
                  aria-hidden="true"
                  className="animate-pulse-soft pointer-events-none absolute inset-1 rounded-full bg-[radial-gradient(circle,rgba(255,212,102,0.55),transparent_70%)] blur-sm"
                />
              ) : null}

              <OrnateLiquidKey
                fillPercent={fillPercent}
                completed={completed}
                clipId="memoryKeyFluidClip"
              />
            </div>

            <div className="min-w-0 flex-1 text-left">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#B84774]">
                  <Sparkles className="h-3.5 w-3.5 text-[#D99B26]" />
                  Book Key Fill
                </span>
                <span
                  data-testid="memory-key-percent"
                  className="text-base font-extrabold tabular-nums text-[#261F33]"
                >
                  {fillPercent}%
                </span>
              </div>

              <p className="mt-1 text-xs font-semibold leading-snug text-[#463C59]">
                {completed
                  ? 'Golden Key 100% charged! The Memory Book is ready to open! 🗝️✨'
                  : matchedIds.length === 0
                    ? 'The key is empty right now—match pairs to fill it up!'
                    : `${matchedIds.length} / ${totalPairs} pairs matched — key liquid rising!`}
              </p>

              {/* 8-segment liquid progress track */}
              <div className="mt-2.5 grid grid-cols-8 gap-1" aria-hidden="true">
                {Array.from({ length: totalPairs }).map((_, segIdx) => {
                  const filled = segIdx < matchedIds.length;
                  return (
                    <span
                      key={segIdx}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        filled
                          ? 'bg-gradient-to-r from-[#FF6CA8] to-[#F3B13F] shadow-[0_0_8px_rgba(230,77,134,0.45)]'
                          : 'bg-[#F1DCE7]'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <DualMascotStage
            config={config}
            blueMood={blueMood}
            pinkClip={pinkClip}
            speechBubble={speechBubble}
            excited={mascotCheerActive || completed}
            compact
          />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAD8E8] pt-4">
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
            Chapter 2 of 6
          </span>
        )}

        <button
          type="button"
          onClick={onNextStop}
          className="btn-3d-primary inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-bold text-white"
        >
          <span>{completed ? 'Open 3D Memory Book' : 'Next: 3D Memory Book'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
