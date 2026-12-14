import { useAtomValue } from 'jotai';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Stage } from '@/components/layout/Page';
import { GoalRow } from '@/components/selfcheck/GoalRow';
import styles from '@/components/selfcheck/SelfCheck.module.css';
import { findLesson } from '@/data/exams';
import { GOALS } from '@/data/goals';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { usePageReset } from '@/hooks/usePageReset';
import { goalsByLesson, knownGoalCount } from '@/lib/selfCheck';
import { selfCheckAtom } from '@/state/progress';

/** "Ken of kan ik het?": per leerdoel aangeven hoe goed je het kent, en meteen leren of testen. */
export const SelfCheckPage = () => {
  const selfCheck = useAtomValue(selfCheckAtom);
  const known = knownGoalCount(selfCheck);
  useDocumentTitle('Ken of kan ik het?');
  usePageReset('self-check');

  return (
    <Stage>
      <Breadcrumb label="Ken of kan ik het?" />
      <h2>Ken of kan ik het?</h2>
      <p aria-live="polite">
        Je kent al {known} van {GOALS.length} doelen.
      </p>
      <div
        className={styles.bar}
        role="progressbar"
        aria-label="Doelen die je kent"
        aria-valuemin={0}
        aria-valuemax={GOALS.length}
        aria-valuenow={known}
      >
        <i style={{ width: `${(known / GOALS.length) * 100}%` }} />
      </div>
      {goalsByLesson().map(({ lessonId, goals }) => {
        const lesson = findLesson(lessonId);
        return (
          lesson && (
            <section key={lessonId}>
              <h3 className={styles.lessonTitle}>
                {lesson.label} · {lesson.title}
              </h3>
              <ul className={styles.goals}>
                {goals.map((goal) => (
                  <GoalRow key={goal.code} goal={goal} lesson={lesson} />
                ))}
              </ul>
            </section>
          )
        );
      })}
      <p className={styles.footer}>Maak nu je oefentoets op Kabas.</p>
    </Stage>
  );
};
