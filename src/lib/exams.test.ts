import { describe, expect, it } from 'vitest';
import { goalQuestionPool } from '@/data/exams';
import { GOAL_CODES } from '@/data/goals';
import type { GoalCode, Question } from '@/types/content';
import { countByGoal, pickExam, pickMixedGoals, questionsByGoal } from './exams';
import { isGreekGoal, isRomanGoal } from './goals';

const tf = (question: string, goal: GoalCode, extra = false): Question => ({
  type: 'tf',
  question,
  value: true,
  explanation: '.',
  goal,
  ...(extra ? { extra } : {}),
});

describe('questionsByGoal', () => {
  it('groepeert per leerdoel en onthoudt de les', () => {
    const pool = questionsByGoal([
      {
        id: 'a',
        label: 'a',
        title: 'a',
        pages: '',
        icon: 'acro',
        period: 'greek',
        cards: [],
        questions: [tf('1', 'G3.1'), tf('2', 'G3.1'), tf('3', 'G3.2')],
      },
    ]);
    expect(countByGoal(pool)).toEqual({ 'G3.1': 2, 'G3.2': 1 });
    expect(pool.get('G3.1')?.every((q) => q.lessonId === 'a')).toBe(true);
  });
});

describe('pickExam', () => {
  const pool = new Map<GoalCode, Question[]>([
    ['G3.1', [tf('a', 'G3.1'), tf('b', 'G3.1'), tf('c', 'G3.1')]],
    ['G3.2', [tf('d', 'G3.2', true)]],
    ['G3.3', [tf('e', 'G3.3'), tf('f', 'G3.3', true)]],
  ]);
  it('kiest één vraag per leerdoel', () => {
    const questions = pickExam(pool, ['G3.1', 'G3.3']);
    expect(questions.map((q) => q.goal).sort()).toEqual(['G3.1', 'G3.3']);
  });
  it('slaat [EXTRA]-vragen over', () => {
    expect(pickExam(pool, ['G3.2'])).toEqual([]);
    expect(pickExam(pool, ['G3.3'])[0]?.question).toBe('e');
  });
  it('kan er meer dan één per doel nemen', () => {
    expect(pickExam(pool, ['G3.1'], { perGoal: { 'G3.1': 2 } })).toHaveLength(2);
  });
});

describe('pickMixedGoals', () => {
  it('kiest het gevraagde aantal met minstens 8 Griekse en 8 Romeinse doelen', () => {
    for (let i = 0; i < 20; i++) {
      const chosen = pickMixedGoals(GOAL_CODES, 20, 8, 8);
      expect(chosen).toHaveLength(20);
      expect(new Set(chosen).size).toBe(20);
      expect(chosen.filter(isGreekGoal).length).toBeGreaterThanOrEqual(8);
      expect(chosen.filter(isRomanGoal).length).toBeGreaterThanOrEqual(8);
    }
  });
});

describe('dekking van de leerdoelen', () => {
  it('heeft voor elk doel minstens twee niet-extra vragen', () => {
    for (const code of GOAL_CODES) {
      const usable = (goalQuestionPool.get(code) ?? []).filter((q) => !q.extra);
      expect(usable.length, code).toBeGreaterThanOrEqual(2);
    }
  });
});
