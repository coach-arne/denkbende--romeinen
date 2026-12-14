import type { ReactElement } from 'react';
import type { LessonIconName } from '@/types/content';

/** Binnenwerk van de lesiconen (viewBox 0 0 64 64). Gegenereerd uit de oorspronkelijke tekeningen. */
export const lessonIconArt: Record<LessonIconName, ReactElement> = {
  acro: (
    <>
      <path d="M2 58C10 42 20 36 32 36s22 6 30 22z" fill="#a8b56e" />
      <path d="M32 36c12 0 22 6 30 22H40c-2-12-4-18-8-22z" fill="#8c9a57" />
      <path d="M14 22 32 12l18 10z" fill="#f4ece0" />
      <path d="M32 12l18 10H32z" fill="#d9ccba" />
      <rect x="14" y="22" width="36" height="3" fill="#e6dac8" />
      <g fill="#f6efe4">
        <rect x="16" y="25" width="3" height="10" />
        <rect x="23" y="25" width="3" height="10" />
        <rect x="30" y="25" width="3" height="10" />
        <rect x="37" y="25" width="3" height="10" />
        <rect x="44" y="25" width="3" height="10" />
      </g>
      <rect x="12" y="35" width="40" height="3" fill="#d3c4b0" />
    </>
  ),
  amph: (
    <>
      <ellipse cx="32" cy="60" rx="12" ry="2.5" fill="#000" opacity=".12" />
      <path
        d="M27 14c-8 0-11 8-8 13M37 14c8 0 11 8 8 13"
        stroke="#a9521f"
        strokeWidth="3.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M26 7h12v4h-2v5c9 3 14 12 14 22 0 9-6 16-12 19l1 3H25l1-3c-6-3-12-10-12-19 0-10 5-19 14-22v-5h-2z"
        fill="#c8682f"
      />
      <path d="M33 11h3v5c9 3 14 12 14 22 0 9-6 16-12 19l1 3h-6z" fill="#a9521f" />
      <path d="M15 33h34c.6 3 .8 6 .6 9H14.4c-.2-3 0-6 .6-9z" fill="#2a1f1a" />
      <g fill="#e08a4a">
        <circle cx="20" cy="37.5" r="1.6" />
        <circle cx="26" cy="37.5" r="1.6" />
        <circle cx="32" cy="37.5" r="1.6" />
        <circle cx="38" cy="37.5" r="1.6" />
        <circle cx="44" cy="37.5" r="1.6" />
      </g>
    </>
  ),
  mask: (
    <>
      <path d="M12 14 4 10l2 9z" fill="#c62f2a" />
      <path d="M52 14l8-4-2 9z" fill="#c62f2a" />
      <path d="M12 12C24 8 40 8 52 12C54 32 48 50 32 56C16 50 10 32 12 12Z" fill="#f4ece0" />
      <path d="M32 9C40 9 46 10 52 12C54 32 48 50 32 56Z" fill="#ddd0bf" />
      <ellipse cx="24" cy="26" rx="5" ry="3.5" fill="#2a1f1a" />
      <ellipse cx="40" cy="26" rx="5" ry="3.5" fill="#2a1f1a" />
      <path
        d="M20 19c3-2 6-2 8 0M36 19c2-2 5-2 8 0"
        stroke="#2a1f1a"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M21 37c6 8 16 8 22 0-6 3-16 3-22 0z" fill="#2a1f1a" />
    </>
  ),
  bolt: (
    <>
      <path d="M2 58 28 22 38 34 45 27 62 58z" fill="#8f9aa3" />
      <path d="M28 22 38 34 45 27 62 58H38z" fill="#76828c" />
      <path d="M28 22l-7 10 4-2 3 3 3-3 3 2z" fill="#fff" />
      <g fill="#e9eef2">
        <circle cx="16" cy="16" r="6" />
        <circle cx="24" cy="12" r="7" />
        <circle cx="32" cy="15" r="5" />
        <rect x="10" y="15" width="26" height="6" rx="3" />
      </g>
      <path d="M46 4 38 20h6l-5 14 14-19h-7l5-11z" fill="#f2b33d" />
    </>
  ),
  house: (
    <>
      <ellipse cx="32" cy="58" rx="26" ry="3.5" fill="#000" opacity=".12" />
      <path d="M11 28h42v29H11z" fill="#f3d9a4" />
      <path d="M38 28h15v29H38z" fill="#dfbd83" />
      <path d="M5 31 32 12l27 19z" fill="#c4502f" />
      <path d="M32 12l27 19H32z" fill="#a23e24" />
      <path d="M15 34h4v23h-4zM45 34h4v23h-4z" fill="#fff8ea" />
      <path d="M27 57V45a5 5 0 0 1 10 0v12z" fill="#5a3a2a" />
    </>
  ),
  arch: (
    <>
      <ellipse cx="32" cy="59" rx="28" ry="3" fill="#000" opacity=".12" />
      <path d="M3 17h58v4H3z" fill="#4f9fd0" />
      <path d="M3 21h58v7H3z" fill="#c99f66" />
      <path
        d="M4 28H60V58H55V38A6 6 0 0 0 43 38V58H38V38A6 6 0 0 0 26 38V58H21V38A6 6 0 0 0 9 38V58H4Z"
        fill="#e7c48e"
      />
      <path d="M4 33h56M4 46h5M21 46h5M38 46h5M55 46h5" stroke="#c99f66" strokeWidth="1.5" />
    </>
  ),
  helmet: (
    <>
      <ellipse cx="32" cy="59" rx="22" ry="3" fill="#000" opacity=".12" />
      <path d="M18 18c0-13 28-13 28 0z" fill="#c62f2a" />
      <path
        d="M23 16v-6M28 15v-8M33 15v-8M38 15v-8M42 16v-5"
        stroke="#9e221e"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="30" y="16" width="4" height="5" fill="#d7a63b" />
      <path d="M12 41a20 20 0 0 1 40 0z" fill="#bcc5cc" />
      <path d="M32 21a20 20 0 0 1 20 20H32z" fill="#97a3ac" />
      <rect x="9" y="40" width="46" height="5" rx="2" fill="#d7a63b" />
      <path d="M17 45h10v12l-5 3-5-4z" fill="#bcc5cc" />
      <path d="M45 45h10l-2 9h-8z" fill="#97a3ac" />
    </>
  ),
  volcano: (
    <>
      <g fill="#b8afa6">
        <circle cx="27" cy="15" r="6" />
        <circle cx="35" cy="10" r="7" />
        <circle cx="44" cy="14" r="5" />
      </g>
      <path d="M3 58 24 24h16l21 34z" fill="#8a5a3c" />
      <path d="M33 24h7l21 34H40z" fill="#6c442f" />
      <path d="M24 24h16l-3 5-3-2-2 9-2-7-3 3z" fill="#f2702a" />
      <path d="M29 34l-3 9h2l-4 9" stroke="#f2702a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M6 58h52" stroke="#000" strokeOpacity=".12" strokeWidth="3" />
    </>
  ),
  temple: (
    <>
      <path d="M6 23 32 9l26 14z" fill="#f4ece0" />
      <path d="M32 9l26 14H32z" fill="#d9ccba" />
      <rect x="7" y="23" width="50" height="5" fill="#e6dac8" />
      <g fill="#f6efe4">
        <rect x="11" y="28" width="6" height="23" />
        <rect x="23" y="28" width="6" height="23" />
        <rect x="35" y="28" width="6" height="23" />
        <rect x="47" y="28" width="6" height="23" />
      </g>
      <g fill="#d9ccba">
        <rect x="15" y="28" width="2" height="23" />
        <rect x="27" y="28" width="2" height="23" />
        <rect x="39" y="28" width="2" height="23" />
        <rect x="51" y="28" width="2" height="23" />
      </g>
      <rect x="6" y="51" width="52" height="4" fill="#d3c4b0" />
      <rect x="3" y="55" width="58" height="4" fill="#c2b29c" />
    </>
  ),
  tab: (
    <>
      <ellipse cx="32" cy="58" rx="24" ry="3" fill="#000" opacity=".12" />
      <rect x="7" y="11" width="50" height="42" rx="6" fill="#a8743f" />
      <rect x="12" y="16" width="40" height="32" rx="3" fill="#3d2b1f" />
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fontFamily="Cinzel,Georgia,serif"
        fontWeight="700"
        fontSize="17"
        fill="#f2b33d"
      >
        XII
      </text>
    </>
  ),
  laurel: (
    <>
      <ellipse cx="26.8" cy="53.3" rx="7" ry="3.3" fill="#3f7d3a" transform="rotate(220 26.8 53.3)" />
      <ellipse cx="37.2" cy="53.3" rx="7" ry="3.3" fill="#3f7d3a" transform="rotate(-220 37.2 53.3)" />
      <ellipse cx="20.2" cy="50.2" rx="7" ry="3.3" fill="#5f9f4a" transform="rotate(241 20.2 50.2)" />
      <ellipse cx="43.8" cy="50.2" rx="7" ry="3.3" fill="#5f9f4a" transform="rotate(-241 43.8 50.2)" />
      <ellipse cx="15.2" cy="44.9" rx="7" ry="3.3" fill="#3f7d3a" transform="rotate(262 15.2 44.9)" />
      <ellipse cx="48.8" cy="44.9" rx="7" ry="3.3" fill="#3f7d3a" transform="rotate(-262 48.8 44.9)" />
      <ellipse cx="12.4" cy="38.2" rx="7" ry="3.3" fill="#5f9f4a" transform="rotate(283 12.4 38.2)" />
      <ellipse cx="51.6" cy="38.2" rx="7" ry="3.3" fill="#5f9f4a" transform="rotate(-283 51.6 38.2)" />
      <ellipse cx="12.2" cy="30.9" rx="7" ry="3.3" fill="#3f7d3a" transform="rotate(304 12.2 30.9)" />
      <ellipse cx="51.8" cy="30.9" rx="7" ry="3.3" fill="#3f7d3a" transform="rotate(-304 51.8 30.9)" />
      <ellipse cx="14.7" cy="24.0" rx="7" ry="3.3" fill="#5f9f4a" transform="rotate(325 14.7 24.0)" />
      <ellipse cx="49.3" cy="24.0" rx="7" ry="3.3" fill="#5f9f4a" transform="rotate(-325 49.3 24.0)" />
      <ellipse cx="19.4" cy="18.5" rx="7" ry="3.3" fill="#3f7d3a" transform="rotate(346 19.4 18.5)" />
      <ellipse cx="44.6" cy="18.5" rx="7" ry="3.3" fill="#3f7d3a" transform="rotate(-346 44.6 18.5)" />
      <path d="M28 53l-6 9 6-2 2 4 2-9zM36 53l6 9-6-2-2 4-2-9z" fill="#f2b33d" />
      <circle cx="32" cy="53" r="3" fill="#f2b33d" />
    </>
  ),
};
