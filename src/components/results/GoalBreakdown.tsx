import { YesNoIcon } from '@/components/icons/Icons';
import { ButtonLink } from '@/components/ui/Button';
import { findLesson } from '@/data/exams';
import { GOALS } from '@/data/goals';
import { cx } from '@/lib/classNames';
import { goalCardPath } from '@/lib/goals';
import type { GoalCode } from '@/types/content';
import styles from './Results.module.css';

type Props = { perGoal: Partial<Record<GoalCode, [number, number]>> };

/** Na een toets: per leerdoel een groene of rode stip, met een link naar het kaartje bij een rood doel. */
export const GoalBreakdown = ({ perGoal }: Props) => (
  <>
    <h3>Zo deed je het per leerdoel</h3>
    <div className={styles.rows}>
      {GOALS.map((goal) => {
        const score = perGoal[goal.code];
        if (!score) return null;
        const [right, total] = score;
        const allRight = right === total;
        const lesson = findLesson(goal.lessonId);
        return (
          <div key={goal.code} className={styles.row} data-goal={goal.code} data-ok={allRight}>
            <span className={styles.goalText}>
              <span className={cx(styles.dot, allRight ? styles.dotOk : styles.dotBad)} aria-hidden="true">
                <YesNoIcon yes={allRight} />
              </span>
              <span>
                {goal.text}
                <small className={styles.goalCode}>
                  {' '}
                  {goal.code} · {allRight ? 'goed' : 'nog oefenen'}
                </small>
              </span>
            </span>
            <span>
              {right} van {total}
            </span>
            {!allRight && lesson && (
              <ButtonLink to={goalCardPath(lesson, goal.code)} variant="ghost" className={styles.reread}>
                Kaartje nog eens lezen
              </ButtonLink>
            )}
          </div>
        );
      })}
    </div>
  </>
);
