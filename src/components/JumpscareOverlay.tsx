import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Volume2, VolumeX, X } from 'lucide-react';

interface JumpscareOverlayProps {
  active: boolean;
  videoSrc: string;
  globalMuted: boolean;
  onComplete: () => void;
}

const JUMPSCARE_POSTER_URL = '/assets/mascot/jumpscare_poster.jpg';

export const JumpscareOverlay: React.FC<JumpscareOverlayProps> = ({
  active,
  videoSrc,
  globalMuted,
  onComplete,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);
  const [localMuted, setLocalMuted] = useState(globalMuted);
  const [videoVisible, setVideoVisible] = useState(false);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    setLocalMuted(globalMuted);
  }, [globalMuted]);

  const finishOnce = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    if (!active) {
      completedRef.current = false;
      setVideoVisible(false);
      return;
    }

    completedRef.current = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    setShaking(true);
    setVideoVisible(false);
    const shakeTimer = window.setTimeout(() => setShaking(false), 1250);

    // Close reliably even if video finishes early or is blocked; never linger on a dark screen
    const fallbackTimer = window.setTimeout(() => {
      finishOnce();
    }, 2200);

    const el = videoRef.current;
    if (el) {
      el.currentTime = 0;
      el.muted = localMuted;
      void el.play().catch(() => {
        // Fallback to muted play so browsers never block the visual jump
        el.muted = true;
        setLocalMuted(true);
        void el.play().catch(() => {
          // Crisp poster stays visible until auto-close
        });
      });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(shakeTimer);
      window.clearTimeout(fallbackTimer);
      if (el) {
        el.pause();
      }
    };
  }, [active, onComplete]);

  useEffect(() => {
    const el = videoRef.current;
    if (el && active) {
      el.muted = localMuted;
    }
  }, [active, localMuted]);

  if (!active || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Surprise moment"
      data-testid="jumpscare-overlay"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#2b060d]"
    >
      {/* Crimson flash vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.22)_0%,rgba(28,2,6,0.72)_85%)]"
      />

      <div
        className={`relative flex h-full w-full items-center justify-center ${
          shaking ? 'animate-jumpscare-shake' : ''
        }`}
      >
        {/* Instant zero-delay high-res scare frame underneath so screen is NEVER black */}
        <img
          src={JUMPSCARE_POSTER_URL}
          alt="Surprise scare!"
          className="h-full w-full scale-[1.12] object-cover object-[42%_40%]"
        />

        {/* Trimmed black-frame-free H.264 clip only revealed once actively advancing */}
        <video
          ref={videoRef}
          src={videoSrc}
          poster={JUMPSCARE_POSTER_URL}
          autoPlay
          playsInline
          preload="auto"
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.currentTime >= 1.24) {
              v.pause();
              finishOnce();
              return;
            }
            if (v.currentTime > 0.02 && !v.paused && !v.ended) {
              setVideoVisible(true);
            }
          }}
          onEnded={finishOnce}
          onError={() => setVideoVisible(false)}
          className={`absolute inset-0 h-full w-full scale-[1.12] object-cover object-[42%_40%] transition-opacity duration-75 ${
            videoVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      <div className="fixed right-4 top-4 z-20 flex items-center gap-2 sm:right-6 sm:top-6">
        <button
          type="button"
          onClick={() => setLocalMuted((prev) => !prev)}
          aria-label={localMuted ? 'Unmute surprise audio' : 'Mute surprise audio'}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/30 bg-black/75 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-black"
        >
          {localMuted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
          <span>{localMuted ? 'Muted' : 'Sound'}</span>
        </button>

        <button
          type="button"
          onClick={finishOnce}
          aria-label="Skip surprise"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/30 bg-black/75 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-black"
        >
          <X className="h-4 w-4" />
          <span>Skip</span>
        </button>
      </div>
    </div>,
    document.body
  );
};
