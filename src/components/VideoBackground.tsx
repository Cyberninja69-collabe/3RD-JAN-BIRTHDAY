import React, { useEffect, useRef } from 'react';

interface VideoBackgroundProps {
  src: string;
  active: boolean;
  scrimOpacity?: 'light' | 'medium';
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({
  src,
  active,
  scrimOpacity = 'medium',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (active) {
      void el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [active]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#FCEEF5] via-[#F7F1FA] to-[#FAF6F0]"
    >
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload={active ? 'auto' : 'metadata'}
        className="h-full w-full object-cover object-center opacity-85"
      />
      <div
        className={
          scrimOpacity === 'light'
            ? 'absolute inset-0 bg-gradient-to-b from-[#FFF3F8]/55 via-[#FDF2F7]/45 to-[#F9EEFB]/75'
            : 'absolute inset-0 bg-gradient-to-b from-[#FFF4F8]/72 via-[#FCEFF5]/64 to-[#F8EDFA]/86'
        }
      />
    </div>
  );
};
