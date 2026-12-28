import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getSnowFlakeCount,
  getSnowIntensityLabel,
  isInteractiveTarget,
  nextSnowIntensity,
} from './winterLogic';

test('nextSnowIntensity cycles soft -> flurry -> off -> soft', () => {
  assert.equal(nextSnowIntensity('soft'), 'flurry');
  assert.equal(nextSnowIntensity('flurry'), 'off');
  assert.equal(nextSnowIntensity('off'), 'soft');
});

test('getSnowFlakeCount scales cleanly by intensity and viewport width', () => {
  assert.equal(getSnowFlakeCount('off', 1440), 0);
  assert.equal(getSnowFlakeCount('off', 390), 0);
  assert.ok(getSnowFlakeCount('soft', 390) < getSnowFlakeCount('soft', 1440));
  assert.ok(getSnowFlakeCount('soft', 1440) < getSnowFlakeCount('flurry', 1440));
});

test('getSnowIntensityLabel returns readable labels', () => {
  assert.equal(getSnowIntensityLabel('soft'), 'Soft Snow');
  assert.equal(getSnowIntensityLabel('flurry'), 'Winter Flurry');
  assert.equal(getSnowIntensityLabel('off'), 'Snow Off');
});

test('isInteractiveTarget blocks puff bursts on clickable controls', () => {
  assert.equal(isInteractiveTarget('button', false), true);
  assert.equal(isInteractiveTarget('textarea', false), true);
  assert.equal(isInteractiveTarget('div', true), true);
  assert.equal(isInteractiveTarget('section', false), false);
});
