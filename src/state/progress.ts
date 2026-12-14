import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';
import { allLessons, exams } from '@/data/exams';
import {
  DEFAULT_PROGRESS,
  PROGRESS_STORAGE_KEY,
  parseProgress,
  serializeProgress,
} from '@/lib/progressStorage';
import { MAX_STARS, totalStars } from '@/lib/scoring';
import { safeLocalStorage } from '@/lib/storage';
import type { GoalCode, NumeralLevel, Progress, SelfCheckLevel, Stars } from '@/types/content';

/** Synchrone opslag die de oorspronkelijke bestandsvorm (s/d/snd) leest en schrijft. */
const progressStorage = {
  getItem: (key: string): Progress => parseProgress(safeLocalStorage.getItem(key)),
  setItem: (key: string, value: Progress): void => safeLocalStorage.setItem(key, serializeProgress(value)),
  removeItem: (key: string): void => safeLocalStorage.removeItem(key),
};

export const progressAtom = atomWithStorage<Progress>(
  PROGRESS_STORAGE_KEY,
  DEFAULT_PROGRESS,
  progressStorage,
  {
    getOnInit: true,
  },
);

const scoredIds = [...allLessons, ...exams].map((item) => item.id);
export const MAX_TOTAL_STARS = scoredIds.length * MAX_STARS;

export const coinsAtom = atom((get) => get(progressAtom).coins);
export const soundEnabledAtom = atom((get) => get(progressAtom).sound === 1);
export const starsByIdAtom = atom((get) => get(progressAtom).stars);
export const totalStarsAtom = atom((get) => totalStars(get(progressAtom).stars, scoredIds));

export const selfCheckAtom = atom((get) => get(progressAtom).selfCheck);
export const numeralLevelAtom = atom((get) => get(progressAtom).numeralLevel);

/** Bewaart hoe goed het kind een leerdoel kent ("Ken of kan ik het?"). */
export const setSelfCheckAtom = atom(null, (_get, set, update: { goal: GoalCode; level: SelfCheckLevel }) => {
  set(progressAtom, (p) => ({ ...p, selfCheck: { ...p.selfCheck, [update.goal]: update.level } }));
});

export const setNumeralLevelAtom = atom(null, (_get, set, level: NumeralLevel) => {
  set(progressAtom, (p) => ({ ...p, numeralLevel: level }));
});

export const toggleSoundAtom = atom(null, (_get, set) => {
  set(progressAtom, (p) => ({ ...p, sound: p.sound === 1 ? 0 : 1 }));
});

type QuizOutcome = { id: string; stars: Stars; coins: number; countsForStars: boolean };

/** Schrijft het resultaat van een quiz weg: munten tellen altijd, sterren alleen als ze beter zijn. */
export const recordOutcomeAtom = atom(null, (_get, set, outcome: QuizOutcome) => {
  set(progressAtom, (p) => ({
    ...p,
    coins: p.coins + outcome.coins,
    stars: outcome.countsForStars
      ? { ...p.stars, [outcome.id]: Math.max(p.stars[outcome.id] ?? 0, outcome.stars) }
      : p.stars,
  }));
});

/** Wist sterren, munten en zelfcontrole, maar behoudt de geluidsvoorkeur en het niveau van het cijferspel. */
export const resetProgressAtom = atom(null, (_get, set) => {
  set(progressAtom, (p) => ({ ...DEFAULT_PROGRESS, sound: p.sound, numeralLevel: p.numeralLevel }));
});
