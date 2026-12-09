import React, { useState } from 'react';
import {
  Award,
  Calendar,
  CalendarClock,
  CheckCircle2,
  Clock,
  Database,
  Flag,
  Info,
  Trophy,
  Zap,
} from 'lucide-react';
import { CALENDAR_2027 } from '../data/calendar2027';
import { getEntityTeamColor } from '../data/players';
import type { RoundActuals, SeasonData, UpcomingRace2027 } from '../types';
import { RaceDetailModal } from './RaceDetailModal';

interface RaceCenterViewProps {
  season: SeasonData;
  selectedRoundIndex: number;
  onSelectRound: (idx: number) => void;
}

type SubView = 'schedule' | 'standings' | 'sources' | 'upcoming2027';

export const RaceCenterView: React.FC<RaceCenterViewProps> = ({
  season,
  selectedRoundIndex,
  onSelectRound,
}) => {
  const [subView, setSubView] = useState<SubView>('schedule');
  const [selectedCompletedRace, setSelectedCompletedRace] = useState<RoundActuals | null>(null);
  const [selectedUpcomingRace, setSelectedUpcomingRace] = useState<UpcomingRace2027 | null>(null);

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
              {subView === 'upcoming2027'
                ? '2027 UPCOMING CALENDAR · 24 ROUNDS · CET / CEST'
                : `${season.year} OFFICIAL RACE CENTER · ${season.rounds.length} ROUNDS`}
            </span>
          </div>
          <h2 className="round-title" style={{ marginTop: 2 }}>
            {subView === 'upcoming2027'
              ? '2027 F1 Schedule & Weekend Session Times (CET)'
              : `${season.year} Schedule, Standings & Prediction Sources`}
          </h2>
          <p
            style={{
              margin: '0.45rem 0 0',
              color: 'var(--f1-text-soft)',
              fontSize: '0.9rem',
              maxWidth: 720,
            }}
          >
            {subView === 'upcoming2027'
              ? 'Click any upcoming 2027 Grand Prix to view its full weekend session timetable converted to CET / CEST (Europe/Oslo), including all 10 Sprint weekends.'
              : rc
              ? rc.dataNote
              : `Race-by-race winners and calendar for the ${season.year} season. Click any round to inspect weekend highlights.`}
          </p>
        </div>

        <div className="filter-pills">
          <button
            type="button"
            className={`filter-pill ${subView === 'schedule' ? 'active' : ''}`}
            onClick={() => setSubView('schedule')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Calendar size={13} /> {season.year} Results ({season.rounds.length})
            </span>
          </button>
          <button
            type="button"
            className={`filter-pill ${subView === 'upcoming2027' ? 'active' : ''}`}
            onClick={() => setSubView('upcoming2027')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <CalendarClock size={13} /> 2027 Schedule (24)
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
                  <Trophy size={13} /> WDC &amp; WCC
                </span>
              </button>
              <button
                type="button"
                className={`filter-pill ${subView === 'sources' ? 'active' : ''}`}
                onClick={() => setSubView('sources')}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Award size={13} /> Sources ({rc!.statSources.length})
                </span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* === SUBVIEW 1: COMPLETED SEASON SCHEDULE & RACE RESULTS === */}
      {subView === 'schedule' && (
        <div>
          <div className="f1-section-header">
            <h3 className="f1-section-title">
              {season.year} Race Calendar &amp; Results
            </h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--f1-muted)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Info size={14} color="#ff554f" /> Click any race for Fastest Lap, Fastest Pit Stop, Pole &amp; Driver of the Day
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
                    <th>Fastest Pit</th>
                    <th>Driver of the Day</th>
                  </tr>
                </thead>
                <tbody>
                  {season.rounds.map((r, idx) => {
                    const isSelected = idx === selectedRoundIndex;
                    const winColor = getEntityTeamColor(r.winnerTeam) ?? '#e10600';
                    const poleColor = r.poleTeam ? getEntityTeamColor(r.poleTeam) : null;

                    return (
                      <tr
                        key={r.round}
                        onClick={() => setSelectedCompletedRace(r)}
                        style={{
                          background: isSelected ? 'rgba(225, 6, 0, 0.1)' : undefined,
                        }}
                      >
                        <td className="pos-cell tabular">
                          <span style={{ color: isSelected ? '#ff554f' : 'var(--f1-text)' }}>
                            R{r.round}
                          </span>
                        </td>
                        <td>
                          <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                            <span>{r.gpName}</span>
                            {r.sprintWinner && (
                              <span
                                title={`Sprint Winner: ${r.sprintWinner}`}
                                style={{
                                  fontSize: '0.64rem',
                                  fontWeight: 700,
                                  background: 'rgba(255, 176, 32, 0.16)',
                                  color: '#ffc554',
                                  padding: '0.05rem 0.32rem',
                                  borderRadius: 3,
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 2,
                                }}
                              >
                                <Zap size={10} /> SPRINT
                              </span>
                            )}
                          </div>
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
                              <span style={{ fontWeight: 700, fontSize: '0.84rem' }}>{r.pole}</span>
                            </div>
                          ) : (
                            <span style={{ color: 'var(--f1-muted)' }}>—</span>
                          )}
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                            <span className="player-stripe" style={{ background: winColor, height: 22 }} />
                            <div>
                              <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{r.winner}</div>
                              <div style={{ fontSize: '0.72rem', color: 'var(--f1-muted)' }}>
                                {r.winnerTeam}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="tabular" style={{ fontSize: '0.82rem' }}>
                          {r.fastestPitStop ? (
                            <div>
                              <strong style={{ color: '#5cf2a4' }}>{r.fastestPitStop.value}</strong>
                              <div style={{ fontSize: '0.72rem', color: 'var(--f1-muted)' }}>
                                {r.fastestPitStop.team}
                              </div>
                            </div>
                          ) : (
                            <span style={{ color: '#4c4c60' }}>—</span>
                          )}
                        </td>
                        <td style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--f1-text-soft)' }}>
                          {r.driverOfTheDay ? r.driverOfTheDay.driver : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {sprintRounds.length > 0 && (
            <div style={{ marginTop: '1.15rem', fontSize: '0.82rem', color: 'var(--f1-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Flag size={13} color="#ffb020" />
              <span>
                {sprintRounds.length} Sprint weekends held in {season.year}. Click any row above to see full weekend details.
              </span>
            </div>
          )}
        </div>
      )}

      {/* === SUBVIEW 2: UPCOMING 2027 CALENDAR (CET / CEST) === */}
      {subView === 'upcoming2027' && (
        <div>
          <div className="f1-section-header">
            <h3 className="f1-section-title">2027 FIA Formula 1 Calendar (CET / CEST)</h3>
            <span style={{ fontSize: '0.82rem', color: 'var(--f1-muted)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Clock size={14} color="#5cf2a4" /> Click any 2027 race for full FP1 / Quali / Sprint / Race times in CET
            </span>
          </div>

          <div className="f1-card accent-red">
            <div className="f1-table-wrap">
              <table className="f1-table">
                <thead>
                  <tr>
                    <th>Rnd</th>
                    <th>Grand Prix</th>
                    <th>Circuit</th>
                    <th>Race Date</th>
                    <th>Format</th>
                    <th style={{ textAlign: 'right' }}>Race Start (Norway)</th>
                  </tr>
                </thead>
                <tbody>
                  {CALENDAR_2027.map((race) => (
                    <tr
                      key={race.round}
                      onClick={() => setSelectedUpcomingRace(race)}
                    >
                      <td className="pos-cell tabular">R{race.round}</td>
                      <td>
                        <strong style={{ fontSize: '0.92rem' }}>{race.gpName}</strong>
                        {race.note && (
                          <div style={{ fontSize: '0.73rem', color: 'var(--f1-muted)' }}>
                            {race.note}
                          </div>
                        )}
                      </td>
                      <td style={{ fontSize: '0.84rem', color: 'var(--f1-text-soft)' }}>
                        {race.circuit} ({race.countryCode})
                      </td>
                      <td className="tabular" style={{ whiteSpace: 'nowrap', fontWeight: 600, fontSize: '0.85rem' }}>
                        {race.raceDate}
                      </td>
                      <td>
                        {race.isSprint ? (
                          <span className="status-badge status-live">
                            <Zap size={11} /> Sprint
                          </span>
                        ) : (
                          <span className="status-badge status-pending">Standard</span>
                        )}
                      </td>
                      <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                        <span className="pts-pill tabular" style={{ fontSize: '0.84rem', minWidth: 96 }}>
                          {race.raceStartCet}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* === SUBVIEW 3: OFFICIAL WDC & WCC STANDINGS === */}
      {subView === 'standings' && rc && (
        <div className="standings-grid">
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

      {/* === SUBVIEW 4: PREDICTION SOURCES === */}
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

      {/* Race Detail Modal */}
      <RaceDetailModal
        year={season.year}
        completedRace={selectedCompletedRace}
        upcomingRace={selectedUpcomingRace}
        onClose={() => {
          setSelectedCompletedRace(null);
          setSelectedUpcomingRace(null);
        }}
        onJumpToRound={(roundNum) => {
          const idx = season.rounds.findIndex((r) => r.round === roundNum);
          if (idx >= 0) onSelectRound(idx);
        }}
      />
    </div>
  );
};
