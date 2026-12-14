import type { ChoiceOption } from './presentation';

/** Bij koppel-, sorteer- en groepeervragen mag er één foutje gemaakt worden. */
export const MAX_MISSES = 1;

export const withinMisses = (misses: number): boolean => misses <= MAX_MISSES;

/** Juist als elk gekozen item op zijn eigen plaats staat. */
export const isOrderCorrect = (picked: readonly number[]): boolean =>
  picked.every((value, position) => value === position);

/** Meerdere juiste antwoorden: precies de juiste opties zijn aangeduid, niet meer en niet minder. */
export const isMultiCorrect = (selected: readonly number[], options: readonly ChoiceOption[]): boolean => {
  const correctCount = options.filter((o) => o.correct).length;
  return selected.length === correctCount && selected.every((i) => options[i]?.correct === true);
};

/** Een bronvraag telt alleen als beide stappen juist zijn. */
export const isSourceCorrect = (kindCorrect: boolean, provesCorrect: boolean): boolean =>
  kindCorrect && provesCorrect;

/** Index van de groep die precies deze woorden bevat, of -1 als ze niet samenhoren. */
export const findMatchingGroup = (selected: readonly string[], groups: readonly string[][]): number =>
  groups.findIndex((group) => group.length === selected.length && group.every((w) => selected.includes(w)));
