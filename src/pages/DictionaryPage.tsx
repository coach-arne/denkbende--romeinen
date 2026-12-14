import { useAtom } from 'jotai';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Stage } from '@/components/layout/Page';
import { DictionaryFilters } from '@/components/dictionary/DictionaryFilters';
import { FlipCard } from '@/components/dictionary/FlipCard';
import styles from '@/components/dictionary/Dictionary.module.css';
import { Button, ButtonLink } from '@/components/ui/Button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { usePageReset } from '@/hooks/usePageReset';
import { filterDictionary, pageCount, paginate } from '@/lib/dictionary';
import { dictionaryFilterAtom, dictionaryPageAtom } from '@/state/dictionary';

/** Woordenboek met flipcards: tik een woord om de betekenis te zien. */
export const DictionaryPage = () => {
  const [filter] = useAtom(dictionaryFilterAtom);
  const [page, setPage] = useAtom(dictionaryPageAtom);
  const words = filterDictionary(filter);
  const pages = pageCount(words.length);
  const current = Math.min(page, pages - 1);
  useDocumentTitle('Woordenboek');
  usePageReset(`dictionary-${current}`);

  return (
    <Stage>
      <Breadcrumb label="Woordenboek" />
      <h2>Woordenboek</h2>
      <ButtonLink to="/woordenboek/oefenen">Oefen 10 woorden</ButtonLink>
      <DictionaryFilters />
      <p className={styles.count} aria-live="polite">
        {words.length} {words.length === 1 ? 'woord' : 'woorden'}
      </p>
      <ul className={styles.list}>
        {paginate(words, current).map((entry) => (
          <li key={entry.word}>
            <FlipCard entry={entry} />
          </li>
        ))}
      </ul>
      {pages > 1 && (
        <div className={styles.pager}>
          <Button variant="secondary" disabled={current === 0} onClick={() => setPage(current - 1)}>
            Vorige
          </Button>
          <span>
            Bladzijde {current + 1} van {pages}
          </span>
          <Button variant="secondary" disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>
            Volgende
          </Button>
        </div>
      )}
    </Stage>
  );
};
