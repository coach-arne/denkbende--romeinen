import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Stage } from '@/components/layout/Page';
import { OpenPrompt } from '@/components/explain/OpenPrompt';
import { Button, ButtonLink } from '@/components/ui/Button';
import { findLesson } from '@/data/exams';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { usePageReset } from '@/hooks/usePageReset';
import type { Lesson, OpenPrompt as OpenPromptData } from '@/types/content';
import { NotFoundPage } from './NotFoundPage';

/** "Kan ik het uitleggen?": de open vragen van een les, zonder score. */
const ExplainView = ({ lesson, prompts }: { lesson: Lesson; prompts: OpenPromptData[] }) => {
  const [round, setRound] = useState(prompts);
  const [index, setIndex] = useState(0);
  const [again, setAgain] = useState<OpenPromptData[]>([]);
  const [knownCount, setKnownCount] = useState(0);
  const prompt = round[index];
  useDocumentTitle('Kan ik het uitleggen?');
  usePageReset(`explain-${round.length}-${index}`);

  const finish = (knew: boolean) => {
    if (knew) setKnownCount((n) => n + 1);
    else if (prompt) setAgain((list) => [...list, prompt]);
    setIndex((i) => i + 1);
  };

  const restart = (next: OpenPromptData[]) => {
    setRound(next);
    setIndex(0);
    setAgain([]);
    setKnownCount(0);
  };

  return (
    <Stage>
      <Breadcrumb label={`${lesson.label} · Kan ik het uitleggen?`} />
      {prompt ? (
        <>
          <p aria-live="polite">
            Vraag {index + 1} van {round.length}
          </p>
          <OpenPrompt key={`${round.length}-${index}`} prompt={prompt} onDone={finish} />
        </>
      ) : (
        <section>
          <h2>Goed gedaan!</h2>
          <p>
            Je wist {knownCount} van de {round.length} antwoorden al.
          </p>
          {again.length > 0 && (
            <Button onClick={() => restart(again)}>Oefen de laatste ({again.length}) nog eens</Button>
          )}
          <Button variant="secondary" onClick={() => restart(prompts)}>
            Alles opnieuw
          </Button>
          <ButtonLink to={`/les/${lesson.id}`} variant="ghost">
            Terug naar de kaartjes
          </ButtonLink>
        </section>
      )}
    </Stage>
  );
};

export const ExplainPage = () => {
  const { id = '' } = useParams();
  const lesson = findLesson(id);
  if (!lesson?.open?.length) return <NotFoundPage />;
  return <ExplainView key={lesson.id} lesson={lesson} prompts={lesson.open} />;
};
