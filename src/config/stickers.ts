export interface StickerAsset {
  id: string;
  name: string;
  category: 'memory' | 'tower' | 'bonus';
  /**
   * Drop a transparent PNG at this path inside /public to automatically replace
   * the illustrated badge artwork without changing any code, or upload via Customize.
   */
  imagePath: string;
  shortCode: string;
  accentBg: string;
  accentInk: string;
  unlockHint: string;
  funnyCaption: string;
}

export const MEMORY_STICKERS: StickerAsset[] = [
  {
    id: 'mem-01',
    name: 'Aadvika Smile',
    category: 'memory',
    imagePath: '/assets/custom/aadvika_smile.png',
    shortCode: '01',
    accentBg: '#FDF2F6',
    accentInk: '#D94F83',
    unlockHint: 'Found in Memory Match',
    funnyCaption: 'That cute smile that turns every normal day into a good one.',
  },
  {
    id: 'mem-02',
    name: 'Cool Entry',
    category: 'memory',
    imagePath: '/assets/custom/rudransh_cool.png',
    shortCode: '02',
    accentBg: '#F3EFFB',
    accentInk: '#7C5CBF',
    unlockHint: 'Found in Memory Match',
    funnyCaption: 'Trying my best to act cool on your birthday.',
  },
  {
    id: 'mem-03',
    name: 'Heart Hands',
    category: 'memory',
    imagePath: '/assets/custom/couple_heart_hands.png',
    shortCode: '03',
    accentBg: '#EEF9FC',
    accentInk: '#3B9AB8',
    unlockHint: 'Found in Memory Match',
    funnyCaption: 'My favorite team—zero competition allowed.',
  },
  {
    id: 'mem-04',
    name: 'Secret Heart Peek',
    category: 'memory',
    imagePath: '/assets/custom/couple_pillow_peek.png',
    shortCode: '04',
    accentBg: '#FFF8E8',
    accentInk: '#B87A14',
    unlockHint: 'Found in Memory Match',
    funnyCaption: 'Hiding behind pillows and failing not to smile.',
  },
  {
    id: 'mem-05',
    name: 'Caught Blushing',
    category: 'memory',
    imagePath: '/assets/custom/rudransh_blush.png',
    shortCode: '05',
    accentBg: '#FDF2F6',
    accentInk: '#D94F83',
    unlockHint: 'Found in Memory Match',
    funnyCaption: 'Me after getting literally one nice text from you.',
  },
  {
    id: 'mem-06',
    name: 'Warm Hug',
    category: 'memory',
    imagePath: '/assets/custom/couple_hug.png',
    shortCode: '06',
    accentBg: '#F3EFFB',
    accentInk: '#7C5CBF',
    unlockHint: 'Found in Memory Match',
    funnyCaption: 'Best comfort hug in the entire universe.',
  },
  {
    id: 'mem-07',
    name: '14th Birthday Cheer',
    category: 'memory',
    imagePath: '/assets/custom/aadvika_cheer.png',
    shortCode: '07',
    accentBg: '#FFF8E8',
    accentInk: '#B87A14',
    unlockHint: 'Found in Memory Match',
    funnyCaption: '3rd January celebration mood: 1000% happiness!',
  },
  {
    id: 'mem-08',
    name: 'Together Forever',
    category: 'memory',
    imagePath: '/assets/custom/couple_forever.png',
    shortCode: '08',
    accentBg: '#FDF2F6',
    accentInk: '#D94F83',
    unlockHint: 'Found in Memory Match',
    funnyCaption: 'Matching sunglasses, matching chaos, best bond forever.',
  },
];

export const TOWER_COLLECTIBLE_STICKERS: StickerAsset[] = [
  {
    id: 'tower-01',
    name: 'Sweet Cheek Kiss',
    category: 'tower',
    imagePath: '/assets/custom/couple_kiss.png',
    shortCode: '09',
    accentBg: '#FFF8E8',
    accentInk: '#B87A14',
    unlockHint: 'Bonus keepsake charm',
    funnyCaption: 'Pure cuteness overload.',
  },
  {
    id: 'tower-02',
    name: 'Peace Duo',
    category: 'tower',
    imagePath: '/assets/custom/couple_peace.png',
    shortCode: '10',
    accentBg: '#EEF9FC',
    accentInk: '#3B9AB8',
    unlockHint: 'Bonus keepsake charm',
    funnyCaption: 'Winking duo energy all year long.',
  },
  {
    id: 'tower-03',
    name: 'Cozy Back Hug',
    category: 'tower',
    imagePath: '/assets/custom/couple_back_hug.png',
    shortCode: '11',
    accentBg: '#FDF2F6',
    accentInk: '#D94F83',
    unlockHint: 'Bonus keepsake charm',
    funnyCaption: 'Always safe and happy together.',
  },
];

export const BONUS_STICKER: StickerAsset = {
  id: 'bonus-01',
  name: 'Blushing Birthday Star',
  category: 'bonus',
  imagePath: '/assets/custom/aadvika_blush.png',
  shortCode: '12',
  accentBg: '#FCEBF3',
  accentInk: '#D94F83',
  unlockHint: 'Unlocked just for being the birthday star',
  funnyCaption: 'The 12th jewel: easily my favorite person.',
};

export const ALL_STICKERS: StickerAsset[] = [
  ...MEMORY_STICKERS,
  ...TOWER_COLLECTIBLE_STICKERS,
  BONUS_STICKER,
];

export const STICKER_STORAGE_KEY = 'birthday-unlocked-stickers-v4';

export function loadUnlockedStickers(): string[] {
  if (typeof window === 'undefined') return [BONUS_STICKER.id];
  try {
    const raw = window.localStorage.getItem(STICKER_STORAGE_KEY);
    if (!raw) return [BONUS_STICKER.id];
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
    return list.includes(BONUS_STICKER.id) ? list : [BONUS_STICKER.id, ...list];
  } catch {
    return [BONUS_STICKER.id];
  }
}

export function saveUnlockedStickers(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STICKER_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}
