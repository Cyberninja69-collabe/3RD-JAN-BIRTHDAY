import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export type SoundEffectType = 'pop' | 'chime' | 'whoosh' | 'celebrate' | 'boop' | 'wish';

interface AudioContextValue {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  muted: boolean;
  toggleMusic: () => void;
  toggleSfx: () => void;
  toggleMute: () => void;
  playSfx: (effect: SoundEffectType) => void;
}

const AudioStateContext = createContext<AudioContextValue | null>(null);

export function useBirthdayAudio(): AudioContextValue {
  const ctx = useContext(AudioStateContext);
  if (!ctx) {
    return {
      musicEnabled: false,
      sfxEnabled: true,
      muted: false,
      toggleMusic: () => {},
      toggleSfx: () => {},
      toggleMute: () => {},
      playSfx: () => {},
    };
  }
  return ctx;
}

interface AudioControllerProps {
  backgroundMusicUrl?: string;
  celebrationSfxUrl?: string;
  children: React.ReactNode;
}

// Soft dreamy keepsake music-box melody (Hz, duration multiplier)
const MUSIC_BOX_PHRASE: Array<{ freq: number; bass?: number; hold: number }> = [
  { freq: 523.25, bass: 261.63, hold: 1.4 }, // C5
  { freq: 659.25, hold: 1.1 }, // E5
  { freq: 783.99, hold: 1.3 }, // G5
  { freq: 659.25, hold: 1.0 }, // E5
  { freq: 587.33, bass: 293.66, hold: 1.4 }, // D5
  { freq: 698.46, hold: 1.1 }, // F5
  { freq: 880.0, hold: 1.3 }, // A5
  { freq: 783.99, hold: 1.2 }, // G5
  { freq: 659.25, bass: 220.0, hold: 1.4 }, // E5
  { freq: 783.99, hold: 1.1 }, // G5
  { freq: 987.77, hold: 1.3 }, // B5
  { freq: 880.0, hold: 1.1 }, // A5
  { freq: 698.46, bass: 174.61, hold: 1.4 }, // F5
  { freq: 659.25, hold: 1.1 }, // E5
  { freq: 587.33, hold: 1.2 }, // D5
  { freq: 523.25, bass: 261.63, hold: 1.8 }, // C5 rest
];

export const AudioController: React.FC<AudioControllerProps> = ({
  backgroundMusicUrl,
  celebrationSfxUrl,
  children,
}) => {
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [muted, setMuted] = useState(false);

  const webAudioRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);
  const noteIndexRef = useRef(0);
  const htmlMusicRef = useRef<HTMLAudioElement | null>(null);
  const htmlSfxRef = useRef<HTMLAudioElement | null>(null);
  const userDisabledMusicRef = useRef(false);
  const autoStartedRef = useRef(false);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const getAudioCtx = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    if (!webAudioRef.current) {
      webAudioRef.current = new Ctx();
    }
    if (webAudioRef.current.state === 'suspended') {
      void webAudioRef.current.resume().catch(() => {});
    }
    return webAudioRef.current;
  }, []);

  const playTone = useCallback(
    (
      freq: number,
      duration: number,
      type: OscillatorType = 'sine',
      volume = 0.06,
      delay = 0
    ) => {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },
    [getAudioCtx]
  );

  // Background music loop (either custom audio URL or gentle synthesized music-box notes)
  useEffect(() => {
    if (musicTimerRef.current !== null) {
      window.clearInterval(musicTimerRef.current);
      musicTimerRef.current = null;
    }

    if (htmlMusicRef.current) {
      htmlMusicRef.current.pause();
    }

    if (!musicEnabled || muted) {
      return;
    }

    if (backgroundMusicUrl) {
      if (!htmlMusicRef.current || htmlMusicRef.current.src !== backgroundMusicUrl) {
        const audio = new Audio(backgroundMusicUrl);
        audio.loop = true;
        audio.volume = 0.35;
        htmlMusicRef.current = audio;
      }
      void htmlMusicRef.current.play().catch(() => {});
      return;
    }

    const playNextNote = () => {
      const step = MUSIC_BOX_PHRASE[noteIndexRef.current % MUSIC_BOX_PHRASE.length];
      noteIndexRef.current += 1;
      playTone(step.freq, 0.95 * step.hold, 'sine', 0.028);
      // Soft bell shimmer one octave above
      playTone(step.freq * 2, 0.55 * step.hold, 'sine', 0.008, 0.015);
      if (step.bass) {
        playTone(step.bass, 1.45, 'triangle', 0.016);
      }
    };

    playNextNote();
    musicTimerRef.current = window.setInterval(playNextNote, 560);

    return () => {
      if (musicTimerRef.current !== null) {
        window.clearInterval(musicTimerRef.current);
        musicTimerRef.current = null;
      }
      if (htmlMusicRef.current) {
        htmlMusicRef.current.pause();
      }
    };
  }, [backgroundMusicUrl, musicEnabled, muted, playTone]);

  useEffect(() => {
    return () => {
      if (musicTimerRef.current !== null) {
        window.clearInterval(musicTimerRef.current);
      }
      if (htmlMusicRef.current) {
        htmlMusicRef.current.pause();
        htmlMusicRef.current = null;
      }
      if (webAudioRef.current) {
        void webAudioRef.current.close().catch(() => {});
        webAudioRef.current = null;
      }
    };
  }, []);

  // Start soft background music automatically on the user's very first tap/key,
  // unless she already toggled music off or muted audio directly.
  useEffect(() => {
    const handleFirstGesture = (event: Event) => {
      if (autoStartedRef.current) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest?.('[data-audio-control="true"]')) {
        autoStartedRef.current = true;
        return;
      }
      autoStartedRef.current = true;
      if (!userDisabledMusicRef.current && !mutedRef.current) {
        setMusicEnabled(true);
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true, once: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true, once: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  const playSfx = useCallback(
    (effect: SoundEffectType) => {
      if (!sfxEnabled || muted) return;

      if (effect === 'celebrate' && celebrationSfxUrl) {
        if (!htmlSfxRef.current || htmlSfxRef.current.src !== celebrationSfxUrl) {
          htmlSfxRef.current = new Audio(celebrationSfxUrl);
          htmlSfxRef.current.volume = 0.5;
        }
        htmlSfxRef.current.currentTime = 0;
        void htmlSfxRef.current.play().catch(() => {});
        return;
      }

      switch (effect) {
        case 'pop':
          playTone(580, 0.12, 'triangle', 0.06);
          break;
        case 'boop':
          playTone(320, 0.16, 'sine', 0.055);
          playTone(260, 0.18, 'sine', 0.04, 0.08);
          break;
        case 'whoosh':
          playTone(440, 0.22, 'sine', 0.035);
          playTone(587.33, 0.25, 'sine', 0.035, 0.07);
          break;
        case 'chime':
          playTone(659.25, 0.28, 'sine', 0.05);
          playTone(880, 0.35, 'sine', 0.045, 0.09);
          break;
        case 'wish':
          playTone(523.25, 0.35, 'sine', 0.05, 0);
          playTone(659.25, 0.35, 'sine', 0.05, 0.1);
          playTone(783.99, 0.45, 'sine', 0.05, 0.2);
          playTone(1046.5, 0.65, 'triangle', 0.045, 0.3);
          break;
        case 'celebrate':
          playTone(523.25, 0.2, 'triangle', 0.055, 0);
          playTone(659.25, 0.2, 'triangle', 0.055, 0.09);
          playTone(783.99, 0.24, 'triangle', 0.055, 0.18);
          playTone(1046.5, 0.48, 'triangle', 0.06, 0.28);
          break;
      }
    },
    [celebrationSfxUrl, muted, playTone, sfxEnabled]
  );

  const toggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      const next = !prev;
      userDisabledMusicRef.current = !next;
      if (next) setMuted(false);
      return next;
    });
  }, []);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => !prev);
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (next) {
        userDisabledMusicRef.current = true;
      }
      return next;
    });
  }, []);

  return (
    <AudioStateContext.Provider
      value={{
        musicEnabled,
        sfxEnabled,
        muted,
        toggleMusic,
        toggleSfx,
        toggleMute,
        playSfx,
      }}
    >
      {children}
    </AudioStateContext.Provider>
  );
};
