import React, { useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Database,
  Flag,
  Trophy,
  Zap,
} from 'lucide-react';
import { getEntityTeamColor } from '../data/players';
import type { SeasonData } from '../types';

interface RaceCenterViewProps {
  season: SeasonData;
  selectedRoundIndex: number;
  onSelectRound: (idx: number) => void;
}

type SubView = 'schedule' | 'standings' | 'sources';

export const RaceCenterView: React.FC<RaceCenterViewProps> = ({
  season,
  selectedRoundIndex,
  onSelectRound,
}) => {
  const [subView, setSubView] = useState<SubView>('schedule');
  const rc = season.raceCenter;
  const hasOfficialTables = Boolean(rc);

  const sprintRounds = season.rounds.filter((r) => r.sprintWinner);

  return (
    <div>
      {/* Race Center Header */}
      <div className="submission-hero" style={{ marginBottom: '1.5rem' }}>
        <div>
          <div className="round-kicker" style={{ color: '#ff554f' }}>
            <Database size={14} />
            <span>
              {season.year} OFFICIAL RACE CENTER · {season.rounds.length} ROUNDS
            </span>
          </div>
          <h2 className="round-title" style={{ marginTop: 2 }}>
            {season.year} Schedule, Standings &amp; Prediction Sources
          </h2>
          <p
            style={{
              margin: '0.45rem 0 0',
              color: 'var(--f1-text-soft)',
              fontSize: '0.9rem',
              maxWidth: 720,
            }}
          >
            {rc
              ? rc.dataNote
              : `Race-by-race winners and calendar for the ${season.year} season. Full official WDC/WCC source tables are loaded for 2026.`}
          </p>
        </div>

        <div className="filter-pills">
          <button
            type="button"
            className={`filter-pill ${subView === 'schedule' ? 'active' : ''}`}
            onClick={() => setSubView('schedule')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Calendar size={13} /> Schedule &amp; Results ({season.rounds.length})
            </span>
          </button>
          {hasOfficialTables && (
            <>
              <button
                type="button"
                className={`filter-pill ${subView === 'standings' ? 'active' : ''}`}
                onClick={() => setSubView('standings')}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Trophy size={13} /> WDC &amp; WCC Standings
                </span>
              </button>
              <button
                type="button"
                className={`filter-pill ${subView === 'sources' ? 'active' : ''}`}
                onClick={() => setSubView('sources')}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Award size={13} /> Prediction Sources ({rc!.statSources.length})
                </span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* === SUBVIEW 1: SCHEDULE & RACE RESULTS === */}
      {subView === 'schedule' && (
        <div>
          <div className="f1-section-header">
            <h3 className="f1-section-title">
              {season.year} Race Calendar &amp; Results
            </h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--f1-muted)', fontWeight: 600 }}>
              Click any round to jump the top timeline to that GP
            </span>
          </div>

          <div className="f1-card accent-red">
            <div className="f1-table-wrap">
              <table className="f1-table">
                <thead>
                  <tr>
                    <th>Rnd</th>
                    <th>Grand Prix</th>
                    <th>Date</th>
                    <th>Pole Position</th>
                    <th>GP Winner</th>
                    <th>Sprint Winner</th>
                  </tr>
                </thead>
                <tbody>
                  {season.rounds.map((r, idx) => {
                    const isSelected = idx === selectedRoundIndex;
                    const winColor = getEntityTeamColor(r.winnerTeam) ?? '#e10600';
                    const poleColor = r.poleTeam ? getEntityTeamColor(r.poleTeam) : null;
                    const sprintColor = r.sprintWinnerTeam
                      ? getEntityTeamColor(r.sprintWinnerTeam)
                      : null;

                    return (
                      <tr
                        key={r.round}
                        onClick={() => onSelectRound(idx)}
                        style={{
                          background: isSelected ? 'rgba(225, 6, 0, 0.12)' : undefined,
                        }}
                      >
                        <td className="pos-cell tabular">
                          <span
                            style={{
                              color: isSelected ? '#ff554f' : 'var(--f1-text)',
                            }}
                          >
                            R{r.round}
                          </span>
                        </td>
                        <td>
                          <div style={{ fontWeight: 700 }}>{r.gpName}</div>
                          <div style={{ fontSize: '0.76rem', color: 'var(--f1-muted)' }}>
                            {r.circuit} ({r.countryCode})
                          </div>
                        </td>
                        <td className="tabular" style={{ color: 'var(--f1-muted)', whiteSpace: 'nowrap', fontSize: '0.84rem' }}>
                          {r.date}
                        </td>
                        <td>
                          {r.pole ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              {poleColor && (
                                <span
                                  className="entity-dot"
                                  style={{ background: poleColor, width: 7, height: 7 }}
                                />
                              )}
                              <div>
                                <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{r.pole}</div>
                                <div style={{ fontSize: '0.72rem', color: 'var(--f1-muted)' }}>
                                  {r.poleTeam}
                                </div>
                              </div>
                            </div>
                          ) : (
                            <span style={{ color: 'var(--f1-muted)' }}>—</span>
                          )}
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                            <span
                              className="player-stripe"
                              style={{ background: winColor, height: 22 }}
                            />
                            <div>
                              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{r.winner}</div>
                              <div style={{ fontSize: '0.73rem', color: 'var(--f1-muted)' }}>
                                {r.winnerTeam}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          {r.sprintWinner ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              <Zap size={12} color="#ffb020" />
                              {sprintColor && (
                                <span
                                  className="entity-dot"
                                  style={{ background: sprintColor, width: 7, height: 7 }}
                                />
                              )}
                              <span style={{ fontWeight: 700, fontSize: '0.82rem' }}>
                                {r.sprintWinner}
                              </span>
                            </div>
                          ) : (
                            <span style={{ color: '#4c4c60', fontSize: '0.8rem' }}>—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {sprintRounds.length > 0 && (
            <div style={{ marginTop: '1.25rem', fontSize: '0.82rem', color: 'var(--f1-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Flag size={13} color="#ffb020" />
              <span>
                {sprintRounds.length} Sprint weekends held in {season.year} (China, Miami, Canada, Britain, Netherlands, Singapore).
              </span>
            </div>
          )}
        </div>
      )}

      {/* === SUBVIEW 2: OFFICIAL WDC & WCC STANDINGS === */}
      {subView === 'standings' && rc && (
        <div className="standings-grid">
          {/* WDC */}
          <div className="f1-card accent-red">
            <div style={{ padding: '1rem 1.15rem 0.65rem' }}>
              <h3 className="f1-section-title" style={{ fontSize: '1.05rem' }}>
                {season.year} World Drivers&apos; Championship
              </h3>
            </div>
            <div className="f1-table-wrap">
              <table className="f1-table">
                <thead>
                  <tr>
                    <th>Pos</th>
                    <th>Driver</th>
                    <th>Team</th>
                    <th style={{ textAlign: 'right' }}>Wins</th>
                    <th style={{ textAlign: 'right' }}>Poles</th>
                    <th style={{ textAlign: 'right' }}>Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {rc.wdcStandings.map((row) => {
                    const color = getEntityTeamColor(row.team) ?? '#8e8ea3';
                    return (
                      <tr key={row.driver} style={{ cursor: 'default' }}>
                        <td className="pos-cell tabular">{row.pos}</td>
                        <td>
                          <div className="player-cell">
                            <span className="player-stripe" style={{ background: color, height: 20 }} />
                            <strong style={{ fontSize: '0.88rem' }}>{row.driver}</strong>
                          </div>
                        </td>
                        <td style={{ fontSize: '0.82rem', color: 'var(--f1-muted)' }}>{row.team}</td>
                        <td className="tabular" style={{ textAlign: 'right', fontWeight: 700 }}>
                          {row.wins ?? 0}
                        </td>
                        <td className="tabular" style={{ textAlign: 'right', color: 'var(--f1-text-soft)' }}>
                          {row.poles ?? 0}
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <span className="pts-pill tabular" style={{ fontSize: '0.95rem', minWidth: 42 }}>
                            {row.points}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* WCC */}
          <div className="f1-card">
            <div style={{ padding: '1rem 1.15rem 0.65rem' }}>
              <h3 className="f1-section-title" style={{ fontSize: '1.05rem' }}>
                {season.year} World Constructors&apos; Championship
              </h3>
            </div>
            <div className="f1-table-wrap">
              <table className="f1-table">
                <thead>
                  <tr>
                    <th>Pos</th>
                    <th>Constructor</th>
                    <th style={{ textAlign: 'right' }}>Wins</th>
                    <th style={{ textAlign: 'right' }}>Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {rc.wccStandings.map((row) => {
                    const color = getEntityTeamColor(row.team) ?? '#8e8ea3';
                    return (
                      <tr key={row.team} style={{ cursor: 'default' }}>
                        <td className="pos-cell tabular">{row.pos}</td>
                        <td>
                          <div className="player-cell">
                            <span className="player-stripe" style={{ background: color, height: 22 }} />
                            <strong style={{ fontSize: '0.9rem' }}>{row.team}</strong>
                          </div>
                        </td>
                        <td className="tabular" style={{ textAlign: 'right', fontWeight: 700 }}>
                          {row.wins ?? 0}
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <span className="pts-pill tabular" style={{ fontSize: '0.95rem', minWidth: 48 }}>
                            {row.points}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* === SUBVIEW 3: PREDICTION SOURCES === */}
      {subView === 'sources' && rc && (
        <div>
          <div className="f1-section-header">
            <h3 className="f1-section-title">Verified Season Stat Sources</h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--f1-muted)', fontWeight: 600 }}>
              Every stat below directly powers the {season.year} tipping leaderboard
            </span>
          </div>

          <div className="stat-sources-grid">
            {rc.statSources.map((s) => (
              <div
                key={s.id}
                className={`stat-source-card ${s.status === 'verified' ? 'verified' : 'pending'}`}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span className="question-cat-tag" style={{ marginBottom: 0 }}>
                    {s.label}
                  </span>
                  <span className={`status-badge ${s.status === 'verified' ? 'status-decided' : 'status-pending'}`}>
                    {s.status === 'verified' ? <CheckCircle2 size={11} /> : <Clock size={11} />}
                    {s.status === 'verified' ? 'Verified' : 'Pending'}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--f1-font-display)',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    marginTop: 4,
                  }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: '0.83rem', color: 'var(--f1-text-soft)', lineHeight: 1.4 }}>
                  {s.detail}
                </div>
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 8,
                    borderTop: '1px solid var(--f1-border-subtle)',
                    fontSize: '0.74rem',
                    color: 'var(--f1-muted)',
                    fontWeight: 600,
                  }}
                >
                  Source: {s.source}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
