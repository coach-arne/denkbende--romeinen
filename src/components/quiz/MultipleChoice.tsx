import type { ChoiceOption } from '@/lib/presentation';
import { ChoiceButtons } from './ChoiceButtons';
import type { AnswerOutcome } from './types';

type Props = {
  options: ChoiceOption[];
  /** Toon de antwoorden in Romeinse letters. */
  roman?: boolean;
  onAnswer: (outcome: AnswerOutcome) => void;
};

/** Meerkeuze en waar/niet waar (ook oorzaak-en-gevolg met één paar). */
export const MultipleChoice = ({ options, roman, onAnswer }: Props) => (
  <ChoiceButtons options={options} roman={roman} onChoose={(option) => onAnswer({ ok: option.correct })} />
);
