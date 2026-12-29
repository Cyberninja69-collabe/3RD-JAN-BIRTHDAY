import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  computeOutroEnvelope,
  computeTargetGain,
  findNearbyBeatAccent,
  formatAudioTime,
  mapSceneToAudioCue,
  stepSmoothedGain,
} from './soundtrackLogic';

test('mapSceneToAudioCue maps every scene cleanly', () => {
  assert.equal(mapSceneToAudioCue('intro'), 'intro');
  assert.equal(mapSceneToAudioCue('letter'), 'letter');
  assert.equal(mapSceneToAudioCue('memory'), 'memoryMatch');
  assert.equal(mapSceneToAudioCue('stickers'), 'memoryBook');
  assert.equal(mapSceneToAudioCue('gift'), 'giftReveal');
  assert.equal(mapSceneToAudioCue('cake'), 'cakeReveal');
  assert.equal(mapSceneToAudioCue('milk'), 'milkPrank');
  assert.equal(mapSceneToAudioCue('finale'), 'grandFinale');
  assert.equal(mapSceneToAudioCue('world'), 'world');
  assert.equal(mapSceneToAudioCue('end'), 'end');
});

test('computeTargetGain respects mute, musicEnabled, ducking, and bounds', () => {
  assert.equal(
    computeTargetGain({
      masterVolume: 0.8,
      sceneVolume: 0.3,
      muted: true,
      musicEnabled: true,
      duckMultiplier: 1,
      outroEnvelope: 1,
    }),
    0
  );
  assert.equal(
    computeTargetGain({
      masterVolume: 0.8,
      sceneVolume: 0.3,
      muted: false,
      musicEnabled: false,
      duckMultiplier: 1,
      outroEnvelope: 1,
    }),
    0
  );
  const g = computeTargetGain({
    masterVolume: 1,
    sceneVolume: 0.25,
    muted: false,
    musicEnabled: true,
    duckMultiplier: 0.5,
    outroEnvelope: 1,
  });
  assert.ok(Math.abs(g - 0.125) < 1e-6);
  assert.equal(clamp01(1.5), 1);
  assert.equal(clamp01(-0.2), 0);
});

test('stepSmoothedGain glides smoothly toward target without overshoot', () => {
  let g = 0.25;
  for (let i = 0; i < 60; i++) {
    g = stepSmoothedGain(g, 0.12, 16, 800);
    assert.ok(g <= 0.25 && g >= 0.12);
  }
  assert.ok(Math.abs(g - 0.12) < 0.01);

  // Instant snap when fadeMs <= 0
  assert.equal(stepSmoothedGain(0.1, 0.38, 16, 0), 0.38);
});

test('computeOutroEnvelope fades smoothly over trailing fadeOutSec', () => {
  assert.equal(computeOutroEnvelope(100, 219.5, 1.5), 1);
  assert.ok(Math.abs(computeOutroEnvelope(218.75, 219.5, 1.5) - 0.5) < 1e-6);
  assert.equal(computeOutroEnvelope(220, 219.5, 1.5), 0);
});

test('findNearbyBeatAccent locates closest detected accent within tolerance', () => {
  const markers = [16.608, 18.72, 21.696, 27.744, 30.32];
  assert.equal(findNearbyBeatAccent(27.71, markers, 0.09), 27.744);
  assert.equal(findNearbyBeatAccent(25.0, markers, 0.09), null);
  assert.equal(findNearbyBeatAccent(27.744, [], 0.09), null);
});

test('formatAudioTime renders m:ss cleanly', () => {
  assert.equal(formatAudioTime(0), '0:00');
  assert.equal(formatAudioTime(65.9), '1:05');
  assert.equal(formatAudioTime(224.5), '3:44');
  assert.equal(formatAudioTime(-5), '0:00');
});
