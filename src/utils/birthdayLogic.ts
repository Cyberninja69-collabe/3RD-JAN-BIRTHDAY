import type { MemoryPhoto, QuizQuestion, SceneId } from '../config/customization';

export type MascotMood =
  | 'happy'
  | 'neutral'
  | 'angry'
  | 'pleading'
  | 'crying'
  | 'excited'
  | 'dramatic_crying'
  | 'dancing'
  | 'shocked'
  | 'sleepy'
  | 'waving'
  | 'celebrating'
  | 'loving';

export type PinkClipKey =
  | 'wave'
  | 'angry'
  | 'side_hm'
  | 'pout_side'
  | 'hop'
  | 'heart_reach'
  | 'shy'
  | 'excited_halo'
  | 'hug_heart'
  | 'shocked';

export interface NoReactionStep {
  mood: MascotMood;
  pinkClip: PinkClipKey;
  bubble: string;
  helperLine: string;
}

export const NO_REACTION_SEQUENCE: NoReactionStep[] = [
  {
    mood: 'shocked',
    pinkClip: 'angry',
    bubble: 'Wait—"Not Yet"?! Itni mehnat ke baad seedha reject kar diya?',
    helperLine: 'Ek baar aur soch lo Madam Ji... ignore hone pe full drama karta hoon!',
  },
  {
    mood: 'loving',
    pinkClip: 'hug_heart',
    bubble: 'Even with a heart this big, abhi bhi "Not Yet"?',
    helperLine: 'Free surprises ko kaun mana karta hai yaar?!',
  },
  {
    mood: 'dramatic_crying',
    pinkClip: 'pout_side',
    bubble: 'Phir se "Not Yet"?! *full rona-dhona mode ON*',
    helperLine: 'Last warning... ek aur tap aur utha ke seedha YES pe le jaunga!',
  },
  {
    mood: 'celebrating',
    pinkClip: 'hop',
    bubble: 'Chalo bahut ho gaya—dropping you straight onto YES!',
    helperLine: 'Hold on tight...',
  },
];

export function getNoReactionForCount(noCount: number): NoReactionStep {
  if (noCount <= 0) {
    return {
      mood: 'waving',
      pinkClip: 'wave',
      bubble: 'Go ahead and tap "YES, SHOW ME!"—I made this just for you!',
      helperLine: '',
    };
  }
  const index = Math.min(noCount - 1, NO_REACTION_SEQUENCE.length - 1);
  return NO_REACTION_SEQUENCE[index];
}

export const WORLD_DESTINATIONS: Array<{
  id: Extract<SceneId, 'letter' | 'memory' | 'stickers' | 'gift' | 'cake' | 'milk'>;
  number: string;
  title: string;
  subtitle: string;
}> = [
  {
    id: 'letter',
    number: '01',
    title: 'The Letter',
    subtitle: 'A wax-sealed note—honest words, teasing, and a shayari',
  },
  {
    id: 'memory',
    number: '02',
    title: 'Memory Match Cards',
    subtitle: 'Match all 8 cute sticker pairs to fill the Golden Key',
  },
  {
    id: 'stickers',
    number: '03',
    title: '3D Memory Book',
    subtitle: 'Use the Golden Key to unlock and flip through 10 memories',
  },
  {
    id: 'gift',
    number: '04',
    title: '3D Mystery Gift Box',
    subtitle: 'Untie the golden ribbon to unwrap your VIP Pass',
  },
  {
    id: 'cake',
    number: '05',
    title: '3D Cake & Wish',
    subtitle: 'Light the candles, make a wish... and catch a surprise',
  },
  {
    id: 'milk',
    number: '06',
    title: 'One Last Random Surprise',
    subtitle: 'Tap the special 3D milk bottle—open at your own risk!',
  },
];

export function formatTemplateText(template: string, recipientName: string): string {
  const safeName = recipientName.trim() || 'Aadvika';
  return template.replace(/\{\{name\}\}/g, safeName);
}

export function addMemoryPhoto(
  photos: MemoryPhoto[],
  input: Omit<MemoryPhoto, 'id'> & { id?: string }
): MemoryPhoto[] {
  const cleanSrc = input.src.trim();
  if (!cleanSrc) return photos;
  const newItem: MemoryPhoto = {
    id: input.id ?? `mem-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    src: cleanSrc,
    caption: input.caption.trim() || 'Core memory',
    dateLabel: input.dateLabel.trim() || 'Special keepsake',
  };
  return [...photos, newItem];
}

export function removeMemoryPhoto(photos: MemoryPhoto[], id: string): MemoryPhoto[] {
  return photos.filter((item) => item.id !== id);
}

export function moveMemoryPhoto(
  photos: MemoryPhoto[],
  id: string,
  direction: -1 | 1
): MemoryPhoto[] {
  const index = photos.findIndex((item) => item.id === id);
  if (index === -1) return photos;
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= photos.length) return photos;
  const next = [...photos];
  const [item] = next.splice(index, 1);
  next.splice(targetIndex, 0, item);
  return next;
}

export function scoreQuizAnswers(
  questions: QuizQuestion[],
  selectedIndices: Record<string, number>
): { answeredCount: number; correctCount: number; total: number } {
  let answeredCount = 0;
  let correctCount = 0;
  for (const q of questions) {
    const choice = selectedIndices[q.id];
    if (typeof choice === 'number') {
      answeredCount += 1;
      if (choice === q.correctIndex) {
        correctCount += 1;
      }
    }
  }
  return {
    answeredCount,
    correctCount,
    total: questions.length,
  };
}
