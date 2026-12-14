import type { CSSProperties, ReactNode } from 'react';
import { exams, allLessons } from '@/data/exams';
import { Band, Wrap } from '@/components/layout/Page';
import { LessonTile } from './LessonTile';
import styles from './LessonMap.module.css';

const Section = ({ title, accent, children }: { title: string; accent: string; children: ReactNode }) => (
  <>
    <h3 className={styles.sectionTitle} style={{ '--accent': accent } as CSSProperties}>
      {title}
    </h3>
    <div className={styles.grid}>{children}</div>
  </>
);

/** De kaart met alle lessen en toetsen. */
export const LessonMap = () => (
  <Band>
    <Wrap>
      <h2 className={styles.heading}>Kies een les</h2>
      <p className={styles.intro}>
        Lees eerst de kaartjes, speel dan de quiz. Per les kun je 3 sterren verdienen.
      </p>
      <Section title="De oude Grieken" accent="var(--blue)">
        {allLessons
          .filter((l) => l.period === 'greek')
          .map((l) => (
            <LessonTile key={l.id} item={l} to={`/les/${l.id}`} variant="greek" />
          ))}
      </Section>
      <Section title="De Romeinen" accent="var(--red)">
        {allLessons
          .filter((l) => l.period === 'roman')
          .map((l) => (
            <LessonTile key={l.id} item={l} to={`/les/${l.id}`} />
          ))}
      </Section>
      <Section title="Grote oefentoetsen" accent="var(--ochre)">
        {exams.map((e) => (
          <LessonTile key={e.id} item={e} to={`/toets/${e.id}`} variant="exam" />
        ))}
      </Section>
    </Wrap>
  </Band>
);
