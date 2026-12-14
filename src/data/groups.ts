import type { RightsGroup } from '@/types/content';

export const GROUPS_GREEK: RightsGroup[] = [
  {
    name: 'Man (burger)',
    free: true,
    vote: true,
    may: 'stemmen in de volksvergadering, land bezitten',
    must: 'in het leger vechten, belasting betalen',
  },
  {
    name: 'Vrouw',
    free: true,
    vote: false,
    may: 'naar feesten voor de goden gaan',
    must: 'thuis zorgen voor het huishouden en de kinderen',
  },
  {
    name: 'Vreemdeling',
    free: true,
    vote: false,
    may: 'in de stad wonen en handel drijven',
    must: 'extra belasting betalen, mee in het leger',
  },
  {
    name: 'Slaafgemaakte',
    free: false,
    vote: false,
    may: 'bijna niets zelf beslissen',
    must: 'werken voor de eigenaar, zonder loon',
  },
];

export const GROUPS_ROMAN: RightsGroup[] = [
  {
    name: 'Romeinse burger (man)',
    free: true,
    vote: true,
    may: 'stemmen, eigen land en spullen hebben, naar de rechtbank stappen',
    must: 'in het leger dienen, belasting betalen',
  },
  {
    name: 'Vrouw (burger)',
    free: true,
    vote: false,
    may: 'eigen spullen hebben, naar de badhuizen en feesten gaan',
    must: 'zorgen voor het huishouden en de kinderen',
  },
  {
    name: 'Vreemdeling',
    free: true,
    vote: false,
    may: 'werken en handel drijven',
    must: 'belasting betalen',
  },
  {
    name: 'Slaafgemaakte',
    free: false,
    vote: false,
    may: 'bijna niets zelf beslissen',
    must: 'werken voor de eigenaar, zonder loon',
  },
];
