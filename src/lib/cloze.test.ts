import { describe, expect, it } from 'vitest';
import { fillCloze, firstEmptyBlank, splitCloze } from './cloze';

describe('splitCloze', () => {
  it('knipt tekst en vakjes', () => {
    expect(splitCloze('Solon maakt {0} wetten voor {1}.')).toEqual([
      { kind: 'text', text: 'Solon maakt ' },
      { kind: 'blank', index: 0 },
      { kind: 'text', text: ' wetten voor ' },
      { kind: 'blank', index: 1 },
      { kind: 'text', text: '.' },
    ]);
  });
});

describe('firstEmptyBlank', () => {
  it('geeft het eerste lege vakje of null', () => {
    expect(firstEmptyBlank(['a', null, null])).toBe(1);
    expect(firstEmptyBlank(['a', 'b'])).toBeNull();
  });
});

describe('fillCloze', () => {
  it('vult de antwoorden in', () => {
    expect(fillCloze('Hij is {0} en {1}.', ['groot'])).toBe('Hij is groot en ….');
  });
});
