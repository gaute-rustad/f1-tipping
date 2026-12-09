import React, { useEffect } from 'react';
import {
  Calendar,
  Clock,
  Flag,
  Gauge,
  Star,
  Timer,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import { getEntityTeamColor } from '../data/players';
import type { RoundActuals, UpcomingRace2027 } from '../types';

interface RaceDetailModalProps {
  year: number;
  completedRace?: RoundActuals | null;
  upcomingRace?: UpcomingRace2027 | null;
  onClose: () => void;
  onJumpToRound?: (roundNumber: number) => void;
}

export const RaceDetailModal: React.FC<RaceDetailModalProps> = ({
  year,
  completedRace,
  upcomingRace,
  onClose,
  onJumpToRound,
}) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!completedRace && !upcomingRace) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        {/* === COMPLETED RACE DETAIL === */}
        {completedRace && (
          <>
            <div className="modal-header">
              <div>
                <div className="round-kicker" style={{ marginBottom: 4 }}>
                  <Flag size={13} />
                  <span>
                    {year} SEASON · ROUND {completedRace.round} · COMPLETED
                  </span>
                </div>
                <h3 className="modal-title">{completedRace.gpName}</h3>
                <div className="modal-sub">
                  {completedRace.circuit} ({completedRace.countryCode}) · {completedRace.date}
                </div>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={onClose}
                aria-label="Close race details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              {completedRace.raceNote && (
                <div className="modal-note-box">{completedRace.raceNote}</div>
              )}

              <div className="detail-highlights-grid">
                {/* Race Winner */}
                <div
                  className="detail-highlight-card"
                  style={{
                    ['--accent' as string]: getEntityTeamColor(completedRace.winnerTeam) ?? '#e10600',
                  }}
                >
                  <div className="detail-highlight-label">
                    <Trophy size={13} color="#ffb020" /> Race Winner
                  </div>
                  <div className="detail-highlight-value">{completedRace.winner}</div>
                  <div className="detail-highlight-sub">{completedRace.winnerTeam}</div>
                </div>

                {/* Pole Position */}
                <div
                  className="detail-highlight-card"
                  style={{
                    ['--accent' as string]:
                      (completedRace.poleTeam && getEntityTeamColor(completedRace.poleTeam)) || '#8e8ea3',
                  }}
                >
                  <div className="detail-highlight-label">
                    <Flag size={13} color="#ff554f" /> Pole Position
                  </div>
                  <div className="detail-highlight-value">{completedRace.pole ?? '—'}</div>
                  <div className="detail-highlight-sub">{completedRace.poleTeam ?? 'Qualifying P1'}</div>
                </div>

                {/* Fastest Lap */}
                <div
                  className="detail-highlight-card"
                  style={{
                    ['--accent' as string]:
                      (completedRace.fastestLap && getEntityTeamColor(completedRace.fastestLap.team)) || '#b388ff',
                  }}
                >
                  <div className="detail-highlight-label">
                    <Gauge size={13} color="#c28cff" /> Fastest Lap
                  </div>
                  <div className="detail-highlight-value">
                    {completedRace.fastestLap ? completedRace.fastestLap.driver : '—'}
                  </div>
                  <div className="detail-highlight-sub">
                    {completedRace.fastestLap
                      ? `${completedRace.fastestLap.team}${completedRace.fastestLap.value ? ` · ${completedRace.fastestLap.value}` : ''}`
                      : 'DHL Fastest Lap'}
                  </div>
                </div>

                {/* Fastest Pit Stop */}
                <div
                  className="detail-highlight-card"
                  style={{
                    ['--accent' as string]:
                      (completedRace.fastestPitStop && getEntityTeamColor(completedRace.fastestPitStop.team)) || '#27f4d2',
                  }}
                >
                  <div className="detail-highlight-label">
                    <Timer size={13} color="#5cf2a4" /> Fastest Pit Stop
                  </div>
                  <div className="detail-highlight-value tabular">
                    {completedRace.fastestPitStop
                      ? `${completedRace.fastestPitStop.team} · ${completedRace.fastestPitStop.value ?? ''}`
                      : '—'}
                  </div>
                  <div className="detail-highlight-sub">
                    {completedRace.fastestPitStop
                      ? `Driver: ${completedRace.fastestPitStop.driver}`
                      : 'DHL Fastest Pit Stop'}
                  </div>
                </div>

                {/* Driver of the Day */}
                <div
                  className="detail-highlight-card"
                  style={{
                    ['--accent' as string]:
                      (completedRace.driverOfTheDay && getEntityTeamColor(completedRace.driverOfTheDay.team)) || '#ff8000',
                  }}
                >
                  <div className="detail-highlight-label">
                    <Star size={13} color="#ffb020" /> Driver of the Day
                  </div>
                  <div className="detail-highlight-value">
                    {completedRace.driverOfTheDay ? completedRace.driverOfTheDay.driver : '—'}
                  </div>
                  <div className="detail-highlight-sub">
                    {completedRace.driverOfTheDay
                      ? `${completedRace.driverOfTheDay.team} · Official Fan Vote`
                      : 'Official Fan Vote'}
                  </div>
                </div>

                {/* Sprint Winner (if Sprint weekend) */}
                {completedRace.sprintWinner && (
                  <div
                    className="detail-highlight-card"
                    style={{
                      ['--accent' as string]:
                        (completedRace.sprintWinnerTeam && getEntityTeamColor(completedRace.sprintWinnerTeam)) || '#ffb020',
                    }}
                  >
                    <div className="detail-highlight-label">
                      <Zap size={13} color="#ffb020" /> Sprint Winner
                    </div>
                    <div className="detail-highlight-value">{completedRace.sprintWinner}</div>
                    <div className="detail-highlight-sub">
                      {completedRace.sprintWinnerTeam} · Sprint Weekend
                    </div>
                  </div>
                )}
              </div>

              {/* Podium table if available */}
              {completedRace.podium && completedRace.podium.length > 0 && (
                <div style={{ marginTop: '1.25rem' }}>
                  <h4
                    style={{
                      margin: '0 0 0.65rem',
                      fontFamily: 'var(--f1-font-display)',
                      fontSize: '0.86rem',
                      letterSpacing: '0.07em',
                      textTransform: 'uppercase',
                      color: 'var(--f1-muted)',
                    }}
                  >
                    Recorded Podium
                  </h4>
                  <div className="f1-card" style={{ borderTopWidth: 3 }}>
                    <table className="f1-table">
                      <tbody>
                        {completedRace.podium.map((p) => {
                          const c = getEntityTeamColor(p.team) ?? '#8e8ea3';
                          return (
                            <tr key={p.pos} style={{ cursor: 'default' }}>
                              <td className="pos-cell tabular">P{p.pos}</td>
                              <td>
                                <div className="player-cell">
                                  <span className="player-stripe" style={{ background: c, height: 18 }} />
                                  <strong>{p.driver}</strong>
                                </div>
                              </td>
                              <td style={{ color: 'var(--f1-muted)', fontSize: '0.84rem' }}>{p.team}</td>
                              <td style={{ textAlign: 'right', color: '#5cf2a4', fontSize: '0.8rem', fontWeight: 700 }}>
                                {p.note ?? ''}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <span style={{ fontSize: '0.78rem', color: 'var(--f1-muted)' }}>
                Sources: Formula1.com · FIA · DHL Fastest Pit Stop
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {onJumpToRound && (
                  <button
                    type="button"
                    className="round-ctrl-btn primary"
                    onClick={() => {
                      onJumpToRound(completedRace.round);
                      onClose();
                    }}
                  >
                    Jump Timeline to R{completedRace.round}
                  </button>
                )}
                <button type="button" className="round-ctrl-btn" onClick={onClose}>
                  Close
                </button>
              </div>
            </div>
          </>
        )}

        {/* === UPCOMING 2027 RACE SCHEDULE (CET / CEST) === */}
        {upcomingRace && (
          <>
            <div className="modal-header">
              <div>
                <div className="round-kicker" style={{ color: '#5cf2a4', marginBottom: 4 }}>
                  <Calendar size={13} />
                  <span>
                    2027 SEASON · ROUND {upcomingRace.round} OF 24 · UPCOMING
                  </span>
                  {upcomingRace.isSprint && (
                    <span
                      style={{
                        background: 'rgba(255, 176, 32, 0.2)',
                        color: '#ffc554',
                        padding: '0.08rem 0.45rem',
                        borderRadius: 3,
                        marginLeft: 6,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 3,
                      }}
                    >
                      <Zap size={11} /> SPRINT WEEKEND
                    </span>
                  )}
                </div>
                <h3 className="modal-title">{upcomingRace.gpName}</h3>
                <div className="modal-sub">
                  {upcomingRace.circuit} ({upcomingRace.countryCode}) · Race Day: {upcomingRace.raceDate}
                </div>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={onClose}
                aria-label="Close race schedule"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              {upcomingRace.note && (
                <div className="modal-note-box">{upcomingRace.note}</div>
              )}

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.75rem',
                  flexWrap: 'wrap',
                  gap: 8,
                }}
              >
                <h4
                  style={{
                    margin: 0,
                    fontFamily: 'var(--f1-font-display)',
                    fontSize: '0.92rem',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: '#ffffff',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <Clock size={14} color="#ff554f" /> Weekend Session Schedule
                </h4>
                <span className="status-badge status-live">
                  Europe / Oslo · {upcomingRace.tzLabel}
                </span>
              </div>

              <div className="f1-card accent-red">
                <table className="f1-table">
                  <thead>
                    <tr>
                      <th>Session</th>
                      <th>Day</th>
                      <th style={{ textAlign: 'right' }}>Start Time ({upcomingRace.tzLabel.split(' ')[0]})</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcomingRace.sessions.map((s) => {
                      const isRace = s.name === 'Grand Prix';
                      const isSprint = s.name.includes('Sprint');
                      return (
                        <tr
                          key={s.name}
                          style={{
                            cursor: 'default',
                            background: isRace ? 'rgba(225, 6, 0, 0.14)' : undefined,
                          }}
                        >
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                              {isRace && <Flag size={14} color="#ff554f" />}
                              {isSprint && <Zap size={14} color="#ffb020" />}
                              <span style={{ color: isRace ? '#ffffff' : 'var(--f1-text)' }}>
                                {s.name}
                              </span>
                            </div>
                          </td>
                          <td style={{ color: 'var(--f1-text-soft)', fontWeight: 600 }}>{s.day}</td>
                          <td style={{ textAlign: 'right' }}>
                            <span
                              className="pts-pill tabular"
                              style={{
                                fontSize: '0.92rem',
                                background: isRace ? 'var(--f1-red)' : '#0d0d14',
                                borderColor: isRace ? 'var(--f1-red)' : 'var(--f1-border)',
                              }}
                            >
                              {s.timeCet}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div
                style={{
                  marginTop: '0.9rem',
                  fontSize: '0.78rem',
                  color: 'var(--f1-muted)',
                  lineHeight: 1.45,
                }}
              >
                Times are converted to <strong style={{ color: 'var(--f1-text-soft)' }}>CET / CEST (Europe/Oslo)</strong> using standard FIA local start times for each circuit. Exact minute-by-minute session times will sync automatically once FIA publishes the final 2027 timetable.
              </div>
            </div>

            <div className="modal-footer">
              <span style={{ fontSize: '0.78rem', color: 'var(--f1-muted)' }}>
                2027 Official Calendar · {upcomingRace.isSprint ? 'Sprint Format' : 'Standard Format'}
              </span>
              <button type="button" className="round-ctrl-btn" onClick={onClose}>
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
