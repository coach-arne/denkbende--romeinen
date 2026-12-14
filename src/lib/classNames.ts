/** Voegt class-namen samen en slaat lege waarden over. */
export const cx = (...names: (string | false | null | undefined)[]): string =>
  names.filter(Boolean).join(' ');
