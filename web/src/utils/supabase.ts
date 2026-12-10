const SUPABASE_URL = 'https://vfmunlwmkahodsoveydz.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_oyFY8f_HjPxc317g5MLQNA_i-697Jg8';

export interface SupabaseRaceResultRow {
  id: number;
  position: number | null;
  position_text: string;
  driver_name: string;
  team_name: string;
  grid_position: number | null;
  laps: number | null;
  time_or_status: string;
  points: number;
  fastest_lap: boolean;
}

/**
 * Fetches full race classification (P1..P22 + DNFs/DNS) directly from Supabase
 * for a given season year and round number.
 */
export async function fetchFullRaceClassification(
  seasonYear: number,
  round: number
): Promise<SupabaseRaceResultRow[]> {
  try {
    const raceUrl = `${SUPABASE_URL}/rest/v1/races?season_year=eq.${seasonYear}&round=eq.${round}&select=id&limit=1`;
    const raceRes = await fetch(raceUrl, {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Accept: 'application/json',
      },
    });
    if (!raceRes.ok) return [];
    const races = (await raceRes.json()) as { id: number }[];
    if (!races.length) return [];

    const raceId = races[0].id;
    const resultsUrl = `${SUPABASE_URL}/rest/v1/race_results?race_id=eq.${raceId}&select=id,position,position_text,driver_name,team_name,grid_position,laps,time_or_status,points,fastest_lap&order=position.asc.nullslast,id.asc`;
    const res = await fetch(resultsUrl, {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Accept: 'application/json',
      },
    });
    if (!res.ok) return [];
    return (await res.json()) as SupabaseRaceResultRow[];
  } catch {
    return [];
  }
}
