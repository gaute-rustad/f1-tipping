import React from 'react';
import { ArrowDown, ArrowUp, Minus, Trophy } from 'lucide-react';
import { PLAYER_MAP } from '../data/players';
import type { PlayerId, PlayerRoundStanding, SeasonData } from '../types';
import { ProgressionChart } from './ProgressionChart';

interface StandingsViewProps {
  season: SeasonData;
  standings: PlayerRoundStanding[];
  history: {
    round: number;
    gpName: string;
    countryCode: string;
    scores: Record<PlayerId, number>;
    ranks: Record<PlayerId, number>;
  }[];
  selectedRoundIndex: number;
  onSelectRound: (idx: number) => void;
  onSelectPlayer: (id: PlayerId) => void;
}

export const StandingsView: React.FC<StandingsViewProps> = ({
  season,
  standings,
  history,
  selectedRoundIndex,
  onSelectRound,
  onSelectPlayer,
}) => {
  const leaderPts = standings[0]?.points ?? 0;
  const podium = standings.slice(0, 3);

  return (
    <div>
      {/* Podium Cards */}
      <div className="f1-section-header">
        <h2 className="f1-section-title">Championship Podium</h2>
        <span style={{ fontSize: '0.84rem', color: 'var(--f1-muted)', fontWeight: 600 }}>
          Click any player to inspect their full prediction sheet
        </span>
      </div>

      <div className="podium-grid">
        {podium.map((row, idx) => {
          const player = PLAYER_MAP[row.playerId];
          const gap = row.points - leaderPts;
          const accuracy =
            row.totalScoredSlots > 0
              ? Math.round((row.correctCount / row.totalScoredSlots) * 100)
              : 0;

          return (
            <div
              key={row.playerId}
              className={`podium-card pos-${idx + 1}`}
              style={{ ['--player-color' as string]: player.color }}
              onClick={() => onSelectPlayer(row.playerId)}
            >
              <div className="podium-pos-row">
                <div className="podium-pos-badge tabular">
                  P{row.rank}
                  <span>{idx === 0 ? 'LEADER' : `${gap} PTS`}</span>
                </div>
                <span className="podium-code">{player.code}</span>
              </div>

              <h3 className="podium-name">
                {player.name}
                {player.isRealSheet && <span className="real-badge">Real PDF</span>}
              </h3>
              <div className="podium-tagline">{player.tagline}</div>

              <div className="podium-stats">
                <div className="podium-pts tabular">
                  {row.points}
                  <small>PTS</small>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.78rem', color: '#c0c0d2' }}>
                  <div>
                    <strong style={{ color: '#fff' }}>{accuracy}%</strong> hit rate
                  </div>
                  <div>
                    {row.decidedPoints} locked · {row.livePoints} live
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Leaderboard Table + Progression Chart */}
      <div className="standings-grid">
        <div className="f1-card accent-red">
          <div
            style={{
              padding: '1rem 1.15rem 0.6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <h3 className="f1-section-title" style={{ fontSize: '1.05rem' }}>
              <Trophy size={17} color="#e10600" />
              Live Timing Standings
            </h3>
            <span style={{ fontSize: '0.76rem', color: 'var(--f1-muted)', fontWeight: 700 }}>
              ROUND {season.rounds[selectedRoundIndex].round}
            </span>
          </div>

          <div className="f1-table-wrap">
            <table className="f1-table">
              <thead>
                <tr>
                  <th>Pos</th>
                  <th>Player</th>
                  <th>Move</th>
                  <th style={{ textAlign: 'right' }}>Locked</th>
                  <th style={{ textAlign: 'right' }}>Live</th>
                  <th style={{ textAlign: 'right' }}>Gap</th>
                  <th style={{ textAlign: 'right' }}>Pts</th>
                </tr>
              </thead>
              <tbody>
                {standings.map((row) => {
                  const player = PLAYER_MAP[row.playerId];
                  const rankDelta = row.prevRank !== null ? row.prevRank - row.rank : 0;
                  const gap = row.points - leaderPts;

                  return (
                    <tr key={row.playerId} onClick={() => onSelectPlayer(row.playerId)}>
                      <td className="pos-cell tabular">{row.rank}</td>
                      <td>
                        <div className="player-cell">
                          <span
                            className="player-stripe"
                            style={{ background: player.color }}
                          />
                          <span className="player-code-chip">{player.code}</span>
                          <div>
                            <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                              {player.name}
                              {player.isRealSheet && (
                                <span
                                  style={{
                                    fontSize: '0.62rem',
                                    fontWeight: 700,
                                    background: 'rgba(225,6,0,0.2)',
                                    color: '#ff7b76',
                                    padding: '0.05rem 0.35rem',
                                    borderRadius: 3,
                                    textTransform: 'uppercase',
                                  }}
                                >
                                  PDF
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        {rankDelta > 0 ? (
                          <span className="delta-badge delta-up tabular">
                            <ArrowUp size={12} /> {rankDelta}
                          </span>
                        ) : rankDelta < 0 ? (
                          <span className="delta-badge delta-down tabular">
                            <ArrowDown size={12} /> {Math.abs(rankDelta)}
                          </span>
                        ) : (
                          <span className="delta-badge delta-flat">
                            <Minus size={12} />
                          </span>
                        )}
                      </td>
                      <td className="tabular" style={{ textAlign: 'right', color: '#4ef29e', fontWeight: 700 }}>
                        {row.decidedPoints}
                      </td>
                      <td className="tabular" style={{ textAlign: 'right', color: '#ffc554', fontWeight: 700 }}>
                        {row.livePoints}
                      </td>
                      <td className="tabular" style={{ textAlign: 'right', color: 'var(--f1-muted)', fontWeight: 600 }}>
                        {gap === 0 ? 'LEADER' : gap}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <span className="pts-pill tabular">{row.points}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Points Progression Chart */}
        <div className="f1-card">
          <div style={{ padding: '1rem 1.15rem 0.25rem' }}>
            <h3 className="f1-section-title" style={{ fontSize: '1.05rem' }}>
              Points Progression (R1 – R{season.rounds.length})
            </h3>
          </div>
          <ProgressionChart
            history={history}
            selectedRoundIndex={selectedRoundIndex}
            onSelectRound={onSelectRound}
          />
        </div>
      </div>

      {/* Category Breakdown */}
      <div style={{ marginTop: '2rem' }}>
        <div className="f1-section-header">
          <h2 className="f1-section-title">Points by Category</h2>
        </div>
        <div className="category-grid">
          {season.categories.map((cat) => {
            const rows = standings
              .map((s) => ({
                player: PLAYER_MAP[s.playerId],
                pts: s.byCategory[cat] ?? 0,
              }))
              .sort((a, b) => b.pts - a.pts);

            const maxCat = Math.max(1, ...rows.map((r) => r.pts));

            return (
              <div key={cat} className="category-card">
                <h4>{cat}</h4>
                {rows.map((r) => (
                  <div key={r.player.id} className="cat-bar-row">
                    <span className="cat-bar-name">{r.player.name}</span>
                    <div className="cat-bar-track">
                      <div
                        className="cat-bar-fill"
                        style={{
                          width: `${Math.max(4, (r.pts / maxCat) * 100)}%`,
                          background: r.player.color,
                        }}
                      />
                    </div>
                    <span className="cat-bar-val tabular">{r.pts}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
