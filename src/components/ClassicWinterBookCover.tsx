import React from 'react';
import { BookOpen, Heart, Lock, Snowflake, Sparkles } from 'lucide-react';

interface ClassicWinterBookCoverProps {
  recipientName: string;
  totalPages: number;
  coverSwungOpen: boolean;
  bookStage: 'closed' | 'opening' | 'open' | 'closing';
  lockStage: 'locked' | 'approach' | 'insert' | 'rotate' | 'drop' | 'unlocked';
  showPadlock: boolean;
  unlockedAllowed: boolean;
}

/**
 * Classic clean blush-pink & champagne-gold 3D hardcover (matching original design)
 * gently accented with cozy pillowy snow resting on the top rim & delicate frost shimmer.
 */
export const ClassicWinterBookCover: React.FC<ClassicWinterBookCoverProps> = ({
  recipientName,
  totalPages,
  coverSwungOpen,
  bookStage,
  lockStage,
  showPadlock,
  unlockedAllowed,
}) => {
  const isUnlocking = lockStage !== 'locked' && lockStage !== 'unlocked';

  return (
    <div
      data-testid="classic-winter-book-cover"
      style={{
        transform: coverSwungOpen ? 'rotateY(-165deg)' : 'rotateY(0deg)',
      }}
      className="book-cover-3d relative z-20 flex h-full w-[calc(100%-10px)] flex-col justify-between overflow-visible rounded-r-[1.35rem] rounded-l-[0.35rem] border border-[#E7C280] bg-[linear-gradient(150deg,#F5C4D6_0%,#EDABC3_52%,#DF96B2_100%)] p-6 text-center shadow-[inset_0_2px_18px_rgba(255,255,255,0.45),inset_-6px_0_14px_rgba(166,78,112,0.18),10px_14px_26px_rgba(104,42,68,0.28)]"
    >
      {/* Subtle rounded spine crease highlight & fine stitched gold inner frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-7 rounded-l-[0.35rem] bg-gradient-to-r from-[#A85977]/38 via-[#CC7D9B]/18 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-3 left-7 w-px border-l border-dashed border-[#FCE7B8]/82"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 left-9 rounded-xl border border-[#F7DE9F]/85"
      />

      {/* Whisper-soft frosted texture glint strictly near the top edge for subtle winter vibe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-r-[1.35rem] rounded-l-[0.35rem]"
      >
        <div className="h-24 w-full bg-[linear-gradient(180deg,rgba(240,248,255,0.28)_0%,rgba(240,248,255,0.06)_55%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_14%,rgba(255,255,255,0.26)_0%,transparent_28%),radial-gradient(circle_at_78%_10%,rgba(225,243,255,0.28)_0%,transparent_24%)]" />
      </div>

      {/* Soft natural dusting of snow gently resting along the top rim of the book */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 34"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-2.5 left-0 right-1 z-30 h-8 w-[calc(100%-4px)] drop-shadow-[0_2px_4px_rgba(122,162,206,0.22)]"
      >
        <path
          d="M2 16 Q18 2 40 10 Q64 1 88 12 Q114 3 142 13 Q170 2 198 11 Q228 2 256 12 Q284 3 306 11 Q318 14 316 20 Q296 22 276 17 Q248 25 220 16 Q192 24 166 17 Q138 22 112 16 Q82 24 54 16 Q26 23 8 18 Z"
          fill="#FFFFFF"
          opacity="0.96"
        />
        <path
          d="M8 16 Q26 21 54 15 Q82 22 112 15 Q138 20 166 16 Q192 22 220 15 Q248 23 276 16 Q296 21 314 18"
          fill="none"
          stroke="rgba(164,206,242,0.55)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Delicate tiny snowflake accents inside the corners */}
      <Snowflake
        aria-hidden="true"
        className="pointer-events-none absolute left-11 top-6 z-20 h-3.5 w-3.5 text-white/75"
      />
      <Sparkles
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-7 z-20 h-4 w-4 text-[#FFF4D1]/90"
      />
      <Snowflake
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-7 z-20 h-3 w-3 text-[#EAF4FF]/70"
      />

      {/* Classic Gold-Trimmed Header */}
      <div className="relative z-20 pl-5 pt-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5B2A3E]">
          Keepsake Edition
        </p>
        <h2 className="font-display mt-2.5 text-balance text-3xl font-semibold leading-tight text-[#2B1723]">
          {recipientName}&apos;s Memory Book
        </h2>
      </div>

      {/* Classic Soft Blush & Cream Heart Medallion */}
      <div className="relative z-20 my-auto flex flex-col items-center pl-5">
        <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#FCE4A8] bg-[radial-gradient(circle_at_35%_30%,#F6D5E3_0%,#EBB5CA_68%,#E09DB8_100%)] shadow-[inset_0_2px_8px_rgba(255,255,255,0.45),0_10px_22px_-8px_rgba(120,46,78,0.3)]">
          <Heart className="h-11 w-11 fill-[#FFFDF4] text-[#B85073]" />
        </div>
        <p className="mt-4 text-xs font-semibold tracking-wide text-[#4D2234]">
          {totalPages} Keepsake Memories Inside
        </p>
      </div>

      {/* Classic Cream Pill Button */}
      <div className="relative z-20 flex justify-center pb-2.5 pl-5">
        <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#F3D89A] bg-[#FFFDF8] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#7E3350] shadow-[0_6px_14px_-6px_rgba(110,42,72,0.28)] transition-transform duration-200 group-hover:scale-[1.03] group-hover:bg-white">
          {showPadlock && !unlockedAllowed ? (
            <Lock className="h-4 w-4 text-[#B84774]" />
          ) : (
            <BookOpen className="h-4 w-4 text-[#D94F83]" />
          )}
          <span>
            {bookStage === 'opening'
              ? 'Opening Book...'
              : bookStage === 'closing'
                ? 'Closing Book...'
                : isUnlocking
                  ? 'Unlocking with Key...'
                  : showPadlock
                    ? unlockedAllowed
                      ? 'Open Memory Book'
                      : 'Locked · Tap to Try'
                    : 'Open Memory Book'}
          </span>
        </span>
      </div>
    </div>
  );
};
