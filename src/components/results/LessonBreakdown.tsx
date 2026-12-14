import { allLessons } from '@/data/exams';
import { ButtonLink } from '@/components/ui/Button';
import { cx } from '@/lib/classNames';
import styles from './Results.module.css';

/** Na een grote toets: hoe ging het per les, met een link om de kaartjes opnieuw te lezen. */
export const LessonBreakdown = ({ perLesson }: { perLesson: Record<string, [number, number]> }) => (
  <>
    <h3>Zo deed je het per les</h3>
    <div className={styles.rows}>
      {allLessons.map((lesson) => {
        const score = perLesson[lesson.id];
        if (!score) return null;
        const [right, total] = score;
        const percent = Math.round((right / total) * 100);
        return (
          <div key={lesson.id} className={styles.row}>
            <span>
              <b>{lesson.label}</b> · {lesson.title}
            </span>
            <span>
              {right} van {total}
            </span>
            <div className={styles.track}>
              <i className={cx(percent < 100 && styles.low)} style={{ width: `${percent}%` }} />
            </div>
            {percent < 100 && (
              <ButtonLink to={`/les/${lesson.id}`} variant="ghost" className={styles.reread}>
                Kaartjes nog eens lezen
              </ButtonLink>
            )}
          </div>
        );
      })}
    </div>
  </>
);
