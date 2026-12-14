import type { ReactNode } from 'react';
import { cx } from '@/lib/classNames';
import styles from './Quiz.module.css';

export type ChipState = 'ok' | 'bad';

type Props = {
  children: ReactNode;
  onClick?: () => void;
  selected?: boolean;
  state?: ChipState;
  /** Kort schudden na een fout. */
  shaking?: boolean;
  disabled?: boolean;
  className?: string;
};

/** Een tikbaar kaartje: gekozen, juist of fout. Wordt in alle tik-oefenvormen gebruikt. */
export const TapChip = ({ children, onClick, selected, state, shaking, disabled, className }: Props) => (
  <button
    type="button"
    className={cx(
      styles.chip,
      selected && styles.sel,
      state === 'ok' && styles.ok,
      (state === 'bad' || shaking) && styles.bad,
      shaking && styles.shake,
      className,
    )}
    aria-pressed={selected}
    disabled={disabled}
    onClick={onClick}
  >
    {children}
  </button>
);
