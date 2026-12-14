import { useAtomValue, useSetAtom } from 'jotai';
import { NUMERAL_LEVELS } from '@/data/numerals';
import { cx } from '@/lib/classNames';
import { numeralLevelAtom, setNumeralLevelAtom } from '@/state/progress';
import styles from './LessonExtras.module.css';

/** Kiest hoe moeilijk de cijferquiz is: starter, grote tekens of jaartallen. */
export const NumeralLevelPicker = () => {
  const level = useAtomValue(numeralLevelAtom);
  const setLevel = useSetAtom(setNumeralLevelAtom);
  return (
    <fieldset className={styles.levels}>
      <legend>Kies je niveau voor de quiz</legend>
      {NUMERAL_LEVELS.map((item) => (
        <button
          key={item.level}
          type="button"
          aria-pressed={item.level === level}
          className={cx(styles.level, item.level === level && styles.active)}
          onClick={() => setLevel(item.level)}
        >
          <strong>
            Niveau {item.level}: {item.name}
          </strong>
          <small>{item.hint}</small>
        </button>
      ))}
    </fieldset>
  );
};
