import React from 'react';
import type { StickerAsset } from '../config/stickers';

interface StickerBadgeProps {
  sticker: StickerAsset;
  unlocked?: boolean;
  size?: 'sm' | 'md' | 'lg';
  customSrc?: string;
}

function renderCustomStickerArt(id: string) {
  switch (id) {
    case 'mem-01': // Shooting Star with rosy blush
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full p-1.5" aria-hidden="true">
          <path
            d="M32 7l7.3 14.8 16.3 2.4-11.8 11.5 2.8 16.3L32 44.3 17.4 52l2.8-16.3L8.4 24.2l16.3-2.4L32 7z"
            fill="#FFE066"
            stroke="#593E67"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="26.5" cy="31" r="2.2" fill="#261F33" />
          <circle cx="37.5" cy="31" r="2.2" fill="#261F33" />
          <ellipse cx="23.5" cy="34.5" rx="2.6" ry="1.4" fill="#FF8FAB" />
          <ellipse cx="40.5" cy="34.5" rx="2.6" ry="1.4" fill="#FF8FAB" />
          <path
            d="M29.5 34.8c1.4 1.6 3.6 1.6 5 0"
            fill="none"
            stroke="#261F33"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'mem-02': // Heart Balloon
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full p-1.5" aria-hidden="true">
          <path
            d="M32 49c0 5-2 7-4 10"
            fill="none"
            stroke="#9C7AC9"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M32 46S12 34.5 12 21.5C12 14.6 17.4 10 23.2 10c3.9 0 6.8 2 8.8 4.9C34 12 36.9 10 40.8 10 46.6 10 52 14.6 52 21.5 52 34.5 32 46 32 46z"
            fill="#FF7AA8"
            stroke="#593E67"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M21 17c-2.5 1.2-4 3.5-4 6"
            fill="none"
            stroke="#FFE3EE"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'mem-03': // Strawberry Frosted Cake
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full p-1.5" aria-hidden="true">
          <rect
            x="13"
            y="29"
            width="38"
            height="22"
            rx="6"
            fill="#FFC6DA"
            stroke="#593E67"
            strokeWidth="2.5"
          />
          <path
            d="M13 35c4 3 8 3 12 0s8-3 14 0 8 3 12 0v-4c0-3-2-5-5-5H18c-3 0-5 2-5 5v4z"
            fill="#FFFDF9"
            stroke="#593E67"
            strokeWidth="2.2"
          />
          <circle cx="32" cy="19" r="5" fill="#EF476F" stroke="#593E67" strokeWidth="2" />
          <path d="M32 14c1.5-3 4-4 6-4" fill="none" stroke="#4D9E5C" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'mem-04': // Cupcake with Lit Candle
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full p-1.5" aria-hidden="true">
          <path
            d="M18 35h28l-4 17H22l-4-17z"
            fill="#F9C784"
            stroke="#593E67"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M15 35c0-6 5-10 11-10 2-4 10-4 12 0 6 0 11 4 11 10H15z"
            fill="#E2B6FF"
            stroke="#593E67"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="30" y="14" width="4" height="10" rx="1.5" fill="#FF7AA8" stroke="#593E67" strokeWidth="1.8" />
          <path d="M32 7c2.4 2.5 2.4 5 0 6.5-2.4-1.5-2.4-4 0-6.5z" fill="#FFD166" stroke="#E67E22" strokeWidth="1.5" />
        </svg>
      );
    case 'mem-05': // Ribbon Gift Box
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full p-1.5" aria-hidden="true">
          <rect x="14" y="26" width="36" height="25" rx="5" fill="#FF9EBB" stroke="#593E67" strokeWidth="2.5" />
          <rect x="11" y="20" width="42" height="9" rx="3.5" fill="#FFB8CE" stroke="#593E67" strokeWidth="2.5" />
          <rect x="29" y="20" width="6" height="31" fill="#FFE066" stroke="#593E67" strokeWidth="2" />
          <path
            d="M32 20c-6-6-13-4-11 0 1 2 6 1 11 0zm0 0c6-6 13-4 11 0-1 2-6 1-11 0z"
            fill="#FFE066"
            stroke="#593E67"
            strokeWidth="2"
          />
        </svg>
      );
    case 'mem-06': // Dreamy Cloud & Crescent Moon
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full p-1.5" aria-hidden="true">
          <path
            d="M42 12a10 10 0 1 0 11 13 8 8 0 0 1-11-13z"
            fill="#FFE066"
            stroke="#593E67"
            strokeWidth="2.2"
          />
          <path
            d="M19 47h26a9 9 0 0 0 1-18 12 12 0 0 0-23-2 9 9 0 0 0-4 20z"
            fill="#FFFFFF"
            stroke="#593E67"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="26" cy="39" r="1.8" fill="#261F33" />
          <circle cx="36" cy="39" r="1.8" fill="#261F33" />
          <path d="M29.5 42c1.2 1.2 2.8 1.2 4 0" fill="none" stroke="#261F33" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'mem-07': // Princess Tiara Crown
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full p-1.5" aria-hidden="true">
          <path
            d="M12 45l4-21 10 10 6-14 6 14 10-10 4 21H12z"
            fill="#FFD166"
            stroke="#593E67"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="12" y="45" width="40" height="6" rx="3" fill="#FF8FAB" stroke="#593E67" strokeWidth="2.3" />
          <circle cx="32" cy="37" r="3" fill="#FF5D8F" />
          <circle cx="20" cy="39" r="2.2" fill="#8E73E8" />
          <circle cx="44" cy="39" r="2.2" fill="#8E73E8" />
        </svg>
      );
    case 'mem-08': // Blushing Love Letter
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full p-1.5" aria-hidden="true">
          <rect x="11" y="19" width="42" height="28" rx="6" fill="#FFFDF9" stroke="#593E67" strokeWidth="2.5" />
          <path d="M12 21l20 15L52 21" fill="none" stroke="#593E67" strokeWidth="2.4" strokeLinejoin="round" />
          <path
            d="M32 42s-7-4.5-7-9c0-2.5 2-4.2 4.1-4.2 1.4 0 2.4.8 2.9 1.8.5-1 1.5-1.8 2.9-1.8 2.1 0 4.1 1.7 4.1 4.2 0 4.5-7 9-7 9z"
            fill="#FF5D8F"
            stroke="#593E67"
            strokeWidth="1.8"
          />
        </svg>
      );
    case 'bonus-01': // VIP Heart Jewel Crest (12th Keepsake)
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full p-1.5" aria-hidden="true">
          <path
            d="M32 52S11 38.5 11 23.5C11 15.8 17 10.5 23.5 10.5c4.1 0 7 2.2 8.5 5 1.5-2.8 4.4-5 8.5-5C47 10.5 53 15.8 53 23.5 53 38.5 32 52 32 52z"
            fill="#FF5D8F"
            stroke="#593E67"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M32 21l2.8 5.6 6.2.9-4.5 4.3 1.1 6.2L32 35l-5.6 3 1.1-6.2-4.5-4.3 6.2-.9L32 21z"
            fill="#FFE066"
            stroke="#593E67"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'tower-01':
    case 'tower-02':
    case 'tower-03':
    default: // Golden Crown Chick / Tower Star Medal
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full p-1.5" aria-hidden="true">
          <circle cx="32" cy="34" r="19" fill="#FFE066" stroke="#593E67" strokeWidth="2.5" />
          <path
            d="M32 21l3.6 7.3 8.1 1.2-5.8 5.7 1.4 8-7.3-3.8-7.3 3.8 1.4-8-5.8-5.7 8.1-1.2L32 21z"
            fill="#FF7AA8"
            stroke="#593E67"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export const StickerBadge: React.FC<StickerBadgeProps> = ({
  sticker,
  unlocked = true,
  size = 'md',
  customSrc,
}) => {
  const [imgFailed, setImgFailed] = React.useState(false);

  const boxSize =
    size === 'sm'
      ? 'h-12 w-12'
      : size === 'lg'
        ? 'h-20 w-20 sm:h-24 sm:w-24'
        : 'h-full w-full';

  const resolvedSrc = customSrc?.trim() || sticker.imagePath?.trim() || '';

  return (
    <div
      style={{
        backgroundColor: unlocked ? sticker.accentBg : '#F2ECF7',
      }}
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl border transition-transform ${
        unlocked ? 'border-[#E7CCE0]' : 'border-dashed border-[#D2C5DF] opacity-55 grayscale'
      } ${boxSize}`}
    >
      {resolvedSrc && !imgFailed ? (
        <img
          src={resolvedSrc}
          alt={sticker.name}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain p-0.5 drop-shadow-[0_4px_8px_rgba(120,40,76,0.16)]"
        />
      ) : (
        renderCustomStickerArt(sticker.id)
      )}
    </div>
  );
};
