import { useAtomValue } from 'jotai';
import { useCallback } from 'react';
import { playTone } from '@/lib/sound';
import { soundEnabledAtom } from '@/state/progress';

/** Geeft een functie die het goed/fout-geluidje speelt, tenzij geluid is uitgezet. */
export const useTone = (): ((correct: boolean) => void) => {
  const enabled = useAtomValue(soundEnabledAtom);
  return useCallback(
    (correct: boolean) => {
      if (enabled) playTone(correct);
    },
    [enabled],
  );
};
