import { GOALS, type Goal } from '@/data/goals';
import type { GoalCode, Lesson } from '@/types/content';

export const findGoal = (code: string): Goal | undefined => GOALS.find((g) => g.code === code);

export const isGreekGoal = (code: GoalCode): boolean => code.startsWith('G');
export const isRomanGoal = (code: GoalCode): boolean => code.startsWith('R');

/** Het eerste kaartje van de les waarop dit doel aan bod komt (0 als er geen is). */
export const findCardIndex = (lesson: Lesson, code: GoalCode): number => {
  const index = lesson.cards.findIndex((card) => card.goals?.includes(code));
  return Math.max(0, index);
};

/** Link naar het kaartje waar een leerdoel wordt uitgelegd. Het kaartnummer begint bij 1. */
export const goalCardPath = (lesson: Lesson, code: GoalCode): string =>
  `/les/${lesson.id}?kaart=${findCardIndex(lesson, code) + 1}`;

/** Zet het ?kaart=-nummer uit de link om naar een geldige kaartindex. */
export const parseCardParam = (value: string | null, cardCount: number): number => {
  const number = Number(value);
  if (!value || !Number.isInteger(number)) return 0;
  return Math.min(Math.max(number - 1, 0), Math.max(cardCount - 1, 0));
};
