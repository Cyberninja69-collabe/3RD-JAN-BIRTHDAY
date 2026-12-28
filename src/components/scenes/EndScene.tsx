import React from 'react';
import { Compass, Heart, RotateCcw, Snowflake, Sparkles } from 'lucide-react';
import type { BirthdayConfig } from '../../config/customization';
import { useBirthdayAudio } from '../AudioController';

interface EndSceneProps {
  config: BirthdayConfig;
  onReplay: () => void;
  onReturnToWorld: () => void;
}

export const EndScene: React.FC<EndSceneProps> = ({
  config,
  onReplay,
  onReturnToWorld,
}) => {
  const { playSfx } = useBirthdayAudio();

  return (
    <section
      aria-label="The End closing page"
      data-testid="end-scene"
      className="animate-scene-enter relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-2xl flex-col items-center justify-center px-5 py-10 text-center"
    >
      <div className="card-3d-luxe relative w-full overflow-hidden rounded-[2rem] border-2 border-[#EED2DF] bg-[#FFFDF9]/96 px-6 py-10 sm:px-10 sm:py-12">
        {/* Soft wintry sparkle glow along top edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(218,238,255,0.45)_0%,transparent_100%)]"
        />

        <p className="font-display relative z-10 text-xl font-bold tracking-tight text-[#D94F83] sm:text-2xl">
          Happy Birthday, {config.recipientName}!
        </p>

        <div className="relative z-10 mt-5 flex items-end justify-center gap-3 sm:gap-5">
          <img
            src={config.media.cutouts.blue.wave}
            alt="Blue winter cat waving goodbye"
            draggable={false}
            className="animate-float-gentle h-24 w-24 object-contain drop-shadow-[0_10px_16px_rgba(74,98,138,0.2)] sm:h-28 sm:w-28"
          />
          <div className="mb-8 flex h-9 w-9 items-center justify-center rounded-full border border-[#F3C9DA] bg-white shadow-xs">
            <Heart className="h-4.5 w-4.5 fill-[#E85C92] text-[#D94F83]" />
          </div>
          <img
            src={config.media.cutouts.pink.wave}
            alt="Pink winter cat smiling warmly"
            draggable={false}
            className="animate-float-slow h-24 w-24 object-contain drop-shadow-[0_10px_16px_rgba(169,45,91,0.2)] sm:h-28 sm:w-28"
          />
        </div>

        <div className="relative z-10 mt-5 flex items-center justify-center gap-2 text-[#6FA6DE]">
          <Snowflake className="h-4 w-4" />
          <Sparkles className="h-4 w-4 text-[#DFAB48]" />
          <Snowflake className="h-4 w-4" />
        </div>

        <h1 className="heading-3d font-display relative z-10 mt-2 text-4xl font-bold tracking-[0.06em] text-[#351B2B] sm:text-6xl">
          THE END
        </h1>

        <div className="relative z-10 mx-auto mt-5 max-w-md space-y-3 text-[15px] leading-relaxed text-[#4D3B56] sm:text-base">
          <p className="font-semibold text-[#351B2B]">
            Abhi bhi kya Naman hi top pe hai ya mera bhi kuch chance bana? 😊
          </p>
          <p>
            Sorryyy sorry mazak tha yaar, tumko bhi pata hai... 😂 par haan, agar aisa kuch karna ho toh mere ko bata dena! 😄
          </p>
          <p className="rounded-2xl border border-[#F0D1E0] bg-[#FFF5F9] px-4 py-3 text-sm font-medium text-[#7B3555] sm:text-[15px]">
            Aur ek bahut bada <span className="font-bold text-[#C83D72]">SORRY!</span> Itna tang karne ke liye, overacting ke liye, aur itni bakwaas shayari sunane ke liye 😅
          </p>
        </div>

        <p className="font-display relative z-10 mt-5 text-sm italic text-[#A25375]">
          — Always, {config.senderName}
        </p>

        <div className="relative z-10 mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              playSfx('chime');
              onReplay();
            }}
            className="btn-3d-primary inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-bold text-white"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Replay from Start</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('pop');
              onReturnToWorld();
            }}
            className="btn-3d-secondary inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-[#E8C8DC] px-5 py-3 text-sm font-bold text-[#261F33] hover:border-[#D94F83]"
          >
            <Compass className="h-4 w-4 text-[#D94F83]" />
            <span>Open Hub</span>
          </button>
        </div>
      </div>
    </section>
  );
};
