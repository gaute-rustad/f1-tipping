import type { Player, PlayerId } from '../types';

export const PLAYERS: Player[] = [
  {
    id: 'gaute',
    name: 'Gaute',
    code: 'GAU',
    color: '#E10600',
    tagline: 'Official PDF Sheet',
    isRealSheet: true,
  },
  {
    id: 'magnus',
    name: 'Magnus',
    code: 'MAG',
    color: '#27F4D2',
    tagline: 'Data-driven strategist',
  },
  {
    id: 'gudmund',
    name: 'Gudmund',
    code: 'GUD',
    color: '#FF8000',
    tagline: 'Bold hot-take specialist',
  },
  {
    id: 'kristian',
    name: 'Kristian',
    code: 'KRI',
    color: '#3671C6',
    tagline: 'Conservative podium hunter',
  },
  {
    id: 'henrik',
    name: 'Henrik',
    code: 'HEN',
    color: '#229971',
    tagline: 'Midfield chaos enjoyer',
  },
  {
    id: 'ingrid',
    name: 'Ingrid',
    code: 'ING',
    color: '#B388FF',
    tagline: 'Dark-horse champion picker',
  },
];

export const PLAYER_MAP: Record<PlayerId, Player> = PLAYERS.reduce(
  (acc, p) => {
    acc[p.id] = p;
    return acc;
  },
  {} as Record<PlayerId, Player>
);

/**
 * Returns an authentic F1 team color accent for a given driver or constructor string.
 */
export function getEntityTeamColor(label: string): string | null {
  const s = label.toUpperCase();
  if (s.includes('MERCEDES') || s.includes('RUSSELL') || s.includes('RUSSEL') || s.includes('ANTONELLI')) {
    return '#27F4D2';
  }
  if (s.includes('MCLAREN') || s.includes('NORRIS') || s.includes('PIASTRI')) {
    return '#FF8000';
  }
  if (s.includes('RED BULL') || s.includes('VERSTAPPEN') || s.includes('PEREZ') || s.includes('HADJAR') && s.includes('RED')) {
    return '#3671C6';
  }
  if (s.includes('FERRARI') || s.includes('LECLERC') || s.includes('HAMILTON') || s.includes('SAINZ')) {
    return '#E8002D';
  }
  if (s.includes('ASTON MARTIN') || s.includes('ALONSO') || s.includes('STROLL')) {
    return '#229971';
  }
  if (s.includes('ALPINE') || s.includes('GASLY') || s.includes('OCON') || s.includes('COLAPINTO') || s.includes('DOOHAN')) {
    return '#FF87BC';
  }
  if (s.includes('WILLIAMS') || s.includes('ALBON') || s.includes('SARGEANT')) {
    return '#64C4FF';
  }
  if (s.includes('RACING BULLS') || s.includes('LAWSON') || s.includes('TSUNODA') || s.includes('HADJAR') || s.includes('LINDBLAD') || s.includes('RICCIARDO')) {
    return '#6692FF';
  }
  if (s.includes('HAAS') || s.includes('BEARMAN') || s.includes('MAGNUSSEN')) {
    return '#B6BABD';
  }
  if (s.includes('AUDI') || s.includes('SAUBER') || s.includes('HULKENBERG') || s.includes('BORTOLETO') || s.includes('ZHOU')) {
    return '#52E252';
  }
  if (s.includes('CADILLAC') || s.includes('BOTTAS')) {
    return '#D4AF37';
  }
  return null;
}
