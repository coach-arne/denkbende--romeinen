import type { GoalCode, Lesson, Question } from '@/types/content';
import { isGreekGoal, isRomanGoal } from './goals';
import { limitQuestion } from './limits';
import { shuffle } from './random';

export type QuestionPool = ReadonlyMap<GoalCode, Question[]>;

/** Alle vragen gegroepeerd per leerdoel; elke vraag onthoudt uit welke les ze komt. */
export const questionsByGoal = (lessons: readonly Lesson[]): Map<GoalCode, Question[]> => {
  const pool = new Map<GoalCode, Question[]>();
  for (const lesson of lessons) {
    for (const question of lesson.questions ?? []) {
      const list = pool.get(question.goal) ?? [];
      list.push({ ...question, lessonId: lesson.id });
      pool.set(question.goal, list);
    }
  }
  return pool;
};

/** Aantal vragen per leerdoel, voor het dekkingsscript. */
export const countByGoal = (pool: QuestionPool): Record<string, number> =>
  Object.fromEntries([...pool].map(([goal, questions]) => [goal, questions.length]));

type PickOptions = { perGoal?: Partial<Record<GoalCode, number>> };

/** Eén (of meer) willekeurige vragen per leerdoel. Geen vragen met een [EXTRA]-antwoord, lange vragen ingekort. */
export const pickExam = (
  pool: QuestionPool,
  goals: readonly GoalCode[],
  { perGoal = {} }: PickOptions = {},
): Question[] =>
  goals.flatMap((goal) => {
    const candidates = shuffle((pool.get(goal) ?? []).filter((q) => !q.extra));
    return candidates.slice(0, perGoal[goal] ?? 1).map((q) => limitQuestion(q, { limitSort: true }));
  });

/** Kiest `total` leerdoelen met minstens `minGreek` Griekse en `minRoman` Romeinse. */
export const pickMixedGoals = (
  goals: readonly GoalCode[],
  total: number,
  minGreek: number,
  minRoman: number,
): GoalCode[] => {
  const greek = shuffle(goals.filter(isGreekGoal));
  const roman = shuffle(goals.filter(isRomanGoal));
  const chosen = [...greek.slice(0, minGreek), ...roman.slice(0, minRoman)];
  const rest = shuffle([...greek.slice(minGreek), ...roman.slice(minRoman)]);
  return shuffle([...chosen, ...rest.slice(0, Math.max(0, total - chosen.length))]);
};
