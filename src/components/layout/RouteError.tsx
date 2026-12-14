import { ButtonLink } from '@/components/ui/Button';
import { Stage } from './Page';

/** Vangnet: toont een vriendelijke melding als een scherm een onverwachte fout gooit. */
export const RouteError = () => (
  <Stage>
    <h1>Oei, er ging iets mis</h1>
    <p>Probeer de pagina te vernieuwen, of ga terug naar de kaart. Je sterren en munten blijven bewaard.</p>
    <ButtonLink to="/" reloadDocument>
      Terug naar de kaart
    </ButtonLink>
  </Stage>
);
