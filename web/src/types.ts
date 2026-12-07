export type PlayerId = 'gaute' | 'magnus' | 'gudmund' | 'kristian' | 'henrik' | 'ingrid';

export interface Player {
  id: PlayerId;
  name: string;
  code: string; // 3-letter F1 timing tower code
  color: string;
  tagline: string;
  isRealSheet?: boolean;
}

export type QuestionKind = 'single' | 'ranking' | 'closest' | 'custom';

export type QuestionStatus = 'live' | 'decided' | 'pending';

export interface RankingItem {
  pos: number;
  value: string;
}

export type AnswerValue = string | number | RankingItem[];

export interface Question {
  id: string;
  category: string;
  prompt: string;
  kind: QuestionKind;
  /** Default 1 point per correct answer or per correct rank slot */
  pointsPerHit?: number;
  /** Optional helper text explaining special scoring rules */
  ruleNote?: string;
  /** For closest-number questions */
  unit?: string;
  /** Optional custom scoring rule identifier */
  customRule?: 'first_fired_2026' | 'first_gp_win_2026' | 'who_dies_2026' | 'who_dies_2025' | 'closest_tenth';
  /** Predictions by playerId */
  predictions: Record<PlayerId, AnswerValue>;
}

export interface RoundActuals {
  round: number;
  gpName: string;
  circuit: string;
  countryCode: string;
  date: string;
  winner: string;
  winnerTeam: string;
  /** Map from questionId -> { status, value } */
  results: Record<
    string,
    {
      status: QuestionStatus;
      value: AnswerValue | null;
      note?: string;
    }
  >;
}

export interface SeasonData {
  year: 2024 | 2025 | 2026;
  title: string;
  subtitle: string;
  totalRounds: number;
  currentRound: number;
  isCompleted: boolean;
  categories: string[];
  questions: Question[];
  rounds: RoundActuals[];
}

export interface QuestionScoreDetail {
  questionId: string;
  points: number;
  maxPoints: number;
  status: QuestionStatus;
  /** For ranking questions: array of booleans indicating which slots matched */
  slotHits?: boolean[];
  isHit: boolean;
}

export interface PlayerRoundStanding {
  playerId: PlayerId;
  rank: number;
  prevRank: number | null;
  points: number;
  prevPoints: number | null;
  deltaPoints: number;
  decidedPoints: number;
  livePoints: number;
  correctCount: number;
  totalScoredSlots: number;
  byCategory: Record<string, number>;
  details: Record<string, QuestionScoreDetail>;
}
