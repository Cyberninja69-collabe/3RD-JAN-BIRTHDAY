import React, { useEffect, useRef } from 'react';

export interface ConfettiCanvasProps {
  triggerKey: number;
  variant?: 'burst' | 'celebration' | 'wish';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  alpha: number;
  shape: 'rect' | 'circle' | 'star' | 'heart';
}

const PALETTE = [
  '#D94F83',
  '#F472B6',
  '#B48CE2',
  '#F5B841',
  '#FB9EC4',
  '#FFFDF9',
];

export const ConfettiCanvas: React.FC<ConfettiCanvasProps> = ({
  triggerKey,
  variant = 'burst',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (triggerKey <= 0) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = variant === 'celebration' ? 95 : variant === 'wish' ? 60 : 72;
    const originX = width * 0.5;
    const originY = variant === 'wish' ? height * 0.45 : height * 0.42;

    const particles: Particle[] = Array.from({ length: count }, (_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const speed =
        variant === 'wish'
          ? 2 + Math.random() * 5.5
          : 4 + Math.random() * 8.5;
      return {
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (variant === 'wish' ? 3.5 : 4.2),
        size: 5 + Math.random() * 6,
        color:
          variant === 'wish'
            ? i % 2 === 0
              ? '#F7C95B'
              : '#FF8FAB'
            : PALETTE[i % PALETTE.length],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        alpha: 1,
        shape:
          variant === 'wish'
            ? i % 2 === 0
              ? 'heart'
              : 'star'
            : i % 3 === 0
              ? 'heart'
              : i % 4 === 0
                ? 'circle'
                : i % 5 === 0
                  ? 'star'
                  : 'rect',
      };
    });

    let rafId = 0;
    let frame = 0;

    const tick = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);
      let alive = 0;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += variant === 'wish' ? 0.05 : 0.16;
        p.vx *= 0.988;
        p.rotation += p.vRot;
        if (frame > 48) {
          p.alpha = Math.max(0, p.alpha - 0.018);
        }
        if (p.alpha <= 0.02 || p.y > height + 40) continue;

        alive += 1;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'heart') {
          const s = p.size * 0.65;
          ctx.beginPath();
          ctx.moveTo(0, s * 0.4);
          ctx.bezierCurveTo(-s, -s * 0.35, -s * 0.5, -s, 0, -s * 0.4);
          ctx.bezierCurveTo(s * 0.5, -s, s, -s * 0.35, 0, s * 0.4);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'star') {
          ctx.beginPath();
          const spikes = 4;
          const outer = p.size * 0.65;
          const inner = p.size * 0.28;
          for (let s = 0; s < spikes * 2; s++) {
            const r = s % 2 === 0 ? outer : inner;
            const a = (s * Math.PI) / spikes;
            if (s === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
        }
        ctx.restore();
      }

      if (alive > 0 && frame < 160) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [triggerKey, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
};
