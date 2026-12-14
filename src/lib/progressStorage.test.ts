import { describe, expect, it } from 'vitest';
import { DEFAULT_PROGRESS, parseProgress, serializeProgress } from './progressStorage';

describe('parseProgress', () => {
  it('leest de opslagvorm van de oorspronkelijke app', () => {
    expect(parseProgress('{"s":{"g3":3,"l15":1},"d":42,"snd":0}')).toEqual({
      stars: { g3: 3, l15: 1 },
      coins: 42,
      sound: 0,
    });
  });
  it('geeft standaardwaarden bij lege of kapotte opslag', () => {
    expect(parseProgress(null)).toEqual(DEFAULT_PROGRESS);
    expect(parseProgress('{kapot')).toEqual(DEFAULT_PROGRESS);
    expect(parseProgress('[1,2]')).toEqual(DEFAULT_PROGRESS);
  });
  it('negeert ongeldige waarden', () => {
    expect(parseProgress('{"s":{"a":9,"b":"x","c":2},"d":-5,"snd":"ja"}')).toEqual({
      stars: { c: 2 },
      coins: 0,
      sound: 1,
    });
  });
  it('schrijft en leest zonder verlies', () => {
    const progress = { stars: { g3: 2 }, coins: 7, sound: 0 as const };
    expect(parseProgress(serializeProgress(progress))).toEqual(progress);
  });
});
