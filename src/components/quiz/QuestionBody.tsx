import type { Presentation } from '@/lib/presentation';
import type { Question } from '@/types/content';
import { CauseQuestion } from './CauseQuestion';
import { ClozeQuestion } from './ClozeQuestion';
import { FicheQuestion } from './FicheQuestion';
import { Group3Question } from './Group3Question';
import { MatchQuestion } from './MatchQuestion';
import { MultiChoice } from './MultiChoice';
import { MultipleChoice } from './MultipleChoice';
import { OrderQuestion } from './OrderQuestion';
import { PyramidQuestion } from './PyramidQuestion';
import { SortQuestion } from './SortQuestion';
import { SourceQuestion } from './SourceQuestion';
import type { AnswerOutcome } from './types';

type Props = { question: Question; presentation: Presentation; onAnswer: (outcome: AnswerOutcome) => void };

/** Kiest het antwoordscherm dat bij het vraagtype hoort. */
export const QuestionBody = ({ question, presentation, onAnswer }: Props) => {
  switch (question.type) {
    case 'mc':
    case 'tf':
      return presentation.type === 'choice' ? (
        <MultipleChoice
          options={presentation.options}
          roman={question.type === 'mc' && question.roman}
          onAnswer={onAnswer}
        />
      ) : null;
    case 'cause':
      return presentation.type === 'choice' || presentation.type === 'match' ? (
        <CauseQuestion question={question} presentation={presentation} onAnswer={onAnswer} />
      ) : null;
    case 'match':
      return presentation.type === 'match' ? (
        <MatchQuestion
          pairs={question.pairs}
          left={presentation.left}
          right={presentation.right}
          onAnswer={onAnswer}
        />
      ) : null;
    case 'order':
      return presentation.type === 'order' ? (
        <OrderQuestion question={question} pool={presentation.pool} onAnswer={onAnswer} />
      ) : null;
    case 'pyramid':
      return presentation.type === 'pyramid' ? (
        <PyramidQuestion question={question} pool={presentation.pool} onAnswer={onAnswer} />
      ) : null;
    case 'sort':
      return presentation.type === 'sort' ? (
        <SortQuestion question={question} pool={presentation.pool} onAnswer={onAnswer} />
      ) : null;
    case 'group3':
      return presentation.type === 'group3' ? (
        <Group3Question groups={presentation.groups} tiles={presentation.tiles} onAnswer={onAnswer} />
      ) : null;
    case 'source':
      return presentation.type === 'source' ? (
        <SourceQuestion question={question} options={presentation.options} onAnswer={onAnswer} />
      ) : null;
    case 'cloze':
      return presentation.type === 'cloze' ? (
        <ClozeQuestion question={question} bank={presentation.bank} onAnswer={onAnswer} />
      ) : null;
    case 'multi':
      return presentation.type === 'multi' ? (
        <MultiChoice question={question} options={presentation.options} onAnswer={onAnswer} />
      ) : null;
    case 'fiche':
      return presentation.type === 'fiche' ? (
        <FicheQuestion question={question} fields={presentation.fields} onAnswer={onAnswer} />
      ) : null;
  }
};
