export type SnowIntensity = 'soft' | 'flurry' | 'off';

export function nextSnowIntensity(current: SnowIntensity): SnowIntensity {
  if (current === 'soft') return 'flurry';
  if (current === 'flurry') return 'off';
  return 'soft';
}

export function getSnowFlakeCount(intensity: SnowIntensity, viewportWidth: number): number {
  if (intensity === 'off') return 0;
  const isMobile = viewportWidth < 640;
  if (intensity === 'soft') {
    return isMobile ? 42 : 68;
  }
  return isMobile ? 68 : 112;
}

export function getSnowIntensityLabel(intensity: SnowIntensity): string {
  switch (intensity) {
    case 'soft':
      return 'Soft Snow';
    case 'flurry':
      return 'Winter Flurry';
    case 'off':
      return 'Snow Off';
  }
}

export function isInteractiveTarget(tagName: string | undefined, insideInteractive: boolean): boolean {
  if (insideInteractive) return true;
  if (!tagName) return false;
  const lower = tagName.toLowerCase();
  return lower === 'button' || lower === 'a' || lower === 'input' || lower === 'textarea' || lower === 'select' || lower === 'label';
}
