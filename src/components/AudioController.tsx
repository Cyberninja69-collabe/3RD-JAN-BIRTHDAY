import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  SOUNDTRACK_CONFIG,
  type AudioCueKey,
} from '../config/soundtrack';
import type { SceneId } from '../config/customization';
import {
  clamp01,
  computeOutroEnvelope,
  computeTargetGain,
  findNearbyBeatAccent,
  mapSceneToAudioCue,
  stepSmoothedGain,
} from '../utils/soundtrackLogic';

export type SoundEffectType =
  | 'pop'
  | 'chime'
  | 'whoosh'
  | 'celebrate'
  | 'boop'
  | 'wish'
  | 'carryStep'
  | 'carryLand'
  | 'sealBreak'
  | 'paperRustle'
  | 'cardFlip'
  | 'matchChime'
  | 'pageTurn'
  | 'giftSparkle'
  | 'cakeSparkle'
  | 'prankDuck';

interface AudioContextValue {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  muted: boolean;
  masterVolume: number;
  isPlaying: boolean;
  playbackBlocked: boolean;
  trackEnded: boolean;
  loopEnabled: boolean;
  currentTime: number;
  duration: number;
  activeCue: AudioCueKey;
  sceneVolumes: Record<AudioCueKey, number>;
  startMusicFromGesture: () => void;
  toggleMusic: () => void;
  toggleSfx: () => void;
  toggleMute: () => void;
  toggleLoop: () => void;
  setMasterVolume: (vol: number) => void;
  setSceneVolume: (cue: AudioCueKey, vol: number) => void;
  resetSceneVolumes: () => void;
  seekTo: (seconds: number) => void;
  replayTrack: () => void;
  setAudioCue: (cue: AudioCueKey | null) => void;
  pulseMagicLoading: (durationMs?: number) => void;
  triggerPrankDuck: (durationMs?: number) => void;
  cancelPendingSfx: () => void;
  playSfx: (effect: SoundEffectType) => void;
  /** Returns the active nearby detected beat marker timestamp (or null) without forcing React renders at 60Hz */
  getNearbyBeatAccent: () => number | null;
}

const DEFAULT_SCENE_VOLUMES: Record<AudioCueKey, number> = Object.fromEntries(
  (Object.keys(SOUNDTRACK_CONFIG.sceneVolumes) as AudioCueKey[]).map((key) => [
    key,
    SOUNDTRACK_CONFIG.sceneVolumes[key].volume,
  ])
) as Record<AudioCueKey, number>;

const AudioStateContext = createContext<AudioContextValue | null>(null);

export function useBirthdayAudio(): AudioContextValue {
  const ctx = useContext(AudioStateContext);
  if (!ctx) {
    return {
      musicEnabled: false,
      sfxEnabled: true,
      muted: false,
      masterVolume: 1,
      isPlaying: false,
      playbackBlocked: false,
      trackEnded: false,
      loopEnabled: true,
      currentTime: 0,
      duration: SOUNDTRACK_CONFIG.durationSeconds,
      activeCue: 'intro',
      sceneVolumes: DEFAULT_SCENE_VOLUMES,
      startMusicFromGesture: () => {},
      toggleMusic: () => {},
      toggleSfx: () => {},
      toggleMute: () => {},
      toggleLoop: () => {},
      setMasterVolume: () => {},
      setSceneVolume: () => {},
      resetSceneVolumes: () => {},
      seekTo: () => {},
      replayTrack: () => {},
      setAudioCue: () => {},
      pulseMagicLoading: () => {},
      triggerPrankDuck: () => {},
      cancelPendingSfx: () => {},
      playSfx: () => {},
      getNearbyBeatAccent: () => null,
    };
  }
  return ctx;
}

interface AudioControllerProps {
  currentScene?: SceneId;
  backgroundMusicUrl?: string;
  celebrationSfxUrl?: string;
  children: React.ReactNode;
}

export const AudioController: React.FC<AudioControllerProps> = ({
  currentScene = 'intro',
  backgroundMusicUrl,
  celebrationSfxUrl,
  children,
}) => {
  const effectiveSrc = backgroundMusicUrl?.trim() || SOUNDTRACK_CONFIG.audioSrc;

  const [musicEnabled, setMusicEnabled] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [muted, setMuted] = useState(false);
  const [masterVolume, setMasterVolumeState] = useState(
    SOUNDTRACK_CONFIG.playback.defaultMasterVolume
  );
  const [loopEnabled, setLoopEnabled] = useState(
    SOUNDTRACK_CONFIG.playback.loopEnabled
  );
  const [playbackBlocked, setPlaybackBlocked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackEnded, setTrackEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(SOUNDTRACK_CONFIG.durationSeconds);
  const [cueOverride, setCueOverride] = useState<AudioCueKey | null>(null);
  const [sceneVolumes, setSceneVolumes] = useState<Record<AudioCueKey, number>>(
    () => ({ ...DEFAULT_SCENE_VOLUMES })
  );

  const webAudioRef = useRef<AudioContext | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);
  const musicElRef = useRef<HTMLAudioElement | null>(null);
  const htmlSfxRef = useRef<HTMLAudioElement | null>(null);
  const pendingSfxTimersRef = useRef<number[]>([]);
  const activeSfxCountRef = useRef(0);
  const loadingCueTimerRef = useRef<number | null>(null);
  const duckTimerRef = useRef<number | null>(null);

  const userDisabledMusicRef = useRef(false);
  const autoStartedRef = useRef(false);
  const resumeOnVisibleRef = useRef(false);

  const currentGainRef = useRef(0);
  const duckMultiplierRef = useRef(1);
  const targetFadeMsRef = useRef(SOUNDTRACK_CONFIG.fadeDurations.defaultCrossfadeMs);

  const activeCue: AudioCueKey = cueOverride ?? mapSceneToAudioCue(currentScene);

  // Refs for smooth 60fps volume loop without re-subscribing listeners
  const musicEnabledRef = useRef(musicEnabled);
  const sfxEnabledRef = useRef(sfxEnabled);
  const mutedRef = useRef(muted);
  const masterVolumeRef = useRef(masterVolume);
  const loopEnabledRef = useRef(loopEnabled);
  const sceneVolumesRef = useRef(sceneVolumes);
  const activeCueRef = useRef(activeCue);

  musicEnabledRef.current = musicEnabled;
  sfxEnabledRef.current = sfxEnabled;
  mutedRef.current = muted;
  masterVolumeRef.current = masterVolume;
  loopEnabledRef.current = loopEnabled;
  sceneVolumesRef.current = sceneVolumes;
  activeCueRef.current = activeCue;
  targetFadeMsRef.current =
    SOUNDTRACK_CONFIG.sceneVolumes[activeCue]?.fadeMs ??
    SOUNDTRACK_CONFIG.fadeDurations.defaultCrossfadeMs;

  // Reset scene cue overrides & cancel stale pending SFX when navigating rapidly
  const cancelPendingSfx = useCallback(() => {
    pendingSfxTimersRef.current.forEach((id) => window.clearTimeout(id));
    pendingSfxTimersRef.current = [];
  }, []);

  useEffect(() => {
    setCueOverride(null);
    if (duckTimerRef.current !== null) {
      window.clearTimeout(duckTimerRef.current);
      duckTimerRef.current = null;
    }
    duckMultiplierRef.current = 1;
    cancelPendingSfx();
  }, [currentScene, cancelPendingSfx]);

  // Create ONE persistent HTMLAudioElement above all scenes (never seeks on nav!)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const el = new Audio();
    el.src = effectiveSrc;
    el.preload = 'metadata';
    el.loop = loopEnabledRef.current; // Native loop fallback guarantees automatic replay even when RAF is throttled
    el.volume = 0;
    el.setAttribute('playsinline', '');
    el.setAttribute('data-testid', 'persistent-soundtrack-audio');
    // Attach hidden in DOM so tests & browser accessibility inspection can see state
    el.style.display = 'none';
    document.body.appendChild(el);
    musicElRef.current = el;

    const handleLoadedMeta = () => {
      if (Number.isFinite(el.duration) && el.duration > 0) {
        setDuration(el.duration);
      }
    };
    const handlePlay = () => {
      setIsPlaying(true);
      setPlaybackBlocked(false);
      setTrackEnded(false);
    };
    const handlePause = () => {
      setIsPlaying(false);
    };
    const handleEnded = () => {
      if (loopEnabledRef.current && !mutedRef.current) {
        el.currentTime = 0;
        currentGainRef.current = 0;
        setTrackEnded(false);
        void el.play().catch(() => {
          setPlaybackBlocked(true);
        });
      } else {
        setTrackEnded(true);
        setIsPlaying(false);
      }
    };

    el.addEventListener('loadedmetadata', handleLoadedMeta);
    el.addEventListener('play', handlePlay);
    el.addEventListener('pause', handlePause);
    el.addEventListener('ended', handleEnded);

    return () => {
      el.removeEventListener('loadedmetadata', handleLoadedMeta);
      el.removeEventListener('play', handlePlay);
      el.removeEventListener('pause', handlePause);
      el.removeEventListener('ended', handleEnded);
      el.pause();
      el.remove();
      musicElRef.current = null;
    };
  }, [effectiveSrc]);

  // Smooth volume automation & gentle loop/outro envelope loop (never calls setState at 60Hz)
  useEffect(() => {
    let rafId: number | null = null;
    let lastTs = performance.now();
    let lastUiSync = 0;

    const tick = (now: number) => {
      const dt = Math.min(250, Math.max(1, now - lastTs));
      lastTs = now;
      const el = musicElRef.current;

      if (el) {
        const effDur =
          loopEnabledRef.current && SOUNDTRACK_CONFIG.playback.loopPointSeconds > 0
            ? Math.min(
                el.duration && Number.isFinite(el.duration)
                  ? el.duration
                  : SOUNDTRACK_CONFIG.durationSeconds,
                SOUNDTRACK_CONFIG.playback.loopPointSeconds
              )
            : el.duration && Number.isFinite(el.duration)
              ? el.duration
              : SOUNDTRACK_CONFIG.durationSeconds;

        // Smooth loop jump after natural echo tail fades out
        if (
          loopEnabledRef.current &&
          musicEnabledRef.current &&
          !el.paused &&
          el.currentTime >= effDur
        ) {
          el.currentTime = 0;
          currentGainRef.current = 0;
        }

        const outroEnv = computeOutroEnvelope(
          el.currentTime,
          effDur,
          SOUNDTRACK_CONFIG.fadeDurations.endingFadeSec
        );
        const sceneVol = sceneVolumesRef.current[activeCueRef.current] ?? 0.25;
        const target = computeTargetGain({
          masterVolume: masterVolumeRef.current,
          sceneVolume: sceneVol,
          muted: mutedRef.current,
          musicEnabled: musicEnabledRef.current,
          duckMultiplier: duckMultiplierRef.current,
          outroEnvelope: outroEnv,
        });

        const fadeMs =
          duckMultiplierRef.current < 0.99
            ? SOUNDTRACK_CONFIG.fadeDurations.duckFadeMs
            : targetFadeMsRef.current;

        const nextGain = stepSmoothedGain(currentGainRef.current, target, dt, fadeMs);
        currentGainRef.current = nextGain;
        el.volume = clamp01(nextGain);

        // Throttled UI time readout (~4 Hz only while playing)
        if (!el.paused && now - lastUiSync > 250) {
          lastUiSync = now;
          setCurrentTime(el.currentTime);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Attempt playback when musicEnabled becomes true and unmuted
  const attemptPlay = useCallback(async (forceRestartIfEnded = false) => {
    const el = musicElRef.current;
    if (!el) return;
    if (forceRestartIfEnded || el.ended) {
      el.currentTime = 0;
      setTrackEnded(false);
    }
    try {
      await el.play();
      setPlaybackBlocked(false);
    } catch {
      setPlaybackBlocked(true);
    }
  }, []);

  useEffect(() => {
    const el = musicElRef.current;
    if (!el) return;
    el.loop = loopEnabled;
  }, [loopEnabled]);

  useEffect(() => {
    const el = musicElRef.current;
    if (!el) return;
    if (musicEnabled && !muted) {
      if (el.paused) {
        void attemptPlay(false);
      }
    } else if (!el.paused) {
      // Smoothly pause once muted/turned off
      el.pause();
    }
  }, [attemptPlay, musicEnabled, muted]);

  // Background tab recovery: pause gracefully when hidden, resume on return if active
  useEffect(() => {
    const onVisibility = () => {
      const el = musicElRef.current;
      if (!el) return;
      if (document.hidden) {
        if (!el.paused && musicEnabledRef.current && !mutedRef.current) {
          resumeOnVisibleRef.current = true;
          el.pause();
        }
      } else if (
        resumeOnVisibleRef.current &&
        musicEnabledRef.current &&
        !mutedRef.current
      ) {
        resumeOnVisibleRef.current = false;
        void attemptPlay(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [attemptPlay]);

  // Cleanup timers and Web Audio context on unmount
  useEffect(() => {
    return () => {
      cancelPendingSfx();
      if (loadingCueTimerRef.current !== null) {
        window.clearTimeout(loadingCueTimerRef.current);
      }
      if (duckTimerRef.current !== null) {
        window.clearTimeout(duckTimerRef.current);
      }
      if (webAudioRef.current) {
        void webAudioRef.current.close().catch(() => {});
        webAudioRef.current = null;
      }
    };
  }, [cancelPendingSfx]);

  // First intentional gesture auto-starts the soundtrack cleanly
  const startMusicFromGesture = useCallback(() => {
    autoStartedRef.current = true;
    if (userDisabledMusicRef.current || mutedRef.current) return;
    setMusicEnabled(true);
    void attemptPlay(false);
  }, [attemptPlay]);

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
        void attemptPlay(false);
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, {
      passive: true,
      once: true,
    });
    window.addEventListener('keydown', handleFirstGesture, {
      passive: true,
      once: true,
    });
    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [attemptPlay]);

  // Web Audio lightweight SFX synthesizer (zero external audio files needed)
  const getAudioCtx = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return null;
    if (!webAudioRef.current) {
      webAudioRef.current = new Ctx();
    }
    if (webAudioRef.current.state === 'suspended') {
      void webAudioRef.current.resume().catch(() => {});
    }
    return webAudioRef.current;
  }, []);

  const getNoiseBuffer = useCallback((ctx: AudioContext): AudioBuffer => {
    if (noiseBufferRef.current) return noiseBufferRef.current;
    const length = Math.floor(ctx.sampleRate * 0.4);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBufferRef.current = buffer;
    return buffer;
  }, []);

  const playTone = useCallback(
    (
      freq: number,
      dur: number,
      type: OscillatorType = 'sine',
      volume = 0.055,
      delay = 0,
      freqEnd?: number
    ) => {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const vol = clamp01(volume * masterVolumeRef.current);
      if (vol <= 0.0005) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (freqEnd !== undefined) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + dur);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    },
    [getAudioCtx]
  );

  const playFilteredNoise = useCallback(
    (dur: number, filterFreq: number, q: number, volume: number, delay = 0) => {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const vol = clamp01(volume * masterVolumeRef.current);
      if (vol <= 0.0005) return;
      const now = ctx.currentTime + delay;
      const src = ctx.createBufferSource();
      src.buffer = getNoiseBuffer(ctx);
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(filterFreq, now);
      filter.Q.setValueAtTime(q, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + dur * 0.25);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
      src.stop(now + dur + 0.02);
    },
    [getAudioCtx, getNoiseBuffer]
  );

  const scheduleStep = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(() => {
      pendingSfxTimersRef.current = pendingSfxTimersRef.current.filter((t) => t !== id);
      if (!sfxEnabledRef.current || mutedRef.current) return;
      fn();
    }, delayMs);
    pendingSfxTimersRef.current.push(id);
  }, []);

  const playSfx = useCallback(
    (effect: SoundEffectType) => {
      if (!sfxEnabledRef.current || mutedRef.current) return;
      // Guard against runaway overlapping SFX on frantic mobile taps
      if (activeSfxCountRef.current > 4 && effect !== 'celebrate') return;
      activeSfxCountRef.current += 1;
      const releaseId = window.setTimeout(() => {
        activeSfxCountRef.current = Math.max(0, activeSfxCountRef.current - 1);
      }, 260);
      pendingSfxTimersRef.current.push(releaseId);

      if (effect === 'celebrate' && celebrationSfxUrl) {
        if (!htmlSfxRef.current || htmlSfxRef.current.src !== celebrationSfxUrl) {
          htmlSfxRef.current = new Audio(celebrationSfxUrl);
          htmlSfxRef.current.volume = clamp01(0.45 * masterVolumeRef.current);
        }
        htmlSfxRef.current.currentTime = 0;
        void htmlSfxRef.current.play().catch(() => {});
        return;
      }

      switch (effect) {
        case 'pop':
          playTone(580, 0.11, 'triangle', 0.055, 0, 420);
          break;
        case 'boop':
          playTone(340, 0.14, 'sine', 0.05, 0, 260);
          scheduleStep(() => playTone(260, 0.16, 'sine', 0.038, 0, 210), 80);
          break;
        case 'whoosh':
          playFilteredNoise(0.24, 950, 1.2, 0.038);
          playTone(440, 0.2, 'sine', 0.025, 0, 620);
          break;
        case 'carryStep':
          playTone(290, 0.11, 'sine', 0.035, 0, 430);
          playFilteredNoise(0.14, 720, 1.5, 0.024);
          break;
        case 'carryLand':
          playTone(420, 0.12, 'triangle', 0.048, 0, 260);
          scheduleStep(() => playTone(660, 0.22, 'sine', 0.045), 90);
          break;
        case 'sealBreak':
          playFilteredNoise(0.08, 2200, 1.8, 0.055);
          playTone(220, 0.09, 'triangle', 0.05, 0, 120);
          break;
        case 'paperRustle':
          playFilteredNoise(0.22, 1650, 0.9, 0.035);
          break;
        case 'cardFlip':
          playFilteredNoise(0.075, 2400, 1.4, 0.032);
          playTone(520, 0.06, 'sine', 0.025, 0, 680);
          break;
        case 'matchChime':
          playTone(659.25, 0.2, 'sine', 0.05);
          scheduleStep(() => playTone(880, 0.3, 'sine', 0.048), 85);
          break;
        case 'pageTurn':
          playFilteredNoise(0.17, 1900, 1.1, 0.03);
          break;
        case 'giftSparkle':
          playTone(587.33, 0.18, 'triangle', 0.05);
          scheduleStep(() => playTone(783.99, 0.22, 'sine', 0.048), 85);
          scheduleStep(() => playTone(1174.66, 0.36, 'sine', 0.04), 170);
          break;
        case 'cakeSparkle':
          playTone(523.25, 0.22, 'triangle', 0.05);
          scheduleStep(() => playTone(659.25, 0.22, 'sine', 0.048), 80);
          scheduleStep(() => playTone(783.99, 0.28, 'sine', 0.048), 160);
          scheduleStep(() => playTone(1046.5, 0.45, 'sine', 0.045), 240);
          break;
        case 'prankDuck':
          playTone(620, 0.24, 'triangle', 0.065, 0, 180);
          scheduleStep(() => playTone(280, 0.2, 'sine', 0.055, 0, 480), 190);
          break;
        case 'chime':
          playTone(659.25, 0.24, 'sine', 0.046);
          scheduleStep(() => playTone(880, 0.32, 'sine', 0.04), 85);
          break;
        case 'wish':
          playTone(523.25, 0.32, 'sine', 0.045);
          scheduleStep(() => playTone(659.25, 0.32, 'sine', 0.045), 100);
          scheduleStep(() => playTone(783.99, 0.4, 'sine', 0.045), 200);
          scheduleStep(() => playTone(1046.5, 0.55, 'triangle', 0.04), 300);
          break;
        case 'celebrate':
          playTone(523.25, 0.18, 'triangle', 0.05);
          scheduleStep(() => playTone(659.25, 0.18, 'triangle', 0.05), 85);
          scheduleStep(() => playTone(783.99, 0.22, 'triangle', 0.05), 170);
          scheduleStep(() => playTone(1046.5, 0.42, 'triangle', 0.055), 260);
          break;
      }
    },
    [celebrationSfxUrl, playFilteredNoise, playTone, scheduleStep]
  );

  const toggleMusic = useCallback(() => {
    setMusicEnabled((prev) => {
      const next = !prev;
      userDisabledMusicRef.current = !next;
      if (next) {
        setMuted(false);
        setPlaybackBlocked(false);
      }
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
      } else {
        userDisabledMusicRef.current = false;
      }
      return next;
    });
  }, []);

  const toggleLoop = useCallback(() => {
    setLoopEnabled((prev) => !prev);
  }, []);

  const setMasterVolume = useCallback((vol: number) => {
    setMasterVolumeState(clamp01(vol));
  }, []);

  const setSceneVolume = useCallback((cue: AudioCueKey, vol: number) => {
    setSceneVolumes((prev) => ({ ...prev, [cue]: clamp01(vol) }));
  }, []);

  const resetSceneVolumes = useCallback(() => {
    setSceneVolumes({ ...DEFAULT_SCENE_VOLUMES });
    setMasterVolumeState(SOUNDTRACK_CONFIG.playback.defaultMasterVolume);
  }, []);

  const seekTo = useCallback((seconds: number) => {
    const el = musicElRef.current;
    if (!el) return;
    const max = el.duration && Number.isFinite(el.duration) ? el.duration : SOUNDTRACK_CONFIG.durationSeconds;
    const next = Math.max(0, Math.min(max, seconds));
    el.currentTime = next;
    setCurrentTime(next);
    setTrackEnded(false);
  }, []);

  const replayTrack = useCallback(() => {
    userDisabledMusicRef.current = false;
    setMuted(false);
    setMusicEnabled(true);
    setTrackEnded(false);
    void attemptPlay(true);
  }, [attemptPlay]);

  const setAudioCue = useCallback((cue: AudioCueKey | null) => {
    setCueOverride(cue);
  }, []);

  const pulseMagicLoading = useCallback((durationMs = 850) => {
    if (loadingCueTimerRef.current !== null) {
      window.clearTimeout(loadingCueTimerRef.current);
    }
    setCueOverride('magicLoading');
    loadingCueTimerRef.current = window.setTimeout(() => {
      setCueOverride((prev) => (prev === 'magicLoading' ? null : prev));
      loadingCueTimerRef.current = null;
    }, durationMs);
  }, []);

  const triggerPrankDuck = useCallback(
    (durationMs = SOUNDTRACK_CONFIG.playback.prankDuckDurationMs) => {
      if (duckTimerRef.current !== null) {
        window.clearTimeout(duckTimerRef.current);
      }
      duckMultiplierRef.current = SOUNDTRACK_CONFIG.playback.prankDuckMultiplier;
      duckTimerRef.current = window.setTimeout(() => {
        duckMultiplierRef.current = 1;
        duckTimerRef.current = null;
      }, durationMs);
    },
    []
  );

  const getNearbyBeatAccent = useCallback((): number | null => {
    if (!SOUNDTRACK_CONFIG.playback.enableBeatAccents) return null;
    const el = musicElRef.current;
    if (!el || el.paused || mutedRef.current) return null;
    return findNearbyBeatAccent(
      el.currentTime,
      SOUNDTRACK_CONFIG.accentBeatMarkersSec,
      SOUNDTRACK_CONFIG.playback.beatAccentWindowSec
    );
  }, []);

  const value = useMemo<AudioContextValue>(
    () => ({
      musicEnabled,
      sfxEnabled,
      muted,
      masterVolume,
      isPlaying,
      playbackBlocked,
      trackEnded,
      loopEnabled,
      currentTime,
      duration,
      activeCue,
      sceneVolumes,
      startMusicFromGesture,
      toggleMusic,
      toggleSfx,
      toggleMute,
      toggleLoop,
      setMasterVolume,
      setSceneVolume,
      resetSceneVolumes,
      seekTo,
      replayTrack,
      setAudioCue,
      pulseMagicLoading,
      triggerPrankDuck,
      cancelPendingSfx,
      playSfx,
      getNearbyBeatAccent,
    }),
    [
      musicEnabled,
      sfxEnabled,
      muted,
      masterVolume,
      isPlaying,
      playbackBlocked,
      trackEnded,
      loopEnabled,
      currentTime,
      duration,
      activeCue,
      sceneVolumes,
      startMusicFromGesture,
      toggleMusic,
      toggleSfx,
      toggleMute,
      toggleLoop,
      setMasterVolume,
      setSceneVolume,
      resetSceneVolumes,
      seekTo,
      replayTrack,
      setAudioCue,
      pulseMagicLoading,
      triggerPrankDuck,
      cancelPendingSfx,
      playSfx,
      getNearbyBeatAccent,
    ]
  );

  return (
    <AudioStateContext.Provider value={value}>
      {children}
    </AudioStateContext.Provider>
  );
};
