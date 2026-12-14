import { describe, expect, it } from 'vitest';
import { allLessons, findLesson } from '@/data/exams';
import { findCardIndex, findGoal, goalCardPath, parseCardParam } from './goals';

describe('parseCardParam', () => {
  it.each([
    [null, 5, 0],
    ['1', 5, 0],
    ['3', 5, 2],
    ['99', 5, 4],
    ['0', 5, 0],
    ['x', 5, 0],
    ['2.5', 5, 0],
  ])('leest %s bij %i kaartjes als index %i', (value, count, expected) => {
    expect(parseCardParam(value, count)).toBe(expected);
  });
});

describe('goalCardPath', () => {
  it('linkt naar het kaartje waar het doel uitgelegd wordt', () => {
    const lesson = findLesson('g3');
    expect(lesson).toBeDefined();
    const path = goalCardPath(lesson!, 'G3.3');
    expect(path).toBe(`/les/g3?kaart=${findCardIndex(lesson!, 'G3.3') + 1}`);
    expect(findCardIndex(lesson!, 'G3.3')).toBeGreaterThan(0);
  });
  it('vindt elk doel bij zijn les', () => {
    expect(findGoal('R20.1')?.lessonId).toBe('l20');
    expect(allLessons.length).toBeGreaterThan(0);
  });
});
