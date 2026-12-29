import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Compass,
  Music,
  SlidersHorizontal,
  Snowflake,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  getSnowIntensityLabel,
  nextSnowIntensity,
  type SnowIntensity,
} from './utils/winterLogic';
import {
  loadStoredConfig,
  saveStoredConfig,
  type BirthdayConfig,
  type SceneId,
} from './config/customization';
import {
  loadUnlockedStickers,
  MEMORY_STICKERS,
  saveUnlockedStickers,
} from './config/stickers';
import { AudioController, useBirthdayAudio } from './components/AudioController';
import { Play, RotateCcw } from 'lucide-react';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { DateLockGate } from './components/DateLockGate';
import { SceneManager } from './components/SceneManager';

const DESTINATION_SCENES: SceneId[] = [
  'letter',
  'memory',
  'stickers',
  'gift',
  'cake',
  'milk',
];

const DEFAULT_PREV_SCENE: Partial<Record<SceneId, SceneId>> = {
  choice: 'intro',
  letter: 'choice',
  memory: 'letter',
  stickers: 'memory',
  gift: 'stickers',
  cake: 'gift',
  milk: 'cake',
  finale: 'milk',
  end: 'finale',
  world: 'finale',
};

const BEST_MEMORY_KEY = 'birthday-best-memory-v4';

function loadInitialMemoryKeyUnlocked(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('key') === '1';
  } catch {
    return false;
  }
}

function isCustomizeAllowed(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return new URLSearchParams(window.location.search).get('edit') === '1';
  } catch {
    return false;
  }
}

function getInitialScene(): SceneId {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'world';
    }
    const directScene = params.get('scene') as SceneId | null;
    if (
      directScene &&
      [
        'intro',
        'choice',
        'world',
        'memory',
        'stickers',
        'letter',
        'gift',
        'cake',
        'milk',
        'finale',
        'end',
      ].includes(directScene)
    ) {
      return directScene;
    }
  }
  return 'intro';
}

function loadNumber(key: string): number | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

interface TopBarProps {
  recipientName: string;
  currentScene: SceneId;
  hubUnlocked: boolean;
  canGoBack: boolean;
  showCustomize: boolean;
  snowIntensity: SnowIntensity;
  onCycleSnow: () => void;
  onGoBack: () => void;
  onGoWorld: () => void;
  onOpenCustomize: () => void;
}

const TopBar: React.FC<TopBarProps> = ({
  recipientName,
  currentScene,
  hubUnlocked,
  canGoBack,
  showCustomize,
  snowIntensity,
  onCycleSnow,
  onGoBack,
  onGoWorld,
  onOpenCustomize,
}) => {
  const {
    musicEnabled,
    sfxEnabled,
    muted,
    playbackBlocked,
    trackEnded,
    startMusicFromGesture,
    replayTrack,
    toggleMusic,
    toggleSfx,
    toggleMute,
    playSfx,
  } = useBirthdayAudio();

  const showWorldButton =
    hubUnlocked &&
    (DESTINATION_SCENES.includes(currentScene) || currentScene === 'finale');

  return (
    <header className="safe-pt relative z-20 flex min-h-14 w-full items-center justify-between gap-2 px-3 pt-2 sm:h-16 sm:px-8 sm:pt-0">
      <div className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
        {canGoBack ? (
          <button
            type="button"
            onClick={() => {
              playSfx('pop');
              onGoBack();
            }}
            aria-label="Go back to previous page"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full border border-[#ECC9DC] bg-[#FFFDF9]/92 px-2.5 py-1.5 text-xs font-semibold text-[#261F33] transition-colors hover:border-[#D94F83] hover:text-[#D94F83] sm:px-3.5"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#D94F83]" />
            <span className="hidden sm:inline">Back</span>
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => {
            if (hubUnlocked) {
              playSfx('pop');
              onGoWorld();
            }
          }}
          className={`font-display min-h-11 truncate text-left text-base font-semibold tracking-tight text-[#261F33] whitespace-nowrap shrink-0 sm:text-lg ${
            hubUnlocked ? 'cursor-pointer hover:text-[#D94F83]' : 'cursor-default'
          }`}
        >
          {recipientName.trim() || 'Aadvika'}
        </button>
      </div>

      <div className="flex items-center gap-1.5 shrink-0 sm:gap-2">
        {showWorldButton ? (
          <button
            type="button"
            onClick={() => {
              playSfx('pop');
              onGoWorld();
            }}
            className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#ECC9DC] bg-[#FFFDF9]/92 px-2.5 py-1.5 text-xs font-semibold text-[#261F33] transition-colors hover:border-[#D94F83] sm:px-3"
          >
            <Compass className="h-3.5 w-3.5 text-[#D94F83]" />
            <span className="hidden sm:inline">Hub</span>
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => {
            playSfx('pop');
            onCycleSnow();
          }}
          aria-label={`Winter snow: ${getSnowIntensityLabel(snowIntensity)}. Tap to change.`}
          aria-pressed={snowIntensity !== 'off'}
          data-testid="snow-toggle-btn"
          className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 ${
            snowIntensity === 'flurry'
              ? 'border-[#6CA9E0] bg-[#4C92D4] text-white'
              : snowIntensity === 'soft'
                ? 'border-[#B8D8F5] bg-[#F2F8FF]/95 text-[#2C6498] hover:border-[#6CA9E0]'
                : 'border-[#ECC9DC] bg-[#FFFDF9]/92 text-[#7A6E8C] hover:text-[#261F33]'
          }`}
        >
          <Snowflake className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          <span className="hidden sm:inline">
            {snowIntensity === 'off' ? 'Snow' : snowIntensity === 'flurry' ? 'Flurry' : 'Snow'}
          </span>
        </button>

        <button
          type="button"
          data-audio-control="true"
          onClick={toggleMusic}
          aria-pressed={musicEnabled && !muted}
          aria-label={musicEnabled ? 'Turn music off' : 'Turn music on'}
          className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3 ${
            musicEnabled && !muted
              ? 'border-[#D94F83] bg-[#D94F83] text-white'
              : 'border-[#ECC9DC] bg-[#FFFDF9]/92 text-[#5D5370] hover:text-[#261F33]'
          }`}
        >
          <Music className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          <span className="hidden sm:inline">Music</span>
        </button>

        <button
          type="button"
          data-audio-control="true"
          onClick={toggleSfx}
          aria-pressed={sfxEnabled && !muted}
          aria-label={sfxEnabled ? 'Turn sound effects off' : 'Turn sound effects on'}
          className={`hidden min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors sm:inline-flex ${
            sfxEnabled && !muted
              ? 'border-[#ECC9DC] bg-[#FFFDF9]/92 text-[#261F33]'
              : 'border-[#ECC9DC] bg-[#FFFDF9]/60 text-[#8C80A2]'
          }`}
        >
          <span>SFX</span>
        </button>

        <button
          type="button"
          data-audio-control="true"
          onClick={toggleMute}
          aria-pressed={muted}
          aria-label={muted ? 'Unmute audio' : 'Mute all audio'}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#ECC9DC] bg-[#FFFDF9]/92 p-2 text-[#5D5370] transition-colors hover:text-[#261F33]"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>

        {showCustomize ? (
          <button
            type="button"
            onClick={onOpenCustomize}
            aria-label="Personalize birthday experience"
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#ECC9DC] bg-[#FFFDF9]/92 px-2.5 py-1.5 text-xs font-semibold text-[#261F33] transition-colors hover:border-[#D94F83] sm:px-3"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#D94F83] sm:h-3.5 sm:w-3.5" />
            <span className="hidden sm:inline">Customize</span>
          </button>
        ) : null}
      </div>

      {playbackBlocked && !muted ? (
        <button
          type="button"
          data-audio-control="true"
          data-testid="play-music-fallback"
          onClick={startMusicFromGesture}
          className="fixed bottom-4 left-1/2 z-40 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#D94F83] bg-[#FFFDF9]/96 px-5 py-2.5 text-xs font-bold text-[#A92D5B] shadow-[0_12px_28px_-10px_rgba(169,45,91,0.45)] backdrop-blur-xs hover:bg-[#FFF0F6]"
        >
          <Play className="h-3.5 w-3.5 fill-[#D94F83] text-[#D94F83]" />
          <span>Play Music</span>
        </button>
      ) : null}

      {trackEnded && musicEnabled && !muted && !playbackBlocked ? (
        <button
          type="button"
          data-audio-control="true"
          data-testid="replay-music-btn"
          onClick={replayTrack}
          className="fixed bottom-4 left-1/2 z-40 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#ECC9DC] bg-[#FFFDF9]/96 px-5 py-2.5 text-xs font-bold text-[#A92D5B] shadow-[0_12px_28px_-10px_rgba(169,45,91,0.35)] backdrop-blur-xs hover:border-[#D94F83]"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#D94F83]" />
          <span>Replay Song</span>
        </button>
      ) : null}
    </header>
  );
};

export default function App() {
  const [config, setConfig] = useState<BirthdayConfig>(() => loadStoredConfig());
  const [currentScene, setCurrentScene] = useState<SceneId>(() => getInitialScene());
  const [sceneHistory, setSceneHistory] = useState<SceneId[]>([]);
  const [visitedDestinations, setVisitedDestinations] = useState<SceneId[]>([]);
  const [hubUnlocked, setHubUnlocked] = useState<boolean>(() => {
    const initial = getInitialScene();
    return initial === 'world' || initial === 'finale' || initial === 'end';
  });
  const [customizeAllowed] = useState<boolean>(() => isCustomizeAllowed());
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [snowIntensity, setSnowIntensity] = useState<SnowIntensity>('soft');
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);

  const [bestMemoryMoves, setBestMemoryMoves] = useState<number | null>(() =>
    loadNumber(BEST_MEMORY_KEY)
  );
  const [memoryKeyUnlocked, setMemoryKeyUnlocked] = useState<boolean>(() =>
    loadInitialMemoryKeyUnlocked()
  );

  const [confettiState, setConfettiState] = useState<{
    key: number;
    variant: 'burst' | 'celebration' | 'wish';
  }>({ key: 0, variant: 'burst' });

  useEffect(() => {
    document.title = config.siteTitle?.trim() || 'Special Surprise';
    document.body.dataset.scene = currentScene;
  }, [config.siteTitle, currentScene]);

  const handleNavigate = useCallback(
    (nextScene: SceneId) => {
      setSceneHistory((prev) =>
        nextScene === currentScene ? prev : [...prev, currentScene]
      );
      setCurrentScene(nextScene);
      if (nextScene === 'world' || nextScene === 'finale' || nextScene === 'end') {
        setHubUnlocked(true);
      }
      if (DESTINATION_SCENES.includes(nextScene)) {
        setVisitedDestinations((prev) =>
          prev.includes(nextScene) ? prev : [...prev, nextScene]
        );
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentScene]
  );

  const handleGoBack = useCallback(() => {
    if (sceneHistory.length > 0) {
      const previous = sceneHistory[sceneHistory.length - 1];
      setSceneHistory((prev) => prev.slice(0, -1));
      setCurrentScene(previous);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const fallback = DEFAULT_PREV_SCENE[currentScene];
    if (fallback) {
      setCurrentScene(fallback);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentScene, sceneHistory]);

  const handleSaveConfig = useCallback((next: BirthdayConfig) => {
    setConfig(next);
    saveStoredConfig(next);
  }, []);

  const handleRecordBestMemoryMoves = useCallback((moves: number) => {
    setBestMemoryMoves((prev) => {
      const next = prev === null ? moves : Math.min(prev, moves);
      try {
        window.localStorage.setItem(BEST_MEMORY_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleUnlockAllMemoryStickers = useCallback(() => {
    setMemoryKeyUnlocked(true);
    try {
      const prev = loadUnlockedStickers();
      const next = [...prev];
      for (const s of MEMORY_STICKERS) {
        if (!next.includes(s.id)) next.push(s.id);
      }
      saveUnlockedStickers(next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleResetMemoryKey = useCallback(() => {
    setMemoryKeyUnlocked(false);
  }, []);

  const handleTriggerConfetti = useCallback(
    (variant: 'burst' | 'celebration' | 'wish') => {
      setConfettiState((prev) => ({ key: prev.key + 1, variant }));
    },
    []
  );

  const handleReplay = useCallback(() => {
    setVisitedDestinations([]);
    setSceneHistory([]);
    setHubUnlocked(false);
    setMemoryKeyUnlocked(false);
    setCurrentScene('intro');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const canGoBack = currentScene !== 'intro';

  return (
    <AudioController
      currentScene={currentScene}
      backgroundMusicUrl={config.media.audio.backgroundMusicUrl}
      celebrationSfxUrl={config.media.audio.celebrationSfxUrl}
    >
      <div className="relative flex min-h-dvh flex-col overflow-x-hidden">
        <TopBar
          recipientName={config.recipientName}
          currentScene={currentScene}
          hubUnlocked={hubUnlocked}
          canGoBack={canGoBack}
          showCustomize={customizeAllowed}
          snowIntensity={snowIntensity}
          onCycleSnow={() => setSnowIntensity((prev) => nextSnowIntensity(prev))}
          onGoBack={handleGoBack}
          onGoWorld={() => handleNavigate('world')}
          onOpenCustomize={() => {
            if (customizeAllowed) setCustomizeOpen(true);
          }}
        />

        <SceneManager
          currentScene={currentScene}
          config={config}
          visitedDestinations={visitedDestinations}
          hubUnlocked={hubUnlocked}
          bestMemoryMoves={bestMemoryMoves}
          memoryKeyUnlocked={memoryKeyUnlocked}
          snowIntensity={snowIntensity}
          onRecordBestMemoryMoves={handleRecordBestMemoryMoves}
          onUnlockAllMemoryStickers={handleUnlockAllMemoryStickers}
          onResetMemoryKey={handleResetMemoryKey}
          onNavigate={handleNavigate}
          onTriggerConfetti={handleTriggerConfetti}
          onReplay={handleReplay}
        />

        <ConfettiCanvas
          triggerKey={confettiState.key}
          variant={confettiState.variant}
        />

        {customizeAllowed ? (
          <CustomizeDrawer
            key={`${customizeOpen}-${config.recipientName}`}
            open={customizeOpen}
            config={config}
            onSave={handleSaveConfig}
            onClose={() => setCustomizeOpen(false)}
          />
        ) : null}

        {!isUnlocked ? (
          <DateLockGate onUnlocked={() => setIsUnlocked(true)} />
        ) : null}
      </div>
    </AudioController>
  );
}
