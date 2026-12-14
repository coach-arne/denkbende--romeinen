import { describe, expect, it } from 'vitest';
import { findMatchingGroup, isMultiCorrect, isOrderCorrect, isSourceCorrect, withinMisses } from './grading';

describe('withinMisses', () => {
  it('laat één foutje toe, twee niet', () => {
    expect(withinMisses(0)).toBe(true);
    expect(withinMisses(1)).toBe(true);
    expect(withinMisses(2)).toBe(false);
  });
});

describe('isOrderCorrect', () => {
  it('is juist als alles op zijn plaats staat', () => {
    expect(isOrderCorrect([0, 1, 2])).toBe(true);
    expect(isOrderCorrect([0, 2, 1])).toBe(false);
  });
});

describe('isMultiCorrect', () => {
  const options = [
    { label: 'a', correct: true },
    { label: 'b', correct: false },
    { label: 'c', correct: true },
  ];
  it('vraagt precies de juiste opties', () => {
    expect(isMultiCorrect([0, 2], options)).toBe(true);
    expect(isMultiCorrect([2, 0], options)).toBe(true);
    expect(isMultiCorrect([0], options)).toBe(false);
    expect(isMultiCorrect([0, 1, 2], options)).toBe(false);
    expect(isMultiCorrect([0, 1], options)).toBe(false);
  });
});

describe('isSourceCorrect', () => {
  it('telt alleen als beide stappen juist zijn', () => {
    expect(isSourceCorrect(true, true)).toBe(true);
    expect(isSourceCorrect(true, false)).toBe(false);
    expect(isSourceCorrect(false, true)).toBe(false);
  });
});

describe('findMatchingGroup', () => {
  const groups = [
    ['a', 'b'],
    ['c', 'd', 'e'],
  ];
  it('vindt de groep, ongeacht de volgorde', () => {
    expect(findMatchingGroup(['b', 'a'], groups)).toBe(0);
    expect(findMatchingGroup(['e', 'c', 'd'], groups)).toBe(1);
  });
  it('geeft -1 voor een mengsel', () => {
    expect(findMatchingGroup(['a', 'c'], groups)).toBe(-1);
    expect(findMatchingGroup(['a'], groups)).toBe(-1);
  });
});
