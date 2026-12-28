export interface MemoryCardItem {
  uid: string;
  stickerId: string;
}

export function createShuffledMemoryDeck(
  stickerIds: string[],
  rng: () => number = Math.random
): MemoryCardItem[] {
  const doubled: MemoryCardItem[] = [];
  for (const stickerId of stickerIds) {
    doubled.push({ uid: `${stickerId}-a`, stickerId });
    doubled.push({ uid: `${stickerId}-b`, stickerId });
  }
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = doubled[i];
    doubled[i] = doubled[j];
    doubled[j] = tmp;
  }
  return doubled;
}

export function computeKeyFillPercent(matchedCount: number, totalPairs: number): number {
  if (totalPairs <= 0) return 0;
  const clamped = Math.min(Math.max(0, matchedCount), totalPairs);
  return Math.round((clamped / totalPairs) * 1000) / 10;
}

export function canUnlockMemoryBook(keyUnlocked: boolean): boolean {
  return Boolean(keyUnlocked);
}

