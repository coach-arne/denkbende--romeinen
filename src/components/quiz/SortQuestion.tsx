import { useState, type CSSProperties } from 'react';
import { useFlash } from '@/hooks/useFlash';
import { useTapPick } from '@/hooks/useTapPick';
import { useTone } from '@/hooks/useTone';
import { cx } from '@/lib/classNames';
import { withinMisses } from '@/lib/grading';
import type { SortQuestion as SortQuestionData } from '@/types/content';
import { TapChip } from './TapChip';
import type { AnswerOutcome } from './types';
import styles from './Quiz.module.css';

/** Kleuren van de bakjes, in volgorde. */
const BIN_COLORS = ['var(--blue)', 'var(--red)', '#b9851a'] as const;

type Props = { question: SortQuestionData; pool: number[]; onAnswer: (outcome: AnswerOutcome) => void };

/** Sorteervraag: tik een kaartje en dan het juiste bakje. Een tijdlijn is hetzelfde met twee bakjes rond jaar 1. */
export const SortQuestion = ({ question, pool, onAnswer }: Props) => {
  const { bins, items } = question;
  const [placed, setPlaced] = useState<number[]>([]);
  const [misses, setMisses] = useState(0);
  const { picked, toggle, clear } = useTapPick<number>();
  const { isFlashing, flash } = useFlash();
  const tone = useTone();
  const timeline = question.look === 'timeline';
  const remaining = pool.filter((i) => !placed.includes(i));

  const chooseBin = (binIndex: number) => {
    if (picked === null) {
      flash(...remaining.map((i) => `i:${i}`));
      return;
    }
    if (items[picked]?.[1] === binIndex) {
      const next = [...placed, picked];
      setPlaced(next);
      clear();
      if (next.length === items.length) onAnswer({ ok: withinMisses(misses), misses });
      else tone(true);
    } else {
      setMisses(misses + 1);
      flash(`i:${picked}`, `b:${binIndex}`);
      clear();
      tone(false);
    }
  };

  return (
    <>
      <p className={styles.hint}>
        {timeline
          ? 'Tik een kaartje, en dan "voor onze tijd" of "onze tijd".'
          : 'Tik een kaartje, en dan het bakje waar het in hoort.'}
      </p>
      <div
        className={cx(styles.bins, timeline && styles.timeline)}
        style={timeline ? undefined : { gridTemplateColumns: `repeat(${bins.length}, minmax(0, 1fr))` }}
      >
        {bins.map((bin, b) => (
          <button
            key={bin}
            type="button"
            className={cx(
              styles.bin,
              isFlashing(`b:${b}`) && styles.bad,
              isFlashing(`b:${b}`) && styles.shake,
            )}
            style={{ '--bin': BIN_COLORS[b % BIN_COLORS.length] } as CSSProperties}
            onClick={() => chooseBin(b)}
          >
            <span className={styles.binHead}>{bin}</span>
            <span className={styles.binItems}>
              {items.map(([label, binIndex], i) =>
                binIndex === b && placed.includes(i) ? (
                  <span key={label} className={styles.binItem}>
                    {label}
                  </span>
                ) : null,
              )}
            </span>
          </button>
        ))}
      </div>
      {timeline && <p className={styles.yearOne}>Jaar 1: de geboorte van Jezus</p>}
      <div className={styles.chips}>
        {remaining.map((i) => (
          <TapChip key={i} selected={picked === i} shaking={isFlashing(`i:${i}`)} onClick={() => toggle(i)}>
            {items[i]?.[0]}
          </TapChip>
        ))}
      </div>
    </>
  );
};
