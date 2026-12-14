import { ButtonLink } from '@/components/ui/Button';
import type { Lesson } from '@/types/content';
import styles from './LessonExtras.module.css';
import { NumeralLevelPicker } from './NumeralLevelPicker';

/** Extra's onder de kaartjes: uitlegvragen, cijferniveau en "Jouw jaar". */
export const LessonExtras = ({ lesson }: { lesson: Lesson }) => {
  const hasOpen = Boolean(lesson.open?.length);
  if (!hasOpen && !lesson.generated) return null;
  return (
    <div className={styles.extras}>
      {lesson.generated && (
        <>
          <NumeralLevelPicker />
          <ButtonLink to="/cijfers/jaar" variant="secondary">
            Jouw jaar in Romeinse cijfers
          </ButtonLink>
        </>
      )}
      {hasOpen && (
        <ButtonLink to={`/les/${lesson.id}/uitleggen`} variant="secondary">
          Kan ik het uitleggen?
        </ButtonLink>
      )}
    </div>
  );
};
