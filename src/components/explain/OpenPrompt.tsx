import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { SpeakButton } from '@/components/ui/SpeakButton';
import { cx } from '@/lib/classNames';
import { keysFoundIn, splitByKeys } from '@/lib/text';
import type { OpenPrompt as OpenPromptData } from '@/types/content';
import styles from './OpenPrompt.module.css';

type Props = {
  prompt: OpenPromptData;
  /** `knew` is true bij "Ik wist het", false bij "Nog oefenen". */
  onDone: (knew: boolean) => void;
};

/** Open oefenvraag in drie stappen: zelf antwoorden, het modelantwoord bekijken, zelf nakijken. */
export const OpenPrompt = ({ prompt, onDone }: Props) => {
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState('');
  const [ticked, setTicked] = useState<string[]>([]);
  const found = keysFoundIn(typed, prompt.keys);
  const isChecked = (key: string) => found.includes(key) || ticked.includes(key);

  const toggle = (key: string) =>
    setTicked((current) => (current.includes(key) ? current.filter((k) => k !== key) : [...current, key]));

  return (
    <section className={styles.prompt}>
      <div className={styles.head}>
        <h2>{prompt.question}</h2>
        <SpeakButton text={prompt.question} />
      </div>

      {!revealed ? (
        <>
          <p className={styles.hint}>Zeg je antwoord hardop, of schrijf het hieronder op.</p>
          <label className={styles.label} htmlFor="open-answer">
            Mijn antwoord (mag leeg blijven)
          </label>
          <textarea
            id="open-answer"
            className={styles.textarea}
            rows={4}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
          />
          {found.length > 0 && (
            <p className={styles.found} aria-live="polite">
              {found.map((key) => (
                <mark key={key}>{key}</mark>
              ))}
            </p>
          )}
          <Button onClick={() => setRevealed(true)}>Ik heb het hardop gezegd (of opgeschreven)</Button>
        </>
      ) : (
        <>
          <div className={styles.model}>
            <strong>Zo kan het:</strong>
            <p>
              {splitByKeys(prompt.model, prompt.keys).map((part, i) =>
                part.isKey ? <b key={i}>{part.text}</b> : <span key={i}>{part.text}</span>,
              )}
            </p>
            <SpeakButton text={prompt.model} />
          </div>
          {prompt.keys.length > 0 && (
            <fieldset className={styles.checklist}>
              <legend>Zat dit in jouw antwoord?</legend>
              {prompt.keys.map((key) => (
                <label key={key} className={cx(isChecked(key) && styles.checked)}>
                  <input type="checkbox" checked={isChecked(key)} onChange={() => toggle(key)} />
                  {key}
                </label>
              ))}
            </fieldset>
          )}
          <div className={styles.buttons}>
            <Button onClick={() => onDone(true)}>Ik wist het</Button>
            <Button variant="secondary" onClick={() => onDone(false)}>
              Nog oefenen
            </Button>
          </div>
        </>
      )}
    </section>
  );
};
