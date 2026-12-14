import { GOAL_CODES } from '@/data/goals';
import type { GoalCode, NumeralLevel, Progress, SelfCheck, SelfCheckLevel } from '@/types/content';

/** Sleutel van de eerste versie van de app: bestaande voortgang blijft dus bewaard. */
export const PROGRESS_STORAGE_KEY = 'romeinen-oefenen-v1';

export const DEFAULT_PROGRESS: Progress = { stars: {}, coins: 0, sound: 1, selfCheck: {}, numeralLevel: 1 };

/** Vorm waarin de voortgang op schijf staat. `kk` en `nl` zijn later toegevoegd en mogen ontbreken. */
type StoredProgress = { s?: unknown; d?: unknown; snd?: unknown; kk?: unknown; nl?: unknown };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isSelfCheckLevel = (value: unknown): value is SelfCheckLevel =>
  value === 0 || value === 1 || value === 2;

const isGoalCode = (key: string): key is GoalCode => (GOAL_CODES as string[]).includes(key);

const parseStars = (value: unknown): Record<string, number> =>
  isRecord(value)
    ? (Object.fromEntries(
        Object.entries(value).filter(([, v]) => typeof v === 'number' && v >= 0 && v <= 3),
      ) as Record<string, number>)
    : {};

const parseSelfCheck = (value: unknown): SelfCheck =>
  isRecord(value)
    ? Object.fromEntries(Object.entries(value).filter(([k, v]) => isGoalCode(k) && isSelfCheckLevel(v)))
    : {};

const parseNumeralLevel = (value: unknown): NumeralLevel => (value === 2 || value === 3 ? value : 1);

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
      selfCheck: parseSelfCheck(data.kk),
      numeralLevel: parseNumeralLevel(data.nl),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
};

/** Nieuwe velden worden alleen geschreven als ze iets bijzonders bevatten: oude data blijft zo ongewijzigd. */
export const serializeProgress = (progress: Progress): string =>
  JSON.stringify({
    s: progress.stars,
    d: progress.coins,
    snd: progress.sound,
    ...(Object.keys(progress.selfCheck).length > 0 ? { kk: progress.selfCheck } : {}),
    ...(progress.numeralLevel !== 1 ? { nl: progress.numeralLevel } : {}),
  });
