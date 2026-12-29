import type { SceneId } from '../config/customization';
import type { AudioCueKey } from '../config/soundtrack';

export interface TargetGainInput {
  masterVolume: number;
  sceneVolume: number;
  muted: boolean;
  musicEnabled: boolean;
  duckMultiplier: number;
  outroEnvelope: number;
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function mapSceneToAudioCue(scene: SceneId): AudioCueKey {
  switch (scene) {
    case 'intro':
      return 'intro';
    case 'choice':
      return 'intro';
    case 'world':
      return 'world';
    case 'letter':
      return 'letter';
    case 'memory':
      return 'memoryMatch';
    case 'stickers':
      return 'memoryBook';
    case 'gift':
      return 'giftReveal';
    case 'cake':
      return 'cakeReveal';
    case 'milk':
      return 'milkPrank';
    case 'finale':
      return 'grandFinale';
    case 'end':
      return 'end';
    default:
      return 'intro';
  }
}

export function computeOutroEnvelope(
  currentTime: number,
  duration: number,
  fadeOutSec: number
): number {
  if (!Number.isFinite(currentTime) || !Number.isFinite(duration) || duration <= 0) {
    return 1;
  }
  if (!Number.isFinite(fadeOutSec) || fadeOutSec <= 0) {
    return 1;
  }
  const fadeStart = Math.max(0, duration - fadeOutSec);
  if (currentTime <= fadeStart) return 1;
  const remaining = duration - currentTime;
  return clamp01(remaining / fadeOutSec);
}

export function computeTargetGain(input: TargetGainInput): number {
  if (input.muted || !input.musicEnabled) return 0;
  return clamp01(
    clamp01(input.masterVolume) *
      clamp01(input.sceneVolume) *
      clamp01(input.duckMultiplier) *
      clamp01(input.outroEnvelope)
  );
}

/**
 * Smooth exponential volume glide that reaches ~95% of the target within fadeMs.
 * Stays stable for long reading sessions and handles abrupt tab-resume dt spikes.
 */
export function stepSmoothedGain(
  current: number,
  target: number,
  dtMs: number,
  fadeMs: number
): number {
  const safeCurrent = clamp01(current);
  const safeTarget = clamp01(target);
  if (Math.abs(safeTarget - safeCurrent) < 0.0005) {
    return safeTarget;
  }
  if (!Number.isFinite(fadeMs) || fadeMs <= 0) {
    return safeTarget;
  }
  const clampedDt = Math.max(0, Math.min(250, Number.isFinite(dtMs) ? dtMs : 16));
  // 3 * tau ~= 95% convergence
  const tau = fadeMs / 3;
  const alpha = 1 - Math.exp(-clampedDt / tau);
  return clamp01(safeCurrent + (safeTarget - safeCurrent) * alpha);
}

/**
 * Binary-search the closest detected accent marker within ±windowSec.
 * Returns the marker timestamp in seconds, or null if none is nearby.
 * Used purely for optional visual sparkles — never blocks interaction!
 */
export function findNearbyBeatAccent(
  currentTime: number,
  accentTimes: readonly number[],
  windowSec = 0.09
): number | null {
  if (!Number.isFinite(currentTime) || accentTimes.length === 0 || windowSec <= 0) {
    return null;
  }
  let lo = 0;
  let hi = accentTimes.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const t = accentTimes[mid];
    if (Math.abs(t - currentTime) <= windowSec) {
      return t;
    }
    if (t < currentTime) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return null;
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
