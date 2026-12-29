import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DAY_OPTIONS,
  isCorrectUnlockDate,
  MONTH_OPTIONS,
  YEAR_OPTIONS,
} from './lockLogic';

test('isCorrectUnlockDate accepts only 22 August 2026', () => {
  assert.equal(isCorrectUnlockDate(22, 8, 2026), true);
  assert.equal(isCorrectUnlockDate('22', '8', '2026'), true);
  assert.equal(isCorrectUnlockDate('03', '1', '2026'), false);
  assert.equal(isCorrectUnlockDate(22, 8, 2025), false);
  assert.equal(isCorrectUnlockDate(21, 8, 2026), false);
  assert.equal(isCorrectUnlockDate('', '', ''), false);
});

test('selector options cover valid day, month, and year ranges including 2026', () => {
  assert.equal(DAY_OPTIONS.length, 31);
  assert.equal(MONTH_OPTIONS.length, 12);
  assert.equal(MONTH_OPTIONS[7].label, 'August');
  assert.equal(YEAR_OPTIONS.includes(2026), true);
});
