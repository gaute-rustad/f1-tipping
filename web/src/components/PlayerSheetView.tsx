import React, { useMemo, useState } from 'react';
import { Swords } from 'lucide-react';
import { PLAYER_MAP, PLAYERS } from '../data/players';
import type { PlayerId, PlayerRoundStanding, SeasonData } from '../types';
import { formatAnswer } from '../utils/scoring';

interface PlayerSheetViewProps {
  season: SeasonData;
  selectedRoundIndex: number;
  standings: PlayerRoundStanding[];
  activePlayer: PlayerId;
  onChangePlayer: (id: PlayerId) => void;
}

export const PlayerSheetView: React.FC<PlayerSheetViewProps> = ({
  season,
  selectedRoundIndex,
  standings,
  activePlayer,
  onChangePlayer,
}) => {
  const [compareWith, setCompareWith] = useState<PlayerId>('magnus');
  const roundData = season.rounds[selectedRoundIndex];

  const standingMap = useMemo(() => {
    const m = {} as Record<PlayerId, PlayerRoundStanding>;
    for (const s of standings) m[s.playerId] = s;
    return m;
  }, [standings]);

  const effectiveCompare = compareWith === activePlayer
    ? PLAYERS.find((p) => p.id !== activePlayer)!.id
    : compareWith;

  const p1 = PLAYER_MAP[activePlayer];
  const p2 = PLAYER_MAP[effectiveCompare];
  const s1 = standingMap[activePlayer];
  const s2 = standingMap[effectiveCompare];

  return (
    <div>
      <div className="player-selector-bar">
        <div>
          <h2 className="f1-section-title">Player Prediction Sheet &amp; Head-to-Head</h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--f1-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Swords size={14} /> Compare against:
          </span>
          <select
            className="search-input"
            style={{ minWidth: 150 }}
            value={effectiveCompare}
            onChange={(e) => setCompareWith(e.target.value as PlayerId)}
          >
            {PLAYERS.filter((p) => p.id !== activePlayer).map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.code})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Player Tabs */}
      <div className="player-tabs" style={{ marginBottom: '1.25rem' }}>
        {PLAYERS.map((p) => {
          const st = standingMap[p.id];
          return (
            <button
              key={p.id}
              type="button"
              className={`player-tab ${activePlayer === p.id ? 'active' : ''}`}
              style={{ ['--player-color' as string]: p.color }}
              onClick={() => onChangePlayer(p.id)}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: p.color,
                  display: 'inline-block',
                }}
              />
              {p.name}
              <span className="tabular" style={{ opacity: 0.7, fontSize: '0.78rem' }}>
                {st?.points ?? 0} pts
              </span>
            </button>
          );
        })}
      </div>

      {/* Head to Head Banner */}
      <div className="h2h-banner">
        <div className="h2h-side">
          <div style={{ width: 6, height: 52, borderRadius: 3, background: p1.color }} />
          <div>
            <div style={{ fontSize: '0.75rem', color: '#a8a8ba', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              P{s1.rank} · {p1.code} {p1.isRealSheet ? '· OFFICIAL PDF' : ''}
            </div>
            <div style={{ fontFamily: 'var(--f1-font-display)', fontSize: '1.5rem', fontWeight: 700 }}>
              {p1.name}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#bdbdce' }}>
              {s1.decidedPoints} locked · {s1.livePoints} live
            </div>
          </div>
          <div className="h2h-score tabular" style={{ marginLeft: 'auto', color: p1.color }}>
            {s1.points}
          </div>
        </div>

        <div className="h2h-vs">VS</div>

        <div className="h2h-side right">
          <div className="h2h-score tabular" style={{ marginRight: 'auto', color: p2.color }}>
            {s2.points}
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#a8a8ba', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              P{s2.rank} · {p2.code} {p2.isRealSheet ? '· OFFICIAL PDF' : ''}
            </div>
            <div style={{ fontFamily: 'var(--f1-font-display)', fontSize: '1.5rem', fontWeight: 700 }}>
              {p2.name}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#bdbdce' }}>
              {s2.decidedPoints} locked · {s2.livePoints} live
            </div>
          </div>
          <div style={{ width: 6, height: 52, borderRadius: 3, background: p2.color }} />
        </div>
      </div>

      {/* Full Sheet Comparison Table */}
      <div className="f1-card">
        <div className="f1-table-wrap">
          <table className="f1-table">
            <thead>
              <tr>
                <th style={{ width: '32%' }}>Question</th>
                <th style={{ width: '22%' }}>Actual (R{roundData.round})</th>
                <th style={{ width: '23%' }}>
                  {p1.name} ({p1.code})
                </th>
                <th style={{ width: '23%' }}>
                  {p2.name} ({p2.code})
                </th>
              </tr>
            </thead>
            <tbody>
              {season.questions.map((q) => {
                const actual = roundData.results[q.id];
                const d1 = s1.details[q.id];
                const d2 = s2.details[q.id];

                return (
                  <tr key={q.id} style={{ cursor: 'default' }}>
                    <td>
                      <div style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--f1-red)', textTransform: 'uppercase' }}>
                        {q.category}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{q.prompt}</div>
                    </td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--f1-muted)', fontWeight: 600 }}>
                      {actual?.value !== null && actual?.value !== undefined
                        ? formatAnswer(actual.value, q.unit)
                        : 'Pending'}
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                        <span style={{ fontSize: '0.84rem', fontWeight: d1.points > 0 ? 700 : 500 }}>
                          {formatAnswer(q.predictions[p1.id], q.unit)}
                        </span>
                        <span
                          className={`pick-pts-tag tabular ${
                            d1.points > 0
                              ? d1.status === 'decided'
                                ? 'decided'
                                : 'live'
                              : 'zero'
                          }`}
                        >
                          {d1.points > 0 ? `+${d1.points}` : d1.points}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                        <span style={{ fontSize: '0.84rem', fontWeight: d2.points > 0 ? 700 : 500 }}>
                          {formatAnswer(q.predictions[p2.id], q.unit)}
                        </span>
                        <span
                          className={`pick-pts-tag tabular ${
                            d2.points > 0
                              ? d2.status === 'decided'
                                ? 'decided'
                                : 'live'
                              : 'zero'
                          }`}
                        >
                          {d2.points > 0 ? `+${d2.points}` : d2.points}
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
