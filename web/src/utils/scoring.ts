import type {
  AnswerValue,
  PlayerId,
  PlayerRoundStanding,
  Question,
  QuestionScoreDetail,
  RankingItem,
  RoundActuals,
  SeasonData,
} from '../types';
import { PLAYERS } from '../data/players';

function normalizeText(val: AnswerValue | null | undefined): string {
  if (val === null || val === undefined) return '';
  if (typeof val === 'number') return String(val);
  if (Array.isArray(val)) return val.map((v) => `${v.pos}:${v.value}`).join('|');
  return val
    .toString()
    .trim()
    .toUpperCase()
    .replace(/\s+/g, ' ')
    .replace(/,/g, '.');
}

function parseNumeric(val: AnswerValue | null | undefined): number | null {
  if (val === null || val === undefined) return null;
  if (typeof val === 'number') return Number.isFinite(val) ? val : null;
  if (Array.isArray(val)) return null;
  const cleaned = val.toString().replace(',', '.').match(/-?\d+(\.\d+)?/);
  if (!cleaned) return null;
  const num = parseFloat(cleaned[0]);
  return Number.isFinite(num) ? num : null;
}

function isBlankAnswer(val: AnswerValue | null | undefined): boolean {
  const n = normalizeText(val);
  return n === '' || n === 'N/A' || n === '-' || n === 'NONE' || n === 'INGEN';
}

export function getQuestionMaxPoints(q: Question): number {
  if (q.kind === 'ranking') {
    const sample = q.predictions.gaute;
    const len = Array.isArray(sample) ? sample.length : 1;
    return len * (q.pointsPerHit ?? 1);
  }
  if (q.customRule === 'first_fired_2026') return 2;
  if (q.customRule === 'first_gp_win_2026') return 3;
  if (q.customRule === 'who_dies_2026') return 10;
  if (q.customRule === 'who_dies_2025') return 20;
  return q.pointsPerHit ?? 1;
}

export function scoreQuestionForAllPlayers(
  q: Question,
  actual: { status: 'live' | 'decided' | 'pending'; value: AnswerValue | null } | undefined
): Record<PlayerId, QuestionScoreDetail> {
  const result = {} as Record<PlayerId, QuestionScoreDetail>;
  const maxPoints = getQuestionMaxPoints(q);

  if (!actual || actual.status === 'pending' || actual.value === null) {
    for (const p of PLAYERS) {
      result[p.id] = {
        questionId: q.id,
        points: 0,
        maxPoints,
        status: 'pending',
        isHit: false,
      };
    }
    return result;
  }

  // Handle closest-number questions across all players
  if (q.kind === 'closest') {
    const actualNum = parseNumeric(actual.value);
    if (actualNum === null) {
      for (const p of PLAYERS) {
        result[p.id] = {
          questionId: q.id,
          points: 0,
          maxPoints,
          status: actual.status,
          isHit: false,
        };
      }
      return result;
    }

    const roundFactor = q.customRule === 'closest_tenth' ? 10 : null;
    const targetVal = roundFactor ? Math.round(actualNum * roundFactor) / roundFactor : actualNum;

    let minDiff = Infinity;
    const diffs: Record<string, number> = {};
    for (const p of PLAYERS) {
      const guessNum = parseNumeric(q.predictions[p.id]);
      if (guessNum === null) {
        diffs[p.id] = Infinity;
      } else {
        const cmpVal = roundFactor ? Math.round(guessNum * roundFactor) / roundFactor : guessNum;
        const d = Math.abs(cmpVal - targetVal);
        diffs[p.id] = d;
        if (d < minDiff) minDiff = d;
      }
    }

    const pts = q.pointsPerHit ?? 1;
    for (const p of PLAYERS) {
      const isWinner = Math.abs(diffs[p.id] - minDiff) < 1e-6 && minDiff !== Infinity;
      result[p.id] = {
        questionId: q.id,
        points: isWinner ? pts : 0,
        maxPoints: pts,
        status: actual.status,
        isHit: isWinner,
      };
    }
    return result;
  }

  // Handle ranking questions: 1 point per exact position match
  if (q.kind === 'ranking') {
    const actualList = Array.isArray(actual.value) ? (actual.value as RankingItem[]) : [];
    const ptsPerSlot = q.pointsPerHit ?? 1;

    for (const p of PLAYERS) {
      const predList = Array.isArray(q.predictions[p.id]) ? (q.predictions[p.id] as RankingItem[]) : [];
      const slotHits = predList.map((predItem) => {
        const match = actualList.find((a) => a.pos === predItem.pos);
        if (!match) return false;
        const aNorm = normalizeText(match.value);
        const pNorm = normalizeText(predItem.value);
        // Allow surname match (e.g. "NORRIS" vs "LANDO NORRIS")
        return aNorm === pNorm || aNorm.endsWith(' ' + pNorm) || pNorm.endsWith(' ' + aNorm);
      });
      const hitsCount = slotHits.filter(Boolean).length;
      result[p.id] = {
        questionId: q.id,
        points: hitsCount * ptsPerSlot,
        maxPoints: predList.length * ptsPerSlot,
        status: actual.status,
        slotHits,
        isHit: hitsCount > 0,
      };
    }
    return result;
  }

  // Handle custom rules and single answers
  const actualNorm = normalizeText(actual.value);
  for (const p of PLAYERS) {
    const predNorm = normalizeText(q.predictions[p.id]);
    let pts = 0;

    if (q.customRule === 'first_fired_2026') {
      if (actualNorm === 'BLANKT' && predNorm === 'BLANKT') {
        pts = 2;
      } else if (actualNorm !== 'BLANKT' && actualNorm === predNorm) {
        pts = 1;
      }
    } else if (q.customRule === 'first_gp_win_2026') {
      if (actualNorm === 'INGEN' && predNorm === 'INGEN') {
        pts = 1;
      } else if (actualNorm !== 'INGEN' && actualNorm === predNorm) {
        pts = 3;
      }
    } else if (q.customRule === 'who_dies_2026') {
      if (isBlankAnswer(q.predictions[p.id])) {
        pts = 0;
      } else if (actualNorm !== 'N/A' && actualNorm === predNorm) {
        pts = 10;
      } else if (actual.status === 'decided') {
        pts = -1;
      }
    } else if (q.customRule === 'who_dies_2025') {
      if (!isBlankAnswer(q.predictions[p.id]) && actualNorm === predNorm && actualNorm !== 'N/A') {
        pts = 20;
      }
    } else {
      const exactMatch =
        actualNorm !== '' &&
        (actualNorm === predNorm ||
          actualNorm.endsWith(' ' + predNorm) ||
          predNorm.endsWith(' ' + actualNorm));
      pts = exactMatch ? (q.pointsPerHit ?? 1) : 0;
    }

    result[p.id] = {
      questionId: q.id,
      points: pts,
      maxPoints,
      status: actual.status,
      isHit: pts > 0,
    };
  }

  return result;
}

export function computeStandingsForRound(
  season: SeasonData,
  roundIndex: number
): PlayerRoundStanding[] {
  const roundData: RoundActuals = season.rounds[roundIndex];
  const prevRoundStandings =
    roundIndex > 0 ? computeStandingsForRoundBase(season, season.rounds[roundIndex - 1]) : null;

  const current = computeStandingsForRoundBase(season, roundData);

  return current.map((row) => {
    const prev = prevRoundStandings?.find((p) => p.playerId === row.playerId) ?? null;
    return {
      ...row,
      prevRank: prev ? prev.rank : null,
      prevPoints: prev ? prev.points : null,
      deltaPoints: prev ? row.points - prev.points : row.points,
    };
  });
}

function computeStandingsForRoundBase(
  season: SeasonData,
  roundData: RoundActuals
): PlayerRoundStanding[] {
  const totals: Record<
    PlayerId,
    {
      points: number;
      decidedPoints: number;
      livePoints: number;
      correctCount: number;
      totalScoredSlots: number;
      byCategory: Record<string, number>;
      details: Record<string, QuestionScoreDetail>;
    }
  > = {} as never;

  for (const p of PLAYERS) {
    const byCategory: Record<string, number> = {};
    for (const cat of season.categories) {
      byCategory[cat] = 0;
    }
    totals[p.id] = {
      points: 0,
      decidedPoints: 0,
      livePoints: 0,
      correctCount: 0,
      totalScoredSlots: 0,
      byCategory,
      details: {},
    };
  }

  for (const q of season.questions) {
    const actual = roundData.results[q.id];
    const qScores = scoreQuestionForAllPlayers(q, actual);
    const isScored = actual && actual.status !== 'pending' && actual.value !== null;

    for (const p of PLAYERS) {
      const d = qScores[p.id];
      const t = totals[p.id];
      t.details[q.id] = d;
      t.points += d.points;
      if (d.status === 'decided') t.decidedPoints += d.points;
      if (d.status === 'live') t.livePoints += d.points;
      t.byCategory[q.category] = (t.byCategory[q.category] ?? 0) + d.points;

      if (isScored && q.customRule !== 'who_dies_2026' && q.customRule !== 'who_dies_2025') {
        if (q.kind === 'ranking' && d.slotHits) {
          t.totalScoredSlots += d.slotHits.length;
          t.correctCount += d.slotHits.filter(Boolean).length;
        } else {
          t.totalScoredSlots += 1;
          if (d.isHit) t.correctCount += 1;
        }
      }
    }
  }

  const list: PlayerRoundStanding[] = PLAYERS.map((p) => {
    const t = totals[p.id];
    return {
      playerId: p.id,
      rank: 1,
      prevRank: null,
      points: t.points,
      prevPoints: null,
      deltaPoints: 0,
      decidedPoints: t.decidedPoints,
      livePoints: t.livePoints,
      correctCount: t.correctCount,
      totalScoredSlots: t.totalScoredSlots,
      byCategory: t.byCategory,
      details: t.details,
    };
  });

  // Sort by total points desc, then decidedPoints desc, then correctCount desc, then name
  list.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.decidedPoints !== a.decidedPoints) return b.decidedPoints - a.decidedPoints;
    if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
    return a.playerId.localeCompare(b.playerId);
  });

  // Assign ranks (standard competition ranking 1, 1, 3...)
  let currentRank = 1;
  for (let i = 0; i < list.length; i++) {
    if (i > 0 && list[i].points < list[i - 1].points) {
      currentRank = i + 1;
    }
    list[i].rank = currentRank;
  }

  return list;
}

export function computeSeasonHistory(season: SeasonData): {
  round: number;
  gpName: string;
  countryCode: string;
  scores: Record<PlayerId, number>;
  ranks: Record<PlayerId, number>;
}[] {
  return season.rounds.map((r) => {
    const standings = computeStandingsForRoundBase(season, r);
    const scores = {} as Record<PlayerId, number>;
    const ranks = {} as Record<PlayerId, number>;
    for (const s of standings) {
      scores[s.playerId] = s.points;
      ranks[s.playerId] = s.rank;
    }
    return {
      round: r.round,
      gpName: r.gpName,
      countryCode: r.countryCode,
      scores,
      ranks,
    };
  });
}

export function formatAnswer(val: AnswerValue | null | undefined, unit?: string): string {
  if (val === null || val === undefined) return 'TBD';
  if (Array.isArray(val)) {
    return val.map((item) => `${item.pos}. ${item.value}`).join(' · ');
  }
  const str = String(val);
  if (unit && !str.toUpperCase().includes(unit.toUpperCase())) {
    return `${str} ${unit}`;
  }
  return str;
}
