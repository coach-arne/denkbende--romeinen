import { describe, expect, it } from 'vitest';
import type { Card } from '@/types/content';
import { cardSpeech, describeGroup, spellOut, stripHtml, toParagraphs } from './text';

describe('stripHtml', () => {
  it('haalt tags, entiteiten en dubbele spaties weg', () => {
    expect(stripHtml('Een <b>stadstaat</b> is&nbsp;een   stad<br>met land')).toBe(
      'Een stadstaat is een stad met land',
    );
  });
  it("vervangt pijlen door komma's", () => {
    expect(stripHtml('Koning → Democratie')).toBe('Koning , Democratie');
  });
});

describe('spellOut', () => {
  it('zet spaties tussen de letters', () => {
    expect(spellOut('XIV')).toBe('X I V');
  });
});

describe('toParagraphs', () => {
  it('maakt van één tekst een lijst', () => {
    expect(toParagraphs('a')).toEqual(['a']);
    expect(toParagraphs(['a', 'b'])).toEqual(['a', 'b']);
  });
});

describe('describeGroup', () => {
  it('beschrijft rechten en plichten', () => {
    expect(describeGroup({ name: 'Vrouw', free: true, vote: false, may: 'feesten', must: 'zorgen' })).toBe(
      'Vrouw: vrij, mag niet stemmen. Mag: feesten. Moet: zorgen.',
    );
  });
});

describe('cardSpeech', () => {
  const card: Card = {
    title: 'Titel',
    text: 'Dit is <b>vet</b>.',
    blocks: [{ kind: 'list', items: ['een', 'twee'] }],
    fact: 'Leuk!',
  };

  it('combineert titel, tekst, blokken en weetje', () => {
    expect(cardSpeech(card)).toBe('Titel. Dit is vet. een twee Weetje: Leuk!');
  });
  it('gebruikt een eigen voorleestekst als die er is', () => {
    expect(cardSpeech({ ...card, speech: 'Zo niet' })).toBe('Zo niet');
  });
  it('gebruikt blocksSpeech in plaats van de afgeleide blokken', () => {
    expect(cardSpeech({ ...card, blocksSpeech: 'anders' })).toBe('Titel. Dit is vet. anders Weetje: Leuk!');
  });
});
