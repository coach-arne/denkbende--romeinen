import { GOALS, type Goal } from '@/data/goals';
import type { SelfCheck } from '@/types/content';

/** Hoeveel leerdoelen staan op "ja!"? */
export const knownGoalCount = (selfCheck: SelfCheck): number =>
  GOALS.filter((goal) => selfCheck[goal.code] === 2).length;

/** De leerdoelen per les, in de volgorde van de toetswijzer. */
export const goalsByLesson = (goals: readonly Goal[] = GOALS): { lessonId: string; goals: Goal[] }[] =>
  goals.reduce<{ lessonId: string; goals: Goal[] }[]>((groups, goal) => {
    const group = groups.find((g) => g.lessonId === goal.lessonId);
    if (group) group.goals.push(goal);
    else groups.push({ lessonId: goal.lessonId, goals: [goal] });
    return groups;
  }, []);
