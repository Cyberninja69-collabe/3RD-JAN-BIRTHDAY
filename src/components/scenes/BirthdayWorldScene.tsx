import React from 'react';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import type { BirthdayConfig, SceneId } from '../../config/customization';
import { formatTemplateText, WORLD_DESTINATIONS } from '../../utils/birthdayLogic';
import { DualMascotStage } from '../DualMascotStage';
import { useBirthdayAudio } from '../AudioController';

interface BirthdayWorldSceneProps {
  config: BirthdayConfig;
  visitedDestinations: SceneId[];
  onNavigate: (scene: SceneId) => void;
}

export const BirthdayWorldScene: React.FC<BirthdayWorldSceneProps> = ({
  config,
  visitedDestinations,
  onNavigate,
}) => {
  const { playSfx } = useBirthdayAudio();
  const title = formatTemplateText(config.world.welcomeTitle, config.recipientName);
  const visitedCount = WORLD_DESTINATIONS.filter((d) =>
    visitedDestinations.includes(d.id)
  ).length;

  const getCardSticker = (id: SceneId): { src: string; alt: string; tilt: string } => {
    switch (id) {
      case 'letter':
        return {
          src: config.media.customStickers.couple.admire,
          alt: 'Couple smiling together',
          tilt: '-rotate-3',
        };
      case 'memory':
        return {
          src: config.media.customStickers.couple.peace,
          alt: 'Couple flashing peace signs',
          tilt: 'rotate-3',
        };
      case 'stickers':
        return {
          src: config.media.customStickers.couple.hug,
          alt: 'Couple hugging sweetly',
          tilt: '-rotate-2',
        };
      case 'gift':
        return {
          src: config.media.customStickers.rudransh.cool,
          alt: 'Cool Rudransh sticker',
          tilt: 'rotate-6',
        };
      case 'cake':
        return {
          src: config.media.customStickers.aadvika.cheer,
          alt: 'Cheering Aadvika sticker',
          tilt: '-rotate-3',
        };
      case 'milk':
      default:
        return {
          src: config.media.customStickers.couple.fight,
          alt: 'Playful teasing couple sticker',
          tilt: 'rotate-3',
        };
    }
  };

  return (
    <section
      aria-label="The birthday world hub"
      className="animate-scene-enter relative z-10 mx-auto flex w-full max-w-5xl flex-col px-6 py-6 sm:py-9"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold text-[#D94F83]">
            Birthday Hub · {visitedCount} / {WORLD_DESTINATIONS.length} surprises explored
          </p>
          <h1 className="heading-3d font-display mt-2 text-balance text-3xl font-semibold tracking-tight text-[#261F33] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#5D5370]">
            {config.world.welcomeSubtitle}
          </p>

          <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-[#F0BBD1] bg-[#FFFDF9]/92 px-3.5 py-2 shadow-[0_10px_22px_-14px_rgba(169,45,91,0.34)]">
            <img
              src={config.media.customStickers.couple.forever}
              alt="Aadvika and Rudransh Together Forever sticker"
              draggable={false}
              className="h-12 w-12 shrink-0 object-contain drop-shadow-[0_6px_10px_rgba(169,45,91,0.2)] sm:h-14 sm:w-14"
            />
            <div className="text-left">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#B83262]">
                3rd Jan · Turning 14
              </p>
              <p className="text-xs font-semibold text-[#4E3F64] sm:text-sm">
                {config.senderName} → {config.recipientName}
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <DualMascotStage
            config={config}
            blueMood={visitedCount >= 3 ? 'celebrating' : 'loving'}
            pinkClip={visitedCount >= 3 ? 'excited_halo' : 'hug_heart'}
            speechBubble={
              visitedCount === 0
                ? 'Pick any chapter below—zero boring moments guaranteed!'
                : `Nice! ${visitedCount} / ${WORLD_DESTINATIONS.length} surprises unlocked!`
            }
            compact
          />
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {WORLD_DESTINATIONS.map((dest, index) => {
          const isVisited = visitedDestinations.includes(dest.id);
          const isFeatured = index === 2 || index === 4;
          const sticker = getCardSticker(dest.id);
          return (
            <button
              key={dest.id}
              type="button"
              onClick={() => {
                playSfx('pop');
                onNavigate(dest.id);
              }}
              style={{ animationDelay: `${index * 60}ms` }}
              className={`animate-text-rise card-3d-luxe group relative flex flex-col justify-between overflow-hidden rounded-[1.7rem] border-2 p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94F83] sm:p-6 ${
                isFeatured
                  ? 'border-[#F0BBD1] bg-gradient-to-br from-[#FFF0F6] via-[#FFF8FB] to-[#F6EBFB]'
                  : 'border-[#EED8E5] bg-[#FFFDF9]/96 hover:border-[#D94F83]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs font-bold tracking-wider text-[#D94F83] tabular-nums">
                  {dest.number}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EED8E5] bg-white text-[#5D5370] transition-transform duration-300 group-hover:rotate-12 group-hover:border-[#D94F83] group-hover:text-[#D94F83]">
                  {isVisited ? (
                    <Check className="h-4 w-4 text-[#D94F83]" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                </span>
              </div>

              <div className="mt-4 pr-16">
                <h2 className="font-display text-xl font-semibold text-[#261F33] sm:text-2xl">
                  {dest.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#5D5370]">
                  {dest.subtitle}
                </p>
              </div>

              <img
                src={sticker.src}
                alt={sticker.alt}
                draggable={false}
                className={`pointer-events-none absolute bottom-2 right-2.5 h-[66px] w-[66px] object-contain drop-shadow-[0_10px_14px_rgba(120,40,76,0.22)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-0 sm:h-[72px] sm:w-[72px] ${sticker.tilt}`}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-7 flex justify-end">
        <button
          type="button"
          onClick={() => {
            playSfx('chime');
            onNavigate('finale');
          }}
          className="btn-3d-secondary inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#E8C8DC] px-6 py-3 text-sm font-bold text-[#261F33] hover:border-[#D94F83] hover:text-[#D94F83] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94F83]"
        >
          <Sparkles className="h-4 w-4 text-[#D94F83]" />
          <span>Go to Grand Finale</span>
        </button>
      </div>
    </section>
  );
};
