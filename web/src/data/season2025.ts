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

const CATEGORIES = [
  'Mesterskap',
  'Seire & Poles',
  'Rookies & Dueller',
  'Krasj, DNF & Pit-Stops',
  'Kåringer & Spesial',
];

const QUESTIONS: Question[] = [
  {
    id: '2025_wdc_winner',
    category: 'Mesterskap',
    prompt: 'Hvem vinner VM?',
    kind: 'single',
    predictions: {
      gaute: 'LANDO NORRIS',
      magnus: 'MAX VERSTAPPEN',
      gudmund: 'CHARLES LECLERC',
      kristian: 'LANDO NORRIS',
      henrik: 'OSCAR PIASTRI',
      ingrid: 'LEWIS HAMILTON',
    },
  },
  {
    id: '2025_wdc_top5',
    category: 'Mesterskap',
    prompt: '1.–5. plass 2025?',
    kind: 'ranking',
    ruleNote: '1 poeng per riktig plassering',
    predictions: {
      gaute: r5('NORRIS', 'VERSTAPPEN', 'LECLERC', 'PIASTRI', 'HAMILTON'),
      magnus: r5('VERSTAPPEN', 'NORRIS', 'PIASTRI', 'LECLERC', 'RUSSELL'),
      gudmund: r5('LECLERC', 'NORRIS', 'VERSTAPPEN', 'HAMILTON', 'PIASTRI'),
      kristian: r5('NORRIS', 'PIASTRI', 'VERSTAPPEN', 'LECLERC', 'RUSSELL'),
      henrik: r5('PIASTRI', 'NORRIS', 'VERSTAPPEN', 'RUSSELL', 'LECLERC'),
      ingrid: r5('HAMILTON', 'LECLERC', 'NORRIS', 'VERSTAPPEN', 'PIASTRI'),
    },
  },
  {
    id: '2025_wcc_top5',
    category: 'Mesterskap',
    prompt: '1.–5. plass i konstruktørmesterskapet?',
    kind: 'ranking',
    ruleNote: '1 poeng per riktig plassering',
    predictions: {
      gaute: r5('MCLAREN', 'FERRARI', 'RED BULL', 'MERCEDES', 'ASTON MARTIN'),
      magnus: r5('MCLAREN', 'MERCEDES', 'RED BULL', 'FERRARI', 'WILLIAMS'),
      gudmund: r5('FERRARI', 'MCLAREN', 'RED BULL', 'MERCEDES', 'ALPINE'),
      kristian: r5('MCLAREN', 'FERRARI', 'MERCEDES', 'RED BULL', 'WILLIAMS'),
      henrik: r5('MCLAREN', 'RED BULL', 'MERCEDES', 'FERRARI', 'WILLIAMS'),
      ingrid: r5('FERRARI', 'MCLAREN', 'MERCEDES', 'RED BULL', 'ASTON MARTIN'),
    },
  },
  {
    id: '2025_wcc_last',
    category: 'Mesterskap',
    prompt: 'Hvilket lag ender på siste plass i konstruktørmesterskapet?',
    kind: 'single',
    predictions: {
      gaute: 'KICK SAUBER',
      magnus: 'KICK SAUBER',
      gudmund: 'HAAS',
      kristian: 'KICK SAUBER',
      henrik: 'ALPINE',
      ingrid: 'KICK SAUBER',
    },
  },
  {
    id: '2025_rb_more_pts',
    category: 'Mesterskap',
    prompt: 'Tar Red Bull flere poeng i 2025 enn de gjorde i 2024?',
    kind: 'single',
    predictions: {
      gaute: 'NEI',
      magnus: 'NEI',
      gudmund: 'JA',
      kristian: 'NEI',
      henrik: 'NEI',
      ingrid: 'NEI',
    },
  },
  {
    id: '2025_most_poles',
    category: 'Seire & Poles',
    prompt: 'Flest pole positions?',
    kind: 'single',
    predictions: {
      gaute: 'MAX VERSTAPPEN',
      magnus: 'LANDO NORRIS',
      gudmund: 'CHARLES LECLERC',
      kristian: 'MAX VERSTAPPEN',
      henrik: 'OSCAR PIASTRI',
      ingrid: 'LANDO NORRIS',
    },
  },
  {
    id: '2025_most_gp_wins',
    category: 'Seire & Poles',
    prompt: 'Flest GP-seire?',
    kind: 'single',
    predictions: {
      gaute: 'LANDO NORRIS',
      magnus: 'MAX VERSTAPPEN',
      gudmund: 'CHARLES LECLERC',
      kristian: 'LANDO NORRIS',
      henrik: 'OSCAR PIASTRI',
      ingrid: 'LANDO NORRIS',
    },
  },
  {
    id: '2025_most_sprint_wins',
    category: 'Seire & Poles',
    prompt: 'Flest Sprint-seire?',
    kind: 'single',
    predictions: {
      gaute: 'LANDO NORRIS',
      magnus: 'MAX VERSTAPPEN',
      gudmund: 'MAX VERSTAPPEN',
      kristian: 'OSCAR PIASTRI',
      henrik: 'MAX VERSTAPPEN',
      ingrid: 'LEWIS HAMILTON',
    },
  },
  {
    id: '2025_most_total_wins',
    category: 'Seire & Poles',
    prompt: 'Flest seire totalt?',
    kind: 'single',
    predictions: {
      gaute: 'LANDO NORRIS',
      magnus: 'MAX VERSTAPPEN',
      gudmund: 'CHARLES LECLERC',
      kristian: 'LANDO NORRIS',
      henrik: 'OSCAR PIASTRI',
      ingrid: 'LANDO NORRIS',
    },
  },
  {
    id: '2025_top3_rookies',
    category: 'Rookies & Dueller',
    prompt: 'Topp 3 rookies?',
    kind: 'ranking',
    ruleNote: '1 poeng per riktig plassering',
    predictions: {
      gaute: r3('LAWSON', 'ANTONELLI', 'BEARMAN'),
      magnus: r3('ANTONELLI', 'HADJAR', 'BEARMAN'),
      gudmund: r3('ANTONELLI', 'LAWSON', 'HADJAR'),
      kristian: r3('ANTONELLI', 'BEARMAN', 'LAWSON'),
      henrik: r3('ANTONELLI', 'HADJAR', 'LAWSON'),
      ingrid: r3('ANTONELLI', 'LAWSON', 'BEARMAN'),
    },
  },
  {
    id: '2025_ham_vs_lec',
    category: 'Rookies & Dueller',
    prompt: 'I 2024 slo Leclerc Sainz med 66 poeng. Gjør Hamilton det bedre i 2025 sammenlignet med Leclerc?',
    kind: 'single',
    predictions: {
      gaute: 'NEI',
      magnus: 'JA',
      gudmund: 'JA',
      kristian: 'NEI',
      henrik: 'JA',
      ingrid: 'JA',
    },
  },
  {
    id: '2025_gas_vs_oco',
    category: 'Rookies & Dueller',
    prompt: 'Gasly vs Ocon i VM?',
    kind: 'single',
    predictions: {
      gaute: 'GASLY',
      magnus: 'OCON',
      gudmund: 'GASLY',
      kristian: 'GASLY',
      henrik: 'OCON',
      ingrid: 'GASLY',
    },
  },
  {
    id: '2025_rookies_60_pts',
    category: 'Rookies & Dueller',
    prompt: 'Hvilke rookies får 60+ poeng totalt?',
    kind: 'single',
    predictions: {
      gaute: 'LAWSON OG ANTONELLI',
      magnus: 'ANTONELLI',
      gudmund: 'ANTONELLI',
      kristian: 'LAWSON OG ANTONELLI',
      henrik: 'ANTONELLI OG HADJAR',
      ingrid: 'ANTONELLI',
    },
  },
  {
    id: '2025_rookies_keep_seat',
    category: 'Rookies & Dueller',
    prompt: 'Hvor mange av årets rookies beholder jobben ut sesongen?',
    kind: 'single',
    predictions: {
      gaute: 'ALLE SEKS',
      magnus: 'FEM',
      gudmund: 'FIRE',
      kristian: 'FEM',
      henrik: 'FEM',
      ingrid: 'ALLE SEKS',
    },
  },
  {
    id: '2025_ant_outqual_rus_3',
    category: 'Rookies & Dueller',
    prompt: 'Klarer Antonelli å utkvalifisere Russell tre eller flere ganger?',
    kind: 'single',
    predictions: {
      gaute: 'NEI',
      magnus: 'JA',
      gudmund: 'JA',
      kristian: 'JA',
      henrik: 'JA',
      ingrid: 'JA',
    },
  },
  {
    id: '2025_damage_driver',
    category: 'Krasj, DNF & Pit-Stops',
    prompt: 'Mest bil ødelagt (fører)?',
    kind: 'single',
    predictions: {
      gaute: 'ISACK HADJAR',
      magnus: 'JACK DOOHAN',
      gudmund: 'GABRIEL BORTOLETO',
      kristian: 'OLLIE BEARMAN',
      henrik: 'LANCE STROLL',
      ingrid: 'ISACK HADJAR',
    },
  },
  {
    id: '2025_damage_team',
    category: 'Krasj, DNF & Pit-Stops',
    prompt: 'Mest bil ødelagt (lag)?',
    kind: 'single',
    predictions: {
      gaute: 'RACING BULLS',
      magnus: 'ALPINE',
      gudmund: 'HAAS',
      kristian: 'WILLIAMS',
      henrik: 'ALPINE',
      ingrid: 'RACING BULLS',
    },
  },
  {
    id: '2025_most_dnf',
    category: 'Krasj, DNF & Pit-Stops',
    prompt: 'Flest DNF?',
    kind: 'single',
    predictions: {
      gaute: 'ISACK HADJAR',
      magnus: 'FERNANDO ALONSO',
      gudmund: 'CARLOS SAINZ',
      kristian: 'NICO HULKENBERG',
      henrik: 'GABRIEL BORTOLETO',
      ingrid: 'FERNANDO ALONSO',
    },
  },
  {
    id: '2025_fewest_dnf',
    category: 'Krasj, DNF & Pit-Stops',
    prompt: 'Færrest DNF av førerne som kjører hele sesongen?',
    kind: 'single',
    predictions: {
      gaute: 'OSCAR PIASTRI',
      magnus: 'GEORGE RUSSELL',
      gudmund: 'MAX VERSTAPPEN',
      kristian: 'GEORGE RUSSELL',
      henrik: 'OSCAR PIASTRI',
      ingrid: 'LANDO NORRIS',
    },
  },
  {
    id: '2025_fastest_pit_team',
    category: 'Krasj, DNF & Pit-Stops',
    prompt: 'Hvilket lag har raskeste Pit-Stop?',
    kind: 'single',
    predictions: {
      gaute: 'RED BULL',
      magnus: 'MCLAREN',
      gudmund: 'FERRARI',
      kristian: 'RED BULL',
      henrik: 'MCLAREN',
      ingrid: 'FERRARI',
    },
  },
  {
    id: '2025_fastest_pit_time',
    category: 'Krasj, DNF & Pit-Stops',
    prompt: 'Hvor raskt er raskeste Pit-Stop i 2025?',
    kind: 'closest',
    unit: 's',
    ruleNote: 'Nærmeste tid får poeng',
    predictions: {
      gaute: 1.91,
      magnus: 1.88,
      gudmund: 1.95,
      kristian: 1.86,
      henrik: 1.98,
      ingrid: 1.93,
    },
  },
  {
    id: '2025_most_dod',
    category: 'Kåringer & Spesial',
    prompt: 'Flest Driver of the Day (DOD)?',
    kind: 'single',
    predictions: {
      gaute: 'LANDO NORRIS',
      magnus: 'MAX VERSTAPPEN',
      gudmund: 'LEWIS HAMILTON',
      kristian: 'OSCAR PIASTRI',
      henrik: 'MAX VERSTAPPEN',
      ingrid: 'LEWIS HAMILTON',
    },
  },
  {
    id: '2025_drivers_top3',
    category: 'Kåringer & Spesial',
    prompt: 'Topp 3 rangert av førerne?',
    kind: 'ranking',
    ruleNote: '1 poeng per riktig plassering',
    predictions: {
      gaute: r3('NORRIS', 'LECLERC', 'VERSTAPPEN'),
      magnus: r3('VERSTAPPEN', 'NORRIS', 'PIASTRI'),
      gudmund: r3('VERSTAPPEN', 'LECLERC', 'NORRIS'),
      kristian: r3('NORRIS', 'VERSTAPPEN', 'PIASTRI'),
      henrik: r3('VERSTAPPEN', 'PIASTRI', 'NORRIS'),
      ingrid: r3('NORRIS', 'VERSTAPPEN', 'LECLERC'),
    },
  },
  {
    id: '2025_tp_top3',
    category: 'Kåringer & Spesial',
    prompt: 'Topp 3 rangert av laglederne?',
    kind: 'ranking',
    ruleNote: '1 poeng per riktig plassering',
    predictions: {
      gaute: r3('NORRIS', 'VERSTAPPEN', 'LECLERC'),
      magnus: r3('VERSTAPPEN', 'NORRIS', 'PIASTRI'),
      gudmund: r3('VERSTAPPEN', 'NORRIS', 'LECLERC'),
      kristian: r3('NORRIS', 'VERSTAPPEN', 'PIASTRI'),
      henrik: r3('VERSTAPPEN', 'PIASTRI', 'RUSSELL'),
      ingrid: r3('NORRIS', 'PIASTRI', 'VERSTAPPEN'),
    },
  },
  {
    id: '2025_anyone_dies',
    category: 'Kåringer & Spesial',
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
    id: '2025_who_dies',
    category: 'Kåringer & Spesial',
    prompt: 'Hvis ja, hvem (20 poeng for riktig svar)?',
    kind: 'custom',
    customRule: 'who_dies_2025',
    ruleNote: '20 poeng for riktig svar',
    predictions: {
      gaute: 'N/A',
      magnus: 'N/A',
      gudmund: 'N/A',
      kristian: 'N/A',
      henrik: 'N/A',
      ingrid: 'N/A',
    },
  },
];

const CALENDAR_2025 = [
  { round: 1, gpName: 'Australian GP', circuit: 'Melbourne', countryCode: 'AUS', date: '16 Mar 2025', winner: 'LANDO NORRIS', winnerTeam: 'McLaren' },
  { round: 2, gpName: 'Chinese GP', circuit: 'Shanghai', countryCode: 'CHN', date: '23 Mar 2025', winner: 'OSCAR PIASTRI', winnerTeam: 'McLaren' },
  { round: 3, gpName: 'Japanese GP', circuit: 'Suzuka', countryCode: 'JPN', date: '06 Apr 2025', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull' },
  { round: 4, gpName: 'Bahrain GP', circuit: 'Sakhir', countryCode: 'BHR', date: '13 Apr 2025', winner: 'OSCAR PIASTRI', winnerTeam: 'McLaren' },
  { round: 5, gpName: 'Saudi Arabian GP', circuit: 'Jeddah', countryCode: 'KSA', date: '20 Apr 2025', winner: 'OSCAR PIASTRI', winnerTeam: 'McLaren' },
  { round: 6, gpName: 'Miami GP', circuit: 'Miami', countryCode: 'USA', date: '04 May 2025', winner: 'OSCAR PIASTRI', winnerTeam: 'McLaren' },
  { round: 7, gpName: 'Emilia Romagna GP', circuit: 'Imola', countryCode: 'ITA', date: '18 May 2025', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull' },
  { round: 8, gpName: 'Monaco GP', circuit: 'Monte Carlo', countryCode: 'MON', date: '25 May 2025', winner: 'LANDO NORRIS', winnerTeam: 'McLaren' },
  { round: 9, gpName: 'Spanish GP', circuit: 'Barcelona', countryCode: 'ESP', date: '01 Jun 2025', winner: 'OSCAR PIASTRI', winnerTeam: 'McLaren' },
  { round: 10, gpName: 'Canadian GP', circuit: 'Montreal', countryCode: 'CAN', date: '15 Jun 2025', winner: 'GEORGE RUSSELL', winnerTeam: 'Mercedes' },
  { round: 11, gpName: 'Austrian GP', circuit: 'Spielberg', countryCode: 'AUT', date: '29 Jun 2025', winner: 'LANDO NORRIS', winnerTeam: 'McLaren' },
  { round: 12, gpName: 'British GP', circuit: 'Silverstone', countryCode: 'GBR', date: '06 Jul 2025', winner: 'LANDO NORRIS', winnerTeam: 'McLaren' },
  { round: 13, gpName: 'Belgian GP', circuit: 'Spa', countryCode: 'BEL', date: '27 Jul 2025', winner: 'OSCAR PIASTRI', winnerTeam: 'McLaren' },
  { round: 14, gpName: 'Hungarian GP', circuit: 'Hungaroring', countryCode: 'HUN', date: '03 Aug 2025', winner: 'LANDO NORRIS', winnerTeam: 'McLaren' },
  { round: 15, gpName: 'Dutch GP', circuit: 'Zandvoort', countryCode: 'NED', date: '31 Aug 2025', winner: 'OSCAR PIASTRI', winnerTeam: 'McLaren' },
  { round: 16, gpName: 'Italian GP', circuit: 'Monza', countryCode: 'ITA', date: '07 Sep 2025', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull' },
  { round: 17, gpName: 'Azerbaijan GP', circuit: 'Baku', countryCode: 'AZE', date: '21 Sep 2025', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull' },
  { round: 18, gpName: 'Singapore GP', circuit: 'Marina Bay', countryCode: 'SGP', date: '05 Oct 2025', winner: 'GEORGE RUSSELL', winnerTeam: 'Mercedes' },
  { round: 19, gpName: 'United States GP', circuit: 'Austin', countryCode: 'USA', date: '19 Oct 2025', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull' },
  { round: 20, gpName: 'Mexico City GP', circuit: 'Mexico City', countryCode: 'MEX', date: '26 Oct 2025', winner: 'LANDO NORRIS', winnerTeam: 'McLaren' },
  { round: 21, gpName: 'São Paulo GP', circuit: 'Interlagos', countryCode: 'BRA', date: '09 Nov 2025', winner: 'LANDO NORRIS', winnerTeam: 'McLaren' },
  { round: 22, gpName: 'Las Vegas GP', circuit: 'Las Vegas', countryCode: 'USA', date: '22 Nov 2025', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull' },
  { round: 23, gpName: 'Qatar GP', circuit: 'Lusail', countryCode: 'QAT', date: '30 Nov 2025', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull' },
  { round: 24, gpName: 'Abu Dhabi GP', circuit: 'Yas Marina', countryCode: 'UAE', date: '07 Dec 2025', winner: 'MAX VERSTAPPEN', winnerTeam: 'Red Bull' },
];

function buildRoundActuals2025(round: number): RoundActuals['results'] {
  const final = round === 24;
  const st = final ? 'decided' : 'live';

  const wdcTop5 =
    round <= 4
      ? r5('NORRIS', 'PIASTRI', 'VERSTAPPEN', 'RUSSELL', 'LECLERC')
      : round <= 15
      ? r5('PIASTRI', 'NORRIS', 'VERSTAPPEN', 'RUSSELL', 'LECLERC')
      : round <= 20
      ? r5('NORRIS', 'PIASTRI', 'VERSTAPPEN', 'RUSSELL', 'LECLERC')
      : r5('NORRIS', 'VERSTAPPEN', 'PIASTRI', 'RUSSELL', 'LECLERC');

  const wccTop5 =
    round <= 10
      ? r5('MCLAREN', 'MERCEDES', 'RED BULL', 'FERRARI', 'WILLIAMS')
      : round <= 18
      ? r5('MCLAREN', 'FERRARI', 'MERCEDES', 'RED BULL', 'WILLIAMS')
      : r5('MCLAREN', 'MERCEDES', 'RED BULL', 'FERRARI', 'WILLIAMS');

  const leader = wdcTop5[0].value === 'NORRIS' ? 'LANDO NORRIS' : 'OSCAR PIASTRI';
  const mostPoles = round <= 12 ? 'OSCAR PIASTRI' : 'MAX VERSTAPPEN';
  const mostGpWins = round <= 16 ? 'OSCAR PIASTRI' : round <= 21 ? 'LANDO NORRIS' : 'MAX VERSTAPPEN';
  const mostSprint = round <= 10 ? 'LEWIS HAMILTON' : 'MAX VERSTAPPEN';

  return {
    '2025_wdc_winner': { status: st, value: leader },
    '2025_wdc_top5': { status: st, value: wdcTop5 },
    '2025_wcc_top5': { status: st, value: wccTop5 },
    '2025_wcc_last': { status: st, value: round <= 12 ? 'KICK SAUBER' : 'ALPINE' },
    '2025_rb_more_pts': { status: st, value: 'NEI' },
    '2025_most_poles': { status: st, value: mostPoles },
    '2025_most_gp_wins': { status: st, value: mostGpWins },
    '2025_most_sprint_wins': { status: st, value: mostSprint },
    '2025_most_total_wins': { status: st, value: round <= 16 ? 'OSCAR PIASTRI' : 'MAX VERSTAPPEN' },
    '2025_top3_rookies': { status: st, value: round <= 10 ? r3('ANTONELLI', 'HADJAR', 'BEARMAN') : r3('ANTONELLI', 'HADJAR', 'BEARMAN') },
    '2025_ham_vs_lec': { status: st, value: 'NEI' },
    '2025_gas_vs_oco': { status: st, value: round <= 14 ? 'GASLY' : 'OCON' },
    '2025_rookies_60_pts': { status: st, value: 'ANTONELLI' },
    '2025_rookies_keep_seat': { status: round >= 7 ? 'decided' : 'live', value: round >= 7 ? 'FEM' : 'ALLE SEKS', note: round >= 7 ? 'Doohan replaced after Miami' : undefined },
    '2025_ant_outqual_rus_3': { status: round >= 15 ? 'decided' : 'live', value: round >= 15 ? 'JA' : 'NEI' },
    '2025_damage_driver': { status: st, value: round <= 12 ? 'JACK DOOHAN' : 'GABRIEL BORTOLETO' },
    '2025_damage_team': { status: st, value: 'ALPINE' },
    '2025_most_dnf': { status: st, value: round <= 12 ? 'FERNANDO ALONSO' : 'CARLOS SAINZ' },
    '2025_fewest_dnf': { status: st, value: 'GEORGE RUSSELL' },
    '2025_fastest_pit_team': { status: st, value: round <= 14 ? 'MCLAREN' : 'FERRARI' },
    '2025_fastest_pit_time': { status: st, value: round <= 12 ? 1.94 : 1.91 },
    '2025_most_dod': { status: st, value: 'MAX VERSTAPPEN' },
    '2025_drivers_top3': { status: final ? 'decided' : 'pending', value: final ? r3('VERSTAPPEN', 'NORRIS', 'PIASTRI') : null },
    '2025_tp_top3': { status: final ? 'decided' : 'pending', value: final ? r3('VERSTAPPEN', 'NORRIS', 'PIASTRI') : null },
    '2025_anyone_dies': { status: st, value: 'NEI' },
    '2025_who_dies': { status: st, value: 'N/A' },
  };
}

export const SEASON_2025: SeasonData = {
  year: 2025,
  title: '2025 F1 Tipping Championship',
  subtitle: 'Completed Season · Final Standings after Round 24 (Abu Dhabi GP)',
  totalRounds: 24,
  currentRound: 24,
  isCompleted: true,
  categories: CATEGORIES,
  questions: QUESTIONS,
  rounds: CALENDAR_2025.map((gp) => ({
    ...gp,
    results: buildRoundActuals2025(gp.round),
  })),
};
