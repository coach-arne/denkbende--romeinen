import { useSetAtom } from 'jotai';
import { useState } from 'react';
import { resetProgressAtom } from '@/state/progress';
import styles from './Footer.module.css';
import { Band, Wrap } from './Page';

export const Footer = () => {
  const resetProgress = useSetAtom(resetProgressAtom);
  const [state, setState] = useState<'idle' | 'confirm' | 'done'>('idle');

  const handleReset = () => {
    if (state === 'confirm') {
      resetProgress();
      setState('done');
    } else {
      setState('confirm');
    }
  };

  const label =
    state === 'confirm' ? 'Zeker? Tik nog eens' : state === 'done' ? 'Voortgang gewist' : 'Voortgang wissen';

  return (
    <Band as="footer" className={styles.foot}>
      <Wrap as="details">
        <summary>Voor ouders</summary>
        <p>
          Deze oefenapp volgt de toetswijzer Wereld (blz. 70 en 71): lessen 3, 7, 10 en 12 over de oude
          Grieken en lessen 15 tot en met 29 over de Romeinen, inclusief de leertips uit de kolom 'Tip om te
          leren'. De kaartjes vatten de leerdoelen samen in eenvoudige taal. Het werkboek (blz. 7 tot 61)
          blijft de basis: vergelijk bij twijfel met wat in de klas gezien is, zeker voor de kaartopdrachten.
        </p>
        <p>
          Een lesquiz kiest telkens 10 vragen uit een grotere reeks; de grote toetsen kiezen telkens andere
          vragen. Voorlezen gebruikt de Nederlandse stem van het toestel. Sterren en munten worden alleen in
          deze browser bewaard.
        </p>
        <button type="button" className={styles.reset} onClick={handleReset}>
          {label}
        </button>
      </Wrap>
    </Band>
  );
};
