import { SpeakerIcon } from '@/components/icons/Icons';
import { canSpeak, speak } from '@/lib/speech';
import styles from './SpeakButton.module.css';

/** "Lees voor"-knop; verdwijnt als het toestel geen spraak ondersteunt. */
export const SpeakButton = ({ text }: { text: string }) =>
  canSpeak ? (
    <button type="button" className={styles.spk} onClick={() => speak(text)}>
      <SpeakerIcon />
      <span>Lees voor</span>
    </button>
  ) : null;
