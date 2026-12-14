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
  `${g.name}: ${g.free ? 'vrij' : 'niet vrij'}, ${g.vote ? 'mag stemmen' : 'mag niet stemmen'}. Mag: ${g.may}. Moet: ${g.must}.`;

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
