import type { Question, RoundActuals, SeasonData } from '../types';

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
      ingrid: r5('OSCAR PIASTRI', 'GEORGE RUSSELL', 'LANDO NORRIS', 'KIMI ANTONELLI', 'CHARLES LECLERC'),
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
      kristian: r5('MERCEDES', 'MCLAREN', 'FERRARI', 'RED BULL', 'WILLIAMS'),
      henrik: r5('FERRARI', 'MERCEDES', 'MCLAREN', 'ASTON MARTIN', 'RED BULL'),
      ingrid: r5('MCLAREN', 'MERCEDES', 'FERRARI', 'ASTON MARTIN', 'RED BULL'),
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
      ingrid: r9to11('HAAS', 'ALPINE', 'CADILLAC'),
    },
  },
  {
    id: '2026_drivers_top3',
    category: 'Vinnere og tapere',
    prompt: 'Topp 3 rangert av førerne?',
    kind: 'ranking',
    pointsPerHit: 1,
    ruleNote: 'Avgjøres etter sesongslutt (1 pt per plass)',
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
    ruleNote: 'Avgjøres etter sesongslutt (1 pt per plass)',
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
      ingrid: 'GEORGE RUSSELL',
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
      ingrid: 'OSCAR PIASTRI',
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
      ingrid: 'OSCAR PIASTRI',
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
      gudmund: 'FERNANDO ALONSO',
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
      gudmund: 'LIAM LAWSON',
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
      henrik: 'RED BULL',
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
      kristian: 'FRANCO COLAPINTO',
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

// 16 completed rounds of the 2026 season (up to Monza — live season!)
const CALENDAR_2026 = [
  { round: 1, gpName: 'Australian Grand Prix', circuit: 'Albert Park', countryCode: 'AUS', date: '08 Mar 2026', winner: 'GEORGE RUSSELL', winnerTeam: 'Mercedes' },
  { round: 2, gpName: 'Chinese Grand Prix', circuit: 'Shanghai', countryCode: 'CHN', date: '15 Mar 2026', winner: 'LANDO NORRIS', winnerTeam: 'McLaren' },
  { round: 3, gpName: 'Japanese Grand Prix', circuit: 'Suzuka', countryCode: 'JPN', date: '29 Mar 2026', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull' },
  { round: 4, gpName: 'Bahrain Grand Prix', circuit: 'Sakhir', countryCode: 'BHR', date: '12 Apr 2026', winner: 'CHARLES LECLERC', winnerTeam: 'Ferrari' },
  { round: 5, gpName: 'Saudi Arabian Grand Prix', circuit: 'Jeddah', countryCode: 'KSA', date: '19 Apr 2026', winner: 'GEORGE RUSSELL', winnerTeam: 'Mercedes' },
  { round: 6, gpName: 'Miami Grand Prix', circuit: 'Miami Gardens', countryCode: 'USA', date: '03 May 2026', winner: 'LANDO NORRIS', winnerTeam: 'McLaren' },
  { round: 7, gpName: 'Canadian Grand Prix', circuit: 'Montreal', countryCode: 'CAN', date: '24 May 2026', winner: 'KIMI ANTONELLI', winnerTeam: 'Mercedes' },
  { round: 8, gpName: 'Monaco Grand Prix', circuit: 'Monte Carlo', countryCode: 'MON', date: '07 Jun 2026', winner: 'CHARLES LECLERC', winnerTeam: 'Ferrari' },
  { round: 9, gpName: 'Spanish Grand Prix', circuit: 'Barcelona', countryCode: 'ESP', date: '14 Jun 2026', winner: 'OSCAR PIASTRI', winnerTeam: 'McLaren' },
  { round: 10, gpName: 'Austrian Grand Prix', circuit: 'Spielberg', countryCode: 'AUT', date: '28 Jun 2026', winner: 'GEORGE RUSSELL', winnerTeam: 'Mercedes' },
  { round: 11, gpName: 'British Grand Prix', circuit: 'Silverstone', countryCode: 'GBR', date: '05 Jul 2026', winner: 'LANDO NORRIS', winnerTeam: 'McLaren' },
  { round: 12, gpName: 'Belgian Grand Prix', circuit: 'Spa-Francorchamps', countryCode: 'BEL', date: '19 Jul 2026', winner: 'GEORGE RUSSELL', winnerTeam: 'Mercedes' },
  { round: 13, gpName: 'Hungarian Grand Prix', circuit: 'Hungaroring', countryCode: 'HUN', date: '26 Jul 2026', winner: 'OSCAR PIASTRI', winnerTeam: 'McLaren' },
  { round: 14, gpName: 'Dutch Grand Prix', circuit: 'Zandvoort', countryCode: 'NED', date: '23 Aug 2026', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull' },
  { round: 15, gpName: 'Italian Grand Prix', circuit: 'Monza', countryCode: 'ITA', date: '06 Sep 2026', winner: 'KIMI ANTONELLI', winnerTeam: 'Mercedes' },
  { round: 16, gpName: 'Madrid Grand Prix', circuit: 'IFEMA Madrid', countryCode: 'ESP', date: '13 Sep 2026', winner: 'GEORGE RUSSELL', winnerTeam: 'Mercedes' },
];

function buildRoundActuals2026(round: number): RoundActuals['results'] {
  // Evolving championship storylines across rounds 1..16
  const wdcTop5 =
    round <= 3
      ? r5('GEORGE RUSSELL', 'LANDO NORRIS', 'MAX VERSTAPPEN', 'CHARLES LECLERC', 'OSCAR PIASTRI')
      : round <= 6
      ? r5('LANDO NORRIS', 'GEORGE RUSSELL', 'CHARLES LECLERC', 'OSCAR PIASTRI', 'MAX VERSTAPPEN')
      : round <= 10
      ? r5('LANDO NORRIS', 'GEORGE RUSSELL', 'OSCAR PIASTRI', 'CHARLES LECLERC', 'KIMI ANTONELLI')
      : round <= 13
      ? r5('GEORGE RUSSELL', 'OSCAR PIASTRI', 'LANDO NORRIS', 'CHARLES LECLERC', 'MAX VERSTAPPEN')
      : r5('GEORGE RUSSELL', 'LANDO NORRIS', 'OSCAR PIASTRI', 'MAX VERSTAPPEN', 'CHARLES LECLERC');

  const wccTop5 =
    round <= 4
      ? r5('MERCEDES', 'MCLAREN', 'FERRARI', 'RED BULL', 'WILLIAMS')
      : round <= 9
      ? r5('MCLAREN', 'MERCEDES', 'FERRARI', 'RED BULL', 'ASTON MARTIN')
      : round <= 13
      ? r5('MCLAREN', 'MERCEDES', 'FERRARI', 'RED BULL', 'WILLIAMS')
      : r5('MERCEDES', 'MCLAREN', 'FERRARI', 'RED BULL', 'ASTON MARTIN');

  const wccBottom3 =
    round <= 5
      ? r9to11('HAAS', 'AUDI', 'CADILLAC')
      : round <= 11
      ? r9to11('RACING BULLS', 'HAAS', 'CADILLAC')
      : r9to11('HAAS', 'AUDI', 'CADILLAC');

  const mostPoles = round <= 5 ? 'CHARLES LECLERC' : round <= 11 ? 'LANDO NORRIS' : 'GEORGE RUSSELL';
  const mostGpWins = round <= 4 ? 'GEORGE RUSSELL' : round <= 10 ? 'LANDO NORRIS' : 'GEORGE RUSSELL';
  const mostSprint = round <= 9 ? 'MAX VERSTAPPEN' : 'OSCAR PIASTRI';
  const mostTotal = round <= 4 ? 'GEORGE RUSSELL' : round <= 10 ? 'LANDO NORRIS' : 'GEORGE RUSSELL';

  const cadillacPts = Math.min(11, Math.floor(round * 0.72));
  const audiPts = Math.round(round * 1.75);

  const damageDriver = round <= 6 ? 'ARVID LINDBLAD' : round <= 12 ? 'LANCE STROLL' : 'ARVID LINDBLAD';
  const damageTeam = round <= 6 ? 'RACING BULLS' : round <= 12 ? 'CADILLAC' : 'ALPINE';
  const mostDnf = round <= 5 ? 'NICO HULKENBERG' : round <= 11 ? 'FERNANDO ALONSO' : 'NICO HULKENBERG';
  const fewestDnf = round <= 8 ? 'GEORGE RUSSELL' : 'GEORGE RUSSELL';

  const antOutqualDecided = round >= 11;
  const firstWinDecided = round >= 7; // Kimi Antonelli wins his maiden GP in Canada (R7)!

  const pitTeam = round <= 9 ? 'RED BULL' : 'MCLAREN';
  const pitTime = round <= 4 ? 2.04 : round <= 9 ? 1.97 : round <= 13 ? 1.94 : 1.89;

  const mostDod = round <= 6 ? 'LEWIS HAMILTON' : round <= 12 ? 'KIMI ANTONELLI' : 'KIMI ANTONELLI';
  const mostOvertakes = round <= 8 ? 'LEWIS HAMILTON' : 'LEWIS HAMILTON';
  const mostOvertaken = round <= 9 ? 'VALTTERI BOTTAS' : 'ARVID LINDBLAD';

  return {
    '2026_wdc_top5': { status: 'live', value: wdcTop5, note: `After Round ${round}` },
    '2026_wcc_top5': { status: 'live', value: wccTop5, note: `After Round ${round}` },
    '2026_wcc_bottom3': { status: 'live', value: wccBottom3, note: `After Round ${round}` },
    '2026_drivers_top3': { status: 'pending', value: null, note: 'Published after Abu Dhabi' },
    '2026_tp_top3': { status: 'pending', value: null, note: 'Published after Abu Dhabi' },
    '2026_most_poles': { status: 'live', value: mostPoles, note: `${Math.max(2, Math.floor(round * 0.38))} poles` },
    '2026_most_gp_wins': { status: 'live', value: mostGpWins, note: `${Math.max(1, Math.floor(round * 0.34))} wins` },
    '2026_most_sprint_wins': { status: 'live', value: mostSprint, note: `${Math.min(4, Math.max(1, Math.floor(round / 4)))} sprint wins` },
    '2026_most_total_wins': { status: 'live', value: mostTotal },
    '2026_rus_vs_ant': { status: 'live', value: 'GEORGE RUSSELL', note: `RUS +${14 + round * 2} pts` },
    '2026_cadillac_pts': { status: 'live', value: cadillacPts, note: `Current total: ${cadillacPts} pts` },
    '2026_audi_pts': { status: 'live', value: audiPts, note: `Current total: ${audiPts} pts` },
    '2026_most_damage_driver': { status: 'live', value: damageDriver, note: 'Destructors Championship' },
    '2026_most_damage_team': { status: 'live', value: damageTeam, note: 'Destructors Championship' },
    '2026_most_dnf': { status: 'live', value: mostDnf, note: `${Math.min(6, Math.max(1, Math.floor(round / 2.6)))} DNFs` },
    '2026_fewest_dnf': { status: 'live', value: fewestDnf, note: '0 DNFs so far' },
    '2026_ham_keeps_seat': { status: 'live', value: 'JA', note: 'Still driving for Ferrari' },
    '2026_stroll_keeps_seat': { status: 'live', value: 'JA', note: 'Still driving for Aston Martin' },
    '2026_first_fired': { status: 'live', value: 'BLANKT', note: 'No mid-season seat changes yet' },
    '2026_ant_outqual_rus_5': {
      status: antOutqualDecided ? 'decided' : 'live',
      value: antOutqualDecided ? 'JA' : 'NEI',
      note: antOutqualDecided ? `Confirmed (${Math.min(7, round - 6)} times)` : `${Math.min(4, Math.floor(round / 2.5))} of 5 so far`,
    },
    '2026_fastest_pit_team': { status: 'live', value: pitTeam, note: `Best stop: ${pitTime.toFixed(2)}s` },
    '2026_fastest_pit_time': { status: 'live', value: pitTime, note: `Current record: ${pitTime.toFixed(2)}s` },
    '2026_most_dod': { status: 'live', value: mostDod, note: `${Math.max(1, Math.floor(round / 3.5))} awards` },
    '2026_most_overtakes': { status: 'live', value: mostOvertakes, note: `${round * 4 + 3} overtakes` },
    '2026_most_overtaken': { status: 'live', value: mostOvertaken, note: `${round * 4 + 7} times passed` },
    '2026_anyone_dies': { status: 'live', value: 'NEI' },
    '2026_who_dies': { status: 'live', value: 'N/A' },
    '2026_first_gp_win': {
      status: firstWinDecided ? 'decided' : 'live',
      value: firstWinDecided ? 'KIMI ANTONELLI' : 'INGEN',
      note: firstWinDecided ? 'Won Canadian GP (R7)!' : 'No maiden winner yet',
    },
    '2026_mclaren_more_pts': { status: 'live', value: 'NEI', note: 'Currently tracking below 2025 pace' },
  };
}

export const SEASON_2026: SeasonData = {
  year: 2026,
  title: '2026 F1 Tipping Championship',
  subtitle: 'New Regulations Era · Live Standings after Round 16 (Madrid GP)',
  totalRounds: 24,
  currentRound: 16,
  isCompleted: false,
  categories: CATEGORIES,
  questions: QUESTIONS,
  rounds: CALENDAR_2026.map((gp) => ({
    ...gp,
    results: buildRoundActuals2026(gp.round),
  })),
};
