import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Flag,
  Gauge,
  Lock,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import { PLAYERS } from '../data/players';
import type { PlayerId } from '../types';

const DRIVERS = [
  'KIMI ANTONELLI',
  'GEORGE RUSSELL',
  'MAX VERSTAPPEN',
  'LANDO NORRIS',
  'OSCAR PIASTRI',
  'CHARLES LECLERC',
  'LEWIS HAMILTON',
  'ISACK HADJAR',
  'LIAM LAWSON',
  'ARVID LINDBLAD',
  'PIERRE GASLY',
  'FRANCO COLAPINTO',
  'OLLIE BEARMAN',
  'GABRIEL BORTOLETO',
  'NICO HULKENBERG',
  'CARLOS SAINZ',
  'ALEX ALBON',
  'FERNANDO ALONSO',
  'LANCE STROLL',
  'VALTTERI BOTTAS',
  'SERGIO PEREZ',
];

interface WeekendPick {
  p1: string;
  p2: string;
  p3: string;
  firstDnf: string;
  safetyCar: 'JA' | 'NEI';
  overtakes: number;
  fastestLap: string;
  mostPlacesGained: string;
}

const DEMO_PICKS: Record<PlayerId, WeekendPick> = {
  gaute: {
    p1: 'GEORGE RUSSELL',
    p2: 'KIMI ANTONELLI',
    p3: 'MAX VERSTAPPEN',
    firstDnf: 'LANCE STROLL',
    safetyCar: 'JA',
    overtakes: 48,
    fastestLap: 'KIMI ANTONELLI',
    mostPlacesGained: 'MAX VERSTAPPEN',
  },
  magnus: {
    p1: 'KIMI ANTONELLI',
    p2: 'GEORGE RUSSELL',
    p3: 'LANDO NORRIS',
    firstDnf: 'VALTTERI BOTTAS',
    safetyCar: 'JA',
    overtakes: 52,
    fastestLap: 'MAX VERSTAPPEN',
    mostPlacesGained: 'LEWIS HAMILTON',
  },
  gudmund: {
    p1: 'CHARLES LECLERC',
    p2: 'KIMI ANTONELLI',
    p3: 'MAX VERSTAPPEN',
    firstDnf: 'FRANCO COLAPINTO',
    safetyCar: 'JA',
    overtakes: 39,
    fastestLap: 'CHARLES LECLERC',
    mostPlacesGained: 'FERNANDO ALONSO',
  },
  kristian: {
    p1: 'KIMI ANTONELLI',
    p2: 'MAX VERSTAPPEN',
    p3: 'GEORGE RUSSELL',
    firstDnf: 'LANCE STROLL',
    safetyCar: 'NEI',
    overtakes: 44,
    fastestLap: 'KIMI ANTONELLI',
    mostPlacesGained: 'OSCAR PIASTRI',
  },
  henrik: {
    p1: 'MAX VERSTAPPEN',
    p2: 'KIMI ANTONELLI',
    p3: 'LEWIS HAMILTON',
    firstDnf: 'SERGIO PEREZ',
    safetyCar: 'JA',
    overtakes: 61,
    fastestLap: 'LANDO NORRIS',
    mostPlacesGained: 'MAX VERSTAPPEN',
  },
  ingrid: {
    p1: 'KIMI ANTONELLI',
    p2: 'LANDO NORRIS',
    p3: 'MAX VERSTAPPEN',
    firstDnf: 'LANCE STROLL',
    safetyCar: 'JA',
    overtakes: 50,
    fastestLap: 'GEORGE RUSSELL',
    mostPlacesGained: 'LEWIS HAMILTON',
  },
};

interface LiveRaceState {
  lap: number;
  totalLaps: number;
  trackStatus: 'GREEN' | 'SAFETY CAR' | 'CHEQUERED';
  podium: [string, string, string];
  firstDnf: string | null;
  firstDnfNote: string;
  safetyCar: 'JA' | 'NEI';
  safetyCarDecided: boolean;
  overtakes: number;
  fastestLap: string;
  mostPlacesGained: string;
  tickerEvent: string;
}

function getLiveRaceState(lap: number): LiveRaceState {
  const totalLaps = 57;
  const trackStatus: LiveRaceState['trackStatus'] =
    lap >= totalLaps ? 'CHEQUERED' : lap >= 28 && lap <= 32 ? 'SAFETY CAR' : 'GREEN';

  const podium: [string, string, string] =
    lap <= 12
      ? ['GEORGE RUSSELL', 'KIMI ANTONELLI', 'MAX VERSTAPPEN']
      : lap <= 27
      ? ['KIMI ANTONELLI', 'GEORGE RUSSELL', 'LANDO NORRIS']
      : lap <= 42
      ? ['KIMI ANTONELLI', 'MAX VERSTAPPEN', 'GEORGE RUSSELL']
      : lap <= 51
      ? ['KIMI ANTONELLI', 'LANDO NORRIS', 'MAX VERSTAPPEN']
      : ['KIMI ANTONELLI', 'GEORGE RUSSELL', 'MAX VERSTAPPEN'];

  const firstDnf = lap >= 14 ? 'LANCE STROLL' : null;
  const firstDnfNote = lap >= 14 ? 'Lap 14 · Hydraulics (Locked)' : 'All 22 cars running';

  const safetyCarDecided = lap >= 28;
  const safetyCar: 'JA' | 'NEI' = safetyCarDecided ? 'JA' : 'NEI';

  const overtakes = Math.min(51, Math.round((lap / totalLaps) * 51));

  const fastestLap =
    lap <= 18
      ? 'GEORGE RUSSELL'
      : lap <= 35
      ? 'MAX VERSTAPPEN'
      : lap <= 46
      ? 'CHARLES LECLERC'
      : 'KIMI ANTONELLI';

  const mostPlacesGained =
    lap <= 22 ? 'LEWIS HAMILTON' : lap <= 40 ? 'OSCAR PIASTRI' : 'MAX VERSTAPPEN';

  let tickerEvent = 'Clean start off the line in Sakhir — Mercedes 1-2 through Turn 1';
  if (lap >= 57) tickerEvent = 'CHEQUERED FLAG! Kimi Antonelli wins the 2027 Bahrain GP ahead of Russell & Verstappen.';
  else if (lap >= 52) tickerEvent = 'Lap 52: Russell re-passes Norris into Turn 1 for P2; Verstappen holds P3!';
  else if (lap >= 47) tickerEvent = 'Lap 47: Kimi Antonelli sets purple fastest lap (1:32.418) on fresh softs!';
  else if (lap >= 43) tickerEvent = 'Lap 43: Norris undercuts Russell for P2 — fierce battle for the podium!';
  else if (lap >= 33) tickerEvent = 'Lap 33: GREEN FLAG! Racing resumes after Safety Car restart — overtakes surging.';
  else if (lap >= 28) tickerEvent = 'Lap 28: SAFETY CAR DEPLOYED! Debris at Turn 4 after midfield contact.';
  else if (lap >= 19) tickerEvent = 'Lap 19: Pit window opens — Verstappen clocks purple sector on fresh mediums.';
  else if (lap >= 14) tickerEvent = 'Lap 14: FIRST DNF! Lance Stroll pulls off at Turn 10 with a hydraulic issue.';
  else if (lap >= 13) tickerEvent = 'Lap 13: Antonelli dives inside Russell into Turn 1 to take the race lead!';

  return {
    lap,
    totalLaps,
    trackStatus,
    podium,
    firstDnf,
    firstDnfNote,
    safetyCar,
    safetyCarDecided,
    overtakes,
    fastestLap,
    mostPlacesGained,
    tickerEvent,
  };
}

export const WeekendPickemView: React.FC = () => {
  const [mode, setMode] = useState<'live' | 'entry'>('live');
  const [lap, setLap] = useState<number>(34);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Pre-race entry form state
  const [submitter, setSubmitter] = useState<PlayerId>('kristian');
  const [lockedPlayers, setLockedPlayers] = useState<Record<PlayerId, boolean>>({
    gaute: true,
    magnus: true,
    gudmund: true,
    kristian: false,
    henrik: false,
    ingrid: false,
  });
  const [formPick, setFormPick] = useState<WeekendPick>({
    p1: '',
    p2: '',
    p3: '',
    firstDnf: '',
    safetyCar: 'JA',
    overtakes: 45,
    fastestLap: '',
    mostPlacesGained: '',
  });
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setLap((prev) => {
        if (prev >= 57) {
          setIsPlaying(false);
          return 57;
        }
        return prev + 1;
      });
    }, 420);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const live = useMemo(() => getLiveRaceState(lap), [lap]);

  // Compute live Weekend Pick'em leaderboard directly from live race state
  const liveLeaderboard = useMemo(() => {
    let minOvertakeDiff = Infinity;
    for (const p of PLAYERS) {
      const diff = Math.abs(DEMO_PICKS[p.id].overtakes - live.overtakes);
      if (diff < minOvertakeDiff) minOvertakeDiff = diff;
    }

    const rows = PLAYERS.map((p) => {
      const pick = DEMO_PICKS[p.id];
      const p1Hit = pick.p1 === live.podium[0];
      const p2Hit = pick.p2 === live.podium[1];
      const p3Hit = pick.p3 === live.podium[2];
      const dnfHit = live.firstDnf !== null && pick.firstDnf === live.firstDnf;
      const scHit = pick.safetyCar === live.safetyCar;
      const overtakeHit = Math.abs(pick.overtakes - live.overtakes) === minOvertakeDiff;
      const flHit = pick.fastestLap === live.fastestLap;
      const gainHit = pick.mostPlacesGained === live.mostPlacesGained;

      const podiumPts = (p1Hit ? 1 : 0) + (p2Hit ? 1 : 0) + (p3Hit ? 1 : 0);
      const dnfPts = dnfHit ? 2 : 0;
      const scPts = scHit ? 1 : 0;
      const overtakePts = overtakeHit ? 2 : 0;
      const flPts = flHit ? 1 : 0;
      const gainPts = gainHit ? 1 : 0;

      const total = podiumPts + dnfPts + scPts + overtakePts + flPts + gainPts;
      const locked =
        (live.firstDnf !== null ? dnfPts : 0) +
        (live.safetyCarDecided ? scPts : 0) +
        (live.trackStatus === 'CHEQUERED' ? podiumPts + overtakePts + flPts + gainPts : 0);

      return {
        player: p,
        pick,
        total,
        locked,
        provisional: total - locked,
        hits: { p1Hit, p2Hit, p3Hit, dnfHit, scHit, overtakeHit, flHit, gainHit },
      };
    });

    rows.sort((a, b) => b.total - a.total || b.locked - a.locked || a.player.name.localeCompare(b.player.name));
    return rows;
  }, [live]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (lap >= 57) setLap(1);
      setIsPlaying(true);
    }
  };

  const handleFillSampleWeekend = () => {
    setFormPick({
      p1: 'KIMI ANTONELLI',
      p2: 'MAX VERSTAPPEN',
      p3: 'GEORGE RUSSELL',
      firstDnf: 'LANCE STROLL',
      safetyCar: 'JA',
      overtakes: 49,
      fastestLap: 'KIMI ANTONELLI',
      mostPlacesGained: 'OSCAR PIASTRI',
    });
  };

  const handleLockWeekendPicks = (e: React.FormEvent) => {
    e.preventDefault();
    setLockedPlayers((prev) => ({ ...prev, [submitter]: true }));
    const playerName = PLAYERS.find((p) => p.id === submitter)?.name ?? submitter;
    setSavedNotice(`${playerName}'s Bahrain GP picks are locked & sealed until Lights Out (16:00 CET)!`);
    const nextPending = PLAYERS.find((p) => p.id !== submitter && !lockedPlayers[p.id]);
    if (nextPending) setSubmitter(nextPending.id);
  };

  return (
    <div>
      {/* Hero Banner */}
      <div className="submission-hero" style={{ marginBottom: '1.5rem' }}>
        <div>
          <div className="round-kicker" style={{ color: mode === 'live' ? '#ff554f' : '#5cf2a4' }}>
            {mode === 'live' ? <Radio size={14} /> : <Zap size={14} />}
            <span>
              2027 WEEKEND PICK&apos;EM · POWERED BY OPENF1 LIVE + SUPABASE REALTIME
            </span>
          </div>
          <h2 className="round-title" style={{ marginTop: 2 }}>
            Per-Round Fantasy Bets &amp; Live Race Scoring
          </h2>
          <p style={{ margin: '0.45rem 0 0', color: 'var(--f1-text-soft)', fontSize: '0.9rem', maxWidth: 720 }}>
            Bet on Top 3 Podium, First DNF, Safety Car, Overtakes, and Fastest Lap right up until Lights Out.
            Once the race starts, picks unlock and the leaderboard updates live lap-by-lap.
          </p>
        </div>

        <div className="filter-pills">
          <button
            type="button"
            className={`filter-pill ${mode === 'live' ? 'active' : ''}`}
            onClick={() => setMode('live')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Activity size={13} /> Live Race Demo (Lap-by-Lap)
            </span>
          </button>
          <button
            type="button"
            className={`filter-pill ${mode === 'entry' ? 'active' : ''}`}
            onClick={() => {
              setIsPlaying(false);
              setMode('entry');
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Lock size={13} /> Pre-Race Entry (2027 R1)
            </span>
          </button>
        </div>
      </div>

      {/* === MODE 1: LIVE RACE LAP-BY-LAP DEMO === */}
      {mode === 'live' && (
        <div>
          {/* Live Telemetry & Lap Control Bar */}
          <div className="f1-card accent-red" style={{ padding: '1.2rem 1.35rem', marginBottom: '1.5rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                flexWrap: 'wrap',
                marginBottom: '0.95rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span className="status-badge" style={{ background: 'rgba(225,6,0,0.24)', color: '#ff7b76' }}>
                  <span className="live-dot" style={{ width: 6, height: 6 }} />
                  LIVE SIMULATION
                </span>
                <strong style={{ fontFamily: 'var(--f1-font-display)', fontSize: '1.15rem' }}>
                  2027 Bahrain GP · LAP {live.lap} / {live.totalLaps}
                </strong>
                <span
                  className={`status-badge ${
                    live.trackStatus === 'SAFETY CAR'
                      ? 'status-live'
                      : live.trackStatus === 'CHEQUERED'
                      ? 'status-pending'
                      : 'status-decided'
                  }`}
                >
                  {live.trackStatus === 'SAFETY CAR' && <AlertTriangle size={11} />}
                  {live.trackStatus === 'CHEQUERED' && <Flag size={11} />}
                  {live.trackStatus}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button type="button" className="round-ctrl-btn primary" onClick={handleTogglePlay}>
                  {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                  {isPlaying ? 'Pause Race' : lap >= 57 ? 'Replay Race' : 'Play Live Race'}
                </button>
                <button
                  type="button"
                  className="round-ctrl-btn"
                  onClick={() => {
                    setIsPlaying(false);
                    setLap(1);
                  }}
                >
                  <RotateCcw size={13} /> Lap 1
                </button>
              </div>
            </div>

            {/* Race Control Event Ticker */}
            <div className="modal-note-box" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Radio size={15} color="#ff554f" style={{ flexShrink: 0 }} />
              <span>{live.tickerEvent}</span>
            </div>

            {/* Lap Scrubber */}
            <div className="round-scrubber-bar" style={{ marginBottom: '1.15rem' }}>
              <span className="round-scrubber-label">Live Lap Scrubber</span>
              <input
                type="range"
                className="round-slider"
                min={1}
                max={57}
                value={lap}
                onChange={(e) => {
                  setIsPlaying(false);
                  setLap(Number(e.target.value));
                }}
                aria-label="Scrub race lap"
              />
              <span className="round-scrubber-badge tabular">LAP {live.lap} / 57</span>
            </div>

            {/* Live OpenF1 Telemetry Strip */}
            <div className="telemetry-strip">
              <div className="telemetry-tile">
                <span className="telemetry-label"><Trophy size={12} color="#ffb020" /> Live Top 3</span>
                <div className="telemetry-val" style={{ fontSize: '0.86rem' }}>
                  1. {live.podium[0]}<br />2. {live.podium[1]}<br />3. {live.podium[2]}
                </div>
              </div>
              <div className="telemetry-tile">
                <span className="telemetry-label"><AlertTriangle size={12} color="#ff554f" /> First DNF (+2 pts)</span>
                <div className="telemetry-val">{live.firstDnf ?? 'None yet'}</div>
                <div className="telemetry-sub">{live.firstDnfNote}</div>
              </div>
              <div className="telemetry-tile">
                <span className="telemetry-label"><Zap size={12} color="#ffb020" /> Safety Car (+1 pt)</span>
                <div className="telemetry-val">{live.safetyCar}</div>
                <div className="telemetry-sub">{live.safetyCarDecided ? 'Deployed Lap 28 (Locked)' : 'Not deployed yet'}</div>
              </div>
              <div className="telemetry-tile">
                <span className="telemetry-label"><Activity size={12} color="#5cf2a4" /> Overtakes (+2 pts)</span>
                <div className="telemetry-val tabular">{live.overtakes}</div>
                <div className="telemetry-sub">Closest guess wins</div>
              </div>
              <div className="telemetry-tile">
                <span className="telemetry-label"><Gauge size={12} color="#c28cff" /> Fastest Lap (+1 pt)</span>
                <div className="telemetry-val">{live.fastestLap}</div>
                <div className="telemetry-sub">Most gained: {live.mostPlacesGained}</div>
              </div>
            </div>
          </div>

          {/* Live Weekend Leaderboard */}
          <div className="f1-section-header">
            <h3 className="f1-section-title">Live Bahrain GP Pick&apos;em Leaderboard</h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--f1-muted)', fontWeight: 600 }}>
              Updates automatically every lap as positions, DNFs &amp; overtakes change
            </span>
          </div>

          <div className="f1-card" style={{ marginBottom: '1.75rem' }}>
            <div className="f1-table-wrap">
              <table className="f1-table">
                <thead>
                  <tr>
                    <th>Pos</th>
                    <th>Player</th>
                    <th>Top 3 Picks</th>
                    <th>First DNF</th>
                    <th>SC</th>
                    <th style={{ textAlign: 'right' }}>Overtakes</th>
                    <th>Fastest Lap</th>
                    <th style={{ textAlign: 'right' }}>Locked</th>
                    <th style={{ textAlign: 'right' }}>Live Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {liveLeaderboard.map((row, idx) => (
                    <tr key={row.player.id} style={{ cursor: 'default' }}>
                      <td className="pos-cell tabular">{idx + 1}</td>
                      <td>
                        <div className="player-cell">
                          <span className="player-stripe" style={{ background: row.player.color }} />
                          <span className="player-code-chip">{row.player.code}</span>
                          <strong>{row.player.name}</strong>
                        </div>
                      </td>
                      <td style={{ fontSize: '0.78rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                          <span style={{ color: row.hits.p1Hit ? '#5cf2a4' : 'var(--f1-text-soft)', fontWeight: row.hits.p1Hit ? 700 : 500 }}>
                            1. {row.pick.p1} {row.hits.p1Hit ? '✓' : ''}
                          </span>
                          <span style={{ color: row.hits.p2Hit ? '#5cf2a4' : 'var(--f1-text-soft)', fontWeight: row.hits.p2Hit ? 700 : 500 }}>
                            2. {row.pick.p2} {row.hits.p2Hit ? '✓' : ''}
                          </span>
                          <span style={{ color: row.hits.p3Hit ? '#5cf2a4' : 'var(--f1-text-soft)', fontWeight: row.hits.p3Hit ? 700 : 500 }}>
                            3. {row.pick.p3} {row.hits.p3Hit ? '✓' : ''}
                          </span>
                        </div>
                      </td>
                      <td style={{ fontSize: '0.8rem', fontWeight: row.hits.dnfHit ? 700 : 500, color: row.hits.dnfHit ? '#5cf2a4' : 'var(--f1-text-soft)' }}>
                        {row.pick.firstDnf} {row.hits.dnfHit ? '(+2)' : ''}
                      </td>
                      <td style={{ fontSize: '0.82rem', fontWeight: row.hits.scHit ? 700 : 500, color: row.hits.scHit ? '#5cf2a4' : 'var(--f1-muted)' }}>
                        {row.pick.safetyCar}
                      </td>
                      <td className="tabular" style={{ textAlign: 'right', fontWeight: row.hits.overtakeHit ? 700 : 500, color: row.hits.overtakeHit ? '#ffc554' : 'var(--f1-text-soft)' }}>
                        {row.pick.overtakes} {row.hits.overtakeHit ? '(+2)' : ''}
                      </td>
                      <td style={{ fontSize: '0.8rem', fontWeight: row.hits.flHit ? 700 : 500, color: row.hits.flHit ? '#d4b8ff' : 'var(--f1-text-soft)' }}>
                        {row.pick.fastestLap}
                      </td>
                      <td className="tabular" style={{ textAlign: 'right', color: '#4ef29e', fontWeight: 700 }}>
                        {row.locked}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <span className="pts-pill tabular">{row.total}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* === MODE 2: PRE-RACE ENTRY (LOCKS AT LIGHTS OUT) === */}
      {mode === 'entry' && (
        <div>
          {savedNotice && (
            <div
              style={{
                background: 'rgba(0, 210, 106, 0.12)',
                border: '1px solid rgba(0, 210, 106, 0.4)',
                borderRadius: 8,
                padding: '0.85rem 1.1rem',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldCheck size={18} color="#5cf2a4" />
                <strong>{savedNotice}</strong>
              </div>
              <button type="button" className="round-ctrl-btn" onClick={() => setSavedNotice(null)}>
                Dismiss
              </button>
            </div>
          )}

          {/* Lock-In Status Board */}
          <div className="f1-section-header">
            <h3 className="f1-section-title">Round 1 · Bahrain GP Lock-In Status</h3>
            <span className="status-badge status-live">
              <Clock size={12} /> Locks at Lights Out · Sun 14 Mar 2027 · 16:00 CET
            </span>
          </div>

          <div className="status-board-grid">
            {PLAYERS.map((p) => {
              const isLocked = lockedPlayers[p.id];
              return (
                <div
                  key={p.id}
                  className={`entry-status-card ${isLocked ? 'submitted' : ''}`}
                  style={{ ['--player-color' as string]: p.color }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span className="player-code-chip">{p.code}</span>
                      <strong>{p.name}</strong>
                    </div>
                    {isLocked ? (
                      <span className="sealed-pill locked"><CheckCircle2 size={12} /> Locked</span>
                    ) : (
                      <span className="sealed-pill waiting"><Clock size={12} /> Pending</span>
                    )}
                  </div>
                  <div className="sealed-vault-box">
                    <Lock size={13} color={isLocked ? '#5cf2a4' : '#8e8ea3'} />
                    <span>{isLocked ? 'Sealed until Lights Out' : 'Awaiting weekend picks'}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Per-Round Bet Form */}
          <div className="f1-card accent-red" style={{ padding: '1.35rem 1.4rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                flexWrap: 'wrap',
                marginBottom: '1.15rem',
                paddingBottom: '0.9rem',
                borderBottom: '1px solid var(--f1-border)',
              }}
            >
              <div>
                <h3 className="f1-section-title" style={{ fontSize: '1.08rem' }}>
                  Submit Bahrain GP Weekend Picks
                </h3>
                <div style={{ fontSize: '0.82rem', color: 'var(--f1-muted)', marginTop: 4 }}>
                  You can edit your picks anytime until Lights Out—everyone else sees only that you locked in.
                </div>
              </div>
              <button type="button" className="round-ctrl-btn" onClick={handleFillSampleWeekend}>
                <Sparkles size={14} color="#ffb020" /> Fill Sample Picks
              </button>
            </div>

            <form onSubmit={handleLockWeekendPicks}>
              <div style={{ marginBottom: '1.15rem', maxWidth: 280 }}>
                <label className="form-label" style={{ display: 'block', marginBottom: 6 }}>
                  Submitting as
                </label>
                <select
                  className="form-select"
                  value={submitter}
                  onChange={(e) => setSubmitter(e.target.value as PlayerId)}
                >
                  {PLAYERS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.code}) {lockedPlayers[p.id] ? '— Locked (Update)' : '— Pending'}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-grid">
                <div className="form-field-card span-2">
                  <div className="form-label">Top 3 Podium (1 pt per exact position)</div>
                  <div className="ranking-inputs-grid">
                    {(['p1', 'p2', 'p3'] as const).map((slot, i) => (
                      <div key={slot} className="ranking-input-item">
                        <span className="ranking-input-pos tabular">P{i + 1}</span>
                        <select
                          className="form-select"
                          value={formPick[slot]}
                          onChange={(e) => setFormPick((prev) => ({ ...prev, [slot]: e.target.value }))}
                          required
                        >
                          <option value="">Select driver...</option>
                          {DRIVERS.map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="form-field-card">
                  <div className="form-label">First Driver to DNF (+2 pts)</div>
                  <select
                    className="form-select"
                    value={formPick.firstDnf}
                    onChange={(e) => setFormPick((prev) => ({ ...prev, firstDnf: e.target.value }))}
                    required
                  >
                    <option value="">Select driver...</option>
                    {DRIVERS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div className="form-field-card">
                  <div className="form-label">Fastest Lap (+1 pt)</div>
                  <select
                    className="form-select"
                    value={formPick.fastestLap}
                    onChange={(e) => setFormPick((prev) => ({ ...prev, fastestLap: e.target.value }))}
                    required
                  >
                    <option value="">Select driver...</option>
                    {DRIVERS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div className="form-field-card">
                  <div className="form-label">Safety Car Deployed? (+1 pt)</div>
                  <div className="toggle-group">
                    {(['JA', 'NEI'] as const).map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        className={`toggle-btn ${formPick.safetyCar === choice ? 'active' : ''}`}
                        onClick={() => setFormPick((prev) => ({ ...prev, safetyCar: choice }))}
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-field-card">
                  <div className="form-label">Total Race Overtakes (Closest wins +2 pts)</div>
                  <input
                    type="number"
                    className="form-input"
                    value={formPick.overtakes}
                    onChange={(e) => setFormPick((prev) => ({ ...prev, overtakes: Number(e.target.value) }))}
                    min={0}
                    max={400}
                    required
                  />
                </div>
              </div>

              <div className="submit-bar">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', color: 'var(--f1-text-soft)' }}>
                  <Lock size={16} color="#5cf2a4" />
                  <span>Picks stay hidden via Supabase RLS until Lights Out (16:00 CET).</span>
                </div>
                <button type="submit" className="primary-submit-btn">
                  <Send size={15} /> Lock Weekend Picks
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
