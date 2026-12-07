import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock, Radio } from 'lucide-react';
import { getEntityTeamColor, PLAYERS } from '../data/players';
import type { AnswerValue, PlayerId, PlayerRoundStanding, Question, RankingItem, SeasonData } from '../types';
import { formatAnswer } from '../utils/scoring';

interface PredictionsViewProps {
  season: SeasonData;
  selectedRoundIndex: number;
  standings: PlayerRoundStanding[];
}

export const PredictionsView: React.FC<PredictionsViewProps> = ({
  season,
  selectedRoundIndex,
  standings,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'decided' | 'live' | 'pending'>('ALL');
  const [search, setSearch] = useState('');

  const roundData = season.rounds[selectedRoundIndex];
  const standingByPlayer = useMemo(() => {
    const map = {} as Record<PlayerId, PlayerRoundStanding>;
    for (const s of standings) map[s.playerId] = s;
    return map;
  }, [standings]);

  const filteredQuestions = useMemo(() => {
    return season.questions.filter((q) => {
      if (selectedCategory !== 'ALL' && q.category !== selectedCategory) return false;
      const actual = roundData.results[q.id];
      const st = actual?.status ?? 'pending';
      if (statusFilter !== 'ALL' && st !== statusFilter) return false;
      if (search.trim()) {
        const s = search.trim().toLowerCase();
        const inPrompt = q.prompt.toLowerCase().includes(s);
        const inCat = q.category.toLowerCase().includes(s);
        const inPicks = PLAYERS.some((p) =>
          formatAnswer(q.predictions[p.id], q.unit).toLowerCase().includes(s)
        );
        if (!inPrompt && !inCat && !inPicks) return false;
      }
      return true;
    });
  }, [season.questions, selectedCategory, statusFilter, search, roundData]);

  const renderAnswerBody = (
    q: Question,
    val: AnswerValue,
    slotHits?: boolean[],
    status?: 'live' | 'decided' | 'pending'
  ) => {
    if (q.kind === 'ranking' && Array.isArray(val)) {
      return (
        <div className="rank-list">
          {(val as RankingItem[]).map((item, idx) => {
            const hit = slotHits?.[idx] ?? false;
            const teamColor = getEntityTeamColor(item.value);
            const hitClass = hit
              ? status === 'decided'
                ? 'slot-hit-decided'
                : 'slot-hit-live'
              : '';
            return (
              <div key={item.pos} className={`rank-slot ${hitClass}`}>
                <span className="rank-pos tabular">{item.pos}.</span>
                {teamColor && <span className="entity-dot" style={{ background: teamColor }} />}
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.value}
                </span>
              </div>
            );
          })}
        </div>
      );
    }

    const formatted = formatAnswer(val, q.unit);
    const teamColor = typeof val === 'string' ? getEntityTeamColor(val) : null;
    return (
      <div className="pick-answer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        {teamColor && <span className="entity-dot" style={{ background: teamColor, width: 8, height: 8 }} />}
        <span>{formatted}</span>
      </div>
    );
  };

  return (
    <div>
      <div className="f1-section-header">
        <h2 className="f1-section-title">
          All Season Predictions ({filteredQuestions.length} / {season.questions.length})
        </h2>
        <span style={{ fontSize: '0.82rem', color: 'var(--f1-muted)', fontWeight: 600 }}>
          Showing live &amp; decided outcomes at Round {roundData.round} ({roundData.gpName})
        </span>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <div className="filter-pills">
          <button
            type="button"
            className={`filter-pill ${selectedCategory === 'ALL' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('ALL')}
          >
            All Categories
          </button>
          {season.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <select
            className="search-input"
            style={{ minWidth: 140 }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'decided' | 'live' | 'pending')}
          >
            <option value="ALL">All Statuses</option>
            <option value="decided">Decided (Locked)</option>
            <option value="live">Live (In Progress)</option>
            <option value="pending">Pending (End of Year)</option>
          </select>
          <input
            type="text"
            className="search-input"
            placeholder="Search question, driver, team..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Question Cards */}
      {filteredQuestions.map((q) => {
        const actual = roundData.results[q.id];
        const status = actual?.status ?? 'pending';

        return (
          <div key={q.id} className="question-card">
            <div className="question-card-head">
              <div>
                <div className="question-cat-tag">{q.category}</div>
                <h3 className="question-prompt">{q.prompt}</h3>
                {q.ruleNote && <div className="question-rule">{q.ruleNote}</div>}
              </div>

              <div className="actual-box">
                <span className={`status-badge status-${status}`}>
                  {status === 'decided' && <CheckCircle2 size={12} />}
                  {status === 'live' && <Radio size={12} />}
                  {status === 'pending' && <Clock size={12} />}
                  {status === 'decided'
                    ? 'Decided'
                    : status === 'live'
                    ? `Live @ R${roundData.round}`
                    : 'Pending'}
                </span>
                <div className="actual-value">
                  {actual?.value !== null && actual?.value !== undefined
                    ? formatAnswer(actual.value, q.unit)
                    : 'Not yet decided'}
                </div>
                {actual?.note && <div className="actual-note">{actual.note}</div>}
              </div>
            </div>

            <div className="picks-grid">
              {PLAYERS.map((p) => {
                const detail = standingByPlayer[p.id]?.details[q.id];
                const pts = detail?.points ?? 0;
                const hitClass =
                  pts > 0 ? (status === 'decided' ? 'hit-decided' : 'hit-live') : '';

                return (
                  <div
                    key={p.id}
                    className={`pick-cell ${hitClass}`}
                    style={{ ['--player-color' as string]: p.color }}
                  >
                    <div className="pick-cell-top">
                      <span className="pick-player-name">{p.name}</span>
                      <span
                        className={`pick-pts-tag tabular ${
                          pts > 0 ? (status === 'decided' ? 'decided' : 'live') : 'zero'
                        }`}
                      >
                        {pts > 0 ? `+${pts}` : pts < 0 ? `${pts}` : '0'}
                      </span>
                    </div>
                    {renderAnswerBody(q, q.predictions[p.id], detail?.slotHits, status)}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};
