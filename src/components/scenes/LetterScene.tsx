import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Feather, Heart, RotateCw, Sparkles } from 'lucide-react';
import type { BirthdayConfig } from '../../config/customization';
import { formatTemplateText } from '../../utils/birthdayLogic';
import { DualMascotStage } from '../DualMascotStage';
import { useBirthdayAudio } from '../AudioController';

interface LetterSceneProps {
  config: BirthdayConfig;
  showHubLink?: boolean;
  onBackToWorld: () => void;
  onNextStop: () => void;
  onConfettiBurst?: () => void;
}

const EMITTED_HEARTS = [
  { x: '-42px', r: '-18deg', delay: '0s', size: 18, color: '#E84A84' },
  { x: '38px', r: '20deg', delay: '0.28s', size: 16, color: '#F472B6' },
  { x: '-16px', r: '-10deg', delay: '0.55s', size: 22, color: '#D94F83' },
  { x: '18px', r: '14deg', delay: '0.82s', size: 15, color: '#EC4899' },
  { x: '-58px', r: '-24deg', delay: '1.1s', size: 14, color: '#B48CE8' },
  { x: '56px', r: '26deg', delay: '1.35s', size: 14, color: '#FB7185' },
  { x: '0px', r: '4deg', delay: '1.65s', size: 20, color: '#E84A84' },
];

export const LetterScene: React.FC<LetterSceneProps> = ({
  config,
  showHubLink = false,
  onBackToWorld,
  onNextStop,
  onConfettiBurst,
}) => {
  const { playSfx } = useBirthdayAudio();
  const [stage, setStage] = useState<'sealed' | 'seal' | 'flap' | 'rising' | 'unfolding' | 'open'>('sealed');
  const [revealedCount, setRevealedCount] = useState(0);
  const [activeParaIndex, setActiveParaIndex] = useState(0);
  const [psFlipped, setPsFlipped] = useState(false);
  const [smileSent, setSmileSent] = useState(false);

  const paraRefs = useRef<Array<HTMLDivElement | null>>([]);
  const smileCenterRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const totalLines = config.letter.paragraphs.length + 1;

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  // Reveal paragraphs smoothly once the 3D letter settles
  useEffect(() => {
    if (stage !== 'open') return;
    if (revealedCount >= totalLines) return;
    const timer = window.setTimeout(() => {
      setRevealedCount((prev) => Math.min(prev + 1, totalLines));
    }, 260);
    return () => window.clearTimeout(timer);
  }, [stage, revealedCount, totalLines]);

  // Track which paragraph is actively scrolled into view on BOTH phones & desktop!
  useEffect(() => {
    if (stage !== 'open') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.paraIndex);
            if (!Number.isNaN(idx)) {
              setActiveParaIndex((prev) => Math.max(prev, idx));
            }
          }
        });
      },
      { threshold: 0.45, rootMargin: '0px 0px -15% 0px' }
    );

    paraRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [stage]);

  const heading = formatTemplateText(config.letter.heading, config.recipientName);
  const salutation = formatTemplateText(config.letter.salutation, config.recipientName);
  const firstParagraph = formatTemplateText(
    config.letter.paragraphs[0] ?? '',
    config.recipientName
  );
  const psText = formatTemplateText(config.letter.psSecret, config.recipientName);

  const handleBreakSeal = () => {
    if (stage !== 'sealed') return;
    playSfx('sealBreak');
    setStage('seal');

    timersRef.current.push(
      window.setTimeout(() => {
        playSfx('paperRustle');
        setStage('flap');
      }, 360)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        playSfx('paperRustle');
        setStage('rising');
      }, 1000)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        playSfx('chime');
        setStage('unfolding');
      }, 1820)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        onConfettiBurst?.();
        setStage('open');
        setRevealedCount(1);
      }, 2620)
    );
  };

  const handleSendSmile = () => {
    playSfx('celebrate');
    setSmileSent(true);
    onConfettiBurst?.();
    window.setTimeout(() => {
      smileCenterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 120);
  };

  const sealBroken = stage !== 'sealed';
  const flapOpen = stage === 'flap' || stage === 'rising' || stage === 'unfolding';
  const letterRising = stage === 'rising' || stage === 'unfolding';
  const letterUnfolding = stage === 'unfolding';

  // Side-alternating paragraph companion script using distinct static PNG cutouts (NO videos!)
  const getCompanionForParagraph = (idx: number): {
    side: 'right' | 'left';
    kind: 'pink' | 'blue';
    imgSrc: string;
    imgAlt: string;
    comment: string;
  } | null => {
    if (idx === 0) {
      return {
        side: 'right',
        kind: 'pink',
        imgSrc: config.media.cutouts.pink.shy,
        imgAlt: 'Shy smiling pink mascot',
        comment: 'Chalo Madam Ji, bhool-chook maaf—start karte hain! 🥺',
      };
    }
    if (idx === 1) {
      return {
        side: 'left',
        kind: 'blue',
        imgSrc: config.media.cutouts.blue.shocked,
        imgAlt: 'Surprised blue mascot',
        comment: 'Whoa! Bhagwan ko daantne wali line solid thi 😂✨',
      };
    }
    if (idx === 2) {
      return {
        side: 'right',
        kind: 'pink',
        imgSrc: config.media.cutouts.pink.hug_heart,
        imgAlt: 'Pink mascot hugging a heart',
        comment: 'Oho! Naman + shaadi joke? Ab pakka gussa aayega 😂',
      };
    }
    return null;
  };

  const renderStyledParagraph = (rawText: string, idx: number) => {
    const text = formatTemplateText(rawText, config.recipientName);

    // Highlight "Let's start!" as a bigger accent punchline at the end of paragraph 0
    if (idx === 0 && text.includes("Let's start!")) {
      const [before] = text.split("Let's start!");
      return (
        <>
          <p>{before.trim()}</p>
          <p className="font-display mt-2 text-center text-lg font-bold tracking-wide text-[#B82E63] sm:text-xl">
            Let&apos;s start! ✨
          </p>
        </>
      );
    }

    // Highlight "AAV-MAN" bigger in color + "??" and attach a compact cropped BATMAN VS AAV-MAN sticker
    if (text.includes('AAV-MAN')) {
      return (
        <div className="my-1 flex flex-col items-center text-center">
          <p className="text-[13px] font-medium text-[#3E2431] sm:text-[14.5px]">
            Waise{' '}
            <strong className="font-display text-lg font-extrabold tracking-wide text-[#B82E63] sm:text-xl">
              AAV-MAN
            </strong>{' '}
            naam kaisa lag raha hai
            <strong className="ml-0.5 text-base font-extrabold text-[#C8325D] sm:text-lg">
              ??
            </strong>
          </p>
          <div
            data-testid="batman-vs-aavman-card"
            className="mx-auto mt-2 flex w-full max-w-[235px] flex-col items-center rounded-2xl border border-[#E7C699] bg-gradient-to-b from-[#FFF9FB] to-[#FFF4E8] px-3 py-2 text-center shadow-[0_8px_18px_-12px_rgba(120,44,72,0.28)] sm:max-w-[270px]"
          >
            <img
              src="/assets/custom/batman_vs_aavman.png"
              alt="Batman vs Aav-Man sticker"
              draggable={false}
              className="h-auto w-[142px] object-contain drop-shadow-[0_8px_12px_rgba(58,27,42,0.16)] sm:w-[172px]"
            />
            <p className="mt-1 text-[10.5px] font-medium italic text-[#8A5169]">
              (Naman + {config.recipientName}) · Zyada seriously mat lena! 😂
            </p>
          </div>
        </div>
      );
    }

    if (text === 'Well, back on the topic!') {
      return (
        <p className="font-display text-center text-xs font-semibold italic text-[#9E2B57] sm:text-sm">
          Well, back on the topic!
        </p>
      );
    }

    if (text.includes('22 August 2026, 9:26 PM')) {
      const [before, after] = text.split('22 August 2026, 9:26 PM');
      return (
        <p>
          {before}
          <strong className="font-bold text-[#8E1F4D]">22 August 2026, 9:26 PM</strong>
          {after}
        </p>
      );
    }

    if (text.includes('1. Tumhari aankhon ka map')) {
      const idx1 = text.indexOf('1. Tumhari aankhon ka map');
      const idx2 = text.indexOf('2. Rent!');
      const intro = text.slice(0, idx1).trim();
      const item1 = text.slice(idx1, idx2).trim();
      const item2 = text.slice(idx2).trim();
      return (
        <div>
          <p>{intro}</p>
          <ul className="mt-1.5 space-y-1 rounded-xl border border-[#ECD3BE] bg-[#FFF8F2] px-3 py-2 text-[12px] leading-[1.52] text-[#452435] sm:text-[13.5px]">
            <li>
              <strong className="text-[#8E1F4D]">1.</strong> {item1.replace(/^1\.\s*/, '')}
            </li>
            <li>
              <strong className="text-[#8E1F4D]">2.</strong> {item2.replace(/^2\.\s*/, '')}
            </li>
          </ul>
        </div>
      );
    }

    if (text.includes('chahe kuch bhi ho jaaye, main tumhe kabhi nahi bhoolunga.')) {
      const phrase = 'chahe kuch bhi ho jaaye, main tumhe kabhi nahi bhoolunga.';
      const [before, after] = text.split(phrase);
      return (
        <p>
          {before}
          <strong className="font-bold text-[#8E1F4D]">{phrase}</strong>
          {after}
        </p>
      );
    }

    return <p>{text}</p>;
  };

  return (
    <section
      aria-label="A special birthday message"
      data-testid="letter-scene"
      data-stage={stage}
      className="animate-scene-enter relative z-10 mx-auto w-full max-w-5xl px-4 py-4 sm:px-6 sm:py-7"
    >
      {/* Chapter Header */}
      <div className="mx-auto mb-6 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B84774]">
          01 · The Letter
        </p>
        <h1 className="heading-3d font-display mt-1 text-2xl font-semibold text-[#3A1B2A] sm:text-4xl">
          {heading}
        </h1>
      </div>

      {stage !== 'open' ? (
        /* TRUE Z-ORDERED 3D ENVELOPE: POCKET (Z=18) > LETTER (Z=10->28) > BACK WALL (Z=0) */
        <div className="mx-auto flex max-w-2xl flex-col items-center py-4 text-center sm:py-8">
          <p className="mb-20 max-w-sm text-[14.5px] font-medium leading-relaxed text-[#6B4255] sm:mb-24 sm:text-[15.5px]">
            {stage === 'sealed'
              ? 'Badi mushkil aur poori shiddat se soch ke likha hai, Madam Ji! Wax seal pe tap karo kholne ke liye ✨'
              : stage === 'seal'
                ? 'Wax seal khul raha hai...'
                : stage === 'flap'
                  ? 'Velvet flap khul raha hai...'
                  : stage === 'rising'
                    ? 'Tumhara letter bahar aa raha hai...'
                    : 'Note khol raha hoon...'}
          </p>

          <button
            type="button"
            onClick={handleBreakSeal}
            aria-label="Break wax seal and unfold birthday letter"
            className="env-scene-3d group relative flex w-full max-w-[332px] cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B84774] sm:max-w-[440px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 left-1/2 h-14 w-[86%] -translate-x-1/2 rounded-full bg-[#5D1F3A]/34 blur-2xl transition-transform duration-700 group-hover:scale-105"
            />

            <Sparkles
              aria-hidden="true"
              className="animate-sparkle-twinkle pointer-events-none absolute -left-3 -top-6 z-50 h-6 w-6 text-[#D69E4E]"
            />
            <Sparkles
              aria-hidden="true"
              style={{ animationDelay: '0.7s' }}
              className="animate-sparkle-twinkle pointer-events-none absolute -right-3 bottom-12 z-50 h-5 w-5 text-[#B84774]"
            />

            {/* 3D Self-Swaying Envelope Assembly */}
            <div
              className={`env-body-3d relative h-[216px] w-full sm:h-[268px] ${
                stage === 'sealed' ? 'is-idle' : 'is-opening'
              }`}
            >
              {/* Peeking Sticker Physically Tucked Behind the Envelope's Top Gold Seam (translateZ < 0) */}
              <div
                aria-hidden="true"
                style={{ transform: 'translateX(-50%) translateZ(-4px)' }}
                className={`pointer-events-none absolute -top-[74px] left-1/2 h-[96px] w-[104px] transition-all duration-500 sm:-top-[88px] sm:h-[114px] sm:w-[124px] ${
                  stage === 'sealed'
                    ? 'opacity-100'
                    : 'translate-y-8 scale-90 opacity-0'
                }`}
              >
                <img
                  src={config.media.customStickers.couple.pillowPeek}
                  alt=""
                  draggable={false}
                  className="h-full w-full object-contain object-bottom drop-shadow-[0_8px_12px_rgba(140,42,80,0.22)]"
                />
              </div>

              {/* 1. Back Wall & Soft Silk Liner (Z = 0px) */}
              <div className="env-back-wall absolute inset-0 z-0 overflow-hidden rounded-2xl border-2 border-[#D8A866] bg-gradient-to-b from-[#F4C4D5] via-[#FADCE7] to-[#E8A7BE] shadow-[0_32px_58px_-18px_rgba(92,28,55,0.44)]">
                <div
                  aria-hidden="true"
                  className="env-liner-pattern absolute inset-0 opacity-45"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[#9B3B62]/18 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#9B3B62]/20 to-transparent"
                />
              </div>

              {/* 2. LETTER CARD INSIDE POCKET (stays neatly inside pocket Z=10px when peeking, rises above seam Z=26px in front of opened flap!) */}
              <div
                aria-hidden="true"
                className={`env-letter-card stationery-ivory absolute inset-x-6 bottom-4 flex h-[170px] flex-col justify-between overflow-hidden rounded-xl border-2 border-[#D8B275] p-3 text-left shadow-[0_18px_36px_-10px_rgba(70,18,40,0.38)] sm:inset-x-8 sm:h-[212px] sm:p-4 ${
                  letterUnfolding
                    ? 'is-unfolding z-40'
                    : letterRising
                      ? 'is-rising z-[28]'
                      : flapOpen
                        ? 'is-peeking z-[14]'
                        : 'z-[8]'
                }`}
              >
                <div className="pointer-events-none absolute inset-1.5 rounded-lg border border-[#E4C895]/85" />
                <div className="relative flex items-center justify-between border-b border-[#E7CFA7] pb-1.5">
                  <p className="font-display text-sm font-semibold text-[#421B2D] sm:text-base">
                    {salutation}
                  </p>
                  <Heart className="h-3.5 w-3.5 fill-[#D94F83] text-[#B84774]" />
                </div>
                <p className="relative mt-2 line-clamp-4 text-[11px] leading-relaxed text-[#3E2431] sm:line-clamp-5 sm:text-xs">
                  {firstParagraph}
                </p>
                <p className="relative mt-auto pt-1 text-right text-[10px] font-semibold italic text-[#9E2B57]">
                  — {config.senderName}
                </p>
              </div>

              {/* 3. Front Sculpted Rounded Blush-Silk Pocket (Z = 18px) */}
              <div className="env-pocket-front pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl">
                <svg
                  viewBox="0 0 440 268"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="h-full w-full"
                >
                  <defs>
                    <linearGradient id="envLeftGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F9D8E4" />
                      <stop offset="100%" stopColor="#EBB4C7" />
                    </linearGradient>
                    <linearGradient id="envRightGrad" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#F6CEDC" />
                      <stop offset="100%" stopColor="#E4A7BC" />
                    </linearGradient>
                    <linearGradient id="envBottomGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFF0F5" />
                      <stop offset="55%" stopColor="#F8D2E0" />
                      <stop offset="100%" stopColor="#EBB3C7" />
                    </linearGradient>
                  </defs>
                  {/* Side folds */}
                  <path d="M 0,10 L 210,148 L 0,268 Z" fill="url(#envLeftGrad)" stroke="#D8A866" strokeWidth="1.6" />
                  <path d="M 440,10 L 230,148 L 440,268 Z" fill="url(#envRightGrad)" stroke="#D8A866" strokeWidth="1.6" />
                  {/* Smooth softly curved pocket lip (no harsh spike triangle or crossbar) */}
                  <path
                    d="M 0,268 L 166,144 Q 220,112 274,144 L 440,268 Z"
                    fill="url(#envBottomGrad)"
                    stroke="#D8A866"
                    strokeWidth="2"
                  />
                  <path
                    d="M 18,262 L 170,152 Q 220,124 270,152 L 422,262"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.6"
                    strokeWidth="1.4"
                  />
                </svg>
              </div>

              {/* 4. Seam-Locked Rounded Boutique Flap (y=0 locked cleanly via rotateY(180deg) on back face!) */}
              <div
                style={{
                  transform: letterRising
                    ? 'translateZ(2px) rotateX(174deg)'
                    : flapOpen
                      ? 'translateZ(20px) rotateX(174deg)'
                      : 'translateZ(20px) rotateX(0deg)',
                  transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className={`env-flap-hinge pointer-events-none absolute inset-x-0 top-0 h-[112px] overflow-visible sm:h-[136px] ${
                  letterRising ? 'z-[5]' : flapOpen ? 'z-[12]' : 'z-30'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-2 top-0 z-20 h-1 rounded-full bg-gradient-to-r from-[#D4A466] via-[#FCE6B0] to-[#D4A466]"
                />

                <div className="env-flap-face env-flap-front absolute inset-0">
                  <svg
                    viewBox="0 0 440 136"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="h-full w-full drop-shadow-[0_10px_14px_rgba(92,28,55,0.22)]"
                  >
                    <defs>
                      <linearGradient id="envTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FDEAF0" />
                        <stop offset="65%" stopColor="#F4C2D4" />
                        <stop offset="100%" stopColor="#E9A6BE" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0,0 L 440,0 L 440,18 C 384,92 276,122 220,126 C 164,122 56,92 0,18 Z"
                      fill="url(#envTopGrad)"
                      stroke="#D8A866"
                      strokeWidth="2.4"
                    />
                    <path
                      d="M 20,10 C 68,80 166,110 220,114 C 274,110 372,80 420,10"
                      fill="none"
                      stroke="#FFF3D6"
                      strokeWidth="1.4"
                      strokeDasharray="6 5"
                      opacity="0.92"
                    />
                  </svg>
                </div>

                {/* Back face uses rotateY(180deg) so its top edge stays LOCKED seam-to-seam with the envelope top! */}
                <div className="env-flap-face env-flap-back absolute inset-0">
                  <svg
                    viewBox="0 0 440 136"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="h-full w-full"
                  >
                    <defs>
                      <linearGradient id="envFlapLinerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FFF6EC" />
                        <stop offset="100%" stopColor="#F7D5E1" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0,0 L 440,0 L 440,18 C 384,92 276,122 220,126 C 164,122 56,92 0,18 Z"
                      fill="url(#envFlapLinerGrad)"
                      stroke="#D8A866"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M 24,10 C 74,78 168,108 220,112 C 272,108 366,78 416,10"
                      fill="none"
                      stroke="#E6C38D"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                    />
                  </svg>
                </div>
              </div>

              {/* 5. Extruded 3D Crimson Wax Heart Seal (Z = 30px) */}
              <div
                style={{ transform: 'translate(-50%, -50%) translateZ(30px)' }}
                className={`absolute left-1/2 top-[53%] z-[35] transition-all duration-350 ${
                  sealBroken
                    ? 'pointer-events-none scale-[1.5] rotate-12 opacity-0'
                    : 'scale-100 opacity-100 group-hover:scale-110'
                }`}
              >
                <div className="relative flex h-[70px] w-[70px] items-center justify-center rounded-full border-[3px] border-[#F3D192] bg-[radial-gradient(circle_at_32%_28%,#D94173_0%,#9E1B47_60%,#680D2B_100%)] shadow-[0_14px_24px_rgba(88,16,42,0.52),inset_0_2px_6px_rgba(255,214,228,0.45)] sm:h-[80px] sm:w-[80px]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-1.5 rounded-full border border-[#EAB678]/60"
                  />
                  <Heart className="animate-pulse-soft h-7 w-7 fill-[#FFE5B8] text-[#FFE5B8] drop-shadow-sm sm:h-8 sm:w-8" />
                </div>
              </div>
            </div>

            <div className="mt-12 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#A92D5B] to-[#D94F83] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(169,45,91,0.56)] transition-all group-hover:-translate-y-0.5">
              <Feather className="h-4 w-4" />
              <span>
                {stage === 'sealed'
                  ? 'Break Seal & Open Letter'
                  : stage === 'seal'
                    ? 'Breaking Wax Seal...'
                    : stage === 'flap'
                      ? 'Opening Envelope...'
                      : stage === 'rising'
                        ? 'Sliding Letter Out...'
                        : 'Unfolding Note...'}
              </span>
            </div>

            {/* Cohesive Gold-Rimmed Keepsake Locket Pair Under Sealed Envelope */}
            <div className="mt-7 flex flex-col items-center">
              <div className="flex items-center justify-center gap-3">
                <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-transparent to-[#D9B174] sm:w-14" />
                <div className="flex items-center">
                  <div className="relative z-10 h-16 w-16 overflow-hidden rounded-full border-2 border-[#DFB672] bg-gradient-to-b from-[#FFF8FB] to-[#FCE4EE] p-0.5 shadow-[0_10px_20px_-8px_rgba(140,42,80,0.34)] ring-2 ring-white/80 sm:h-20 sm:w-20">
                    <img
                      src={config.media.customStickers.aadvika.blush}
                      alt="Blushing Aadvika keepsake portrait"
                      draggable={false}
                      className="h-full w-full translate-y-1 object-contain object-bottom"
                    />
                  </div>
                  <span className="relative z-20 -mx-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#F3D192] bg-gradient-to-br from-[#C83B6C] to-[#8E1B47] shadow-md">
                    <Heart className="h-3.5 w-3.5 fill-[#FFE9BF] text-[#FFE9BF]" />
                  </span>
                  <div className="relative z-10 h-16 w-16 overflow-hidden rounded-full border-2 border-[#DFB672] bg-gradient-to-b from-[#FFF8FB] to-[#F3EBF8] p-0.5 shadow-[0_10px_20px_-8px_rgba(74,40,98,0.32)] ring-2 ring-white/80 sm:h-20 sm:w-20">
                    <img
                      src={config.media.customStickers.rudransh.smile}
                      alt="Smiling keepsake portrait"
                      draggable={false}
                      className="h-full w-full translate-y-1 object-contain object-bottom"
                    />
                  </div>
                </div>
                <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-transparent to-[#D9B174] sm:w-14" />
              </div>
              <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A637B]">
                3rd January · Turning 14
              </span>
            </div>
          </button>
        </div>
      ) : (
        /* OPEN 3D LETTER + ONCE-AT-TOP DUO + ALTERNATING LEFT-BLUE / RIGHT-PINK SCROLL COMPANIONS + SHAYARI + FRAMED LOCKETS */
        <div className="letter-stage-3d animate-scene-enter relative mx-auto max-w-4xl">
          {/* 1. Single Duo Intro at Opening */}
          <div className="mb-7 flex flex-col items-center justify-center rounded-3xl border border-[#DFB98A] bg-[#FFFAF4]/95 px-4 py-4 shadow-[0_16px_34px_-18px_rgba(120,44,72,0.3)]">
            <DualMascotStage
              config={config}
              blueMood="loving"
              pinkClip="wave"
              speechBubble="Aaram se padhna Madam Ji—badi shiddat se likha hai! 💖"
              compact
            />
          </div>

          {/* 2. 3D Layered Perspective Stationery Sheet */}
          <div className="relative mx-auto w-full max-w-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 -rotate-[1.6deg] rounded-[2.1rem] border border-[#D4A466]/55 bg-[#F2D5DF] shadow-[0_22px_40px_-20px_rgba(92,28,55,0.45)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rotate-[1.1deg] rounded-[2rem] border border-[#DEC08D]/85 bg-[#FAF0E1] shadow-md"
            />

            <article className="letter-card-3d stationery-ivory relative overflow-hidden rounded-[1.85rem] border-2 border-[#D4A466] px-4 py-5 shadow-[0_38px_78px_-22px_rgba(92,28,55,0.42)] sm:px-8 sm:py-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-2.5 bg-gradient-to-r from-[#8E244C] via-[#D8A559] to-[#8E244C]"
              />

              <span aria-hidden="true" className="pointer-events-none absolute left-4 top-5 h-6 w-6 border-l-2 border-t-2 border-[#D4A466]/75" />
              <span aria-hidden="true" className="pointer-events-none absolute right-4 top-5 h-6 w-6 border-r-2 border-t-2 border-[#D4A466]/75" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-[#D4A466]/75" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-[#D4A466]/75" />

              <div className="mb-4 flex flex-col items-center">
                <div className="flex w-full items-center justify-center gap-3 sm:gap-5">
                  <span aria-hidden="true" className="h-px flex-1 max-w-[90px] bg-gradient-to-r from-transparent to-[#D9B174]" />
                  <div className="relative h-22 w-22 shrink-0 overflow-hidden rounded-full border-2 border-[#DFB672] bg-gradient-to-b from-[#FFF8FB] to-[#FCE4EE] p-1 shadow-[0_14px_26px_-10px_rgba(140,42,80,0.34)] ring-4 ring-[#F8E9D0]/65 sm:h-26 sm:w-26">
                    <img
                      src={config.media.customStickers.couple.admire}
                      alt="Keepsake portrait crest"
                      draggable={false}
                      className="h-full w-full translate-y-1.5 object-contain object-bottom"
                    />
                  </div>
                  <span aria-hidden="true" className="h-px flex-1 max-w-[90px] bg-gradient-to-l from-transparent to-[#D9B174]" />
                </div>
                <div className="mt-4 flex w-full items-center justify-between border-b border-[#E7CFA7] pb-3.5">
                  <p className="font-display text-2xl font-semibold text-[#421B2D] sm:text-[26px]">
                    {salutation}
                  </p>
                  {revealedCount < totalLines ? (
                    <button
                      type="button"
                      onClick={() => setRevealedCount(totalLines)}
                      className="text-xs font-semibold text-[#9E2B57] hover:text-[#421B2D]"
                    >
                      Show all
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="space-y-2.5 text-[12.5px] leading-[1.58] text-[#3E2431] sm:space-y-3 sm:text-[14px] sm:leading-[1.64]">
                {config.letter.paragraphs.map((para, idx) => {
                  const visible = revealedCount > idx;
                  const companion = getCompanionForParagraph(idx);
                  const companionActive = visible && activeParaIndex >= idx;
                  const isLastPara = idx === config.letter.paragraphs.length - 1;

                  return (
                    <div
                      key={idx}
                      ref={(el) => {
                        paraRefs.current[idx] = el;
                      }}
                      data-para-index={idx}
                      className={`transition-all duration-500 ease-out ${
                        visible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                      }`}
                    >
                      {isLastPara ? (
                        <p className="font-display mb-2 text-center text-base font-bold text-[#B82E63] sm:text-lg">
                          {formatTemplateText(config.letter.closing, config.recipientName)}
                        </p>
                      ) : null}
                      {renderStyledParagraph(para, idx)}

                      {/* Compact Alternating Scroll Companion */}
                      {companion ? (
                        <div
                          data-testid={`letter-companion-${companion.kind}-${idx}`}
                          className={`mt-1.5 flex items-center gap-1.5 transition-all duration-700 ease-out sm:gap-2.5 ${
                            companion.side === 'right' ? 'justify-end' : 'justify-start'
                          } ${
                            companionActive
                              ? 'translate-x-0 opacity-100'
                              : companion.side === 'right'
                                ? 'translate-x-6 opacity-0'
                                : '-translate-x-6 opacity-0'
                          }`}
                        >
                          {companion.side === 'left' ? (
                            <>
                              <img
                                src={companion.imgSrc}
                                alt={companion.imgAlt}
                                draggable={false}
                                className="animate-float-gentle h-13 w-13 shrink-0 object-contain drop-shadow-[0_8px_12px_rgba(74,40,98,0.18)] sm:h-16 sm:w-16"
                              />
                              <div className="bubble-3d relative max-w-[180px] rounded-2xl border border-[#DFB98A] bg-white/98 px-2.5 py-1.5 text-left text-[10.5px] font-bold leading-snug text-[#3A1B2A] sm:max-w-[225px] sm:text-[11.5px]">
                                <span>{companion.comment}</span>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="bubble-3d relative max-w-[180px] rounded-2xl border border-[#ECC9DC] bg-white/98 px-2.5 py-1.5 text-right text-[10.5px] font-bold leading-snug text-[#3A1B2A] sm:max-w-[225px] sm:text-[11.5px]">
                                <span>{companion.comment}</span>
                              </div>
                              <img
                                src={companion.imgSrc}
                                alt={companion.imgAlt}
                                draggable={false}
                                className="animate-float-slow h-13 w-13 shrink-0 object-contain drop-shadow-[0_8px_12px_rgba(169,45,91,0.18)] sm:h-16 sm:w-16"
                              />
                            </>
                          )}
                        </div>
                      ) : null}
                    </div>
                  );
                })}

                {/* Dedicated Rhyming Hinglish Shayari Verse Insert */}
                {config.letter.shayari && config.letter.shayari.length > 0 ? (
                  <div
                    data-testid="letter-shayari-card"
                    className={`relative mx-auto mt-2 overflow-hidden rounded-2xl border border-[#DFB98A] bg-gradient-to-br from-[#FFF6F9] via-[#FFFCF7] to-[#FDF1F5] px-4 py-5 text-center shadow-[0_14px_28px_-18px_rgba(140,42,80,0.3)] transition-all duration-500 sm:px-7 ${
                      revealedCount >= totalLines
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-2 opacity-0'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-1.5 rounded-xl border border-dashed border-[#E8CAA0]/80"
                    />
                    <p className="relative inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#A92D5B]">
                      <Feather className="h-3.5 w-3.5 text-[#C68E3F]" />
                      <span>A Little Shayari For You</span>
                    </p>
                    <div className="font-display relative mt-3 space-y-1 text-[14.5px] font-medium italic leading-relaxed text-[#421B2D] sm:text-[16px]">
                      {config.letter.shayari.map((line, i) => (
                        <p key={i}>{formatTemplateText(line, config.recipientName)}</p>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div
                  aria-hidden="true"
                  className={`flex items-center justify-center gap-3 py-2 transition-opacity duration-500 ${
                    revealedCount >= totalLines ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <span className="h-px w-16 bg-[#D9B983]" />
                  <Sparkles className="h-4 w-4 text-[#C68E3F]" />
                  <span className="h-px w-16 bg-[#D9B983]" />
                </div>

                <div
                  className={`flex flex-col items-center text-center transition-all duration-500 ease-out ${
                    revealedCount >= totalLines
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-2 opacity-0'
                  }`}
                >
                  <p className="font-display text-lg font-bold text-[#A32C58] sm:text-xl">
                    {config.senderName} ❤️
                  </p>
                  <div className="mt-5 flex items-center justify-center">
                    <div className="relative z-10 h-18 w-18 overflow-hidden rounded-full border-2 border-[#DFB672] bg-gradient-to-b from-[#FFF8FB] to-[#FCE4EE] p-0.5 shadow-[0_10px_20px_-8px_rgba(140,42,80,0.3)] ring-2 ring-white/80 sm:h-22 sm:w-22">
                      <img
                        src={config.media.customStickers.aadvika.blush}
                        alt="Blushing Aadvika keepsake portrait"
                        draggable={false}
                        className="h-full w-full translate-y-1 object-contain object-bottom"
                      />
                    </div>
                    <span className="relative z-20 -mx-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#F3D192] bg-gradient-to-br from-[#C83B6C] to-[#8E1B47] shadow-md">
                      <Heart className="h-3.5 w-3.5 fill-[#FFE9BF] text-[#FFE9BF]" />
                    </span>
                    <div className="relative z-10 h-18 w-18 overflow-hidden rounded-full border-2 border-[#DFB672] bg-gradient-to-b from-[#FFF8FB] to-[#F3EBF8] p-0.5 shadow-[0_10px_20px_-8px_rgba(74,40,98,0.28)] ring-2 ring-white/80 sm:h-22 sm:w-22">
                      <img
                        src={config.media.customStickers.rudransh.smile}
                        alt="Smiling keepsake portrait"
                        draggable={false}
                        className="h-full w-full translate-y-1 object-contain object-bottom"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3.5 border-t border-[#E7CFA7] pt-6 sm:flex-row sm:items-stretch">
                <button
                  type="button"
                  onClick={() => {
                    playSfx('pop');
                    setPsFlipped((prev) => !prev);
                  }}
                  className="group flex-1 rounded-2xl border-2 border-dashed border-[#D8A86C] bg-[#FFF4F7] px-4 py-3.5 text-left transition-colors hover:border-[#A92D5B]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#9E2B57]">
                      {psFlipped ? 'Secret P.S. Note' : 'Tap for a Secret P.S.'}
                    </span>
                    <RotateCw className="h-3.5 w-3.5 text-[#9E2B57] transition-transform duration-300 group-hover:rotate-180" />
                  </div>
                  <p className="mt-1.5 text-sm font-medium leading-snug text-[#421B2D]">
                    {psFlipped
                      ? psText
                      : 'Tap karke dekho—ek chhota sa secret note hai andar!'}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={handleSendSmile}
                  className={`inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-2xl border-2 px-5 py-3 text-sm font-bold transition-all hover:scale-[1.03] ${
                    smileSent
                      ? 'btn-3d-primary border-[#A92D5B] text-white'
                      : 'btn-3d-secondary border-[#D4A466] text-[#9E2B57] hover:border-[#A92D5B]'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${smileSent ? 'fill-white' : ''}`} />
                  <span>{smileSent ? 'Smile Sent!' : 'Send a Smile Back'}</span>
                </button>
              </div>

              {/* Compact Cute Blue & Pink Static Cutout Duo + Rising Hearts Directly Below "Smile Sent!" */}
              {smileSent ? (
                <div
                  ref={smileCenterRef}
                  data-testid="smile-sent-duo"
                  className="animate-mascot-pop relative mx-auto mt-5 flex max-w-[330px] flex-col items-center overflow-hidden rounded-3xl border border-[#F0BBD1] bg-gradient-to-b from-[#FFF3F8] to-[#FFFAF4] px-4 py-5 shadow-[0_14px_28px_-14px_rgba(217,79,131,0.32)] sm:max-w-md"
                >
                  {/* Rising Hearts Floating Straight Out From Between the Duo */}
                  <div
                    aria-hidden="true"
                    data-testid="smile-sent-hearts"
                    className="pointer-events-none absolute inset-x-0 bottom-10 z-30 flex justify-center"
                  >
                    {EMITTED_HEARTS.map((h, i) => (
                      <Heart
                        key={i}
                        style={
                          {
                            '--emit-x': h.x,
                            '--emit-r': h.r,
                            animationDelay: h.delay,
                            width: `${h.size}px`,
                            height: `${h.size}px`,
                            color: h.color,
                            fill: h.color,
                          } as React.CSSProperties
                        }
                        className="animate-heart-emit absolute drop-shadow-xs"
                      />
                    ))}
                  </div>

                  <p className="relative z-20 mb-2 rounded-full border border-[#ECC9DC] bg-white/95 px-3 py-1 text-center text-[11px] font-semibold text-[#9E2B57] shadow-xs sm:text-xs">
                    Mission make-{config.recipientName}-smile: 100% complete! 💖
                  </p>

                  <div className="relative z-20 mb-2 h-24 w-24 overflow-hidden rounded-full border-2 border-[#DFB672] bg-gradient-to-b from-[#FFF8FB] to-[#FCE4EE] p-1 shadow-[0_12px_22px_-8px_rgba(140,42,80,0.32)] ring-4 ring-white/80 sm:h-28 sm:w-28">
                    <img
                      src={config.media.customStickers.couple.heartHands}
                      alt="Heart hands keepsake medallion"
                      draggable={false}
                      className="h-full w-full translate-y-1.5 object-contain object-bottom"
                    />
                  </div>

                  <div className="animate-mascot-wobble relative z-10 flex items-end justify-center gap-1">
                    <img
                      src={config.media.cutouts.blue.celebrating}
                      alt="Celebrating blue mascot"
                      draggable={false}
                      className="h-18 w-18 object-contain drop-shadow-[0_10px_14px_rgba(74,40,98,0.2)] sm:h-22 sm:w-22"
                    />
                    <span
                      aria-hidden="true"
                      className="animate-pulse-soft mb-6 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#F3C5D8] bg-white/95 shadow-sm"
                    >
                      <Heart className="h-3.5 w-3.5 fill-[#E64D86] text-[#D94F83]" />
                    </span>
                    <img
                      src={config.media.cutouts.pink.shy}
                      alt="Happy laughing pink mascot"
                      draggable={false}
                      className="h-18 w-18 object-contain drop-shadow-[0_10px_14px_rgba(169,45,91,0.2)] sm:h-22 sm:w-22"
                    />
                  </div>
                </div>
              ) : null}
            </article>
          </div>
        </div>
      )}

      {/* Guided Flow Footer */}
      <div className="mx-auto mt-8 flex max-w-2xl flex-wrap items-center justify-between gap-4 border-t border-[#EAD8E8] pt-5">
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
            Chapter 1 of 6
          </span>
        )}

        <button
          type="button"
          onClick={onNextStop}
          className="btn-3d-primary inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-sm font-bold text-white"
        >
          <span>Next: Memory Match Cards</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};
