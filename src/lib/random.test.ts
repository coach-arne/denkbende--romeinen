import { describe, expect, it } from 'vitest';
import { pick, shuffle } from './random';
import { shuffledNonTrivial } from './presentation';

describe('shuffle', () => {
  it('behoudt alle items en laat het origineel ongemoeid', () => {
    const input = [1, 2, 3, 4, 5];
    const output = shuffle(input);
    expect(input).toEqual([1, 2, 3, 4, 5]);
    expect([...output].sort()).toEqual(input);
  });
});

describe('pick', () => {
  it('kiest een item uit de lijst', () => {
    expect(['a', 'b']).toContain(pick(['a', 'b']));
  });
});

describe('shuffledNonTrivial', () => {
  it('geeft nooit meteen de goede volgorde', () => {
    for (let i = 0; i < 200; i++) {
      expect(shuffledNonTrivial(3)).not.toEqual([0, 1, 2]);
    }
  });
});
