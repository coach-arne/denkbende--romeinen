import { Stage } from '@/components/layout/Page';
import { ButtonLink } from '@/components/ui/Button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export const NotFoundPage = () => {
  useDocumentTitle('Niet gevonden');
  return (
    <Stage>
      <h1>Hier is niets te vinden</h1>
      <p>Deze pagina bestaat niet. Misschien is de link verouderd.</p>
      <ButtonLink to="/">Terug naar de kaart</ButtonLink>
    </Stage>
  );
};
