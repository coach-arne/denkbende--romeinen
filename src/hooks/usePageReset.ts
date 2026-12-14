import { useEffect } from 'react';
import { scrollToTop } from '@/lib/scroll';
import { stopSpeaking } from '@/lib/speech';

/** Stopt het voorlezen en scrolt naar boven telkens als `key` verandert (nieuw scherm, kaartje of vraag). */
export const usePageReset = (key: string | number): void => {
  useEffect(() => {
    stopSpeaking();
    scrollToTop();
  }, [key]);
};
