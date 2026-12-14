import type { Progress } from '@/types/content';

/** Sleutel van de eerste versie van de app: bestaande voortgang blijft dus bewaard. */
export const PROGRESS_STORAGE_KEY = 'romeinen-oefenen-v1';

export const DEFAULT_PROGRESS: Progress = { stars: {}, coins: 0, sound: 1 };

/** Vorm waarin de voortgang op schijf staat (ongewijzigd t.o.v. de oorspronkelijke app). */
type StoredProgress = { s?: unknown; d?: unknown; snd?: unknown };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const parseStars = (value: unknown): Record<string, number> =>
  isRecord(value)
    ? (Object.fromEntries(
        Object.entries(value).filter(([, v]) => typeof v === 'number' && v >= 0 && v <= 3),
      ) as Record<string, number>)
    : {};

/** Leest opgeslagen tekst veilig in: bij onzin of kapotte JSON krijg je de standaardwaarden. */
export const parseProgress = (raw: string | null): Progress => {
  if (!raw) return DEFAULT_PROGRESS;
  try {
    const data: StoredProgress = JSON.parse(raw);
    if (!isRecord(data)) return DEFAULT_PROGRESS;
    return {
      stars: parseStars(data.s),
      coins: typeof data.d === 'number' && data.d >= 0 ? data.d : 0,
      sound: data.snd === 0 ? 0 : 1,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
};

export const serializeProgress = (progress: Progress): string =>
  JSON.stringify({ s: progress.stars, d: progress.coins, snd: progress.sound });
