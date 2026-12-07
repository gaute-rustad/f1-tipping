import type { SeasonData } from '../types';
import { SEASON_2026 } from './season2026';
import { SEASON_2025 } from './season2025';
import { SEASON_2024 } from './season2024';

export const SEASONS: Record<2024 | 2025 | 2026, SeasonData> = {
  2026: SEASON_2026,
  2025: SEASON_2025,
  2024: SEASON_2024,
};

export const SEASON_YEARS: (2024 | 2025 | 2026)[] = [2026, 2025, 2024];
