import { useCallback, useState } from 'react';

/** "Eerst een kaartje tikken, dan een doel": onthoudt welk kaartje er nu gekozen is. */
export const useTapPick = <T>(initial: T | null = null) => {
  const [picked, setPicked] = useState<T | null>(initial);
  const toggle = useCallback((value: T) => setPicked((current) => (current === value ? null : value)), []);
  const clear = useCallback(() => setPicked(null), []);
  return { picked, pick: setPicked, toggle, clear, isPicked: (value: T) => picked === value };
};
