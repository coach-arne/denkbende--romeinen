import { PullusArt } from './PullusArt';

export const Pullus = ({ className, label = 'Pullus de kip' }: { className?: string; label?: string }) => (
  <svg className={className} viewBox="0 0 120 120" role="img" aria-label={label}>
    <PullusArt />
  </svg>
);
