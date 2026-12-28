import React, { useEffect, useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';

export type FireworkBurstStyle = 'mix' | 'hearts' | 'stars' | 'willow';

export interface FireworksCanvasHandle {
  launchAt: (x: number, y: number, styleOverride?: Exclude<FireworkBurstStyle, 'mix'>) => void;
  launchShow: () => void;
}

interface FireworksCanvasProps {
  styleMode: FireworkBurstStyle;
  onBurstCountChange?: (count: number) => void;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  style: Exclude<FireworkBurstStyle, 'mix'>;
  trail: Array<{ x: number; y: number }>;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  gravity: number;
  drag: number;
  twinkle: boolean;
  shape: 'dot' | 'heart' | 'star';
  trail: Array<{ x: number; y: number }>;
}

interface Flash {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

// High-contrast jewel & gold palettes that pop crisply against the soft blush-cream backdrop
const BURST_PALETTES: Record<Exclude<FireworkBurstStyle, 'mix'>, string[]> = {
  hearts: ['#E0246A', '#FF5D96', '#C81E5E', '#F497B6', '#F0A828'],
  stars: ['#E59A14', '#D92E74', '#7C3AED', '#F5B841', '#2694B8'],
  willow: ['#D48A18', '#F2B84B', '#E24B85', '#F7D27A', '#B55794'],
};

const STYLES_CYCLE: Array<Exclude<FireworkBurstStyle, 'mix'>> = [
  'hearts',
  'stars',
  'willow',
];

function vibrateSafely(pattern: number | number[]): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore on browsers without Vibration API
  }
}

export const FireworksCanvas = React.forwardRef<FireworksCanvasHandle, FireworksCanvasProps>(
  ({ styleMode, onBurstCountChange }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const rocketsRef = useRef<Rocket[]>([]);
    const sparksRef = useRef<Spark[]>([]);
    const flashesRef = useRef<Flash[]>([]);
    const cycleRef = useRef(0);
    const burstCountRef = useRef(0);
    const styleModeRef = useRef(styleMode);
    const onBurstCountRef = useRef(onBurstCountChange);
    const rafRef = useRef<number | null>(null);
    const startLoopRef = useRef<() => void>(() => {});
    const reducedMotionRef = useRef(false);

    styleModeRef.current = styleMode;
    onBurstCountRef.current = onBurstCountChange;

    const explodeRocket = (
      x: number,
      y: number,
      style: Exclude<FireworkBurstStyle, 'mix'>
    ) => {
      const palette = BURST_PALETTES[style];
      const mainColor = palette[Math.floor(Math.random() * palette.length)];
      burstCountRef.current += 1;
      onBurstCountRef.current?.(burstCountRef.current);

      const sizeRef = canvasRef.current?.getBoundingClientRect();
      const viewW = sizeRef?.width || (typeof window !== 'undefined' ? window.innerWidth : 800);
      const scale = Math.min(1, Math.max(0.68, viewW / 460));

      flashesRef.current.push({
        x,
        y,
        radius: 10 * scale,
        maxRadius: (style === 'willow' ? 128 : 96) * scale,
        alpha: 0.42,
        color: mainColor,
      });

      if (style === 'hearts') {
        const count = 46;
        for (let i = 0; i < count; i++) {
          const t = (Math.PI * 2 * i) / count;
          // Classic parametric heart contour
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          );
          const speed = (0.23 + Math.random() * 0.04) * scale;
          sparksRef.current.push({
            x,
            y,
            vx: hx * speed,
            vy: hy * speed,
            alpha: 1,
            decay: 0.012 + Math.random() * 0.005,
            size: (4.8 + Math.random() * 2.5) * Math.max(0.84, scale),
            color: palette[i % palette.length],
            gravity: 0.032 * scale,
            drag: 0.968,
            twinkle: i % 3 === 0,
            shape: i % 4 === 0 ? 'heart' : 'dot',
            trail: [],
          });
        }
        // Sparkling gold center ring
        for (let i = 0; i < 16; i++) {
          const a = (Math.PI * 2 * i) / 16;
          const sp = (1.4 + Math.random() * 0.9) * scale;
          sparksRef.current.push({
            x,
            y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            alpha: 1,
            decay: 0.02 + Math.random() * 0.008,
            size: 3.2 * Math.max(0.85, scale),
            color: '#F5B841',
            gravity: 0.025 * scale,
            drag: 0.96,
            twinkle: true,
            shape: 'star',
            trail: [],
          });
        }
      } else if (style === 'stars') {
        const points = 5;
        const perEdge = 10;
        for (let i = 0; i < points * perEdge; i++) {
          const seg = i / perEdge;
          const a0 = ((Math.floor(seg) * 2) / points) * Math.PI - Math.PI / 2;
          const a1 = (((Math.floor(seg) + 1) * 2) / points) * Math.PI - Math.PI / 2;
          const rOuter = 4.6;
          const rInner = 2.0;
          const midA = (a0 + a1) / 2;
          const frac = seg - Math.floor(seg);
          let vx: number;
          let vy: number;
          if (frac < 0.5) {
            const p = frac * 2;
            vx =
              Math.cos(a0) * rOuter * (1 - p) +
              Math.cos(midA) * rInner * p;
            vy =
              Math.sin(a0) * rOuter * (1 - p) +
              Math.sin(midA) * rInner * p;
          } else {
            const p = (frac - 0.5) * 2;
            vx =
              Math.cos(midA) * rInner * (1 - p) +
              Math.cos(a1) * rOuter * p;
            vy =
              Math.sin(midA) * rInner * (1 - p) +
              Math.sin(a1) * rOuter * p;
          }
          sparksRef.current.push({
            x,
            y,
            vx: vx * (0.95 + Math.random() * 0.14) * scale,
            vy: vy * (0.95 + Math.random() * 0.14) * scale,
            alpha: 1,
            decay: 0.013 + Math.random() * 0.006,
            size: (4.5 + Math.random() * 2.2) * Math.max(0.84, scale),
            color: palette[Math.floor(seg) % palette.length],
            gravity: 0.036 * scale,
            drag: 0.966,
            twinkle: true,
            shape: i % 3 === 0 ? 'star' : 'dot',
            trail: [],
          });
        }
        // Subtle outer halo sparkles
        for (let i = 0; i < 20; i++) {
          const a = (Math.PI * 2 * i) / 20 + Math.random() * 0.12;
          const sp = (5.2 + Math.random() * 1.4) * scale;
          sparksRef.current.push({
            x,
            y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            alpha: 0.95,
            decay: 0.022,
            size: 3.1 * Math.max(0.85, scale),
            color: i % 2 === 0 ? '#7C3AED' : '#D92E74',
            gravity: 0.04 * scale,
            drag: 0.955,
            twinkle: true,
            shape: 'dot',
            trail: [],
          });
        }
      } else {
        // Golden-rose draping willow burst
        const count = 58;
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
          const sp = (1.8 + Math.random() * 4.4) * scale;
          sparksRef.current.push({
            x,
            y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - 0.6 * scale,
            alpha: 1,
            decay: 0.0085 + Math.random() * 0.0045,
            size: (3.2 + Math.random() * 1.8) * Math.max(0.84, scale),
            color: palette[i % palette.length],
            gravity: 0.072 * scale,
            drag: 0.972,
            twinkle: i % 2 === 0,
            shape: 'dot',
            trail: [],
          });
        }
      }

      vibrateSafely(12);
    };

    const spawnRocket = (
      targetX: number,
      targetY: number,
      styleOverride?: Exclude<FireworkBurstStyle, 'mix'>
    ) => {
      if (reducedMotionRef.current) return;
      const w = typeof window !== 'undefined' ? window.innerWidth : 800;
      const h = typeof window !== 'undefined' ? window.innerHeight : 600;
      const startX = Math.max(
        24,
        Math.min(w - 24, targetX + (Math.random() - 0.5) * 90)
      );
      const startY = h + 16;
      const clampedTargetY = Math.max(70, Math.min(h * 0.72, targetY));
      const travelY = Math.max(120, startY - clampedTargetY);
      const frames = 24 + Math.random() * 10;

      const resolvedStyle =
        styleOverride ??
        (styleModeRef.current === 'mix'
          ? STYLES_CYCLE[cycleRef.current++ % STYLES_CYCLE.length]
          : styleModeRef.current);

      const palette = BURST_PALETTES[resolvedStyle];
      rocketsRef.current.push({
        x: startX,
        y: startY,
        vx: (targetX - startX) / frames,
        vy: -travelY / frames,
        targetY: clampedTargetY,
        color: palette[0],
        style: resolvedStyle,
        trail: [],
      });

      startLoopRef.current();
    };

    useImperativeHandle(ref, () => ({
      launchAt: (x: number, y: number, styleOverride?: Exclude<FireworkBurstStyle, 'mix'>) => {
        spawnRocket(x, y, styleOverride);
      },
      launchShow: () => {
        const w = typeof window !== 'undefined' ? window.innerWidth : 800;
        const h = typeof window !== 'undefined' ? window.innerHeight : 600;
        const volley: Array<{ rx: number; ry: number; delay: number }> = [
          { rx: 0.14, ry: 0.24, delay: 0 },
          { rx: 0.86, ry: 0.22, delay: 180 },
          { rx: 0.28, ry: 0.16, delay: 360 },
          { rx: 0.72, ry: 0.16, delay: 540 },
          { rx: 0.5, ry: 0.13, delay: 720 },
        ];
        volley.forEach(({ rx, ry, delay }) => {
          window.setTimeout(() => {
            spawnRocket(w * rx, h * ry);
          }, delay);
        });
      },
    }));

    useEffect(() => {
      if (typeof window === 'undefined') return;
      reducedMotionRef.current = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let cssWidth = window.innerWidth;
      let cssHeight = window.innerHeight;

      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        cssWidth = Math.max(1, Math.round(rect.width || window.innerWidth));
        cssHeight = Math.max(1, Math.round(rect.height || window.innerHeight));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(cssWidth * dpr);
        canvas.height = Math.round(cssHeight * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener('resize', resize);
      const resizeObserver =
        typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
      resizeObserver?.observe(canvas);

      const drawHeart = (x: number, y: number, s: number) => {
        ctx.beginPath();
        ctx.moveTo(x, y + s * 0.45);
        ctx.bezierCurveTo(x - s, y - s * 0.25, x - s * 0.5, y - s, x, y - s * 0.32);
        ctx.bezierCurveTo(x + s * 0.5, y - s, x + s, y - s * 0.25, x, y + s * 0.45);
        ctx.closePath();
        ctx.fill();
      };

      const drawStar = (x: number, y: number, s: number) => {
        ctx.beginPath();
        const spikes = 4;
        const outer = s * 1.1;
        const inner = s * 0.42;
        for (let k = 0; k < spikes * 2; k++) {
          const r = k % 2 === 0 ? outer : inner;
          const a = (k * Math.PI) / spikes;
          const px = x + Math.cos(a) * r;
          const py = y + Math.sin(a) * r;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      };

      const tick = () => {
        const width = cssWidth;
        const height = cssHeight;
        ctx.clearRect(0, 0, width, height);

        // Soft glowing apex bloom flashes
        for (let i = flashesRef.current.length - 1; i >= 0; i--) {
          const f = flashesRef.current[i];
          f.radius += (f.maxRadius - f.radius) * 0.14;
          f.alpha -= 0.024;
          if (f.alpha <= 0.01) {
            flashesRef.current.splice(i, 1);
            continue;
          }
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
          grad.addColorStop(0, f.color);
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.save();
          ctx.globalAlpha = f.alpha;
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Rising firework rockets
        for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
          const r = rocketsRef.current[i];
          r.trail.push({ x: r.x, y: r.y });
          if (r.trail.length > 9) r.trail.shift();
          r.x += r.vx;
          r.y += r.vy;

          // Trail stroke
          for (let t = 0; t < r.trail.length; t++) {
            const pt = r.trail[t];
            ctx.globalAlpha = (t / r.trail.length) * 0.65;
            ctx.fillStyle = '#E59A14';
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 1.5 + (t / r.trail.length) * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.globalAlpha = 1;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 3.6, 0, Math.PI * 2);
          ctx.fill();

          if (r.y <= r.targetY) {
            rocketsRef.current.splice(i, 1);
            explodeRocket(r.x, r.y, r.style);
          }
        }

        // Burst sparks & willow trails
        for (let i = sparksRef.current.length - 1; i >= 0; i--) {
          const s = sparksRef.current[i];
          s.trail.push({ x: s.x, y: s.y });
          if (s.trail.length > 6) s.trail.shift();

          s.vx *= s.drag;
          s.vy = s.vy * s.drag + s.gravity;
          s.x += s.vx;
          s.y += s.vy;
          s.alpha -= s.decay;

          if (s.alpha <= 0.02 || s.y > height + 40) {
            sparksRef.current.splice(i, 1);
            continue;
          }

          const twinkleMult =
            s.twinkle && Math.random() > 0.7 ? 0.35 + Math.random() * 0.65 : 1;

          // Soft tail line for silky comet feel
          if (s.trail.length > 2) {
            ctx.globalAlpha = s.alpha * 0.42 * twinkleMult;
            ctx.strokeStyle = s.color;
            ctx.lineWidth = Math.max(1.2, s.size * 0.48);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(s.trail[0].x, s.trail[0].y);
            for (let t = 1; t < s.trail.length; t++) {
              ctx.lineTo(s.trail[t].x, s.trail[t].y);
            }
            ctx.stroke();
          }

          ctx.globalAlpha = s.alpha * twinkleMult;
          ctx.fillStyle = s.color;
          if (s.shape === 'heart') {
            drawHeart(s.x, s.y, s.size * 0.9);
          } else if (s.shape === 'star') {
            drawStar(s.x, s.y, s.size * 0.85);
          } else {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size * 0.56, 0, Math.PI * 2);
            ctx.fill();
          }
          // Bright crisp sparkle pinpoint inside
          ctx.fillStyle = '#FFFDF9';
          ctx.globalAlpha = s.alpha * 0.75 * twinkleMult;
          ctx.beginPath();
          ctx.arc(s.x, s.y, Math.max(0.9, s.size * 0.2), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        if (
          rocketsRef.current.length > 0 ||
          sparksRef.current.length > 0 ||
          flashesRef.current.length > 0
        ) {
          rafRef.current = window.requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
          ctx.clearRect(0, 0, width, height);
        }
      };

      startLoopRef.current = () => {
        if (rafRef.current === null) {
          rafRef.current = window.requestAnimationFrame(tick);
        }
      };

      return () => {
        window.removeEventListener('resize', resize);
        resizeObserver?.disconnect();
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      };
    }, []);

    const canvasNode = (
      <canvas
        ref={canvasRef}
        data-testid="fireworks-canvas"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] h-dvh w-screen"
      />
    );

    if (typeof document === 'undefined') {
      return canvasNode;
    }

    return createPortal(canvasNode, document.body);
  }
);

FireworksCanvas.displayName = 'FireworksCanvas';
