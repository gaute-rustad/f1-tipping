import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Database,
  Flag,
  Lock,
  Pause,
  Play,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { SEASONS, SEASON_YEARS } from './data';
import type { PlayerId } from './types';
import { computeSeasonHistory, computeStandingsForRound } from './utils/scoring';
import { StandingsView } from './components/StandingsView';
import { PredictionsView } from './components/PredictionsView';
import { PlayerSheetView } from './components/PlayerSheetView';
import { PreSeasonView } from './components/PreSeasonView';
import { RaceCenterView } from './components/RaceCenterView';
import { WeekendPickemView } from './components/WeekendPickemView';

type Tab = 'standings' | 'predictions' | 'racecenter' | 'sheets' | 'submit2027' | 'pickem';

export function App() {
  const [seasonYear, setSeasonYear] = useState<2024 | 2025 | 2026>(2026);
  const season = SEASONS[seasonYear];

  const [selectedRoundIndex, setSelectedRoundIndex] = useState<number>(season.rounds.length - 1);
  const [activeTab, setActiveTab] = useState<Tab>('standings');
  const [activePlayer, setActivePlayer] = useState<PlayerId>('gaute');
  const [isPlaying, setIsPlaying] = useState(false);

  // Reset round index when switching season
  useEffect(() => {
    setSelectedRoundIndex(season.rounds.length - 1);
    setIsPlaying(false);
  }, [seasonYear, season.rounds.length]);

  // Season replay timer
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSelectedRoundIndex((prev) => {
        if (prev >= season.rounds.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 950);
    return () => window.clearInterval(timer);
  }, [isPlaying, season.rounds.length]);

  const safeRoundIdx = Math.min(selectedRoundIndex, season.rounds.length - 1);
  const currentRoundData = season.rounds[safeRoundIdx];

  const standings = useMemo(
    () => computeStandingsForRound(season, safeRoundIdx),
    [season, safeRoundIdx]
  );

  const history = useMemo(() => computeSeasonHistory(season), [season]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (safeRoundIdx >= season.rounds.length - 1) {
        setSelectedRoundIndex(0);
      }
      setIsPlaying(true);
    }
  };

  const handleInspectPlayer = (id: PlayerId) => {
    setActivePlayer(id);
    setActiveTab('sheets');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSeason = (yr: 2024 | 2025 | 2026) => {
    setSeasonYear(yr);
    if (activeTab === 'submit2027') {
      setActiveTab('standings');
    }
  };

  const isStandalone2027Tab = activeTab === 'submit2027' || activeTab === 'pickem';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Carbon Utility Bar */}
      <div className="f1-topbar">
        <div className="f1-topbar-inner">
          <div className="f1-topbar-label">
            <span className="live-dot" />
            <span>F1 Tipping · Friends Season Prediction League</span>
          </div>

          <div className="season-pills">
            <button
              type="button"
              className={`season-pill ${isStandalone2027Tab ? 'active' : ''}`}
              onClick={() => setActiveTab('submit2027')}
            >
              2027
              <span className="season-pill-tag open">OPEN</span>
            </button>
            {SEASON_YEARS.map((yr) => (
              <button
                key={yr}
                type="button"
                className={`season-pill ${!isStandalone2027Tab && seasonYear === yr ? 'active' : ''}`}
                onClick={() => handleSelectSeason(yr)}
              >
                {yr}
                {yr === 2026 && <span className="season-pill-tag">FINAL</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Official F1 Red Main Header */}
      <header className="f1-header">
        <div className="f1-header-inner">
          <div className="f1-brand" onClick={() => setActiveTab('standings')}>
            <div className="f1-logo-mark">
              <span className="f1-logo-bars" aria-hidden="true">
                <span />
                <span />
              </span>
              F1
            </div>
            <span className="f1-brand-sub">TIPPING</span>
          </div>

          <nav className="f1-nav" aria-label="Main navigation">
            <button
              type="button"
              className={`f1-nav-btn ${activeTab === 'standings' ? 'active' : ''}`}
              onClick={() => setActiveTab('standings')}
            >
              <Trophy size={16} />
              Standings
            </button>
            <button
              type="button"
              className={`f1-nav-btn ${activeTab === 'predictions' ? 'active' : ''}`}
              onClick={() => setActiveTab('predictions')}
            >
              <ClipboardList size={16} />
              Predictions
            </button>
            <button
              type="button"
              className={`f1-nav-btn ${activeTab === 'racecenter' ? 'active' : ''}`}
              onClick={() => setActiveTab('racecenter')}
            >
              <Database size={16} />
              Race Center
            </button>
            <button
              type="button"
              className={`f1-nav-btn ${activeTab === 'sheets' ? 'active' : ''}`}
              onClick={() => setActiveTab('sheets')}
            >
              <Users size={16} />
              Player Sheets
            </button>
            <button
              type="button"
              className={`f1-nav-btn ${activeTab === 'submit2027' ? 'active' : ''}`}
              onClick={() => setActiveTab('submit2027')}
            >
              <Lock size={15} />
              2027 Entry
              <span className="nav-pill-badge">OPEN</span>
            </button>
            <button
              type="button"
              className={`f1-nav-btn ${activeTab === 'pickem' ? 'active' : ''}`}
              onClick={() => setActiveTab('pickem')}
            >
              <Zap size={15} />
              Weekend Pick&apos;em
              <span className="nav-pill-badge" style={{ background: 'rgba(255,176,32,0.22)', color: '#ffc554' }}>LIVE</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Round Scrubber Hero (hidden on 2027 standalone tabs) */}
      {!isStandalone2027Tab && (
        <section className="round-hero">
          <div className="round-hero-inner">
            <div className="round-hero-top">
              <div>
                <div className="round-kicker">
                  <Flag size={13} />
                  <span>
                    {season.year} SEASON · ROUND {currentRoundData.round} OF {season.totalRounds}
                  </span>
                </div>
                <h1 className="round-title">{currentRoundData.gpName}</h1>
                <div className="round-meta">
                  <span>
                    {currentRoundData.circuit} ({currentRoundData.countryCode})
                  </span>
                  <span>·</span>
                  <span>{currentRoundData.date}</span>
                  <span className="round-winner-chip">
                    GP Winner: {currentRoundData.winner} ({currentRoundData.winnerTeam})
                  </span>
                </div>
              </div>

              <div className="round-controls">
                <button
                  type="button"
                  className="round-ctrl-btn"
                  disabled={safeRoundIdx === 0}
                  onClick={() => {
                    setIsPlaying(false);
                    setSelectedRoundIndex((i) => Math.max(0, i - 1));
                  }}
                >
                  <ChevronLeft size={15} />
                  Prev
                </button>
                <button
                  type="button"
                  className="round-ctrl-btn primary"
                  onClick={handleTogglePlay}
                >
                  {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                  {isPlaying ? 'Pause' : 'Replay Season'}
                </button>
                <button
                  type="button"
                  className="round-ctrl-btn"
                  disabled={safeRoundIdx >= season.rounds.length - 1}
                  onClick={() => {
                    setIsPlaying(false);
                    setSelectedRoundIndex((i) => Math.min(season.rounds.length - 1, i + 1));
                  }}
                >
                  Next
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

            <div className="round-scrubber-bar">
              <span className="round-scrubber-label">Round Timeline</span>
              <input
                type="range"
                className="round-slider"
                min={0}
                max={season.rounds.length - 1}
                value={safeRoundIdx}
                onChange={(e) => {
                  setIsPlaying(false);
                  setSelectedRoundIndex(Number(e.target.value));
                }}
                aria-label="Select round"
              />
              <span className="round-scrubber-badge tabular">
                R{currentRoundData.round} / {season.totalRounds}
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <main className="main-container" style={{ flex: 1, width: '100%' }}>
        {activeTab === 'standings' && (
          <StandingsView
            season={season}
            standings={standings}
            history={history}
            selectedRoundIndex={safeRoundIdx}
            onSelectRound={(idx) => {
              setIsPlaying(false);
              setSelectedRoundIndex(idx);
            }}
            onSelectPlayer={handleInspectPlayer}
          />
        )}

        {activeTab === 'predictions' && (
          <PredictionsView
            season={season}
            selectedRoundIndex={safeRoundIdx}
            standings={standings}
          />
        )}

        {activeTab === 'racecenter' && (
          <RaceCenterView
            season={season}
            selectedRoundIndex={safeRoundIdx}
            onSelectRound={(idx) => {
              setIsPlaying(false);
              setSelectedRoundIndex(idx);
            }}
          />
        )}

        {activeTab === 'sheets' && (
          <PlayerSheetView
            season={season}
            selectedRoundIndex={safeRoundIdx}
            standings={standings}
            activePlayer={activePlayer}
            onChangePlayer={setActivePlayer}
          />
        )}

        {activeTab === 'submit2027' && <PreSeasonView />}

        {activeTab === 'pickem' && <WeekendPickemView />}
      </main>

      {/* Footer */}
      <footer className="f1-footer">
        <div className="f1-footer-inner">
          <div>
            <strong>F1 TIPPING</strong> · Dark-mode mockup built from Gaute&apos;s 2024, 2025 &amp; 2026 PDF sheets + 2027 Pre-Season Entry Hub.
          </div>
          <div>
            Scoring: 1 pt per correct answer · 1 pt per exact ranking position · picks sealed until Lights Out.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
