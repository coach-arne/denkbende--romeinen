/** Fisher-Yates: geeft een geschudde kopie terug. */
export const shuffle = <T>(items: readonly T[]): T[] => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
};

export const pick = <T>(items: readonly T[]): T => items[Math.floor(Math.random() * items.length)] as T;

/** Een geschudde volgorde van de indexen 0..n-1. */
export const shuffledIndexes = (n: number): number[] => shuffle(Array.from({ length: n }, (_, i) => i));
