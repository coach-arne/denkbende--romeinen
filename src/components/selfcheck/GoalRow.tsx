import { useAtomValue, useSetAtom } from 'jotai';
import { ButtonLink } from '@/components/ui/Button';
import type { Goal } from '@/data/goals';
import { cx } from '@/lib/classNames';
import { goalCardPath } from '@/lib/goals';
import { selfCheckAtom, setSelfCheckAtom } from '@/state/progress';
import type { Lesson, SelfCheckLevel } from '@/types/content';
import { SmileyIcon } from './SmileyIcon';
import styles from './SelfCheck.module.css';

const LEVELS: { level: SelfCheckLevel; label: string }[] = [
  { level: 0, label: 'Nog niet' },
  { level: 1, label: 'Een beetje' },
  { level: 2, label: 'Ja!' },
];

type Props = { goal: Goal; lesson: Lesson };

/** Eén leerdoel met drie gezichtjes, een "Leer het"-link en een "Test het"-link. */
export const GoalRow = ({ goal, lesson }: Props) => {
  const current = useAtomValue(selfCheckAtom)[goal.code];
  const setSelfCheck = useSetAtom(setSelfCheckAtom);
  return (
    <li className={styles.goal} data-goal={goal.code}>
      <p className={styles.text}>
        {goal.text} <small>{goal.code}</small>
      </p>
      <div className={styles.faces} role="group" aria-label={`Hoe goed ken je dit? ${goal.text}`}>
        {LEVELS.map(({ level, label }) => (
          <button
            key={level}
            type="button"
            aria-pressed={current === level}
            className={cx(styles.face, current === level && styles[`level${level}`])}
            onClick={() => setSelfCheck({ goal: goal.code, level })}
          >
            <SmileyIcon level={level} />
            <span>{label}</span>
          </button>
        ))}
      </div>
      <div className={styles.actions}>
        <ButtonLink to={goalCardPath(lesson, goal.code)} variant="secondary">
          Leer het
        </ButtonLink>
        <ButtonLink to={`/test/${goal.code}`} variant="secondary">
          Test het
        </ButtonLink>
      </div>
    </li>
  );
};
