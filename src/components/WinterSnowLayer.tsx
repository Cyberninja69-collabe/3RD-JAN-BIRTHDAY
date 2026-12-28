import React, { useEffect, useRef } from 'react';
import {
  getSnowFlakeCount,
  isInteractiveTarget,
  type SnowIntensity,
} from '../utils/winterLogic';

interface WinterSnowLayerProps {
  intensity: SnowIntensity;
  /** Disable empty-space tap snowbursts on scenes that already handle taps (e.g. fireworks finale) */
  allowTapBurst?: boolean;
}

type SpriteKind = 0 | 1 | 2 | 3; // 0: soft dot, 1: frosted puff, 2: delicate crystal, 3: 4-pt star

interface Flake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  wobblePhase: number;
  wobbleSpeed: number;
  sprite: SpriteKind;
  rotation: number;
  vRot: number;
}

interface PuffFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  sprite: SpriteKind;
}

interface FrostMote {
  left: string;
  bottom: string;
  size: number;
  opacity: number;
  crystal?: boolean;
}

// Delicate settled frost sparkles & tiny resting crystals along the bottom edge
const BOTTOM_FROST_MOTES: FrostMote[] = [
  { left: '3%', bottom: '10px', size: 12, opacity: 0.52, crystal: true },
  { left: '9%', bottom: '20px', size: 5, opacity: 0.65 },
  { left: '15%', bottom: '8px', size: 7, opacity: 0.58 },
  { left: '22%', bottom: '18px', size: 11, opacity: 0.44, crystal: true },
  { left: '29%', bottom: '9px', size: 4, opacity: 0.62 },
  { left: '36%', bottom: '22px', size: 6, opacity: 0.5 },
  { left: '44%', bottom: '11px', size: 10, opacity: 0.42, crystal: true },
  { left: '53%', bottom: '17px', size: 5, opacity: 0.58 },
  { left: '61%', bottom: '8px', size: 13, opacity: 0.48, crystal: true },
  { left: '68%', bottom: '21px', size: 5, opacity: 0.56 },
  { left: '75%', bottom: '10px', size: 6, opacity: 0.62 },
  { left: '83%', bottom: '19px', size: 11, opacity: 0.46, crystal: true },
  { left: '90%', bottom: '9px', size: 5, opacity: 0.64 },
  { left: '96%', bottom: '18px', size: 10, opacity: 0.48, crystal: true },
];

function createSnowSprites(): HTMLCanvasElement[] {
  // Pre-render 4 crisp offscreen canvases once so drawImage() runs at 60fps in Chrome with zero lag!
  const makeSprite = (size: number, draw: (ctx: CanvasRenderingContext2D, c: number) => void) => {
    const cv = document.createElement('canvas');
    cv.width = size;
    cv.height = size;
    const g = cv.getContext('2d');
    if (g) draw(g, size / 2);
    return cv;
  };

  // 0: Soft glowing powder snowflake dot
  const softDot = makeSprite(28, (g, c) => {
    const grad = g.createRadialGradient(c, c, 0, c, c, c * 0.92);
    grad.addColorStop(0, 'rgba(255,255,255,0.98)');
    grad.addColorStop(0.42, 'rgba(255,255,255,0.92)');
    grad.addColorStop(0.68, 'rgba(155,204,248,0.45)');
    grad.addColorStop(1, 'rgba(155,204,248,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(c, c, c * 0.92, 0, Math.PI * 2);
    g.fill();
  });

  // 1: Dreamy blurred snow puff (adds cozy winter depth)
  const mediumPuff = makeSprite(36, (g, c) => {
    const grad = g.createRadialGradient(c, c, 0, c, c, c * 0.9);
    grad.addColorStop(0, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.5, 'rgba(232,244,255,0.68)');
    grad.addColorStop(0.82, 'rgba(162,208,248,0.22)');
    grad.addColorStop(1, 'rgba(162,208,248,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(c, c, c * 0.9, 0, Math.PI * 2);
    g.fill();
  });

  // 2: Delicate 6-point crystalline snowflake (whisper blue rim + crisp white core)
  const crystal = makeSprite(48, (g, c) => {
    const r = c * 0.78;
    const drawArms = (stroke: string, lw: number) => {
      g.save();
      g.translate(c, c);
      g.strokeStyle = stroke;
      g.lineWidth = lw;
      g.lineCap = 'round';
      for (let i = 0; i < 6; i++) {
        g.rotate(Math.PI / 3);
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(0, -r);
        g.moveTo(0, -r * 0.56);
        g.lineTo(-r * 0.28, -r * 0.78);
        g.moveTo(0, -r * 0.56);
        g.lineTo(r * 0.28, -r * 0.78);
        g.moveTo(0, -r * 0.3);
        g.lineTo(-r * 0.16, -r * 0.44);
        g.moveTo(0, -r * 0.3);
        g.lineTo(r * 0.16, -r * 0.44);
        g.stroke();
      }
      g.restore();
    };
    drawArms('rgba(116,174,232,0.58)', 3.2);
    drawArms('rgba(255,255,255,0.98)', 1.55);
  });

  // 3: Dainty 4-point ice twinkle star
  const sparkle = makeSprite(32, (g, c) => {
    const r = c * 0.76;
    const grad = g.createRadialGradient(c, c, 0, c, c, c * 0.85);
    grad.addColorStop(0, 'rgba(255,255,255,0.96)');
    grad.addColorStop(0.5, 'rgba(182,220,252,0.34)');
    grad.addColorStop(1, 'rgba(182,220,252,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(c, c, c * 0.85, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = 'rgba(255,255,255,0.96)';
    g.strokeStyle = 'rgba(130,185,238,0.42)';
    g.lineWidth = 0.8;
    g.beginPath();
    g.moveTo(c, c - r);
    g.quadraticCurveTo(c + r * 0.14, c - r * 0.14, c + r, c);
    g.quadraticCurveTo(c + r * 0.14, c + r * 0.14, c, c + r);
    g.quadraticCurveTo(c - r * 0.14, c + r * 0.14, c - r, c);
    g.quadraticCurveTo(c - r * 0.14, c - r * 0.14, c, c - r);
    g.closePath();
    g.fill();
    g.stroke();
  });

  return [softDot, mediumPuff, crystal, sparkle];
}

function createFlake(w: number, h: number, randomY: boolean, intensity: SnowIntensity): Flake {
  const roll = Math.random();
  const sprite: SpriteKind =
    roll < 0.34 ? 2 : roll < 0.5 ? 3 : roll < 0.76 ? 1 : 0;
  const speedBase = intensity === 'flurry' ? 1.05 : 0.6;
  const size =
    sprite === 2
      ? 14 + Math.random() * 11
      : sprite === 3
        ? 11 + Math.random() * 8
        : sprite === 1
          ? 12 + Math.random() * 9
          : 7 + Math.random() * 6;
  return {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : -22 - Math.random() * 44,
    vx: (Math.random() - 0.5) * 0.28,
    vy: speedBase + Math.random() * (intensity === 'flurry' ? 1.3 : 0.82),
    size,
    alpha: sprite === 2 ? 0.78 + Math.random() * 0.22 : 0.65 + Math.random() * 0.3,
    wobblePhase: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.012 + Math.random() * 0.018,
    sprite,
    rotation: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.014,
  };
}

export const WinterSnowLayer: React.FC<WinterSnowLayerProps> = ({
  intensity,
  allowTapBurst = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const flakesRef = useRef<Flake[]>([]);
  const puffsRef = useRef<PuffFlake[]>([]);
  const pointerRef = useRef<{ x: number; y: number; vx: number; vy: number; active: boolean; lastTime: number }>({
    x: -999,
    y: -999,
    vx: 0,
    vy: 0,
    active: false,
    lastTime: 0,
  });
  const allowTapBurstRef = useRef(allowTapBurst);
  allowTapBurstRef.current = allowTapBurst;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (intensity === 'off' || reducedMotion) {
      const c = canvasRef.current;
      const ctx = c?.getContext('2d');
      if (c && ctx) ctx.clearRect(0, 0, c.width, c.height);
      flakesRef.current = [];
      puffsRef.current = [];
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprites = createSnowSprites();

    const resize = () => {
      // Cap DPR at 1.5 so high-DPI Chrome screens stay butter smooth with zero lag
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getSnowFlakeCount(intensity, w);
      if (flakesRef.current.length < targetCount) {
        const needed = targetCount - flakesRef.current.length;
        for (let i = 0; i < needed; i++) {
          flakesRef.current.push(createFlake(w, h, true, intensity));
        }
      } else if (flakesRef.current.length > targetCount) {
        flakesRef.current = flakesRef.current.slice(0, targetCount);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnSnowPuff = (x: number, y: number, count = 14) => {
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 1.4 + Math.random() * 2.8;
        puffsRef.current.push({
          x,
          y,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed - 1.2,
          size: i % 2 === 0 ? 15 + Math.random() * 7 : 9 + Math.random() * 5,
          alpha: 0.94,
          sprite: i % 3 === 0 ? 2 : i % 3 === 1 ? 3 : 0,
        });
      }
      if (puffsRef.current.length > 72) {
        puffsRef.current = puffsRef.current.slice(-72);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      const prev = pointerRef.current;
      const dt = Math.max(16, now - prev.lastTime);
      if (prev.active && dt < 220) {
        pointerRef.current.vx = Math.max(-18, Math.min(18, (e.clientX - prev.x) * 0.24));
        pointerRef.current.vy = Math.max(-12, Math.min(12, (e.clientY - prev.y) * 0.16));
      } else {
        pointerRef.current.vx = 0;
        pointerRef.current.vy = 0;
      }
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.active = true;
      pointerRef.current.lastTime = now;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!allowTapBurstRef.current) return;
      const target = e.target as HTMLElement | null;
      const insideInteractive = Boolean(
        target?.closest('button, a, input, textarea, select, label, [role="button"], [data-no-snow-burst="true"]')
      );
      if (isInteractiveTarget(target?.tagName, insideInteractive)) return;
      spawnSnowPuff(e.clientX, e.clientY, 14);
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    let rafId = 0;
    const radiusSq = 125 * 125;

    const tick = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const ptr = pointerRef.current;
      ptr.vx *= 0.91;
      ptr.vy *= 0.91;

      const driftX = intensity === 'flurry' ? -0.36 : -0.14;
      const flakes = flakesRef.current;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.wobblePhase += f.wobbleSpeed;
        let dx = f.vx + Math.sin(f.wobblePhase) * 0.42 + driftX;
        let dy = f.vy;

        if (ptr.active) {
          const distX = f.x - ptr.x;
          const distY = f.y - ptr.y;
          const distSq = distX * distX + distY * distY;
          if (distSq < radiusSq && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 125) * 1.6;
            dx += (distX / dist) * force * 0.9 + ptr.vx * force * 0.14;
            dy += (distY / dist) * force * 0.45 + ptr.vy * force * 0.08;
          }
        }

        f.x += dx;
        f.y += dy;
        f.rotation += f.vRot;

        if (f.y > h + 26) {
          f.x = Math.random() * w;
          f.y = -20;
        }
        if (f.x < -26) f.x = w + 22;
        if (f.x > w + 26) f.x = -22;

        ctx.globalAlpha = f.alpha;
        const img = sprites[f.sprite];
        const half = f.size * 0.5;
        if (f.sprite === 2) {
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rotation);
          ctx.drawImage(img, -half, -half, f.size, f.size);
          ctx.setTransform(Math.min(window.devicePixelRatio || 1, 1.5), 0, 0, Math.min(window.devicePixelRatio || 1, 1.5), 0, 0);
        } else {
          ctx.drawImage(img, f.x - half, f.y - half, f.size, f.size);
        }
      }

      const puffs = puffsRef.current;
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.vx *= 0.93;
        p.vy = p.vy * 0.93 + 0.045;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.022;
        if (p.alpha <= 0.02) {
          puffs.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.alpha;
        const half = p.size * 0.5;
        ctx.drawImage(sprites[p.sprite], p.x - half, p.y - half, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [intensity]);

  if (intensity === 'off') {
    return null;
  }

  return (
    <>
      {/* Dreamy light-winter pastel icy sky wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2] bg-[radial-gradient(ellipse_at_top_left,rgba(166,214,252,0.34),transparent_52%),radial-gradient(ellipse_at_top_right,rgba(182,218,252,0.3),transparent_52%),linear-gradient(180deg,rgba(202,228,252,0.26)_0%,rgba(232,244,255,0.08)_35%,transparent_72%,rgba(232,245,255,0.28)_100%)]"
      />

      {/* Lightweight GPU-friendly sprite-cached falling snow canvas */}
      <canvas
        ref={canvasRef}
        data-testid="winter-snow-canvas"
        data-snow-intensity={intensity}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] h-full w-full"
      />

      {/* Subtle delicate corner frost sparkles framing desktop cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-3 top-14 z-[4] hidden text-[#6CA9E4]/45 sm:block"
      >
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M32 8 V56 M8 32 H56 M16 16 L48 48 M48 16 L16 48" />
          <path d="M32 14 L25 21 M32 14 L39 21 M32 50 L25 43 M32 50 L39 43" />
          <path d="M14 32 L21 25 M14 32 L21 39 M50 32 L43 25 M50 32 L43 39" />
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-3 top-14 z-[4] hidden text-[#6CA9E4]/45 sm:block"
      >
        <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M32 8 V56 M8 32 H56 M16 16 L48 48 M48 16 L16 48" />
          <path d="M32 14 L25 21 M32 14 L39 21 M32 50 L25 43 M32 50 L39 43" />
          <path d="M14 32 L21 25 M14 32 L21 39 M50 32 L43 25 M50 32 L43 39" />
        </svg>
      </div>

      {/* Soft ethereal frosted bottom mist & dainty settled frost sparkles (replaces the clunky wave!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[12] h-14 overflow-hidden bg-gradient-to-t from-white/75 via-[#ECF5FF]/32 to-transparent"
      >
        {BOTTOM_FROST_MOTES.map((mote, i) =>
          mote.crystal ? (
            <svg
              key={i}
              viewBox="0 0 24 24"
              style={{
                left: mote.left,
                bottom: mote.bottom,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                opacity: mote.opacity,
              }}
              className="absolute text-[#7FB3E6]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M12 2 V22 M2 12 H22 M5 5 L19 19 M19 5 L5 19" />
            </svg>
          ) : (
            <span
              key={i}
              style={{
                left: mote.left,
                bottom: mote.bottom,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                opacity: mote.opacity,
              }}
              className="absolute rounded-full bg-white shadow-[0_0_6px_rgba(155,204,248,0.85)]"
            />
          )
        )}
      </div>
    </>
  );
};
