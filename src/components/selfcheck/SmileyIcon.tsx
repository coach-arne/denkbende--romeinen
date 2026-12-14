import type { SelfCheckLevel } from '@/types/content';

const MOUTHS: Record<SelfCheckLevel, string> = {
  0: 'M20 42 Q32 32 44 42',
  1: 'M20 40 L44 40',
  2: 'M20 38 Q32 52 44 38',
};

/** Gezichtje voor "nog niet" (0), "een beetje" (1) en "ja!" (2). */
export const SmileyIcon = ({ level }: { level: SelfCheckLevel }) => (
  <svg viewBox="0 0 64 64" width="36" height="36" aria-hidden="true">
    <circle
      cx="32"
      cy="32"
      r="28"
      fill="currentColor"
      fillOpacity="0.15"
      stroke="currentColor"
      strokeWidth="4"
    />
    <circle cx="23" cy="26" r="3.5" fill="currentColor" />
    <circle cx="41" cy="26" r="3.5" fill="currentColor" />
    <path d={MOUTHS[level]} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>
);
