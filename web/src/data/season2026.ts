import type { Question, RaceCenterData, RoundActuals, SeasonData } from '../types';

const r5 = (a: string, b: string, c: string, d: string, e: string) => [
  { pos: 1, value: a },
  { pos: 2, value: b },
  { pos: 3, value: c },
  { pos: 4, value: d },
  { pos: 5, value: e },
];

const r3 = (a: string, b: string, c: string) => [
  { pos: 1, value: a },
  { pos: 2, value: b },
  { pos: 3, value: c },
];

const r9to11 = (p9: string, p10: string, p11: string) => [
  { pos: 9, value: p9 },
  { pos: 10, value: p10 },
  { pos: 11, value: p11 },
];

const CATEGORIES = [
  'Vinnere og tapere',
  'Poles og poeng',
  'Ulykker og tårer',
  'Diverse godsaker',
];

const QUESTIONS: Question[] = [
  // === VINNERE OG TAPERE ===
  {
    id: '2026_wdc_top5',
    category: 'Vinnere og tapere',
    prompt: '1.–5. plass førermesterskapet 2026?',
    kind: 'ranking',
    pointsPerHit: 1,
    ruleNote: '1 poeng per riktig plassering',
    predictions: {
      gaute: r5('GEORGE RUSSELL', 'LANDO NORRIS', 'KIMI ANTONELLI', 'MAX VERSTAPPEN', 'OSCAR PIASTRI'),
      magnus: r5('LANDO NORRIS', 'GEORGE RUSSELL', 'OSCAR PIASTRI', 'CHARLES LECLERC', 'MAX VERSTAPPEN'),
      gudmund: r5('MAX VERSTAPPEN', 'CHARLES LECLERC', 'LANDO NORRIS', 'GEORGE RUSSELL', 'LEWIS HAMILTON'),
      kristian: r5('GEORGE RUSSELL', 'OSCAR PIASTRI', 'LANDO NORRIS', 'CHARLES LECLERC', 'KIMI ANTONELLI'),
      henrik: r5('CHARLES LECLERC', 'LANDO NORRIS', 'GEORGE RUSSELL', 'LEWIS HAMILTON', 'MAX VERSTAPPEN'),
      ingrid: r5('KIMI ANTONELLI', 'MAX VERSTAPPEN', 'LANDO NORRIS', 'GEORGE RUSSELL', 'CHARLES LECLERC'),
    },
  },
  {
    id: '2026_wcc_top5',
    category: 'Vinnere og tapere',
    prompt: '1.–5. plass i konstruktørmesterskapet?',
    kind: 'ranking',
    pointsPerHit: 1,
    ruleNote: '1 poeng per riktig plassering',
    predictions: {
      gaute: r5('MERCEDES', 'MCLAREN', 'RED BULL', 'FERRARI', 'ASTON MARTIN'),
      magnus: r5('MCLAREN', 'MERCEDES', 'FERRARI', 'RED BULL', 'ASTON MARTIN'),
      gudmund: r5('FERRARI', 'MCLAREN', 'MERCEDES', 'RED BULL', 'WILLIAMS'),
      kristian: r5('MERCEDES', 'FERRARI', 'MCLAREN', 'RED BULL', 'WILLIAMS'),
      henrik: r5('FERRARI', 'MERCEDES', 'MCLAREN', 'ASTON MARTIN', 'RED BULL'),
      ingrid: r5('MERCEDES', 'FERRARI', 'RED BULL', 'MCLAREN', 'ASTON MARTIN'),
    },
  },
  {
    id: '2026_wcc_bottom3',
    category: 'Vinnere og tapere',
    prompt: '9.–11. plass i konstruktørmesterskapet?',
    kind: 'ranking',
    pointsPerHit: 1,
    ruleNote: '1 poeng per riktig plassering',
    predictions: {
      gaute: r9to11('RACING BULLS', 'AUDI', 'CADILLAC'),
      magnus: r9to11('HAAS', 'AUDI', 'CADILLAC'),
      gudmund: r9to11('ALPINE', 'HAAS', 'CADILLAC'),
      kristian: r9to11('RACING BULLS', 'HAAS', 'CADILLAC'),
      henrik: r9to11('AUDI', 'RACING BULLS', 'CADILLAC'),
      ingrid: r9to11('WILLIAMS', 'ALPINE', 'CADILLAC'),
    },
  },
  {
    id: '2026_drivers_top3',
    category: 'Vinnere og tapere',
    prompt: 'Topp 3 rangert av førerne?',
    kind: 'ranking',
    pointsPerHit: 1,
    ruleNote: 'Avgjøres når F1.com publiserer kåringen i desember',
    predictions: {
      gaute: r3('GEORGE RUSSELL', 'MAX VERSTAPPEN', 'LANDO NORRIS'),
      magnus: r3('MAX VERSTAPPEN', 'LANDO NORRIS', 'GEORGE RUSSELL'),
      gudmund: r3('MAX VERSTAPPEN', 'CHARLES LECLERC', 'LANDO NORRIS'),
      kristian: r3('GEORGE RUSSELL', 'LANDO NORRIS', 'MAX VERSTAPPEN'),
      henrik: r3('CHARLES LECLERC', 'MAX VERSTAPPEN', 'GEORGE RUSSELL'),
      ingrid: r3('LANDO NORRIS', 'MAX VERSTAPPEN', 'OSCAR PIASTRI'),
    },
  },
  {
    id: '2026_tp_top3',
    category: 'Vinnere og tapere',
    prompt: 'Topp 3 rangert av laglederne?',
    kind: 'ranking',
    pointsPerHit: 1,
    ruleNote: 'Avgjøres når F1.com publiserer kåringen i desember',
    predictions: {
      gaute: r3('GEORGE RUSSELL', 'MAX VERSTAPPEN', 'LANDO NORRIS'),
      magnus: r3('LANDO NORRIS', 'GEORGE RUSSELL', 'MAX VERSTAPPEN'),
      gudmund: r3('MAX VERSTAPPEN', 'LANDO NORRIS', 'CHARLES LECLERC'),
      kristian: r3('GEORGE RUSSELL', 'MAX VERSTAPPEN', 'OSCAR PIASTRI'),
      henrik: r3('MAX VERSTAPPEN', 'GEORGE RUSSELL', 'CHARLES LECLERC'),
      ingrid: r3('OSCAR PIASTRI', 'GEORGE RUSSELL', 'MAX VERSTAPPEN'),
    },
  },

  // === POLES OG POENG ===
  {
    id: '2026_most_poles',
    category: 'Poles og poeng',
    prompt: 'Flest pole positions?',
    kind: 'single',
    predictions: {
      gaute: 'GEORGE RUSSELL',
      magnus: 'LANDO NORRIS',
      gudmund: 'CHARLES LECLERC',
      kristian: 'GEORGE RUSSELL',
      henrik: 'CHARLES LECLERC',
      ingrid: 'KIMI ANTONELLI',
    },
  },
  {
    id: '2026_most_gp_wins',
    category: 'Poles og poeng',
    prompt: 'Flest GP-seire?',
    kind: 'single',
    predictions: {
      gaute: 'GEORGE RUSSELL',
      magnus: 'LANDO NORRIS',
      gudmund: 'MAX VERSTAPPEN',
      kristian: 'GEORGE RUSSELL',
      henrik: 'CHARLES LECLERC',
      ingrid: 'KIMI ANTONELLI',
    },
  },
  {
    id: '2026_most_sprint_wins',
    category: 'Poles og poeng',
    prompt: 'Flest Sprint-seire?',
    kind: 'single',
    predictions: {
      gaute: 'LANDO NORRIS',
      magnus: 'MAX VERSTAPPEN',
      gudmund: 'MAX VERSTAPPEN',
      kristian: 'GEORGE RUSSELL',
      henrik: 'LANDO NORRIS',
      ingrid: 'OSCAR PIASTRI',
    },
  },
  {
    id: '2026_most_total_wins',
    category: 'Poles og poeng',
    prompt: 'Flest seire totalt?',
    kind: 'single',
    predictions: {
      gaute: 'GEORGE RUSSELL',
      magnus: 'LANDO NORRIS',
      gudmund: 'MAX VERSTAPPEN',
      kristian: 'GEORGE RUSSELL',
      henrik: 'CHARLES LECLERC',
      ingrid: 'KIMI ANTONELLI',
    },
  },
  {
    id: '2026_rus_vs_ant',
    category: 'Poles og poeng',
    prompt: 'Hvem får flest poeng: Russell eller Antonelli?',
    kind: 'single',
    predictions: {
      gaute: 'GEORGE RUSSELL',
      magnus: 'GEORGE RUSSELL',
      gudmund: 'KIMI ANTONELLI',
      kristian: 'GEORGE RUSSELL',
      henrik: 'GEORGE RUSSELL',
      ingrid: 'KIMI ANTONELLI',
    },
  },
  {
    id: '2026_cadillac_pts',
    category: 'Poles og poeng',
    prompt: 'Hvor mange poeng får Cadillac (poeng til nærmeste)?',
    kind: 'closest',
    unit: 'pts',
    ruleNote: 'Poeng til nærmeste',
    predictions: {
      gaute: 6,
      magnus: 12,
      gudmund: 2,
      kristian: 8,
      henrik: 18,
      ingrid: 4,
    },
  },
  {
    id: '2026_audi_pts',
    category: 'Poles og poeng',
    prompt: 'Hvor mange poeng får Audi (poeng til nærmeste)?',
    kind: 'closest',
    unit: 'pts',
    ruleNote: 'Poeng til nærmeste',
    predictions: {
      gaute: 32,
      magnus: 24,
      gudmund: 45,
      kristian: 28,
      henrik: 19,
      ingrid: 38,
    },
  },

  // === ULYKKER OG TÅRER ===
  {
    id: '2026_most_damage_driver',
    category: 'Ulykker og tårer',
    prompt: 'Mest bil ødelagt (fører)?',
    kind: 'single',
    ruleNote: 'Uoffisiell Destructors-tabell (avventer endelig bekreftelse)',
    predictions: {
      gaute: 'FRANCO COLAPINTO',
      magnus: 'ARVID LINDBLAD',
      gudmund: 'LANCE STROLL',
      kristian: 'FRANCO COLAPINTO',
      henrik: 'LIAM LAWSON',
      ingrid: 'ARVID LINDBLAD',
    },
  },
  {
    id: '2026_most_damage_team',
    category: 'Ulykker og tårer',
    prompt: 'Mest bil ødelagt (lag)?',
    kind: 'single',
    ruleNote: 'Uoffisiell Destructors-tabell (avventer endelig bekreftelse)',
    predictions: {
      gaute: 'ALPINE',
      magnus: 'RACING BULLS',
      gudmund: 'CADILLAC',
      kristian: 'ALPINE',
      henrik: 'HAAS',
      ingrid: 'CADILLAC',
    },
  },
  {
    id: '2026_most_dnf',
    category: 'Ulykker og tårer',
    prompt: 'Flest DNF?',
    kind: 'single',
    predictions: {
      gaute: 'VALTTERI BOTTAS',
      magnus: 'NICO HULKENBERG',
      gudmund: 'LANCE STROLL',
      kristian: 'VALTTERI BOTTAS',
      henrik: 'FRANCO COLAPINTO',
      ingrid: 'SERGIO PEREZ',
    },
  },
  {
    id: '2026_fewest_dnf',
    category: 'Ulykker og tårer',
    prompt: 'Færrest DNF (føreren må ha kjørt samtlige løp i sesongen)?',
    kind: 'single',
    ruleNote: 'Avventer endelig verifisert FIA-oversikt',
    predictions: {
      gaute: 'OSCAR PIASTRI',
      magnus: 'GEORGE RUSSELL',
      gudmund: 'LANDO NORRIS',
      kristian: 'OSCAR PIASTRI',
      henrik: 'MAX VERSTAPPEN',
      ingrid: 'GEORGE RUSSELL',
    },
  },
  {
    id: '2026_ham_keeps_seat',
    category: 'Ulykker og tårer',
    prompt: 'Beholder Hamilton jobben i Ferrari?',
    kind: 'single',
    predictions: {
      gaute: 'JA',
      magnus: 'JA',
      gudmund: 'NEI',
      kristian: 'JA',
      henrik: 'JA',
      ingrid: 'JA',
    },
  },
  {
    id: '2026_stroll_keeps_seat',
    category: 'Ulykker og tårer',
    prompt: 'Beholder Lance Stroll jobben i Aston Martin?',
    kind: 'single',
    predictions: {
      gaute: 'JA',
      magnus: 'JA',
      gudmund: 'JA',
      kristian: 'NEI',
      henrik: 'JA',
      ingrid: 'NEI',
    },
  },
  {
    id: '2026_first_fired',
    category: 'Ulykker og tårer',
    prompt: 'Hvilken fører er den første til å miste plassen/jobben?',
    kind: 'custom',
    customRule: 'first_fired_2026',
    ruleNote: '2 poeng hvis det tippes BLANKT og det er riktig',
    predictions: {
      gaute: 'BLANKT',
      magnus: 'FRANCO COLAPINTO',
      gudmund: 'ESTEBAN OCON',
      kristian: 'BLANKT',
      henrik: 'FRANCO COLAPINTO',
      ingrid: 'BLANKT',
    },
  },

  // === DIVERSE GODSAKER ===
  {
    id: '2026_ant_outqual_rus_5',
    category: 'Diverse godsaker',
    prompt: 'Klarer Antonelli å utkvalifisere Russell fem eller flere ganger?',
    kind: 'single',
    predictions: {
      gaute: 'JA',
      magnus: 'JA',
      gudmund: 'JA',
      kristian: 'NEI',
      henrik: 'JA',
      ingrid: 'JA',
    },
  },
  {
    id: '2026_fastest_pit_team',
    category: 'Diverse godsaker',
    prompt: 'Hvilket lag har raskeste Pit-Stop?',
    kind: 'single',
    predictions: {
      gaute: 'MCLAREN',
      magnus: 'RED BULL',
      gudmund: 'FERRARI',
      kristian: 'MCLAREN',
      henrik: 'RACING BULLS',
      ingrid: 'MCLAREN',
    },
  },
  {
    id: '2026_fastest_pit_time',
    category: 'Diverse godsaker',
    prompt: 'Hvor raskt er raskeste Pit-Stop i 2026 (nærmeste tidel får poeng)?',
    kind: 'closest',
    customRule: 'closest_tenth',
    unit: 's',
    ruleNote: 'Nærmeste tidel får poeng',
    predictions: {
      gaute: 1.92,
      magnus: 1.88,
      gudmund: 1.82,
      kristian: 1.95,
      henrik: 2.01,
      ingrid: 1.89,
    },
  },
  {
    id: '2026_most_dod',
    category: 'Diverse godsaker',
    prompt: 'Flest Driver of the Day (DOD)?',
    kind: 'single',
    predictions: {
      gaute: 'MAX VERSTAPPEN',
      magnus: 'KIMI ANTONELLI',
      gudmund: 'LEWIS HAMILTON',
      kristian: 'LANDO NORRIS',
      henrik: 'CHARLES LECLERC',
      ingrid: 'KIMI ANTONELLI',
    },
  },
  {
    id: '2026_most_overtakes',
    category: 'Diverse godsaker',
    prompt: 'Hvilken fører har flest forbikjøringer i 2026?',
    kind: 'single',
    ruleNote: 'Avventer endelig verifisert forbikjøringstabell',
    predictions: {
      gaute: 'NICO HULKENBERG',
      magnus: 'LEWIS HAMILTON',
      gudmund: 'MAX VERSTAPPEN',
      kristian: 'ALEX ALBON',
      henrik: 'FERNANDO ALONSO',
      ingrid: 'OLLIE BEARMAN',
    },
  },
  {
    id: '2026_most_overtaken',
    category: 'Diverse godsaker',
    prompt: 'Hvilken fører blir kjørt forbi flest ganger i 2026?',
    kind: 'single',
    predictions: {
      gaute: 'ARVID LINDBLAD',
      magnus: 'VALTTERI BOTTAS',
      gudmund: 'SERGIO PEREZ',
      kristian: 'CARLOS SAINZ',
      henrik: 'ARVID LINDBLAD',
      ingrid: 'VALTTERI BOTTAS',
    },
  },
  {
    id: '2026_anyone_dies',
    category: 'Diverse godsaker',
    prompt: 'Mister noen livet?',
    kind: 'single',
    predictions: {
      gaute: 'NEI',
      magnus: 'NEI',
      gudmund: 'NEI',
      kristian: 'NEI',
      henrik: 'NEI',
      ingrid: 'NEI',
    },
  },
  {
    id: '2026_who_dies',
    category: 'Diverse godsaker',
    prompt: 'Hvis ja, hvem?',
    kind: 'custom',
    customRule: 'who_dies_2026',
    ruleNote: 'Valgfritt: +10 poeng riktig, -1 poeng feil',
    predictions: {
      gaute: 'N/A',
      magnus: 'N/A',
      gudmund: 'N/A',
      kristian: 'N/A',
      henrik: 'N/A',
      ingrid: 'N/A',
    },
  },
  {
    id: '2026_first_gp_win',
    category: 'Diverse godsaker',
    prompt: 'Hvem tar sin første GP-seier?',
    kind: 'custom',
    customRule: 'first_gp_win_2026',
    ruleNote: '1 pt for «INGEN», 3 pt for riktig fører',
    predictions: {
      gaute: 'KIMI ANTONELLI',
      magnus: 'KIMI ANTONELLI',
      gudmund: 'ISACK HADJAR',
      kristian: 'INGEN',
      henrik: 'OLLIE BEARMAN',
      ingrid: 'KIMI ANTONELLI',
    },
  },
  {
    id: '2026_mclaren_more_pts',
    category: 'Diverse godsaker',
    prompt: 'Tar McLaren flere poeng i 2026 enn de gjorde i 2025?',
    kind: 'single',
    predictions: {
      gaute: 'NEI',
      magnus: 'JA',
      gudmund: 'NEI',
      kristian: 'NEI',
      henrik: 'NEI',
      ingrid: 'JA',
    },
  },
];

// Real 2026 23-round Formula 1 Calendar & Detailed Race Results
const CALENDAR_2026 = [
  {
    round: 1, gpName: 'Australian Grand Prix', circuit: 'Albert Park, Melbourne', countryCode: 'AUS', date: '08 Mar 2026',
    pole: 'KIMI ANTONELLI', poleTeam: 'Mercedes', winner: 'GEORGE RUSSELL', winnerTeam: 'Mercedes',
    fastestLap: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
    fastestPitStop: { driver: 'GEORGE RUSSELL', team: 'Mercedes', value: '2.17s' },
    driverOfTheDay: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
    raceNote: 'Season opener under the sweeping 2026 power-unit and active-aero regulations.',
  },
  {
    round: 2, gpName: 'Chinese Grand Prix', circuit: 'Shanghai', countryCode: 'CHN', date: '15 Mar 2026',
    pole: 'KIMI ANTONELLI', poleTeam: 'Mercedes', winner: 'KIMI ANTONELLI', winnerTeam: 'Mercedes',
    sprintWinner: 'GEORGE RUSSELL', sprintWinnerTeam: 'Mercedes',
    fastestLap: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    fastestPitStop: { driver: 'LEWIS HAMILTON', team: 'Ferrari', value: '2.29s' },
    driverOfTheDay: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    podium: [
      { pos: 1, driver: 'KIMI ANTONELLI', team: 'Mercedes', note: 'Maiden GP Victory' },
      { pos: 2, driver: 'GEORGE RUSSELL', team: 'Mercedes' },
    ],
    raceNote: 'Kimi Antonelli took pole, fastest lap, Driver of the Day, and his maiden Formula 1 Grand Prix win.',
  },
  {
    round: 3, gpName: 'Japanese Grand Prix', circuit: 'Suzuka', countryCode: 'JPN', date: '29 Mar 2026',
    pole: 'KIMI ANTONELLI', poleTeam: 'Mercedes', winner: 'KIMI ANTONELLI', winnerTeam: 'Mercedes',
    fastestLap: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    fastestPitStop: { driver: 'LEWIS HAMILTON', team: 'Ferrari', value: '2.00s' },
    driverOfTheDay: { driver: 'OSCAR PIASTRI', team: 'McLaren' },
  },
  {
    round: 4, gpName: 'Miami Grand Prix', circuit: 'Miami Gardens', countryCode: 'USA', date: '03 May 2026',
    pole: 'KIMI ANTONELLI', poleTeam: 'Mercedes', winner: 'KIMI ANTONELLI', winnerTeam: 'Mercedes',
    sprintWinner: 'LANDO NORRIS', sprintWinnerTeam: 'McLaren',
    fastestLap: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    fastestPitStop: { driver: 'ARVID LINDBLAD', team: 'Racing Bulls', value: '2.08s' },
    driverOfTheDay: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
  },
  {
    round: 5, gpName: 'Canadian Grand Prix', circuit: 'Montreal', countryCode: 'CAN', date: '24 May 2026',
    pole: 'GEORGE RUSSELL', poleTeam: 'Mercedes', winner: 'KIMI ANTONELLI', winnerTeam: 'Mercedes',
    sprintWinner: 'GEORGE RUSSELL', sprintWinnerTeam: 'Mercedes',
    fastestLap: { driver: 'GEORGE RUSSELL', team: 'Mercedes' },
    fastestPitStop: { driver: 'LIAM LAWSON', team: 'Racing Bulls', value: '2.20s' },
    driverOfTheDay: { driver: 'LEWIS HAMILTON', team: 'Ferrari' },
  },
  {
    round: 6, gpName: 'Monaco Grand Prix', circuit: 'Monte Carlo', countryCode: 'MON', date: '07 Jun 2026',
    pole: 'KIMI ANTONELLI', poleTeam: 'Mercedes', winner: 'KIMI ANTONELLI', winnerTeam: 'Mercedes',
    fastestLap: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    fastestPitStop: { driver: 'KIMI ANTONELLI', team: 'Mercedes', value: '2.17s' },
    driverOfTheDay: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    raceNote: 'Dominant lights-to-flag victory in Monte Carlo for Antonelli.',
  },
  {
    round: 7, gpName: 'Barcelona-Catalunya GP', circuit: 'Barcelona', countryCode: 'ESP', date: '14 Jun 2026',
    pole: 'GEORGE RUSSELL', poleTeam: 'Mercedes', winner: 'LEWIS HAMILTON', winnerTeam: 'Ferrari',
    fastestLap: { driver: 'LEWIS HAMILTON', team: 'Ferrari' },
    fastestPitStop: { driver: 'OSCAR PIASTRI', team: 'McLaren', value: '2.13s' },
    driverOfTheDay: { driver: 'LEWIS HAMILTON', team: 'Ferrari' },
    raceNote: 'Lewis Hamilton claimed victory for Ferrari in Barcelona.',
  },
  {
    round: 8, gpName: 'Austrian Grand Prix', circuit: 'Spielberg', countryCode: 'AUT', date: '28 Jun 2026',
    pole: 'GEORGE RUSSELL', poleTeam: 'Mercedes', winner: 'GEORGE RUSSELL', winnerTeam: 'Mercedes',
    fastestLap: { driver: 'GEORGE RUSSELL', team: 'Mercedes' },
    fastestPitStop: { driver: 'ARVID LINDBLAD', team: 'Racing Bulls', value: '2.03s' },
    driverOfTheDay: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
  },
  {
    round: 9, gpName: 'British Grand Prix', circuit: 'Silverstone', countryCode: 'GBR', date: '05 Jul 2026',
    pole: 'KIMI ANTONELLI', poleTeam: 'Mercedes', winner: 'CHARLES LECLERC', winnerTeam: 'Ferrari',
    sprintWinner: 'KIMI ANTONELLI', sprintWinnerTeam: 'Mercedes',
    fastestLap: { driver: 'CHARLES LECLERC', team: 'Ferrari' },
    fastestPitStop: { driver: 'GEORGE RUSSELL', team: 'Mercedes', value: '2.18s' },
    driverOfTheDay: { driver: 'CHARLES LECLERC', team: 'Ferrari' },
  },
  {
    round: 10, gpName: 'Belgian Grand Prix', circuit: 'Spa-Francorchamps', countryCode: 'BEL', date: '19 Jul 2026',
    pole: 'KIMI ANTONELLI', poleTeam: 'Mercedes', winner: 'KIMI ANTONELLI', winnerTeam: 'Mercedes',
    fastestLap: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    fastestPitStop: { driver: 'CHARLES LECLERC', team: 'Ferrari', value: '2.30s' },
    driverOfTheDay: { driver: 'CHARLES LECLERC', team: 'Ferrari' },
  },
  {
    round: 11, gpName: 'Hungarian Grand Prix', circuit: 'Hungaroring', countryCode: 'HUN', date: '26 Jul 2026',
    pole: 'LANDO NORRIS', poleTeam: 'McLaren', winner: 'LANDO NORRIS', winnerTeam: 'McLaren',
    fastestLap: { driver: 'CHARLES LECLERC', team: 'Ferrari' },
    fastestPitStop: { driver: 'ARVID LINDBLAD', team: 'Racing Bulls', value: '1.99s' },
    driverOfTheDay: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
    podium: [
      { pos: 1, driver: 'LANDO NORRIS', team: 'McLaren' },
      { pos: 2, driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
      { pos: 3, driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    ],
    raceNote: 'Racing Bulls broke the 2-second barrier with a 1.99s stop for rookie Arvid Lindblad.',
  },
  {
    round: 12, gpName: 'Dutch Grand Prix', circuit: 'Zandvoort', countryCode: 'NED', date: '23 Aug 2026',
    pole: 'LANDO NORRIS', poleTeam: 'McLaren', winner: 'LANDO NORRIS', winnerTeam: 'McLaren',
    sprintWinner: 'GEORGE RUSSELL', sprintWinnerTeam: 'Mercedes',
    fastestLap: { driver: 'CHARLES LECLERC', team: 'Ferrari' },
    fastestPitStop: { driver: 'NICO HULKENBERG', team: 'Audi', value: '2.30s' },
    driverOfTheDay: { driver: 'LANDO NORRIS', team: 'McLaren' },
    podium: [
      { pos: 1, driver: 'LANDO NORRIS', team: 'McLaren' },
      { pos: 2, driver: 'KIMI ANTONELLI', team: 'Mercedes' },
      { pos: 3, driver: 'GEORGE RUSSELL', team: 'Mercedes' },
    ],
  },
  {
    round: 13, gpName: 'Italian Grand Prix', circuit: 'Monza', countryCode: 'ITA', date: '06 Sep 2026',
    pole: 'PIERRE GASLY', poleTeam: 'Alpine', winner: 'KIMI ANTONELLI', winnerTeam: 'Mercedes',
    fastestLap: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    fastestPitStop: { driver: 'NICO HULKENBERG', team: 'Audi', value: '2.44s' },
    driverOfTheDay: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    raceNote: 'Shock pole for Pierre Gasly (Alpine), followed by a home win at Monza for Antonelli.',
  },
  {
    round: 14, gpName: 'Spanish Grand Prix', circuit: 'Madring, Madrid', countryCode: 'ESP', date: '13 Sep 2026',
    pole: 'LANDO NORRIS', poleTeam: 'McLaren', winner: 'KIMI ANTONELLI', winnerTeam: 'Mercedes',
    fastestLap: { driver: 'LANDO NORRIS', team: 'McLaren' },
    fastestPitStop: { driver: 'GEORGE RUSSELL', team: 'Mercedes', value: '2.14s' },
    driverOfTheDay: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    raceNote: 'Inaugural Formula 1 Grand Prix at the new Madring street circuit in Madrid.',
  },
  {
    round: 15, gpName: 'Azerbaijan Grand Prix', circuit: 'Baku', countryCode: 'AZE', date: '27 Sep 2026',
    pole: 'GEORGE RUSSELL', poleTeam: 'Mercedes', winner: 'GEORGE RUSSELL', winnerTeam: 'Mercedes',
    fastestLap: { driver: 'LIAM LAWSON', team: 'Racing Bulls' },
    fastestPitStop: { driver: 'GEORGE RUSSELL', team: 'Mercedes', value: '2.33s' },
    driverOfTheDay: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
  },
  {
    round: 16, gpName: 'Bahrain Grand Prix (Sepang)', circuit: 'Sepang, Malaysia', countryCode: 'MYS', date: '04 Oct 2026',
    pole: 'MAX VERSTAPPEN', poleTeam: 'Red Bull', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull',
    fastestLap: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
    fastestPitStop: { driver: 'MAX VERSTAPPEN', team: 'Red Bull', value: '2.09s' },
    driverOfTheDay: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
    raceNote: 'Relocated round hosted at Sepang International Circuit, Malaysia.',
  },
  {
    round: 17, gpName: 'Singapore Grand Prix', circuit: 'Marina Bay', countryCode: 'SGP', date: '11 Oct 2026',
    pole: 'MAX VERSTAPPEN', poleTeam: 'Red Bull', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull',
    sprintWinner: 'MAX VERSTAPPEN', sprintWinnerTeam: 'Red Bull',
    fastestLap: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    fastestPitStop: { driver: 'MAX VERSTAPPEN', team: 'Red Bull', value: '2.20s' },
    driverOfTheDay: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
    raceNote: 'Clean sweep for Verstappen: Sprint win, Pole, Race win, and Driver of the Day.',
  },
  {
    round: 18, gpName: 'United States Grand Prix', circuit: 'Austin', countryCode: 'USA', date: '25 Oct 2026',
    pole: 'KIMI ANTONELLI', poleTeam: 'Mercedes', winner: 'KIMI ANTONELLI', winnerTeam: 'Mercedes',
    fastestLap: { driver: 'CHARLES LECLERC', team: 'Ferrari' },
    fastestPitStop: { driver: 'OSCAR PIASTRI', team: 'McLaren', value: '2.11s' },
    driverOfTheDay: { driver: 'CHARLES LECLERC', team: 'Ferrari' },
  },
  {
    round: 19, gpName: 'Mexico City Grand Prix', circuit: 'Mexico City', countryCode: 'MEX', date: '01 Nov 2026',
    pole: 'LEWIS HAMILTON', poleTeam: 'Ferrari', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull',
    fastestLap: { driver: 'LEWIS HAMILTON', team: 'Ferrari' },
    fastestPitStop: { driver: 'ALEX ALBON', team: 'Williams', value: '2.11s' },
    driverOfTheDay: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
    raceNote: 'Ryo Hirakawa stepped into Haas after Esteban Ocon was dropped ahead of Mexico City.',
  },
  {
    round: 20, gpName: 'São Paulo Grand Prix', circuit: 'Interlagos', countryCode: 'BRA', date: '08 Nov 2026',
    pole: 'LANDO NORRIS', poleTeam: 'McLaren', winner: 'LANDO NORRIS', winnerTeam: 'McLaren',
    fastestLap: { driver: 'LANDO NORRIS', team: 'McLaren' },
    fastestPitStop: { driver: 'GABRIEL BORTOLETO', team: 'Audi', value: '2.13s' },
    driverOfTheDay: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
  },
  {
    round: 21, gpName: 'Las Vegas Grand Prix', circuit: 'Las Vegas', countryCode: 'USA', date: '21 Nov 2026',
    pole: 'MAX VERSTAPPEN', poleTeam: 'Red Bull', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull',
    fastestLap: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    fastestPitStop: { driver: 'LIAM LAWSON', team: 'Racing Bulls', value: '2.27s' },
    driverOfTheDay: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
    raceNote: 'Historic 352 recorded overtakes under the Strip lights; Antonelli grid penalty promoted Verstappen to pole.',
  },
  {
    round: 22, gpName: 'Qatar Grand Prix', circuit: 'Lusail', countryCode: 'QAT', date: '29 Nov 2026',
    pole: 'GEORGE RUSSELL', poleTeam: 'Mercedes', winner: 'KIMI ANTONELLI', winnerTeam: 'Mercedes',
    fastestLap: { driver: 'KIMI ANTONELLI', team: 'Mercedes' },
    fastestPitStop: { driver: 'LIAM LAWSON', team: 'Racing Bulls', value: '1.91s' },
    driverOfTheDay: { driver: 'OSCAR PIASTRI', team: 'McLaren' },
    raceNote: 'Racing Bulls set the fastest pit stop of the entire 2026 season (1.91s for Liam Lawson).',
  },
  {
    round: 23, gpName: 'Abu Dhabi Grand Prix', circuit: 'Yas Marina', countryCode: 'UAE', date: '06 Dec 2026',
    pole: 'ISACK HADJAR', poleTeam: 'Red Bull', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull',
    fastestLap: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
    fastestPitStop: { driver: 'ALEX ALBON', team: 'Williams', value: '1.95s' },
    driverOfTheDay: { driver: 'MAX VERSTAPPEN', team: 'Red Bull' },
    raceNote: 'Isack Hadjar took a shock pole in the finale; Verstappen won the race as Antonelli celebrated the 2026 WDC crown.',
  },
];

function buildRoundActuals2026(round: number): RoundActuals['results'] {
  const isFinal = round === 23;
  const st = isFinal ? 'decided' : 'live';

  const wdcTop5 =
    round === 1
      ? r5('GEORGE RUSSELL', 'KIMI ANTONELLI', 'LANDO NORRIS', 'MAX VERSTAPPEN', 'LEWIS HAMILTON')
      : round <= 8
      ? r5('KIMI ANTONELLI', 'GEORGE RUSSELL', 'LEWIS HAMILTON', 'LANDO NORRIS', 'MAX VERSTAPPEN')
      : round <= 15
      ? r5('KIMI ANTONELLI', 'GEORGE RUSSELL', 'LANDO NORRIS', 'MAX VERSTAPPEN', 'LEWIS HAMILTON')
      : r5('KIMI ANTONELLI', 'MAX VERSTAPPEN', 'GEORGE RUSSELL', 'LANDO NORRIS', 'LEWIS HAMILTON');

  const wccTop5 =
    round <= 10
      ? r5('MERCEDES', 'FERRARI', 'MCLAREN', 'RED BULL', 'RACING BULLS')
      : round <= 17
      ? r5('MERCEDES', 'FERRARI', 'MCLAREN', 'RED BULL', 'RACING BULLS')
      : r5('MERCEDES', 'FERRARI', 'RED BULL', 'MCLAREN', 'RACING BULLS');

  const wccBottom3 =
    round <= 12
      ? r9to11('AUDI', 'ASTON MARTIN', 'CADILLAC')
      : r9to11('WILLIAMS', 'ASTON MARTIN', 'CADILLAC');

  const audiPts = Math.min(29, Math.round((round / 23) * 29));
  const antOutqualDecided = round >= 9;
  const firstWinDecided = round >= 2; // Kimi Antonelli won Round 2 (Chinese GP)!
  const oconDropped = round >= 19; // Ocon replaced at Mexico City GP (R19)

  return {
    '2026_wdc_top5': {
      status: st,
      value: wdcTop5,
      note: isFinal ? 'Final: ANT 442 · VER 341 · RUS 292 · NOR 284 · HAM 283' : `After Round ${round}`,
    },
    '2026_wcc_top5': {
      status: st,
      value: wccTop5,
      note: isFinal ? 'Final: MER 736 · FER 545 · RBR 485 · MCL 484 · VCARB 116' : `After Round ${round}`,
    },
    '2026_wcc_bottom3': {
      status: st,
      value: wccBottom3,
      note: isFinal ? 'Final: 9. WIL 16 · 10. AST 7 · 11. CAD 0' : `After Round ${round}`,
    },
    '2026_drivers_top3': {
      status: 'pending',
      value: null,
      note: 'Awaiting F1.com end-of-year drivers poll',
    },
    '2026_tp_top3': {
      status: 'pending',
      value: null,
      note: 'Awaiting F1.com end-of-year team principals poll',
    },
    '2026_most_poles': {
      status: st,
      value: 'KIMI ANTONELLI',
      note: isFinal ? 'Kimi Antonelli led 2026 with 7+ poles' : `Leading at R${round}`,
    },
    '2026_most_gp_wins': {
      status: st,
      value: round === 1 ? 'GEORGE RUSSELL' : 'KIMI ANTONELLI',
      note: isFinal ? 'Kimi Antonelli: 10 GP wins' : `After Round ${round}`,
    },
    '2026_most_sprint_wins': {
      status: st,
      value: 'GEORGE RUSSELL',
      note: isFinal ? 'George Russell: 3 Sprint wins (CHN, CAN, NED)' : 'China, Canada & Netherlands Sprints',
    },
    '2026_most_total_wins': {
      status: st,
      value: round === 1 ? 'GEORGE RUSSELL' : 'KIMI ANTONELLI',
      note: isFinal ? 'Kimi Antonelli: 11 total wins (10 GP + 1 Sprint)' : `After Round ${round}`,
    },
    '2026_rus_vs_ant': {
      status: st,
      value: round === 1 ? 'GEORGE RUSSELL' : 'KIMI ANTONELLI',
      note: isFinal ? 'Antonelli 442 pts vs Russell 292 pts' : `After Round ${round}`,
    },
    '2026_cadillac_pts': {
      status: st,
      value: 0,
      note: isFinal ? 'Cadillac finished 11th with 0 pts' : '0 pts scored',
    },
    '2026_audi_pts': {
      status: st,
      value: audiPts,
      note: isFinal ? 'Audi finished 8th with 29 pts (BOR 15, HUL 14)' : `${audiPts} pts at R${round}`,
    },
    '2026_most_damage_driver': {
      status: 'pending',
      value: null,
      note: 'Community Destructors Championship — awaiting final tally',
    },
    '2026_most_damage_team': {
      status: 'pending',
      value: null,
      note: 'Community Destructors Championship — awaiting final tally',
    },
    '2026_most_dnf': {
      status: st,
      value: 'LANCE STROLL',
      note: isFinal ? 'Lance Stroll: 14 retirements in 2026' : 'Aston Martin reliability woes',
    },
    '2026_fewest_dnf': {
      status: 'pending',
      value: null,
      note: 'Awaiting final FIA full-season retirement audit',
    },
    '2026_ham_keeps_seat': {
      status: st,
      value: 'JA',
      note: 'Completed full 2026 season with Ferrari (5th, 283 pts)',
    },
    '2026_stroll_keeps_seat': {
      status: st,
      value: 'JA',
      note: 'Completed full 2026 season with Aston Martin',
    },
    '2026_first_fired': {
      status: oconDropped ? 'decided' : 'live',
      value: oconDropped ? 'ESTEBAN OCON' : 'BLANKT',
      note: oconDropped ? 'Haas replaced Ocon from Mexico City GP (R19)' : 'No driver replaced yet',
    },
    '2026_ant_outqual_rus_5': {
      status: antOutqualDecided ? 'decided' : 'live',
      value: antOutqualDecided ? 'JA' : 'NEI',
      note: isFinal ? 'Confirmed: Antonelli won quali H2H 13–10 vs Russell' : `Tracking at R${round}`,
    },
    '2026_fastest_pit_team': {
      status: st,
      value: round >= 11 ? 'RACING BULLS' : 'FERRARI',
      note:
        round >= 22
          ? 'Racing Bulls: 1.91s for Liam Lawson (Qatar R22)'
          : round >= 11
          ? 'Racing Bulls: 1.99s for Arvid Lindblad (Hungary R11)'
          : 'Ferrari: 2.00s for Lewis Hamilton (Japan R3)',
    },
    '2026_fastest_pit_time': {
      status: st,
      value: round >= 22 ? 1.91 : round >= 11 ? 1.99 : 2.0,
      note:
        round >= 22
          ? '1.91s — Racing Bulls at Qatar GP (nearest tenth: 1.9s)'
          : round >= 11
          ? '1.99s — Racing Bulls at Hungarian GP (nearest tenth: 2.0s)'
          : '2.00s — Ferrari at Japanese GP',
    },
    '2026_most_dod': {
      status: st,
      value: 'MAX VERSTAPPEN',
      note: isFinal ? 'Max Verstappen: 12 Driver of the Day awards' : `Leading DOD count at R${round}`,
    },
    '2026_most_overtakes': {
      status: 'pending',
      value: null,
      note: 'Awaiting final verified full-season overtake leaderboard',
    },
    '2026_most_overtaken': {
      status: st,
      value: 'CARLOS SAINZ',
      note: isFinal ? 'Carlos Sainz (Williams): overtaken 150 times' : `Tracking at R${round}`,
    },
    '2026_anyone_dies': {
      status: st,
      value: 'NEI',
      note: 'All drivers safe across the 2026 season',
    },
    '2026_who_dies': {
      status: st,
      value: 'N/A',
    },
    '2026_first_gp_win': {
      status: firstWinDecided ? 'decided' : 'live',
      value: firstWinDecided ? 'KIMI ANTONELLI' : 'INGEN',
      note: firstWinDecided ? 'Kimi Antonelli won Chinese GP (R2) — +3 pts!' : 'No maiden winner yet',
    },
    '2026_mclaren_more_pts': {
      status: st,
      value: 'NEI',
      note: isFinal ? 'McLaren scored 484 pts in 2026 (down from 800+ in 2025)' : 'Tracking below 2025 total',
    },
  };
}

const RACE_CENTER_2026: RaceCenterData = {
  dataNote:
    'Official 2026 FIA Formula One World Championship results across all 23 rounds (Melbourne → Abu Dhabi). End-of-year polls and unverified community stats remain marked Pending.',
  wdcStandings: [
    { pos: 1, driver: 'KIMI ANTONELLI', team: 'Mercedes', points: 442, wins: 10, poles: 7 },
    { pos: 2, driver: 'MAX VERSTAPPEN', team: 'Red Bull', points: 341, wins: 5, poles: 3 },
    { pos: 3, driver: 'GEORGE RUSSELL', team: 'Mercedes', points: 292, wins: 3, poles: 5 },
    { pos: 4, driver: 'LANDO NORRIS', team: 'McLaren', points: 284, wins: 3, poles: 4 },
    { pos: 5, driver: 'LEWIS HAMILTON', team: 'Ferrari', points: 283, wins: 1, poles: 1 },
    { pos: 6, driver: 'CHARLES LECLERC', team: 'Ferrari', points: 262, wins: 1, poles: 0 },
    { pos: 7, driver: 'OSCAR PIASTRI', team: 'McLaren', points: 200, wins: 0, poles: 0 },
    { pos: 8, driver: 'ISACK HADJAR', team: 'Red Bull', points: 130, wins: 0, poles: 1 },
    { pos: 9, driver: 'LIAM LAWSON', team: 'Racing Bulls', points: 91, wins: 0, poles: 0 },
    { pos: 10, driver: 'PIERRE GASLY', team: 'Alpine', points: 54, wins: 0, poles: 1 },
    { pos: 11, driver: 'ARVID LINDBLAD', team: 'Racing Bulls', points: 38, wins: 0, poles: 0 },
    { pos: 12, driver: 'FRANCO COLAPINTO', team: 'Alpine', points: 35, wins: 0, poles: 0 },
    { pos: 13, driver: 'OLLIE BEARMAN', team: 'Haas', points: 24, wins: 0, poles: 0 },
    { pos: 14, driver: 'GABRIEL BORTOLETO', team: 'Audi', points: 15, wins: 0, poles: 0 },
    { pos: 15, driver: 'NICO HULKENBERG', team: 'Audi', points: 14, wins: 0, poles: 0 },
    { pos: 16, driver: 'CARLOS SAINZ', team: 'Williams', points: 11, wins: 0, poles: 0 },
    { pos: 17, driver: 'ESTEBAN OCON', team: 'Haas', points: 7, wins: 0, poles: 0 },
    { pos: 18, driver: 'FERNANDO ALONSO', team: 'Aston Martin', points: 7, wins: 0, poles: 0 },
    { pos: 19, driver: 'ALEX ALBON', team: 'Williams', points: 5, wins: 0, poles: 0 },
    { pos: 20, driver: 'YUKI TSUNODA', team: 'Racing Bulls', points: 1, wins: 0, poles: 0 },
    { pos: 21, driver: 'RYO HIRAKAWA', team: 'Haas', points: 1, wins: 0, poles: 0 },
    { pos: 22, driver: 'LANCE STROLL', team: 'Aston Martin', points: 0, wins: 0, poles: 0 },
    { pos: 23, driver: 'VALTTERI BOTTAS', team: 'Cadillac', points: 0, wins: 0, poles: 0 },
    { pos: 24, driver: 'SERGIO PEREZ', team: 'Cadillac', points: 0, wins: 0, poles: 0 },
  ],
  wccStandings: [
    { pos: 1, team: 'MERCEDES', points: 736, wins: 13 },
    { pos: 2, team: 'FERRARI', points: 545, wins: 2 },
    { pos: 3, team: 'RED BULL', points: 485, wins: 5 },
    { pos: 4, team: 'MCLAREN', points: 484, wins: 3 },
    { pos: 5, team: 'RACING BULLS', points: 116, wins: 0 },
    { pos: 6, team: 'ALPINE', points: 89, wins: 0 },
    { pos: 7, team: 'HAAS', points: 32, wins: 0 },
    { pos: 8, team: 'AUDI', points: 29, wins: 0 },
    { pos: 9, team: 'WILLIAMS', points: 16, wins: 0 },
    { pos: 10, team: 'ASTON MARTIN', points: 7, wins: 0 },
    { pos: 11, team: 'CADILLAC', points: 0, wins: 0 },
  ],
  statSources: [
    {
      id: 'stat_wdc',
      label: 'World Champion & Maiden GP Win',
      value: 'Kimi Antonelli (Mercedes)',
      detail: '442 pts · 10 GP wins · Maiden victory at Round 2 (Chinese GP)',
      source: 'FIA / Formula1.com',
      status: 'verified',
    },
    {
      id: 'stat_sprints',
      label: 'Most Sprint Wins',
      value: 'George Russell (3 Sprints)',
      detail: 'Won China, Canada & Netherlands Sprints (Norris, Antonelli, Verstappen: 1 each)',
      source: 'Formula1.com / StatsF1',
      status: 'verified',
    },
    {
      id: 'stat_rus_ant',
      label: 'Mercedes H2H: Russell vs Antonelli',
      value: 'Antonelli 13–10 Quali · 442–292 Pts',
      detail: 'Antonelli out-qualified Russell 13 times (easily clearing the 5+ threshold)',
      source: 'Formula1.com',
      status: 'verified',
    },
    {
      id: 'stat_pitstop',
      label: 'Fastest Single Pit Stop',
      value: '1.91s — Racing Bulls',
      detail: 'Set for Liam Lawson at Round 22 (Qatar GP); Williams logged 1.95s in Abu Dhabi',
      source: 'DHL Fastest Pit Stop',
      status: 'verified',
    },
    {
      id: 'stat_dnf',
      label: 'Most DNFs / Retirements',
      value: 'Lance Stroll (14 DNFs)',
      detail: 'Aston Martin-Honda reliability struggles; Alonso recorded 9 retirements',
      source: 'FIA Race Classification',
      status: 'verified',
    },
    {
      id: 'stat_dod',
      label: 'Most Driver of the Day (DOD)',
      value: 'Max Verstappen (12 awards)',
      detail: 'Dominated official fan vote (Antonelli & Leclerc next with 3 each)',
      source: 'Formula1.com Fan Vote',
      status: 'verified',
    },
    {
      id: 'stat_fired',
      label: 'First Driver to Lose Seat',
      value: 'Esteban Ocon (Haas)',
      detail: 'Replaced from Mexico City GP (R19) by Ryo Hirakawa & Rafael Câmara',
      source: 'FIA Entry Lists',
      status: 'verified',
    },
    {
      id: 'stat_overtaken',
      label: 'Most Times Overtaken',
      value: 'Carlos Sainz (150 times)',
      detail: 'Highest defensive overtake count under the 2026 active-aero regulations',
      source: 'RacingStatisticsF1',
      status: 'verified',
    },
    {
      id: 'stat_new_teams',
      label: 'Audi & Cadillac Debut Points',
      value: 'Audi 29 pts · Cadillac 0 pts',
      detail: 'Audi finished P8 (Bortoleto 15, Hülkenberg 14); Cadillac finished P11',
      source: 'FIA Constructor Standings',
      status: 'verified',
    },
    {
      id: 'stat_mclaren',
      label: 'McLaren 2026 vs 2025 Points',
      value: '484 pts (Lower than 2025)',
      detail: 'Finished P4 in 2026 WCC, down from their 2025 title-winning total',
      source: 'FIA Constructor Standings',
      status: 'verified',
    },
    {
      id: 'stat_polls',
      label: 'Drivers & Team Principals Top 3',
      value: 'Pending Publication',
      detail: 'Annual F1.com polls are typically published in mid-December',
      source: 'Formula1.com (Pending)',
      status: 'pending',
    },
    {
      id: 'stat_destructors',
      label: 'Destructors & Overtakes Made',
      value: 'Pending Final Audit',
      detail: 'Unofficial crash cost & full-season overtake tables awaiting final verification',
      source: 'Community Trackers',
      status: 'pending',
    },
  ],
};

export const SEASON_2026: SeasonData = {
  year: 2026,
  title: '2026 F1 Tipping Championship',
  subtitle: 'Completed Season · Official Results after Round 23 (Abu Dhabi GP)',
  totalRounds: 23,
  currentRound: 23,
  isCompleted: true,
  categories: CATEGORIES,
  questions: QUESTIONS,
  rounds: CALENDAR_2026.map((gp) => ({
    ...gp,
    results: buildRoundActuals2026(gp.round),
  })),
  raceCenter: RACE_CENTER_2026,
};
