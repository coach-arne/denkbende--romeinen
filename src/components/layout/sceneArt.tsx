import { PullusArt } from '@/components/icons/PullusArt';
import styles from './Hero.module.css';

/** Binnenwerk van het landschap in de hero (viewBox 0 0 800 300). */
export const SceneArt = () => (
  <>
    <defs>
      <linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={{ stopColor: 'var(--sky1)' }} />
        <stop offset="1" style={{ stopColor: 'var(--sky2)' }} />
      </linearGradient>
      <pattern id="scene-arcs" width="50" height="72" patternUnits="userSpaceOnUse" x="0" y="162">
        <path d="M0 0H50V72H43V36A18 18 0 0 0 7 36V72H0Z" style={{ fill: 'var(--stone)' }} />
        <path d="M43 30V72H50V0H46V30Z" style={{ fill: 'var(--stone2)' }} />
      </pattern>
    </defs>
    <rect width="800" height="300" fill="url(#scene-sky)" />
    <circle cx="720" cy="70" r="30" style={{ fill: 'var(--sun)' }} />
    <path d="M140 150Q200 104 255 100Q315 104 360 150Z" style={{ fill: 'var(--hill)' }} />
    <path d="M255 100Q315 104 360 150H262Z" style={{ fill: 'var(--hill2)' }} />
    <path d="M210 86 255 66 300 86Z" style={{ fill: 'var(--marble)' }} />
    <path d="M255 66 300 86H255Z" style={{ fill: 'var(--marble2)' }} />
    <rect x="210" y="86" width="90" height="5" style={{ fill: 'var(--marble2)' }} />
    <g style={{ fill: 'var(--marble)' }}>
      <rect x="214" y="91" width="6" height="14" />
      <rect x="228" y="91" width="6" height="14" />
      <rect x="242" y="91" width="6" height="14" />
      <rect x="256" y="91" width="6" height="14" />
      <rect x="270" y="91" width="6" height="14" />
      <rect x="284" y="91" width="6" height="14" />
    </g>
    <rect x="206" y="105" width="98" height="5" style={{ fill: 'var(--marble2)' }} />
    <text x="255" y="56" textAnchor="middle">
      Akropolis
    </text>
    <g transform="translate(-60 0)">
      <g style={{ fill: 'var(--smoke)' }} opacity=".9">
        <circle cx="612" cy="98" r="14" />
        <circle cx="628" cy="84" r="18" />
        <circle cx="650" cy="76" r="14" />
        <circle cx="668" cy="82" r="11" />
      </g>
      <path d="M440 232L586 112Q612 100 638 112L800 232Z" style={{ fill: 'var(--far)' }} />
      <path d="M612 105Q628 104 638 112L800 232H690Z" fill="#000" opacity=".1" />
      <path d="M598 108Q612 102 626 108L620 122 612 114 604 124Z" fill="#e8662a" />
      <text x="578" y="128" textAnchor="end">
        Vesuvius
      </text>
    </g>
    <path d="M0 222C120 186 230 200 330 210S600 196 800 214V300H0Z" style={{ fill: 'var(--hill)' }} />
    <rect x="0" y="144" width="800" height="5" style={{ fill: 'var(--stone)' }} />
    <rect x="0" y="149" width="800" height="13" style={{ fill: 'var(--stone2)' }} />
    <rect x="0" y="162" width="800" height="72" fill="url(#scene-arcs)" />
    <text className={styles.halo} x="476" y="186">
      aquaduct
    </text>
    <g style={{ fill: 'var(--tree)' }}>
      <ellipse cx="70" cy="214" rx="11" ry="40" />
      <ellipse cx="98" cy="222" rx="8" ry="30" />
      <ellipse cx="200" cy="222" rx="8" ry="28" />
      <ellipse cx="584" cy="224" rx="7" ry="26" />
      <ellipse cx="742" cy="214" rx="11" ry="40" />
    </g>
    <path d="M0 236C220 224 580 224 800 238V300H0Z" style={{ fill: 'var(--ground)' }} />
    <path d="M352 300L388 232H414L470 300Z" style={{ fill: 'var(--road)' }} />
    <path
      d="M366 286h24M394 286h28M374 268h20M398 268h22M382 252h16M402 252h14"
      stroke="#000"
      strokeOpacity=".14"
      strokeWidth="2"
    />
    <svg x="342" y="172" width="122" height="122" viewBox="0 0 120 120">
      <PullusArt />
    </svg>
  </>
);
