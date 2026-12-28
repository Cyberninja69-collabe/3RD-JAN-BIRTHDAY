import React from 'react';

interface FloatingHeartConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
  opacity: number;
}

const FLOATING_HEARTS: FloatingHeartConfig[] = [
  { id: 1, left: '6%', size: 18, duration: '11s', delay: '0s', color: '#E86C9A', opacity: 0.32 },
  { id: 2, left: '18%', size: 13, duration: '14s', delay: '2.5s', color: '#B48CE2', opacity: 0.25 },
  { id: 3, left: '34%', size: 20, duration: '13s', delay: '5s', color: '#F08DB2', opacity: 0.24 },
  { id: 4, left: '54%', size: 17, duration: '12s', delay: '4.1s', color: '#C59AE8', opacity: 0.26 },
  { id: 5, left: '72%', size: 15, duration: '15s', delay: '6.5s', color: '#F29BB9', opacity: 0.25 },
  { id: 6, left: '88%', size: 19, duration: '12.5s', delay: '2s', color: '#E86C9A', opacity: 0.28 },
];

export const AmbientHeartsOverlay: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
    >
      {/* Pure CSS radial-gradient ambient glows (zero GPU blur-3xl repaint cost!) */}
      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(250,212,228,0.48)_0%,rgba(250,212,228,0)_70%)]" />
      <div className="absolute -right-20 bottom-16 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(232,216,250,0.46)_0%,rgba(232,216,250,0)_70%)]" />

      {FLOATING_HEARTS.map((item) => (
        <svg
          key={item.id}
          viewBox="0 0 32 32"
          style={{
            left: item.left,
            width: `${item.size}px`,
            height: `${item.size}px`,
            animationDuration: item.duration,
            animationDelay: item.delay,
            opacity: item.opacity,
          }}
          className="animate-heart-rise absolute -bottom-12"
        >
          <path
            d="M16 28s-10.5-6.6-13-13.2C1.1 9.8 4.4 5 9.2 5c2.9 0 5.4 1.6 6.8 3.9C17.4 6.6 19.9 5 22.8 5 27.6 5 30.9 9.8 29 14.8 26.5 21.4 16 28 16 28z"
            fill={item.color}
          />
        </svg>
      ))}
    </div>
  );
};
