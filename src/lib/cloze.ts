export type ClozePart = { kind: 'text'; text: string } | { kind: 'blank'; index: number };

/** Knipt "Solon maakt {0} wetten." in tekstdelen en vakjes. */
export const splitCloze = (text: string): ClozePart[] =>
  text
    .split(/(\{\d+\})/)
    .filter((part) => part !== '')
    .map((part): ClozePart => {
      const match = /^\{(\d+)\}$/.exec(part);
      return match ? { kind: 'blank', index: Number(match[1]) } : { kind: 'text', text: part };
    });

/** Het eerste vakje dat nog leeg is, of null als alles ingevuld is. */
export const firstEmptyBlank = (filled: readonly (string | null)[]): number | null => {
  const index = filled.findIndex((word) => word === null);
  return index < 0 ? null : index;
};

/** De ingevulde zin, bv. voor het feedbackscherm. */
export const fillCloze = (text: string, answers: readonly string[]): string =>
  splitCloze(text)
    .map((part) => (part.kind === 'text' ? part.text : (answers[part.index] ?? '…')))
    .join('');
