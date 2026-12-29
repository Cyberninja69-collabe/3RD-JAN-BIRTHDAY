export const UNLOCK_DAY = 22;
export const UNLOCK_MONTH = 8; // August (1-indexed)
export const UNLOCK_YEAR = 2026;

export const UNLOCK_SESSION_KEY = 'surprise-date-unlocked-v1';

export const MONTH_OPTIONS = [
  { value: 1, label: 'January' },
  { value: 2, label: 'February' },
  { value: 3, label: 'March' },
  { value: 4, label: 'April' },
  { value: 5, label: 'May' },
  { value: 6, label: 'June' },
  { value: 7, label: 'July' },
  { value: 8, label: 'August' },
  { value: 9, label: 'September' },
  { value: 10, label: 'October' },
  { value: 11, label: 'November' },
  { value: 12, label: 'December' },
] as const;

export const DAY_OPTIONS = Array.from({ length: 31 }, (_, i) => i + 1);
export const YEAR_OPTIONS = Array.from({ length: 11 }, (_, i) => 2020 + i);

export function isCorrectUnlockDate(
  day: string | number,
  month: string | number,
  year: string | number
): boolean {
  const d = Number(day);
  const m = Number(month);
  const y = Number(year);
  return d === UNLOCK_DAY && m === UNLOCK_MONTH && y === UNLOCK_YEAR;
}

export function loadSessionUnlocked(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(UNLOCK_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveSessionUnlocked(unlocked: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (unlocked) {
      window.sessionStorage.setItem(UNLOCK_SESSION_KEY, '1');
    } else {
      window.sessionStorage.removeItem(UNLOCK_SESSION_KEY);
    }
  } catch {
    // Ignore storage errors gracefully
  }
}
