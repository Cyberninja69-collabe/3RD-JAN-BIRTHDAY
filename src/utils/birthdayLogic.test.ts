import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addMemoryPhoto,
  formatTemplateText,
  getNoReactionForCount,
  moveMemoryPhoto,
  removeMemoryPhoto,
  scoreQuizAnswers,
  WORLD_DESTINATIONS,
} from './birthdayLogic';
import { ALL_STICKERS } from '../config/stickers';
import { DEFAULT_MEMORY_BOOK_ENTRIES } from '../config/memoryBook';

test('formatTemplateText replaces {{name}} placeholders cleanly', () => {
  assert.equal(formatTemplateText('Hey, {{name}}!', 'Aadvika'), 'Hey, Aadvika!');
  assert.equal(formatTemplateText('Hey, {{name}}!', '   '), 'Hey, Aadvika!');
  assert.equal(
    formatTemplateText('{{name}} & {{name}}', 'Rudransh'),
    'Rudransh & Rudransh'
  );
});

test('Guided story flow has 6 chapters including milk prank before finale', () => {
  assert.deepEqual(
    WORLD_DESTINATIONS.map((d) => d.id),
    ['letter', 'memory', 'stickers', 'gift', 'cake', 'milk']
  );
});

test('3D Memory Book holds the 10 reordered nostalgic memories in exact order', () => {
  assert.equal(DEFAULT_MEMORY_BOOK_ENTRIES.length, 10);
  assert.deepEqual(
    DEFAULT_MEMORY_BOOK_ENTRIES.map((m) => [m.date, m.heading]),
    [
      ['How it all started', 'Akele niche milna aur baatein karna'],
      ['One chaotic Sunday', 'Woh Sunday wala Snapchat kaand'],
      ['22 August 2026, 9:26', 'The Snapchat proposal'],
      ['After the proposal', 'Sabse chhupa ke rakhna (Oscar acting)'],
      ['Drama & patch-ups', 'Ladai aur Yamraj ki patni wala gussa'],
      ['26 November', 'Telling Hitisha (bechari ko aaj tak nahi pata!)'],
      ['Weekend comfort hours', 'Rare Saturday ya Sunday wali baatein'],
      ['3rd January · Turning 14', 'Finally mere Doreamon ka birthday!'],
      ['Closer every day', 'Tumhara jaadu-tona (ab neend bhi gayab!)'],
      ['From my heart', 'Bas itna kehna tha…'],
    ]
  );
});

test('Keepsake stickers hold 12 items for Match/bonus slots', () => {
  assert.equal(ALL_STICKERS.length, 12);
});

test('Choice NO reaction escalates through shocked -> loving heart -> dramatic_crying -> carry sequence', () => {
  assert.equal(getNoReactionForCount(0).mood, 'waving');
  assert.equal(getNoReactionForCount(1).mood, 'shocked');
  assert.equal(getNoReactionForCount(2).mood, 'loving');
  assert.equal(getNoReactionForCount(3).mood, 'dramatic_crying');
  assert.equal(getNoReactionForCount(4).mood, 'celebrating');
  assert.equal(getNoReactionForCount(6).mood, 'celebrating');
});

test('Memory gallery add, reorder, and remove stay immutable and accurate', () => {
  const initial = addMemoryPhoto([], {
    id: 'p1',
    src: 'data:image/png;base64,abc',
    caption: 'First snap',
    dateLabel: '2026',
  });
  const second = addMemoryPhoto(initial, {
    id: 'p2',
    src: 'data:image/png;base64,def',
    caption: 'Second snap',
    dateLabel: '2026',
  });
  assert.equal(second.length, 2);
  assert.deepEqual(
    moveMemoryPhoto(second, 'p2', -1).map((p) => p.id),
    ['p2', 'p1']
  );
  assert.deepEqual(
    moveMemoryPhoto(second, 'p1', -1).map((p) => p.id),
    ['p1', 'p2']
  );
  assert.deepEqual(
    removeMemoryPhoto(second, 'p1').map((p) => p.id),
    ['p2']
  );
});

test('Quiz scoring tallies answered and correct items accurately', () => {
  const sampleQuiz = [
    { id: 'q1', prompt: 'p1', options: ['a', 'b'], correctIndex: 0, reactionCorrect: '', reactionFun: '' },
    { id: 'q2', prompt: 'p2', options: ['a', 'b'], correctIndex: 1, reactionCorrect: '', reactionFun: '' },
    { id: 'q3', prompt: 'p3', options: ['a', 'b'], correctIndex: 0, reactionCorrect: '', reactionFun: '' },
  ];
  const result = scoreQuizAnswers(sampleQuiz, {
    q1: 0,
    q2: 0,
    q3: 0,
  });
  assert.deepEqual(result, { answeredCount: 3, correctCount: 2, total: 3 });
});
