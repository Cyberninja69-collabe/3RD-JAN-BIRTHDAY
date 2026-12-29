import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  Heart,
  Lock,
  Snowflake,
  Sparkles,
} from 'lucide-react';
import type { BirthdayConfig, MemoryBookEntry } from '../../config/customization';
import { canUnlockMemoryBook } from '../../utils/memoryGameLogic';
import { Ornate3DKey } from '../OrnateKeyGraphic';
import { useBirthdayAudio } from '../AudioController';
import { ClassicWinterBookCover } from '../ClassicWinterBookCover';

function triggerSoftHaptic(ms = 12): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(ms);
    }
  } catch {
    // Ignore unsupported devices
  }
}

interface StickerCollectionSceneProps {
  config: BirthdayConfig;
  keyUnlocked: boolean;
  showHubLink?: boolean;
  onGoToMemory: () => void;
  onBackToWorld: () => void;
  onNextStop: () => void;
}

const FALLBACK_ART_BY_ID: Record<string, { img: string; caption: string }> = {
  'mb-1': { img: '/assets/mascot/book/mb_1.jpg', caption: 'Starting right where it all began.' },
  'mb-2': { img: '/assets/mascot/book/mb_2.jpg', caption: 'The chaotic Sunday Snapchat moment!' },
  'mb-3': { img: '/assets/mascot/book/mb_3.jpg', caption: '22 Aug, 9:26 · Best plot twist ever.' },
  'mb-4': { img: '/assets/mascot/book/mb_4.jpg', caption: 'Oscar-level acting downstairs.' },
  'mb-5': { img: '/assets/mascot/book/mb_9_fight.jpg', caption: 'Bachpan wali smile, full Yamraj mood!' },
  'mb-6': { img: '/assets/mascot/book/mb_10_secret.jpg', caption: 'Hitisha still thinks it was 26 Nov!' },
  'mb-7': { img: '/assets/mascot/book/mb_6.jpg', caption: 'Weekend comfort-call hours.' },
  'mb-8': { img: '/assets/mascot/book/mb_5.jpg', caption: 'Finally mere Doreamon ka din!' },
  'mb-9': { img: '/assets/mascot/book/mb_7.jpg', caption: 'Closer every single week.' },
  'mb-10': { img: '/assets/mascot/book/mb_11_finale.jpg', caption: 'Best moments of my life.' },
};

function getMemoryCornerSticker(
  entryId: string,
  stickers: BirthdayConfig['media']['customStickers']
): { src: string; alt: string; tilt: string } {
  switch (entryId) {
    case 'mb-1':
      return { src: stickers.couple.admire, alt: 'Couple sticker', tilt: 'rotate-6' };
    case 'mb-2':
      return { src: stickers.couple.pillowPeek, alt: 'Secret pillow peek sticker', tilt: '-rotate-6' };
    case 'mb-3':
      return { src: stickers.couple.fight, alt: 'Playful argument sticker', tilt: 'rotate-6' };
    case 'mb-4':
      return { src: stickers.aadvika.excited, alt: 'Excited Aadvika sticker', tilt: '-rotate-6' };
    case 'mb-5':
      return { src: stickers.aadvika.blush, alt: 'Blushing Aadvika sticker', tilt: 'rotate-6' };
    case 'mb-6':
      return { src: stickers.couple.peace, alt: 'Peace sign couple sticker', tilt: '-rotate-6' };
    case 'mb-7':
      return { src: stickers.couple.peace, alt: 'Peace sign couple sticker', tilt: 'rotate-6' };
    case 'mb-8':
      return { src: stickers.aadvika.blush, alt: 'Blushing Aadvika sticker', tilt: '-rotate-6' };
    case 'mb-9':
      return { src: stickers.couple.hug, alt: 'Warm hug sticker', tilt: 'rotate-6' };
    case 'mb-10':
    default:
      return { src: stickers.couple.forever, alt: 'Forever keepsake sticker', tilt: '-rotate-3' };
  }
}

function renderPageArtwork(
  entry: MemoryBookEntry,
  animateKey: string,
  stickers: BirthdayConfig['media']['customStickers']
) {
  const fallback = FALLBACK_ART_BY_ID[entry.id];
  const imgSrc =
    entry.photoUrl.trim() ||
    entry.fallbackImage ||
    fallback?.img ||
    '/assets/mascot/book/mb_1.jpg';
  const captionText = entry.photoUrl.trim()
    ? entry.heading
    : entry.fallbackCaption || fallback?.caption || 'Core memory unlocked.';
  const cornerStamp = getMemoryCornerSticker(entry.id, stickers);

  return (
    <div
      key={animateKey}
      className="animate-photo-reveal relative mx-auto w-full max-w-[235px] -rotate-[1.2deg] rounded-xl border border-[#ECCFDF] bg-white p-2 shadow-[0_14px_26px_-14px_rgba(120,44,78,0.3)] sm:max-w-[258px]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#FDF0F5]">
        <img
          src={imgSrc}
          alt={entry.heading}
          loading="eager"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover object-center transition-transform duration-500"
        />
      </div>
      <p className="font-display mt-2 pr-12 text-center text-[11px] italic text-[#8A546C]">
        {captionText}
      </p>
      <img
        src={cornerStamp.src}
        alt={cornerStamp.alt}
        draggable={false}
        className={`pointer-events-none absolute -bottom-3 -right-3 z-20 h-16 w-16 object-contain drop-shadow-[0_8px_12px_rgba(120,40,76,0.26)] sm:h-[74px] sm:w-[74px] ${cornerStamp.tilt}`}
      />
    </div>
  );
}

const EndBookPageFace: React.FC<{ recipientName: string; senderName: string }> = ({
  recipientName,
  senderName,
}) => (
  <div className="paper-blush-texture flex h-full min-h-[600px] w-full flex-col items-center justify-center p-8 text-center sm:min-h-[630px]">
    <div className="flex items-center gap-2 text-[#6FA6DE]">
      <Snowflake className="h-4 w-4" />
      <Sparkles className="h-4 w-4 text-[#DFAB48]" />
      <Snowflake className="h-4 w-4" />
    </div>
    <h2 className="heading-3d font-display mt-5 text-4xl font-bold tracking-[0.06em] text-[#3B1E2D] sm:text-5xl">
      THE END
    </h2>
    <div className="mt-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#F5DAA0] bg-[#FCE8F0] shadow-xs">
      <Heart className="h-7 w-7 fill-[#E885AA] text-[#C85C80]" />
    </div>
    <p className="mt-5 max-w-xs text-[14.5px] leading-relaxed text-[#584050]">
      Thanks for turning every single page, {recipientName}. More cute memories still waiting to happen!
    </p>
    <p className="font-display mt-4 text-sm italic text-[#9F5374]">
      — {senderName}
    </p>
    <span className="mt-6 rounded-full border border-[#ECC9DC] bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#B84C72]">
      Tap to close book
    </span>
  </div>
);

interface PageFaceContentProps {
  entry: MemoryBookEntry;
  pageNumber: number;
  totalPages: number;
  recipientName: string;
  customStickers: BirthdayConfig['media']['customStickers'];
}

const PageFaceContent: React.FC<PageFaceContentProps> = ({
  entry,
  pageNumber,
  totalPages,
  recipientName,
  customStickers,
}) => (
  <div className="paper-blush-texture flex h-full w-full flex-col justify-between p-5 sm:p-7">
    <div>
      <div className="flex items-center gap-2 border-b border-[#EED7E1] pb-2.5 pr-10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B84C72] tabular-nums">
          Memory {String(pageNumber).padStart(2, '0')} / {String(totalPages).padStart(2, '0')}
        </span>
        <Sparkles className="h-3.5 w-3.5 text-[#D29B44]" />
      </div>

      {entry.date.trim() ? (
        <p className="mt-2.5 text-xs font-semibold text-[#8C5B71] sm:text-sm">
          {entry.date}
        </p>
      ) : null}

      <h2 className="heading-3d font-display mt-1.5 text-balance text-xl font-semibold leading-snug text-[#3B1E2D] sm:text-2xl">
        {entry.heading}
      </h2>
    </div>

    <div className="my-2.5">
      {renderPageArtwork(entry, `${entry.id}-${pageNumber}`, customStickers)}
    </div>

    <div className="border-t border-[#EED7E1] pt-2.5">
      <p className="whitespace-pre-line text-[13.5px] leading-[1.6] text-[#452E3C] sm:text-[14.5px]">
        {entry.note}
      </p>
      <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-medium text-[#9A6F82]">
        <span className="inline-flex items-center gap-1">
          <Heart className="h-3 w-3 fill-[#E885AA] text-[#C85C80]" />
          {recipientName}
        </span>
        <span className="inline-flex items-center gap-2 tabular-nums">
          <span>
            {pageNumber} of {totalPages}
          </span>
          <span className="rounded-full border border-[#ECC9DC] bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-[#B84C72]">
            Tap to flip →
          </span>
        </span>
      </div>
    </div>
  </div>
);

export const StickerCollectionScene: React.FC<StickerCollectionSceneProps> = ({
  config,
  keyUnlocked,
  showHubLink = false,
  onGoToMemory,
  onBackToWorld,
  onNextStop,
}) => {
  const { playSfx } = useBirthdayAudio();
  const entries = config.memoryBook;
  const totalMemories = entries.length;
  const totalPages = totalMemories + 1; // +1 for final "THE END" page inside the book
  const unlockedAllowed = canUnlockMemoryBook(keyUnlocked);

  // Book stage handles true 3D folding open & folding shut!
  const [bookStage, setBookStage] = useState<'closed' | 'opening' | 'open' | 'closing'>('closed');
  const [lockStage, setLockStage] = useState<
    'locked' | 'approach' | 'insert' | 'rotate' | 'drop' | 'unlocked'
  >('locked');
  const [isShakingLocked, setIsShakingLocked] = useState(false);
  const [showLockedWarning, setShowLockedWarning] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [flipState, setFlipState] = useState<{
    from: number;
    to: number;
    dir: 'next' | 'prev';
    active: boolean;
  } | null>(null);

  const coverTimerRef = useRef<number | null>(null);
  const flipTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const unlockTimersRef = useRef<number[]>([]);
  const touchStartXRef = useRef<number | null>(null);
  const swipedRecentlyRef = useRef(false);

  const clearUnlockTimers = useCallback(() => {
    unlockTimersRef.current.forEach((id) => {
      window.clearTimeout(id);
      window.cancelAnimationFrame(id);
    });
    unlockTimersRef.current = [];
  }, []);

  // Immediately preload ALL 10 Memory Book images so page flips render instantaneously!
  useEffect(() => {
    entries.forEach((entry) => {
      const fallback = FALLBACK_ART_BY_ID[entry.id];
      const src = entry.photoUrl.trim() || entry.fallbackImage || fallback?.img;
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });
  }, [entries]);

  useEffect(() => {
    return () => {
      if (coverTimerRef.current !== null) window.clearTimeout(coverTimerRef.current);
      if (flipTimerRef.current !== null) window.clearTimeout(flipTimerRef.current);
      if (shakeTimerRef.current !== null) window.clearTimeout(shakeTimerRef.current);
      clearUnlockTimers();
    };
  }, [clearUnlockTimers]);

  const startUnlockChoreography = useCallback(() => {
    if (!unlockedAllowed) return;
    clearUnlockTimers();
    setShowLockedWarning(false);
    setLockStage('locked');

    const afterPaint = (delayMs: number, fn: () => void) => {
      const rafId = window.requestAnimationFrame(() => {
        const innerRafId = window.requestAnimationFrame(() => {
          const timerId = window.setTimeout(fn, delayMs);
          unlockTimersRef.current.push(timerId);
        });
        unlockTimersRef.current.push(innerRafId);
      });
      unlockTimersRef.current.push(rafId);
    };

    // Chained step-by-step progression guarantees every 3D stage renders & settles cleanly
    afterPaint(120, () => {
      playSfx('whoosh');
      setLockStage('approach');
      afterPaint(740, () => {
        playSfx('pop');
        setLockStage('insert');
        afterPaint(860, () => {
          playSfx('chime');
          setLockStage('rotate');
          afterPaint(920, () => {
            playSfx('celebrate');
            setLockStage('drop');
            afterPaint(720, () => {
              setLockStage('unlocked');
              setBookStage('opening');
              afterPaint(820, () => {
                setBookStage('open');
              });
            });
          });
        });
      });
    });
  }, [clearUnlockTimers, playSfx, unlockedAllowed]);

  const safeIndex = Math.min(Math.max(0, pageIndex), Math.max(0, totalPages - 1));
  const isFlipping = Boolean(flipState);
  const isFirst = safeIndex === 0;
  const isLast = safeIndex === totalPages - 1;

  const triggerFlip = useCallback(
    (nextIdx: number, dir: 'next' | 'prev') => {
      if (isFlipping || bookStage !== 'open') return;
      if (nextIdx < 0 || nextIdx >= totalPages || nextIdx === safeIndex) return;

      playSfx('pageTurn');
      setFlipState({ from: safeIndex, to: nextIdx, dir, active: false });

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setFlipState((prev) => (prev ? { ...prev, active: true } : null));
        });
      });

      flipTimerRef.current = window.setTimeout(() => {
        setPageIndex(nextIdx);
        setFlipState(null);
        flipTimerRef.current = null;
      }, 680);
    },
    [bookStage, isFlipping, playSfx, safeIndex, totalPages]
  );

  const handleOpenBook = () => {
    if (bookStage !== 'closed') return;
    if (lockStage !== 'locked' && lockStage !== 'unlocked') {
      return;
    }
    if (!unlockedAllowed) {
      playSfx('boop');
      triggerSoftHaptic(35);
      setIsShakingLocked(false);
      window.requestAnimationFrame(() => {
        setIsShakingLocked(true);
      });
      if (shakeTimerRef.current !== null) window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = window.setTimeout(() => {
        setIsShakingLocked(false);
        shakeTimerRef.current = null;
      }, 600);
      setShowLockedWarning(true);
      return;
    }

    if (lockStage !== 'unlocked') {
      triggerSoftHaptic(18);
      startUnlockChoreography();
      return;
    }

    playSfx('celebrate');
    setBookStage('opening');
    coverTimerRef.current = window.setTimeout(() => {
      setBookStage('open');
      coverTimerRef.current = null;
    }, 760);
  };

  const handleCloseBook = () => {
    if (bookStage !== 'open') return;
    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }
    setFlipState(null);
    playSfx('paperRustle');
    setBookStage('closing');
    coverTimerRef.current = window.setTimeout(() => {
      setBookStage('closed');
      setPageIndex(0);
      coverTimerRef.current = null;
    }, 760);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
    swipedRecentlyRef.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (delta < -42) {
      swipedRecentlyRef.current = true;
      if (isLast) {
        handleCloseBook();
      } else {
        triggerFlip(safeIndex + 1, 'next');
      }
    } else if (delta > 42 && !isFirst) {
      swipedRecentlyRef.current = true;
      triggerFlip(safeIndex - 1, 'prev');
    }
  };

  const handleBookPageTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (swipedRecentlyRef.current) {
      swipedRecentlyRef.current = false;
      return;
    }
    if (bookStage !== 'open' || isFlipping) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(rect.width, 1);
    if (relX < 0.25 && !isFirst) {
      triggerFlip(safeIndex - 1, 'prev');
    } else if (isLast) {
      handleCloseBook();
    } else {
      triggerFlip(safeIndex + 1, 'next');
    }
  };

  const renderFaceByIndex = (idx: number) =>
    idx >= totalMemories ? (
      <EndBookPageFace
        recipientName={config.recipientName}
        senderName={config.senderName}
      />
    ) : (
      <PageFaceContent
        entry={entries[idx]}
        pageNumber={idx + 1}
        totalPages={totalMemories}
        recipientName={config.recipientName}
        customStickers={config.media.customStickers}
      />
    );

  const baseIdx = flipState && flipState.dir === 'next' ? flipState.to : safeIndex;
  const leafFrontIdx = flipState
    ? flipState.dir === 'next'
      ? flipState.from
      : flipState.to
    : null;
  const leafBackIdx = flipState
    ? flipState.dir === 'next'
      ? flipState.to
      : flipState.from
    : null;

  const activeDisplayPage = flipState ? flipState.to + 1 : safeIndex + 1;
  const activeDisplayIsEnd = activeDisplayPage > totalMemories;
  const activeDisplayEntry = activeDisplayIsEnd
    ? null
    : entries[activeDisplayPage - 1];
  const coverSwungOpen = bookStage === 'opening' || bookStage === 'open';
  const showOpenJournal = bookStage === 'open';

  const keyTransformByStage: Record<
    'locked' | 'approach' | 'insert' | 'rotate' | 'drop' | 'unlocked',
    { transform: string; opacity: number; insertedDepth: number }
  > = {
    locked: {
      transform: 'translate3d(68px, -74px, 110px) rotateY(-24deg) rotateX(12deg) rotateZ(-28deg) scale(1.06)',
      opacity: 0,
      insertedDepth: 0,
    },
    approach: {
      transform: 'translate3d(38px, -56px, 72px) rotateY(-18deg) rotateX(22deg) rotateZ(-22deg) scale(0.95)',
      opacity: 1,
      insertedDepth: 0,
    },
    insert: {
      transform: 'translate3d(0px, 0px, 8px) rotateY(0deg) rotateX(38deg) rotateZ(0deg) scale(0.84)',
      opacity: 1,
      insertedDepth: 0.58,
    },
    rotate: {
      transform: 'translate3d(0px, 0px, 8px) rotateY(0deg) rotateX(34deg) rotateZ(90deg) scale(0.84)',
      opacity: 1,
      insertedDepth: 0.58,
    },
    drop: {
      transform: 'translate3d(0px, 0px, 8px) rotateY(0deg) rotateX(34deg) rotateZ(90deg) scale(0.84)',
      opacity: 0,
      insertedDepth: 0.58,
    },
    unlocked: {
      transform: 'translate3d(0px, 0px, 8px) rotateY(0deg) rotateX(34deg) rotateZ(90deg) scale(0.84)',
      opacity: 0,
      insertedDepth: 0.58,
    },
  };

  const activeKeyMotion = keyTransformByStage[lockStage];
  const shackleOpen =
    lockStage === 'rotate' || lockStage === 'drop' || lockStage === 'unlocked';
  const showPadlock = lockStage !== 'unlocked' && bookStage === 'closed';

  return (
    <section
      aria-label="3D blush-pink keepsake memory book"
      data-testid="memory-book-scene"
      data-open={bookStage}
      data-key-unlocked={unlockedAllowed ? 'true' : 'false'}
      data-lock-state={lockStage}
      data-page={activeDisplayPage}
      className="animate-scene-enter relative z-10 mx-auto w-full max-w-4xl px-4 py-4 sm:px-6 sm:py-6"
    >
      {/* Chapter Header */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D94F83]">
          03 · 3D Memory Book
        </p>
        <h1 className="heading-3d font-display mt-1 text-2xl font-semibold text-[#261F33] sm:text-4xl">
          {config.recipientName}&apos;s Keepsake Journal
        </h1>
        <p className="mt-1.5 text-[15px] text-[#5D5370] sm:text-base">
          {showOpenJournal
            ? activeDisplayIsEnd
              ? 'The End · Tap Close Book or head to the next surprise!'
              : `Page ${activeDisplayPage} of ${totalMemories} · Tap anywhere on the page or swipe to flip!`
            : !unlockedAllowed
              ? 'Win the Card Match game first to earn the Golden Key!'
              : lockStage === 'locked'
                ? 'Tap the blush-pink 3D journal to bring the key & unlock its pages.'
                : lockStage === 'approach'
                  ? 'Golden Key gliding in...'
                  : lockStage === 'insert'
                    ? 'Inserting key into the lock...'
                    : lockStage === 'rotate'
                      ? 'Turning the key to unlock!'
                      : lockStage === 'drop'
                        ? 'Unlocked! Opening your memories...'
                        : 'Opening your keepsake journal...'}
        </p>
      </div>

      {/* Book Stage */}
      <div className="book-perspective relative mx-auto mt-6 flex flex-col items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-6 h-[380px] rounded-full bg-[radial-gradient(circle,rgba(247,191,214,0.45),rgba(232,208,248,0.2)_52%,transparent_75%)] blur-2xl"
        />

        {!showOpenJournal ? (
          /* REAL 3D FOLDING HARDCOVER JOURNAL + 3D PADLOCK & KEY UNLOCK */
          <div className="relative z-10 flex w-full max-w-sm flex-col items-center py-3">
            <button
              type="button"
              onClick={handleOpenBook}
              disabled={bookStage !== 'closed'}
              aria-label="Open Memory Book"
              data-testid="memory-book-closed-trigger"
              className={`book-perspective group relative w-full max-w-[316px] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94F83] sm:max-w-[356px] ${
                isShakingLocked ? 'animate-book-locked-shake' : ''
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 left-1/2 h-6 w-[84%] -translate-x-1/2 rounded-full bg-[#6E3653]/26 blur-md transition-transform duration-500 group-hover:scale-105"
              />

              {/* Stacked Gold-Gilded Base Showing Page 1 Underneath When Cover Folds Open */}
              <div
                style={{
                  transform: 'rotateX(4deg) rotateY(-3deg)',
                  transformStyle: 'preserve-3d',
                }}
                className="relative h-[430px] w-full rounded-r-[1.35rem] rounded-l-md border border-[#E0BD7E] bg-gradient-to-r from-[#F9F0DF] via-[#FFF6E5] to-[#DFB96D] shadow-[16px_22px_42px_-16px_rgba(110,54,83,0.42)] transition-transform duration-300 ease-out sm:h-[470px]"
              >
                {/* Revealed Inner Page 1 preview while cover swings open/shut */}
                <div className="paper-blush-texture pointer-events-none absolute inset-1.5 left-3 overflow-hidden rounded-r-2xl rounded-l-sm border border-[#EAD4AE] p-5 text-left opacity-95">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B84C72]">
                    Memory 01 / {String(totalMemories).padStart(2, '0')}
                  </p>
                  <p className="font-display mt-2 text-lg font-semibold text-[#3B1E2D]">
                    {entries[0]?.heading}
                  </p>
                  <div className="mt-3 aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#ECCFDF] bg-white p-1.5">
                    <img
                      src={entries[0]?.photoUrl.trim() || entries[0]?.fallbackImage || '/assets/mascot/book/mb_1.jpg'}
                      alt=""
                      className="h-full w-full rounded-md object-cover"
                    />
                  </div>
                </div>

                {/* Layered Gold-Gilded Right Stack Thickness */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-2 right-0 w-3.5 rounded-r-xl bg-[repeating-linear-gradient(180deg,#E8C57B_0px,#E8C57B_2px,#FFF4DC_2px,#FFF4DC_4px)] opacity-95"
                />

                {/* Swinging Satin Ribbon Bookmark */}
                <div
                  aria-hidden="true"
                  className="animate-pendulum-swing pointer-events-none absolute -bottom-9 right-11 z-0 h-14 w-6 rounded-b-sm bg-gradient-to-b from-[#E5A9B8] via-[#D97C99] to-[#C85C80] shadow-md"
                >
                  <div className="absolute bottom-0 left-0 h-0 w-0 border-x-[12px] border-b-[9px] border-x-transparent border-b-[#FFF5F8]" />
                </div>

                {/* Restored Classic Blush-Pink & Champagne-Gold Cover with Gentle Winter Snow */}
                <ClassicWinterBookCover
                  recipientName={config.recipientName}
                  totalPages={totalMemories}
                  coverSwungOpen={coverSwungOpen}
                  bookStage={bookStage}
                  lockStage={lockStage}
                  showPadlock={showPadlock}
                  unlockedAllowed={unlockedAllowed}
                />

                {/* Compact 3D Full-Furry Clasp Strap + Plush 3D Furry Heart Padlock + True Inside-Keyhole 3D Key */}
                {showPadlock ? (
                  <div
                    aria-hidden="true"
                    className="unlock-stage-3d pointer-events-none absolute inset-0 z-30 flex items-center justify-end"
                  >
                    {/* Tailored Plush Pink-Velvet & Fluffy Fur Fore-Edge Clasp */}
                    <div
                      className={`absolute -right-1 top-[50%] flex h-9 w-[54px] -translate-y-1/2 items-center rounded-l-full border-2 border-[#E7BA78] bg-gradient-to-r from-[#F9D8E5] via-[#EDABC3] to-[#D67D9F] pl-2 shadow-[0_6px_14px_rgba(88,28,54,0.32),inset_0_2px_5px_rgba(255,255,255,0.65)] transition-all duration-400 ${
                        lockStage === 'drop'
                          ? 'translate-x-4 scale-x-50 opacity-0'
                          : 'translate-x-0 opacity-100'
                      }`}
                    >
                      {/* Soft 3D fur-trimmed collar edge */}
                      <div className="pointer-events-none absolute -left-1 inset-y-0.5 flex flex-col justify-between">
                        <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#FFF9FB] to-[#FFCBE0] shadow-[0_1px_2px_rgba(140,60,92,0.28)]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#FFFFFF] to-[#FFD8E8] shadow-[0_1px_2px_rgba(140,60,92,0.28)]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#FFF9FB] to-[#FFCBE0] shadow-[0_1px_2px_rgba(140,60,92,0.28)]" />
                      </div>
                      {/* Gold D-ring grommet stud anchoring the furry heart padlock */}
                      <div className="relative z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border-[1.5px] border-[#FFE9AF] bg-gradient-to-br from-[#FCE293] to-[#C88420] shadow-xs">
                        <div className="h-1.5 w-1.5 rounded-full bg-[#733D08]" />
                      </div>
                    </div>

                    {/* Compact Full-Furry 3D Plush Heart Padlock Hung From Clasp */}
                    <div
                      data-testid="book-padlock-3d"
                      style={{ transformStyle: 'preserve-3d' }}
                      className={`padlock-body-3d relative mr-2.5 mt-11 flex flex-col items-center ${
                        lockStage === 'drop' ? 'is-unlocked-drop' : ''
                      }`}
                    >
                      {/* Curved 3D Metallic Gold U-Shackle */}
                      <div
                        className={`padlock-shackle-3d -mb-2.5 h-4.5 w-6 rounded-t-full border-[3.5px] border-b-0 border-[#FFE59C] shadow-[inset_0_1px_2px_rgba(255,255,255,0.92),0_3px_8px_rgba(70,22,42,0.36)] ${
                          shackleOpen ? 'is-open' : ''
                        }`}
                      />

                      {/* Sleek Classic Metallic Gold & Blush Heart Padlock Body */}
                      <div className="relative flex h-[50px] w-[50px] items-center justify-center drop-shadow-[0_8px_14px_rgba(88,24,52,0.34)]">
                        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
                          <defs>
                            <linearGradient id="classicGoldLock" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#FFF6C8" />
                              <stop offset="48%" stopColor="#F0BC56" />
                              <stop offset="100%" stopColor="#BC7518" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M 50 88 C 28 72 12 56 12 37 C 12 22 24 12 37 12 C 44 12 48 16 50 22 C 52 16 56 12 63 12 C 76 12 88 22 88 37 C 88 56 72 72 50 88 Z"
                            fill="url(#classicGoldLock)"
                            stroke="#FFF5CF"
                            strokeWidth="3"
                          />
                        </svg>

                        {/* Deep Recessed 3D Keyhole Cavity in Escutcheon Center */}
                        <div className="pointer-events-none absolute left-1/2 top-[53%] z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                          <div className="h-2.5 w-2.5 rounded-full bg-[#1C0610] ring-1 ring-[#FFE9A6]/85 shadow-inner" />
                          <div className="-mt-0.5 h-3 w-1.5 rounded-b-sm bg-[#1C0610] ring-1 ring-[#FFE9A6]/75" />
                        </div>

                        {/* Front Keyhole Brass Collar Lip masking inserted key shaft */}
                        {lockStage === 'insert' || lockStage === 'rotate' ? (
                          <div className="pointer-events-none absolute left-1/2 top-[56%] z-30 h-2 w-4.5 -translate-x-1/2 rounded-full border-t border-[#FFF5CE]/95 bg-gradient-to-b from-[#F8C662] to-[#B06812] shadow-xs" />
                        ) : null}

                        {/* Unlock Sparkle Burst on Key Rotation */}
                        {lockStage === 'rotate' ? (
                          <Sparkles className="animate-sparkle-twinkle absolute -left-3 -top-3 z-40 h-5 w-5 text-[#FFF6C4] drop-shadow-md" />
                        ) : null}

                        {/* Ornate 3D Key Plunging Dead-Center INTO Keyhole & Rotating 90° Around Keyhole Axis */}
                        {unlockedAllowed ? (
                          <div
                            data-testid="unlock-key-3d"
                            style={{
                              left: 'calc(50% - 28px)',
                              top: 'calc(53% - 47px)',
                              transform: activeKeyMotion.transform,
                              opacity: activeKeyMotion.opacity,
                              transformOrigin: '50% 42%',
                            }}
                            className="unlock-key-3d pointer-events-none absolute z-20 h-28 w-14 drop-shadow-[0_12px_20px_rgba(92,28,55,0.48)]"
                          >
                            <div
                              style={{
                                height: `${Math.round((1 - activeKeyMotion.insertedDepth) * 100)}%`,
                                transition: 'height 460ms cubic-bezier(0.22, 1, 0.36, 1)',
                              }}
                              className="w-full overflow-hidden"
                            >
                              <div className="h-28 w-14">
                                <Ornate3DKey className="h-full w-full" />
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </button>

            {/* Blue Mascot Refusal Callout When User Skipped Card Match */}
            {!unlockedAllowed && showLockedWarning ? (
              <div
                data-testid="book-locked-warning"
                className="animate-mascot-pop card-3d-luxe mt-6 flex w-full max-w-md flex-col items-center gap-3 rounded-3xl border-2 border-[#ECC9DC] bg-[#FFFDF9]/98 p-4 text-center sm:flex-row sm:text-left"
              >
                <img
                  src={config.media.cutouts.blue.shocked}
                  alt="Blue mascot warning that Memory Book is locked"
                  draggable={false}
                  className="animate-mascot-wobble h-20 w-20 shrink-0 object-contain drop-shadow-[0_10px_14px_rgba(74,40,98,0.22)]"
                />
                <div className="flex-1">
                  <p className="text-sm font-bold leading-snug text-[#3B1E2D]">
                    Hey smarty! No peeking yet—win the Card Match game first to fill the Golden Key! 🔒🗝️
                  </p>
                  <button
                    type="button"
                    data-testid="go-to-memory-game-btn"
                    onClick={onGoToMemory}
                    className="btn-3d-primary mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Go to Card Match Game</span>
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          /* OPEN REAL 3D TWO-SIDED FLIPPING BLUSH-PINK JOURNAL WITH SPINE DEPTH */
          <div className="relative z-10 w-full max-w-[448px]">
            <div
              style={{ transform: 'rotateX(2deg)' }}
              className="relative rounded-[1.4rem] border border-[#E5C27D] bg-[linear-gradient(150deg,#F3C1D4_0%,#EAABC2_55%,#DF97B3_100%)] p-2.5 shadow-[0_30px_64px_-20px_rgba(110,44,74,0.44)] sm:p-3.5"
            >

              {/* Raised 3D Spine Binding Rail on Left */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-2 left-0 w-3 rounded-l-2xl bg-gradient-to-r from-[#A55876] via-[#D894AD] to-[#C27894] shadow-inner"
              />

              {/* Top hanging satin ribbon bookmark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 right-9 z-40 h-12 w-3.5 rounded-b-sm bg-gradient-to-b from-[#E5A9B8] via-[#D97C99] to-[#B84B70] shadow-md"
              >
                <div className="absolute bottom-0 left-0 h-0 w-0 border-x-[7px] border-b-[5px] border-x-transparent border-b-[#FFFAF7]" />
              </div>

              {/* Layered Gold-Gilded Right Stack Thickness */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-4 -right-0.5 w-3 rounded-r-lg bg-[repeating-linear-gradient(180deg,#E8C57B_0px,#E8C57B_2px,#FFF4DC_2px,#FFF4DC_4px)]"
              />
              {/* Bottom paper edge thickness */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-0 h-2.5 rounded-b-lg bg-[repeating-linear-gradient(90deg,#E8C57B_0px,#E8C57B_3px,#FFF4DC_3px,#FFF4DC_6px)] opacity-85"
              />

              {/* 3D Flip Book Viewport — Tap anywhere on page to flip directly! */}
              <div
                role="button"
                tabIndex={0}
                aria-label={
                  activeDisplayIsEnd
                    ? 'The End closing page of the Memory Book'
                    : `Memory ${activeDisplayPage} of ${totalMemories}: ${activeDisplayEntry?.heading}. Tap right side for next page or left side for previous.`
                }
                onClick={handleBookPageTap}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isLast) {
                      handleCloseBook();
                    } else {
                      triggerFlip(safeIndex + 1, 'next');
                    }
                  } else if (e.key === 'ArrowLeft' && !isFirst) {
                    e.preventDefault();
                    triggerFlip(safeIndex - 1, 'prev');
                  }
                }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="book-flip-stage relative min-h-[600px] w-full cursor-pointer overflow-hidden rounded-[1.15rem] border border-[#EBCBA0] bg-[#FFF8F2] shadow-inner focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94F83] sm:min-h-[630px]"
              >
                {/* Realistic 3D Spine Binding Fold Crease */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-30 w-7 bg-gradient-to-r from-[#7A3853]/32 via-[#9E5673]/12 to-transparent"
                />

                {/* Static Base Page Underneath */}
                <div className="relative z-10 h-full min-h-[600px] w-full sm:min-h-[630px]">
                  {renderFaceByIndex(baseIdx)}
                </div>

                {/* Physically Turning 3D Paper Leaf */}
                {flipState && leafFrontIdx !== null && leafBackIdx !== null ? (
                  <div
                    className={`book-turning-leaf pointer-events-none absolute inset-0 z-20 ${
                      flipState.dir === 'next'
                        ? flipState.active
                          ? 'is-turned-left'
                          : 'is-flat-right'
                        : flipState.active
                          ? 'is-flat-right'
                          : 'is-turned-left'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`book-curl-shadow pointer-events-none absolute inset-0 z-30 ${
                        flipState.active ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    <div className="book-leaf-face book-leaf-front absolute inset-0 overflow-hidden rounded-[1.1rem] border-r border-[#E8C57B] shadow-[10px_0_28px_rgba(92,32,58,0.3)]">
                      {renderFaceByIndex(leafFrontIdx)}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#6E3653]/12 via-white/22 to-[#6E3653]/10"
                      />
                    </div>

                    <div className="book-leaf-face book-leaf-back paper-blush-texture absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[1.1rem] border-l border-[#E8C57B] p-8 text-center shadow-[-10px_0_28px_rgba(92,32,58,0.24)]">
                      <Heart className="h-8 w-8 fill-[#F4BDD1] text-[#C85C80] opacity-75" />
                      <p className="font-display mt-3 text-lg italic text-[#8A546C] opacity-85">
                        {leafBackIdx >= totalMemories
                          ? 'The End'
                          : `Memory ${String(leafBackIdx + 1).padStart(2, '0')}`}
                      </p>
                      <p className="mt-1 text-xs text-[#A37489] opacity-80">
                        {leafBackIdx >= totalMemories
                          ? 'Thanks for reading'
                          : entries[leafBackIdx].heading}
                      </p>
                    </div>
                  </div>
                ) : null}

                {/* Accessible Screen Reader State */}
                <span data-testid="memory-page-heading" className="sr-only">
                  {activeDisplayIsEnd ? 'THE END' : activeDisplayEntry?.heading}
                </span>
                {!activeDisplayIsEnd && activeDisplayEntry?.date.trim() ? (
                  <span data-testid="memory-page-date" className="sr-only">
                    {activeDisplayEntry.date}
                  </span>
                ) : null}
                <span data-testid="memory-page-note" className="sr-only">
                  {activeDisplayIsEnd
                    ? 'End of the memory book.'
                    : activeDisplayEntry?.note}
                </span>
              </div>
            </div>

            {/* Single-Row Mobile Controls: Previous / Close Book / Next */}
            <div className="mt-5 grid grid-cols-3 items-center gap-2">
              <button
                type="button"
                onClick={() => triggerFlip(safeIndex - 1, 'prev')}
                disabled={isFirst || isFlipping}
                className="inline-flex min-h-11 items-center justify-center gap-1 whitespace-nowrap rounded-full border border-[#ECC9DC] bg-[#FFFDF9] px-2.5 py-2.5 text-xs font-semibold text-[#261F33] shadow-xs transition-colors hover:border-[#D94F83] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={handleCloseBook}
                className="inline-flex min-h-11 items-center justify-center gap-1 whitespace-nowrap rounded-full border border-[#E5B8CC] bg-[#FFF4F8] px-2 py-2.5 text-xs font-semibold text-[#8C3758] transition-colors hover:border-[#D94F83] hover:bg-white sm:text-sm"
              >
                <BookOpenCheck className="h-3.5 w-3.5 shrink-0 text-[#D94F83] sm:h-4 sm:w-4" />
                <span>Close Book</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (isLast) {
                    handleCloseBook();
                  } else {
                    triggerFlip(safeIndex + 1, 'next');
                  }
                }}
                disabled={isFlipping}
                className="inline-flex min-h-11 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-[#D94F83] px-2.5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_22px_-10px_rgba(217,79,131,0.5)] transition-colors hover:bg-[#C73F74] disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
              >
                <span>{isLast ? 'Close' : 'Next'}</span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
            </div>

            {/* Interactive Page Dots (10 Memories + THE END) */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5" role="tablist" aria-label="Memory book pages">
              {entries.map((entry, idx) => {
                const active = idx === activeDisplayPage - 1;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Go to memory ${idx + 1}: ${entry.heading}`}
                    onClick={() =>
                      triggerFlip(idx, idx > safeIndex ? 'next' : 'prev')
                    }
                    className={`h-2.5 rounded-full transition-all ${
                      active
                        ? 'w-7 bg-[#D94F83]'
                        : 'w-2.5 bg-[#E6C5D7] hover:bg-[#D98BA6]'
                    }`}
                  />
                );
              })}
              <button
                type="button"
                role="tab"
                aria-selected={activeDisplayIsEnd}
                aria-label="Go to The End page"
                onClick={() =>
                  triggerFlip(totalMemories, totalMemories > safeIndex ? 'next' : 'prev')
                }
                className={`h-2.5 rounded-full transition-all ${
                  activeDisplayIsEnd
                    ? 'w-7 bg-[#6CA9E0]'
                    : 'w-2.5 bg-[#BFD8F2] hover:bg-[#7FB3E6]'
                }`}
              />
            </div>
          </div>
        )}
      </div>

      {/* Chapter Navigation Footer */}
      <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-between gap-4 border-t border-[#EAD8E8] pt-5">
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
            Chapter 3 of 6
          </span>
        )}

        <button
          type="button"
          onClick={onNextStop}
          className="btn-3d-primary inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-bold text-white"
        >
          <span>Next: 3D Mystery Gift Box</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
