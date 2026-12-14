import { describe, expect, it } from 'vitest';
import { GOALS } from '@/data/goals';
import { goalsByLesson, knownGoalCount } from './selfCheck';

describe('knownGoalCount', () => {
  it('telt alleen doelen die op "ja!" staan', () => {
    expect(knownGoalCount({})).toBe(0);
    expect(knownGoalCount({ 'G3.1': 2, 'G3.2': 1, 'G3.3': 0, 'R15.1': 2 })).toBe(2);
  });
});

describe('goalsByLesson', () => {
  it('groepeert alle doelen per les in de volgorde van de toetswijzer', () => {
    const groups = goalsByLesson();
    expect(groups.flatMap((g) => g.goals)).toHaveLength(GOALS.length);
    expect(groups[0]?.lessonId).toBe('g3');
    expect(groups.every((g) => g.goals.every((goal) => goal.lessonId === g.lessonId))).toBe(true);
  });
});
