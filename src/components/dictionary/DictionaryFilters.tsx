import { useAtomValue, useSetAtom } from 'jotai';
import { allLessons } from '@/data/exams';
import { DICTIONARY } from '@/data/dictionary';
import { cx } from '@/lib/classNames';
import { dictionaryFilterAtom, updateDictionaryFilterAtom } from '@/state/dictionary';
import styles from './Dictionary.module.css';

const GROUPS = [
  { value: undefined, label: 'Alles' },
  { value: 'G', label: 'Grieken' },
  { value: 'R', label: 'Romeinen' },
] as const;

const lessonsWithWords = allLessons.filter((lesson) => DICTIONARY.some((e) => e.lessons.includes(lesson.id)));

/** Zoekveld, Grieken/Romeinen-knoppen en een lijst met lessen. */
export const DictionaryFilters = () => {
  const filter = useAtomValue(dictionaryFilterAtom);
  const update = useSetAtom(updateDictionaryFilterAtom);
  return (
    <div className={styles.filters}>
      <label className={styles.field}>
        Zoek een woord
        <input type="search" value={filter.query ?? ''} onChange={(e) => update({ query: e.target.value })} />
      </label>
      <div className={styles.groups} role="group" aria-label="Soort woorden">
        {GROUPS.map((group) => (
          <button
            key={group.label}
            type="button"
            aria-pressed={filter.group === group.value}
            className={cx(styles.chip, filter.group === group.value && styles.active)}
            onClick={() => update({ group: group.value })}
          >
            {group.label}
          </button>
        ))}
      </div>
      <label className={styles.field}>
        Les
        <select
          value={filter.lessonId ?? ''}
          onChange={(e) => update({ lessonId: e.target.value || undefined })}
        >
          <option value="">Alle lessen</option>
          {lessonsWithWords.map((lesson) => (
            <option key={lesson.id} value={lesson.id}>
              {lesson.label} · {lesson.title}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
};
