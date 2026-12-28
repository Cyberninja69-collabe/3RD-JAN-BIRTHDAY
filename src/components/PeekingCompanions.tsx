import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';
import type { BirthdayConfig, SceneId } from '../config/customization';
import { useBirthdayAudio } from './AudioController';
import { JumpscareOverlay } from './JumpscareOverlay';

interface PeekingCompanionsProps {
  config: BirthdayConfig;
  currentScene: SceneId;
}

type PeekAnchor = 'top-right' | 'top-left' | 'right-edge' | 'left-edge' | 'bottom-right';
type PeekCast = 'pink' | 'blue' | 'aadvika' | 'rudransh';

interface PeekEvent {
  id: number;
  anchor: PeekAnchor;
  cast: PeekCast;
  pinkPoseIndex: number;
  bluePoseIndex: number;
  aadvikaPoseIndex: number;
  rudranshPoseIndex: number;
  visible: boolean;
  tappedMode: 'idle' | 'hearts' | 'jumpscare';
  label: string;
}

interface ShowerParticle {
  id: number;
  leftPct: number;
  delayMs: number;
  durationMs: number;
  sizePx: number;
  swayPx: number;
  rotDeg: number;
  kind: 'heart' | 'star' | 'sparkle';
  color: string;
}

const JUMPSCARE_VIDEO_URL = '/assets/mascot/jumpscare_clean.mp4';

const PEEK_ANCHORS: PeekAnchor[] = [
  'top-right',
  'left-edge',
  'bottom-right',
  'top-left',
  'right-edge',
];

// Rotate cleanly between the 3D cat mascots and Aadvika / Rudransh stickers
const PEEK_CASTS: PeekCast[] = ['pink', 'aadvika', 'blue', 'rudransh'];

const PEEK_HINTS = [
  'Psst... 💖',
  'Hey there! ✨',
  'Tap me! 💕',
  'Cutie alert! 🌸',
  'Surprise? 🎁',
];

const SHOWER_COLORS = ['#E84A84', '#F27CA8', '#FF9EC6', '#B48CE8', '#E5A324'];

function buildGentleHearts(seed: number): ShowerParticle[] {
  return Array.from({ length: 10 }, (_, i) => {
    const k = (seed * 29 + i * 19) % 100;
    const kinds: ShowerParticle['kind'][] = ['heart', 'heart', 'sparkle', 'star'];
    return {
      id: seed * 100 + i,
      leftPct: ((i * 9.1 + (k % 6)) % 90) + 5,
      delayMs: (i % 5) * 110,
      durationMs: 2200 + (k % 5) * 240,
      sizePx: 14 + (k % 4) * 3,
      swayPx: (i % 2 === 0 ? 1 : -1) * (12 + (k % 16)),
      rotDeg: (i % 2 === 0 ? 1 : -1) * (80 + k),
      kind: kinds[i % kinds.length],
      color: SHOWER_COLORS[(i + seed) % SHOWER_COLORS.length],
    };
  });
}

function getAnchorStyles(anchor: PeekAnchor, visible: boolean): string {
  switch (anchor) {
    case 'top-right':
      return `right-2 top-[13%] sm:right-3 sm:top-[18%] origin-right ${
        visible
          ? 'translate-x-0 -rotate-[6deg] opacity-100'
          : 'translate-x-[135%] -rotate-[2deg] opacity-0'
      }`;
    case 'top-left':
      return `left-2 top-[13%] sm:left-3 sm:top-[18%] origin-left ${
        visible
          ? 'translate-x-0 rotate-[6deg] opacity-100'
          : '-translate-x-[135%] rotate-[2deg] opacity-0'
      }`;
    case 'left-edge':
      return `left-2 top-[56%] sm:left-3 sm:top-[46%] origin-left ${
        visible
          ? 'translate-x-0 rotate-[6deg] opacity-100'
          : '-translate-x-[135%] rotate-[3deg] opacity-0'
      }`;
    case 'right-edge':
      return `right-2 top-[56%] sm:right-3 sm:top-[46%] origin-right ${
        visible
          ? 'translate-x-0 -rotate-[6deg] opacity-100'
          : 'translate-x-[135%] -rotate-[3deg] opacity-0'
      }`;
    case 'bottom-right':
      return `right-2 bottom-4 sm:right-4 sm:bottom-5 origin-bottom-right ${
        visible
          ? 'translate-x-0 translate-y-0 -rotate-[5deg] opacity-100'
          : 'translate-y-[135%] -rotate-[1deg] opacity-0'
      }`;
  }
}

export const PeekingCompanions: React.FC<PeekingCompanionsProps> = ({
  config,
  currentScene,
}) => {
  const { playSfx, muted } = useBirthdayAudio();
  const [peek, setPeek] = useState<PeekEvent>({
    id: 0,
    anchor: 'top-right',
    cast: 'pink',
    pinkPoseIndex: 0,
    bluePoseIndex: 0,
    aadvikaPoseIndex: 0,
    rudranshPoseIndex: 0,
    visible: false,
    tappedMode: 'idle',
    label: PEEK_HINTS[0],
  });
  const [showers, setShowers] = useState<Array<{ key: number; items: ShowerParticle[] }>>([]);
  const [jumpscareActive, setJumpscareActive] = useState(false);

  const stepRef = useRef(0);
  const pinkStepRef = useRef(0);
  const blueStepRef = useRef(0);
  const aadvikaStepRef = useRef(0);
  const rudranshStepRef = useRef(0);
  const tapCountRef = useRef(0);
  const hideTimerRef = useRef<number | null>(null);
  const cycleTimerRef = useRef<number | null>(null);
  const showerKeyRef = useRef(1);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Matching winter cutout pools so blue and pink cats always dress together
  const pinkPool = useMemo(
    () => [config.media.cutouts.pink.wave],
    [config.media]
  );

  const bluePool = useMemo(
    () => [config.media.cutouts.blue.wave],
    [config.media]
  );

  const aadvikaPool = useMemo(
    () => [
      config.media.customStickers.aadvika.peek,
      config.media.customStickers.aadvika.peace,
      config.media.customStickers.aadvika.blush,
    ],
    [config.media]
  );

  const rudranshPool = useMemo(
    () => [
      config.media.customStickers.rudransh.peek,
      config.media.customStickers.rudransh.point,
      config.media.customStickers.rudransh.cool,
    ],
    [config.media]
  );

  // Active on calm showcase & story screens (keeps card grid & cake video focused)
  const enabled =
    currentScene === 'intro' ||
    currentScene === 'world' ||
    currentScene === 'stickers' ||
    currentScene === 'gift' ||
    currentScene === 'finale';

  const triggerPeek = useCallback(() => {
    if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);

    const idx = stepRef.current++;
    const anchor = PEEK_ANCHORS[idx % PEEK_ANCHORS.length];
    const cast: PeekCast = PEEK_CASTS[idx % PEEK_CASTS.length];
    const label = PEEK_HINTS[idx % PEEK_HINTS.length];
    const pinkPoseIndex =
      cast === 'pink'
        ? pinkStepRef.current++ % pinkPool.length
        : pinkStepRef.current % pinkPool.length;
    const bluePoseIndex =
      cast === 'blue'
        ? blueStepRef.current++ % bluePool.length
        : blueStepRef.current % bluePool.length;
    const aadvikaPoseIndex =
      cast === 'aadvika'
        ? aadvikaStepRef.current++ % aadvikaPool.length
        : aadvikaStepRef.current % aadvikaPool.length;
    const rudranshPoseIndex =
      cast === 'rudransh'
        ? rudranshStepRef.current++ % rudranshPool.length
        : rudranshStepRef.current % rudranshPool.length;

    setPeek({
      id: idx + 1,
      anchor,
      cast,
      pinkPoseIndex,
      bluePoseIndex,
      aadvikaPoseIndex,
      rudranshPoseIndex,
      visible: true,
      tappedMode: 'idle',
      label,
    });

    // Gentle 3.6s peek so it feels cute and unhurried
    hideTimerRef.current = window.setTimeout(() => {
      setPeek((prev) => ({ ...prev, visible: false }));
      hideTimerRef.current = null;
    }, 3600);
  }, [pinkPool.length, bluePool.length, aadvikaPool.length, rudranshPool.length]);

  // Relaxed cadence: wait 4.2s after entering scene, then peek once every 14s
  useEffect(() => {
    if (!enabled || prefersReducedMotion) {
      setPeek((prev) => ({ ...prev, visible: false }));
      return;
    }

    const firstTimer = window.setTimeout(() => {
      triggerPeek();
    }, 4200);

    cycleTimerRef.current = window.setInterval(() => {
      triggerPeek();
    }, 14000);

    return () => {
      window.clearTimeout(firstTimer);
      if (cycleTimerRef.current !== null) window.clearInterval(cycleTimerRef.current);
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
    };
  }, [currentScene, enabled, prefersReducedMotion, triggerPeek]);

  const handleTapPeek = () => {
    const nextTap = tapCountRef.current + 1;
    tapCountRef.current = nextTap;

    // 2nd tap (and every 3rd tap after) launches the surprise jumpscare
    const shouldJumpscare = nextTap === 2 || (nextTap > 2 && nextTap % 3 === 2);

    if (shouldJumpscare) {
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
      setPeek((prev) => ({ ...prev, tappedMode: 'jumpscare' }));
      setJumpscareActive(true);
      return;
    }

    // 1st tap releases a sparkling heart shower
    playSfx('celebrate');
    const sKey = showerKeyRef.current++;
    const items = buildGentleHearts(sKey);
    setShowers((prev) => [...prev.slice(-1), { key: sKey, items }]);
    setPeek((prev) => ({ ...prev, tappedMode: 'hearts', label: 'Hehe! Tap again 👀' }));

    window.setTimeout(() => {
      setShowers((prev) => prev.filter((s) => s.key !== sKey));
    }, 3200);

    if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => {
      setPeek((prev) => ({ ...prev, visible: false }));
      hideTimerRef.current = null;
    }, 2800);
  };

  const handleJumpscareComplete = useCallback(() => {
    setJumpscareActive(false);
    playSfx('boop');
    setPeek((prev) => ({
      ...prev,
      visible: true,
      tappedMode: 'jumpscare',
      label: 'GOTCHA!! 😂💛',
    }));
    if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => {
      setPeek((prev) => ({ ...prev, visible: false }));
      hideTimerRef.current = null;
    }, 3000);
  }, [playSfx]);

  if (!enabled && !jumpscareActive) return null;

  const blueImg =
    peek.tappedMode === 'jumpscare'
      ? config.media.cutouts.blue.shocked
      : bluePool[peek.bluePoseIndex % bluePool.length];
  const pinkImg =
    peek.tappedMode === 'jumpscare'
      ? config.media.pinkSurprisedCutoutImage
      : pinkPool[peek.pinkPoseIndex % pinkPool.length];
  const aadvikaImg = aadvikaPool[peek.aadvikaPoseIndex % aadvikaPool.length];
  const rudranshImg = rudranshPool[peek.rudranshPoseIndex % rudranshPool.length];

  const activePeekSrc =
    peek.tappedMode === 'jumpscare'
      ? peek.cast === 'pink' || peek.cast === 'aadvika'
        ? pinkImg
        : blueImg
      : peek.cast === 'pink'
        ? pinkImg
        : peek.cast === 'blue'
          ? blueImg
          : peek.cast === 'aadvika'
            ? aadvikaImg
            : rudranshImg;

  const activePeekAlt =
    peek.cast === 'pink'
      ? 'Peeking pink mascot'
      : peek.cast === 'blue'
        ? 'Peeking blue mascot'
        : peek.cast === 'aadvika'
          ? 'Peeking Aadvika sticker'
          : 'Peeking Rudransh sticker';

  return (
    <>
      <JumpscareOverlay
        active={jumpscareActive}
        videoSrc={JUMPSCARE_VIDEO_URL}
        globalMuted={muted}
        onComplete={handleJumpscareComplete}
      />

      {enabled ? (
        <div
          data-testid="peeking-companions"
          data-peek-visible={peek.visible ? 'true' : 'false'}
          data-peek-anchor={peek.anchor}
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
        >
          {/* Full-screen Falling Hearts, Stars & Sparkles */}
          {showers.map((shower) => (
            <div
              key={shower.key}
              aria-hidden="true"
              data-testid="heart-shower-layer"
              className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
            >
              {shower.items.map((p) => (
                <span
                  key={p.id}
                  style={
                    {
                      left: `${p.leftPct}%`,
                      animationDelay: `${p.delayMs}ms`,
                      animationDuration: `${p.durationMs}ms`,
                      '--fall-sway': `${p.swayPx}px`,
                      '--fall-rot': `${p.rotDeg}deg`,
                    } as React.CSSProperties
                  }
                  className="animate-shower-fall absolute -top-10"
                >
                  {p.kind === 'heart' ? (
                    <Heart
                      style={{ width: p.sizePx, height: p.sizePx, color: p.color, fill: p.color }}
                      className="drop-shadow-sm"
                    />
                  ) : p.kind === 'star' ? (
                    <Star
                      style={{ width: p.sizePx, height: p.sizePx, color: p.color, fill: p.color }}
                      className="drop-shadow-sm"
                    />
                  ) : (
                    <Sparkles
                      style={{ width: p.sizePx, height: p.sizePx, color: p.color }}
                      className="drop-shadow-sm"
                    />
                  )}
                </span>
              ))}
            </div>
          ))}

          {/* Single Lively Peeking Cutout Companion */}
          <div
            className={`absolute transition-all duration-700 ease-in-out ${getAnchorStyles(
              peek.anchor,
              peek.visible
            )}`}
          >
            <button
              type="button"
              onClick={handleTapPeek}
              disabled={!peek.visible}
              tabIndex={peek.visible ? 0 : -1}
              aria-label="Tap peeking mascot for a surprise"
              className={`group relative flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94F83] ${
                peek.visible ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <span
                className={`mb-0.5 whitespace-nowrap rounded-full border border-[#ECC9DC] bg-[#FFFDF9]/96 px-2 py-0.5 text-[10px] font-semibold text-[#A92D5B] shadow-sm transition-transform ${
                  peek.anchor === 'right-edge' || peek.anchor === 'top-right' || peek.anchor === 'bottom-right'
                    ? '-translate-x-2 sm:translate-x-0'
                    : 'translate-x-2 sm:translate-x-0'
                } ${peek.tappedMode !== 'idle' ? 'scale-105 bg-[#D94F83] text-white' : ''}`}
              >
                {peek.label}
              </span>

              <div
                className={`relative flex items-end drop-shadow-[0_12px_18px_rgba(120,38,72,0.26)] transition-transform duration-300 group-hover:scale-105 ${
                  peek.tappedMode !== 'idle' ? 'animate-mascot-wobble scale-105' : 'animate-float-gentle'
                }`}
              >
                <img
                  src={activePeekSrc}
                  alt={activePeekAlt}
                  draggable={false}
                  className="h-20 w-20 object-contain sm:h-26 sm:w-26"
                />
              </div>
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
};
