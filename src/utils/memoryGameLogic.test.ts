import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canUnlockMemoryBook,
  computeKeyFillPercent,
  createShuffledMemoryDeck,
} from './memoryGameLogic';

test('createShuffledMemoryDeck doubles every sticker id into unique pair entries', () => {
  const ids = ['mem-01', 'mem-02', 'mem-03', 'mem-04'];
  const deck = createShuffledMemoryDeck(ids, () => 0.35);

  assert.equal(deck.length, ids.length * 2);
  assert.equal(new Set(deck.map((c) => c.uid)).size, ids.length * 2);

  for (const id of ids) {
    assert.equal(deck.filter((c) => c.stickerId === id).length, 2);
  }
});

test('computeKeyFillPercent scales accurately from 0% to 100% by matched pairs', () => {
  assert.equal(computeKeyFillPercent(0, 8), 0);
  assert.equal(computeKeyFillPercent(1, 8), 12.5);
  assert.equal(computeKeyFillPercent(4, 8), 50);
  assert.equal(computeKeyFillPercent(8, 8), 100);
  assert.equal(computeKeyFillPercent(12, 8), 100);
  assert.equal(computeKeyFillPercent(-2, 8), 0);
  assert.equal(computeKeyFillPercent(3, 0), 0);
});

test('canUnlockMemoryBook enforces memory key unlock gate', () => {
  assert.equal(canUnlockMemoryBook(false), false);
  assert.equal(canUnlockMemoryBook(true), true);
});

