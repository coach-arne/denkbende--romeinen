import type { Block, Card, RightsGroup } from '@/types/content';

/** Haalt tags en entiteiten uit inline-HTML, zodat de tekst voorgelezen kan worden. */
export const stripHtml = (html: string): string =>
  html
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/→/g, ', ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** "XIV" wordt "X I V", zodat een stem elke letter apart uitspreekt. */
export const spellOut = (text: string): string => text.split('').join(' ');

export const toParagraphs = (text: string | string[]): string[] => (Array.isArray(text) ? text : [text]);

export const describeGroup = (g: RightsGroup): string =>
  [
    `${g.name}: ${g.free ? 'vrij' : 'niet vrij'}${g.vote === undefined ? '' : `, ${g.vote ? 'mag stemmen' : 'mag niet stemmen'}`}.`,
    g.may && `Mag: ${g.may}.`,
    g.must && `Moet: ${g.must}.`,
  ]
    .filter(Boolean)
    .join(' ');

export const blockSpeech = (block: Block): string => {
  switch (block.kind) {
    case 'steps':
      return stripHtml(block.items.join(' → '));
    case 'list':
      return stripHtml(block.items.join(' '));
    case 'columns':
      return stripHtml(block.columns.map((c) => `${c.title} ${c.items.join(' ')}`).join(' '));
    case 'groups':
      return block.groups.map(describeGroup).join(' ');
    case 'table':
      return stripHtml(
        block.rows
          .map((row) => row.map((cell, i) => `${block.headers[i] ?? ''} ${cell}`).join(', '))
          .join('. '),
      );
    case 'numerals':
      return block.items.map((i) => `${i.symbol} ${i.label}`).join(', ');
  }
};

/** De tekst die "Lees voor" bij een leerkaartje uitspreekt. */
export const cardSpeech = (card: Card): string => {
  if (card.speech) return card.speech;
  const body = stripHtml(toParagraphs(card.text).join(' '));
  const blocks = card.blocksSpeech ?? (card.blocks ?? []).map(blockSpeech).join(' ');
  const fact = card.fact ? ` Weetje: ${stripHtml(card.fact)}` : '';
  return `${card.title}. ${body} ${blocks}${fact}`;
};

const escapeRegExp = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export type KeySegment = { text: string; isKey: boolean };

/** Knipt een tekst in stukken, waarbij de kernwoorden apart komen (om ze vet te tonen). */
export const splitByKeys = (text: string, keys: readonly string[]): KeySegment[] => {
  const usable = keys.filter((k) => k.trim().length > 0);
  if (usable.length === 0) return [{ text, isKey: false }];
  const pattern = new RegExp(
    `(${[...usable]
      .sort((a, b) => b.length - a.length)
      .map(escapeRegExp)
      .join('|')})`,
    'i',
  );
  return text
    .split(pattern)
    .filter((part) => part !== '')
    .map((part) => ({ text: part, isKey: usable.some((k) => k.toLowerCase() === part.toLowerCase()) }));
};

/** Welke kernwoorden komen voor in wat het kind getypt heeft? */
export const keysFoundIn = (typed: string, keys: readonly string[]): string[] => {
  const lower = typed.toLowerCase();
  return keys.filter((key) => lower.includes(key.toLowerCase()));
};
