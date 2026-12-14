import { useCallback, useEffect, useRef, useState } from 'react';

const FLASH_MS = 650;

/** Houdt bij welke sleutels kortstondig "oplichten" (bv. een fout gekozen knop). */
export const useFlash = (): { isFlashing: (key: string) => boolean; flash: (...keys: string[]) => void } => {
  const [active, setActive] = useState<ReadonlySet<string>>(new Set());
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const flash = useCallback((...keys: string[]) => {
    setActive((prev) => new Set([...prev, ...keys]));
    const id = window.setTimeout(() => {
      setActive((prev) => new Set([...prev].filter((k) => !keys.includes(k))));
    }, FLASH_MS);
    timers.current.push(id);
  }, []);

  return { isFlashing: (key) => active.has(key), flash };
};
