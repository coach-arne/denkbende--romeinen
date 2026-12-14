import { useState } from 'react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Stage } from '@/components/layout/Page';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { usePageReset } from '@/hooks/usePageReset';
import { explainNumeral, MAX_ROMAN, parseYear, toRoman } from '@/lib/roman';
import { spellOut } from '@/lib/text';
import styles from './YearPage.module.css';

/** "Jouw jaar in Romeinse cijfers": typ een jaartal en zie hoe het er in Romeinse cijfers uitziet. */
export const YearPage = () => {
  const [text, setText] = useState(String(new Date().getFullYear()));
  const year = parseYear(text);
  useDocumentTitle('Jouw jaar in Romeinse cijfers');
  usePageReset('year');

  return (
    <Stage>
      <Breadcrumb label="Jouw jaar in Romeinse cijfers" />
      <h2>Jouw jaar in Romeinse cijfers</h2>
      <label className={styles.field} htmlFor="year-input">
        Typ een jaartal (1 tot {MAX_ROMAN})
      </label>
      <input
        id="year-input"
        className={styles.input}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={text}
        onChange={(e) => setText(e.target.value.replace(/\D/g, '').slice(0, 4))}
      />
      {year ? (
        <section className={styles.result} aria-live="polite">
          <p className={styles.roman}>{toRoman(year)}</p>
          <SpeakButton text={`Het jaar ${year} is ${spellOut(toRoman(year))}`} />
          <p>{explainNumeral(year)}</p>
        </section>
      ) : (
        <p aria-live="polite">Typ een getal tussen 1 en {MAX_ROMAN}.</p>
      )}
    </Stage>
  );
};
