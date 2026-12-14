import { useState } from 'react';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { cx } from '@/lib/classNames';
import type { DictionaryEntry } from '@/data/dictionary';
import styles from './Dictionary.module.css';

/** Kaartje met het woord voorop; tikken draait het om naar de betekenis. */
export const FlipCard = ({ entry }: { entry: DictionaryEntry }) => {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className={cx(styles.card, flipped && styles.flipped)}>
      <button
        type="button"
        className={styles.face}
        aria-pressed={flipped}
        aria-label={
          flipped ? `${entry.word}: ${entry.meaning}` : `${entry.word}. Tik om de betekenis te zien.`
        }
        onClick={() => setFlipped((f) => !f)}
      >
        {flipped ? (
          <span className={styles.meaning}>{entry.meaning}</span>
        ) : (
          <>
            <strong className={styles.word}>{entry.word}</strong>
            <small>Tik voor de betekenis</small>
          </>
        )}
      </button>
      <SpeakButton text={flipped ? `${entry.word}: ${entry.meaning}` : entry.word} />
    </div>
  );
};
