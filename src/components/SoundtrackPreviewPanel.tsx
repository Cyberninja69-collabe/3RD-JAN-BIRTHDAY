import React from 'react';
import {
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SOUNDTRACK_CONFIG, type AudioCueKey } from '../config/soundtrack';
import { formatAudioTime } from '../utils/soundtrackLogic';
import { useBirthdayAudio } from './AudioController';

interface SoundtrackPreviewPanelProps {
  compact?: boolean;
}

export const SoundtrackPreviewPanel: React.FC<SoundtrackPreviewPanelProps> = ({
  compact = false,
}) => {
  const {
    musicEnabled,
    isPlaying,
    muted,
    masterVolume,
    loopEnabled,
    currentTime,
    duration,
    activeCue,
    sceneVolumes,
    toggleMusic,
    toggleMute,
    toggleLoop,
    setMasterVolume,
    setSceneVolume,
    resetSceneVolumes,
    seekTo,
    replayTrack,
  } = useBirthdayAudio();

  const safeDur = duration > 0 ? duration : SOUNDTRACK_CONFIG.durationSeconds;
  const activeSceneLabel = SOUNDTRACK_CONFIG.sceneVolumes[activeCue]?.label ?? activeCue;

  return (
    <div
      data-testid="soundtrack-preview-panel"
      className="space-y-3 rounded-2xl border border-[#ECC9DC] bg-[#FFF8FB] p-3.5 text-[#261F33]"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold uppercase tracking-[0.12em] text-[#D94F83]">
            Soundtrack · {SOUNDTRACK_CONFIG.tempo.fullTimeBPM} / {SOUNDTRACK_CONFIG.tempo.halfTimeFeltBPM} BPM
          </p>
          <p className="truncate text-[11px] font-medium text-[#5D5370]">
            {SOUNDTRACK_CONFIG.title}
          </p>
          <p className="text-[11px] text-[#8C6D7D]">
            Scene: <strong className="font-semibold text-[#A92D5B]">{activeSceneLabel}</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={replayTrack}
          aria-label="Replay soundtrack from beginning"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#ECC9DC] bg-white text-[#5D5370] hover:border-[#D94F83] hover:text-[#D94F83]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Play / Pause / Mute / Loop Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          data-audio-control="true"
          data-testid="preview-play-pause-btn"
          onClick={toggleMusic}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#D94F83] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#C73F74]"
        >
          {isPlaying && musicEnabled && !muted ? (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>Play</span>
            </>
          )}
        </button>

        <button
          type="button"
          data-audio-control="true"
          onClick={toggleMute}
          aria-pressed={muted}
          className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[#ECC9DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#5D5370] hover:border-[#D94F83]"
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          <span>{muted ? 'Unmute' : 'Mute'}</span>
        </button>

        <button
          type="button"
          data-audio-control="true"
          onClick={toggleLoop}
          aria-pressed={loopEnabled}
          className={`inline-flex min-h-9 items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold ${
            loopEnabled
              ? 'border-[#D94F83] bg-[#FCE8F1] text-[#A92D5B]'
              : 'border-[#ECC9DC] bg-white text-[#5D5370]'
          }`}
        >
          <Repeat className="h-3.5 w-3.5" />
          <span>{loopEnabled ? 'Loop On' : 'Loop Off'}</span>
        </button>
      </div>

      {/* Seek Scrubber */}
      <div>
        <div className="mb-1 flex items-center justify-between text-[11px] font-semibold tabular-nums text-[#6E6482]">
          <span>{formatAudioTime(currentTime)}</span>
          <span>{formatAudioTime(safeDur)}</span>
        </div>
        <input
          type="range"
          min={0}
          max={safeDur}
          step={0.5}
          value={Math.min(currentTime, safeDur)}
          aria-label="Seek soundtrack position"
          data-testid="preview-seek-slider"
          onChange={(e) => seekTo(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#F2D5E2] accent-[#D94F83]"
        />
      </div>

      {/* Master Volume */}
      <div>
        <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-[#5D5370]">
          <span>Master Volume</span>
          <span className="tabular-nums text-[#D94F83]">
            {Math.round(masterVolume * 100)}%
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={masterVolume}
          aria-label="Master soundtrack volume"
          data-testid="preview-volume-slider"
          onChange={(e) => setMasterVolume(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#F2D5E2] accent-[#D94F83]"
        />
      </div>

      {/* Per-Scene Volume Automation Levels */}
      {!compact ? (
        <div className="border-t border-[#F0D7E3] pt-2.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6E6482]">
              Scene Volume Levels
            </span>
            <button
              type="button"
              onClick={resetSceneVolumes}
              className="text-[11px] font-semibold text-[#D94F83] hover:underline"
            >
              Reset
            </button>
          </div>
          <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
            {(Object.keys(SOUNDTRACK_CONFIG.sceneVolumes) as AudioCueKey[]).map((key) => {
              const meta = SOUNDTRACK_CONFIG.sceneVolumes[key];
              const val = sceneVolumes[key] ?? meta.volume;
              return (
                <div key={key} className="space-y-0.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={activeCue === key ? 'font-bold text-[#A92D5B]' : 'text-[#5D5370]'}>
                      {meta.label}
                    </span>
                    <span className="tabular-nums text-[#6E6482]">
                      {Math.round(val * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={0.6}
                    step={0.01}
                    value={val}
                    aria-label={`${meta.label} volume`}
                    onChange={(e) => setSceneVolume(key, Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#F2D5E2] accent-[#D94F83]"
                  />
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
};
