import React, { useMemo, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Lock,
  Send,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { PLAYERS } from '../data/players';

const DRIVERS_2027 = [
  'GEORGE RUSSELL',
  'KIMI ANTONELLI',
  'LANDO NORRIS',
  'OSCAR PIASTRI',
  'MAX VERSTAPPEN',
  'ISACK HADJAR',
  'CHARLES LECLERC',
  'LEWIS HAMILTON',
  'FERNANDO ALONSO',
  'LANCE STROLL',
  'CARLOS SAINZ',
  'ALEX ALBON',
  'PIERRE GASLY',
  'FRANCO COLAPINTO',
  'ESTEBAN OCON',
  'OLLIE BEARMAN',
  'LIAM LAWSON',
  'ARVID LINDBLAD',
  'NICO HULKENBERG',
  'GABRIEL BORTOLETO',
  'VALTTERI BOTTAS',
  'SERGIO PEREZ',
];

const TEAMS_2027 = [
  'MERCEDES',
  'MCLAREN',
  'FERRARI',
  'RED BULL',
  'ASTON MARTIN',
  'WILLIAMS',
  'ALPINE',
  'HAAS',
  'RACING BULLS',
  'AUDI',
  'CADILLAC',
];

interface FormQuestion {
  id: string;
  category: string;
  prompt: string;
  type: 'ranking_drivers' | 'ranking_teams' | 'driver' | 'team' | 'yesno' | 'number' | 'text';
  slots?: number[];
  hint?: string;
  placeholder?: string;
  sampleValue: string | Record<number, string>;
}

const QUESTIONS_2027: FormQuestion[] = [
  {
    id: 'wdc_top5',
    category: 'Vinnere og tapere',
    prompt: '1.–5. plass førermesterskapet 2027?',
    type: 'ranking_drivers',
    slots: [1, 2, 3, 4, 5],
    hint: '1 poeng per riktig plassering',
    sampleValue: {
      1: 'GEORGE RUSSELL',
      2: 'LANDO NORRIS',
      3: 'CHARLES LECLERC',
      4: 'MAX VERSTAPPEN',
      5: 'OSCAR PIASTRI',
    },
  },
  {
    id: 'wcc_top5',
    category: 'Vinnere og tapere',
    prompt: '1.–5. plass i konstruktørmesterskapet?',
    type: 'ranking_teams',
    slots: [1, 2, 3, 4, 5],
    hint: '1 poeng per riktig plassering',
    sampleValue: {
      1: 'MERCEDES',
      2: 'MCLAREN',
      3: 'FERRARI',
      4: 'RED BULL',
      5: 'ASTON MARTIN',
    },
  },
  {
    id: 'wcc_bottom3',
    category: 'Vinnere og tapere',
    prompt: '9.–11. plass i konstruktørmesterskapet?',
    type: 'ranking_teams',
    slots: [9, 10, 11],
    hint: '1 poeng per riktig plassering',
    sampleValue: { 9: 'HAAS', 10: 'AUDI', 11: 'CADILLAC' },
  },
  {
    id: 'drivers_top3',
    category: 'Vinnere og tapere',
    prompt: 'Topp 3 rangert av førerne?',
    type: 'ranking_drivers',
    slots: [1, 2, 3],
    hint: '1 poeng per riktig plassering',
    sampleValue: { 1: 'MAX VERSTAPPEN', 2: 'GEORGE RUSSELL', 3: 'LANDO NORRIS' },
  },
  {
    id: 'most_poles',
    category: 'Poles og poeng',
    prompt: 'Flest pole positions?',
    type: 'driver',
    sampleValue: 'CHARLES LECLERC',
  },
  {
    id: 'most_gp_wins',
    category: 'Poles og poeng',
    prompt: 'Flest GP-seire?',
    type: 'driver',
    sampleValue: 'GEORGE RUSSELL',
  },
  {
    id: 'most_sprint_wins',
    category: 'Poles og poeng',
    prompt: 'Flest Sprint-seire?',
    type: 'driver',
    sampleValue: 'LANDO NORRIS',
  },
  {
    id: 'cadillac_pts',
    category: 'Poles og poeng',
    prompt: 'Hvor mange poeng får Cadillac?',
    type: 'number',
    hint: 'Poeng til nærmeste',
    placeholder: 'e.g. 14',
    sampleValue: '14',
  },
  {
    id: 'audi_pts',
    category: 'Poles og poeng',
    prompt: 'Hvor mange poeng får Audi?',
    type: 'number',
    hint: 'Poeng til nærmeste',
    placeholder: 'e.g. 42',
    sampleValue: '42',
  },
  {
    id: 'most_damage_driver',
    category: 'Ulykker og tårer',
    prompt: 'Mest bil ødelagt (fører)?',
    type: 'driver',
    sampleValue: 'FRANCO COLAPINTO',
  },
  {
    id: 'most_damage_team',
    category: 'Ulykker og tårer',
    prompt: 'Mest bil ødelagt (lag)?',
    type: 'team',
    sampleValue: 'ALPINE',
  },
  {
    id: 'most_dnf',
    category: 'Ulykker og tårer',
    prompt: 'Flest DNF?',
    type: 'driver',
    sampleValue: 'VALTTERI BOTTAS',
  },
  {
    id: 'first_fired',
    category: 'Ulykker og tårer',
    prompt: 'Første fører til å miste plassen/jobben?',
    type: 'text',
    hint: '2 poeng hvis det tippes BLANKT og det er riktig',
    placeholder: 'Driver name or BLANKT',
    sampleValue: 'BLANKT',
  },
  {
    id: 'fastest_pit_team',
    category: 'Diverse godsaker',
    prompt: 'Hvilket lag har raskeste Pit-Stop?',
    type: 'team',
    sampleValue: 'MCLAREN',
  },
  {
    id: 'fastest_pit_time',
    category: 'Diverse godsaker',
    prompt: 'Hvor raskt er raskeste Pit-Stop i 2027 (sekunder)?',
    type: 'number',
    hint: 'Nærmeste tidel får poeng',
    placeholder: 'e.g. 1.88',
    sampleValue: '1.88',
  },
  {
    id: 'most_dod',
    category: 'Diverse godsaker',
    prompt: 'Flest Driver of the Day (DOD)?',
    type: 'driver',
    sampleValue: 'KIMI ANTONELLI',
  },
  {
    id: 'first_gp_win',
    category: 'Diverse godsaker',
    prompt: 'Hvem tar sin første GP-seier?',
    type: 'text',
    hint: '1 poeng for INGEN, 3 poeng for riktig fører',
    placeholder: 'Driver name or INGEN',
    sampleValue: 'OLLIE BEARMAN',
  },
  {
    id: 'anyone_dies',
    category: 'Diverse godsaker',
    prompt: 'Mister noen livet?',
    type: 'yesno',
    sampleValue: 'NEI',
  },
];

interface SubmissionRecord {
  playerKey: string;
  name: string;
  code: string;
  color: string;
  submitted: boolean;
  submittedAt?: string;
  answers?: Record<string, string | Record<number, string>>;
}

const INITIAL_SUBMISSIONS: SubmissionRecord[] = [
  {
    playerKey: 'gaute',
    name: 'Gaute',
    code: 'GAU',
    color: '#E10600',
    submitted: true,
    submittedAt: '14 Feb 2027 · 19:42',
    answers: {
      wdc_top5: { 1: 'GEORGE RUSSELL', 2: 'KIMI ANTONELLI', 3: 'LANDO NORRIS', 4: 'MAX VERSTAPPEN', 5: 'CHARLES LECLERC' },
      wcc_top5: { 1: 'MERCEDES', 2: 'MCLAREN', 3: 'FERRARI', 4: 'RED BULL', 5: 'ASTON MARTIN' },
      most_gp_wins: 'GEORGE RUSSELL',
      first_gp_win: 'ISACK HADJAR',
    },
  },
  {
    playerKey: 'magnus',
    name: 'Magnus',
    code: 'MAG',
    color: '#27F4D2',
    submitted: true,
    submittedAt: '16 Feb 2027 · 21:15',
    answers: {
      wdc_top5: { 1: 'LANDO NORRIS', 2: 'GEORGE RUSSELL', 3: 'OSCAR PIASTRI', 4: 'CHARLES LECLERC', 5: 'MAX VERSTAPPEN' },
      wcc_top5: { 1: 'MCLAREN', 2: 'MERCEDES', 3: 'FERRARI', 4: 'RED BULL', 5: 'WILLIAMS' },
      most_gp_wins: 'LANDO NORRIS',
      first_gp_win: 'OLLIE BEARMAN',
    },
  },
  {
    playerKey: 'gudmund',
    name: 'Gudmund',
    code: 'GUD',
    color: '#FF8000',
    submitted: true,
    submittedAt: '18 Feb 2027 · 11:08',
    answers: {
      wdc_top5: { 1: 'CHARLES LECLERC', 2: 'MAX VERSTAPPEN', 3: 'LANDO NORRIS', 4: 'LEWIS HAMILTON', 5: 'GEORGE RUSSELL' },
      wcc_top5: { 1: 'FERRARI', 2: 'MCLAREN', 3: 'MERCEDES', 4: 'RED BULL', 5: 'ASTON MARTIN' },
      most_gp_wins: 'CHARLES LECLERC',
      first_gp_win: 'INGEN',
    },
  },
  {
    playerKey: 'kristian',
    name: 'Kristian',
    code: 'KRI',
    color: '#3671C6',
    submitted: false,
  },
  {
    playerKey: 'henrik',
    name: 'Henrik',
    code: 'HEN',
    color: '#229971',
    submitted: false,
  },
  {
    playerKey: 'ingrid',
    name: 'Ingrid',
    code: 'ING',
    color: '#B388FF',
    submitted: false,
  },
];

const STORAGE_KEY = 'f1_tipping_2027_submissions_v1';

export const PreSeasonView: React.FC = () => {
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as SubmissionRecord[];
    } catch {
      // ignore storage errors
    }
    return INITIAL_SUBMISSIONS;
  });

  const [selectedSubmitter, setSelectedSubmitter] = useState<string>('kristian');
  const [newPlayerName, setNewPlayerName] = useState('');
  const [answers, setAnswers] = useState<Record<string, string | Record<number, string>>>({});
  const [justSubmittedName, setJustSubmittedName] = useState<string | null>(null);
  const [demoRevealed, setDemoRevealed] = useState(false);

  const categories = useMemo(
    () => Array.from(new Set(QUESTIONS_2027.map((q) => q.category))),
    []
  );

  const submittedCount = submissions.filter((s) => s.submitted).length;

  const answeredCount = useMemo(() => {
    return QUESTIONS_2027.filter((q) => {
      const val = answers[q.id];
      if (!val) return false;
      if (typeof val === 'string') return val.trim().length > 0;
      const slots = q.slots ?? [];
      return slots.every((s) => Boolean(val[s] && val[s].trim().length > 0));
    }).length;
  }, [answers]);

  const setSimpleAnswer = (qId: string, val: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  const setRankingAnswer = (qId: string, pos: number, val: string) => {
    setAnswers((prev) => {
      const existing = (typeof prev[qId] === 'object' && prev[qId] !== null
        ? prev[qId]
        : {}) as Record<number, string>;
      return {
        ...prev,
        [qId]: { ...existing, [pos]: val },
      };
    });
  };

  const handleFillSample = () => {
    const filled: Record<string, string | Record<number, string>> = {};
    for (const q of QUESTIONS_2027) {
      filled[q.id] =
        typeof q.sampleValue === 'object' ? { ...q.sampleValue } : q.sampleValue;
    }
    setAnswers(filled);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isNew = selectedSubmitter === '__new__';
    const trimmedName = newPlayerName.trim();
    if (isNew && !trimmedName) return;

    const now = new Date();
    const timestamp = `${now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })} · ${now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;

    let updated: SubmissionRecord[];
    let displayName: string;

    if (isNew) {
      const key = trimmedName.toLowerCase().replace(/\s+/g, '_');
      const code = trimmedName.slice(0, 3).toUpperCase();
      displayName = trimmedName;
      updated = [
        ...submissions,
        {
          playerKey: key,
          name: trimmedName,
          code,
          color: '#FF87BC',
          submitted: true,
          submittedAt: timestamp,
          answers: { ...answers },
        },
      ];
      setNewPlayerName('');
    } else {
      const target = submissions.find((s) => s.playerKey === selectedSubmitter);
      displayName = target?.name ?? selectedSubmitter;
      updated = submissions.map((s) =>
        s.playerKey === selectedSubmitter
          ? { ...s, submitted: true, submittedAt: timestamp, answers: { ...answers } }
          : s
      );
    }

    setSubmissions(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
    setJustSubmittedName(displayName);
    setAnswers({});

    // Auto-select next pending player if any
    const nextPending = updated.find((s) => !s.submitted);
    setSelectedSubmitter(nextPending ? nextPending.playerKey : '__new__');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetDemo = () => {
    setSubmissions(INITIAL_SUBMISSIONS);
    setDemoRevealed(false);
    setJustSubmittedName(null);
    setSelectedSubmitter('kristian');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div>
      {/* Hero Banner */}
      <div className="submission-hero">
        <div>
          <div className="round-kicker" style={{ color: '#5cf2a4' }}>
            <CalendarClock size={14} />
            <span>2027 PRE-SEASON · SUBMISSIONS OPEN</span>
          </div>
          <h2 className="round-title" style={{ marginTop: 2 }}>
            2027 Season Prediction Entry
          </h2>
          <p style={{ margin: '0.45rem 0 0', color: 'var(--f1-text-soft)', fontSize: '0.92rem', maxWidth: 660 }}>
            Submit your predictions before the deadline. Everyone can see who has locked in their sheet,
            but <strong style={{ color: '#ffffff' }}>all picks stay sealed &amp; hidden</strong> until the 2027 season starts.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
          <div
            style={{
              background: '#0d0d14',
              border: '1px solid var(--f1-border)',
              borderLeft: '4px solid var(--f1-red)',
              borderRadius: 6,
              padding: '0.6rem 0.95rem',
              textAlign: 'right',
            }}
          >
            <div style={{ fontSize: '0.68rem', color: 'var(--f1-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>
              Submission Deadline
            </div>
            <div style={{ fontFamily: 'var(--f1-font-display)', fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>
              TBD · Before Round 1 / Testing
            </div>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--f1-muted)', fontWeight: 600 }}>
            <strong style={{ color: '#5cf2a4' }}>{submittedCount}</strong> of {submissions.length} friends locked in
          </div>
        </div>
      </div>

      {/* Confirmation Banner */}
      {justSubmittedName && (
        <div
          style={{
            background: 'rgba(0, 210, 106, 0.12)',
            border: '1px solid rgba(0, 210, 106, 0.4)',
            borderRadius: 8,
            padding: '0.9rem 1.15rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <ShieldCheck size={20} color="#5cf2a4" />
            <div>
              <strong style={{ color: '#ffffff' }}>{justSubmittedName}&apos;s 2027 predictions are locked &amp; sealed!</strong>
              <div style={{ fontSize: '0.82rem', color: '#a7f5cb' }}>
                Your status is now visible on the board below, and your picks will remain hidden until Lights Out.
              </div>
            </div>
          </div>
          <button
            type="button"
            className="round-ctrl-btn"
            onClick={() => setJustSubmittedName(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Paddock Entry Status Board */}
      <div className="f1-section-header">
        <h3 className="f1-section-title">Paddock Entry Status</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="round-ctrl-btn"
            onClick={() => setDemoRevealed((v) => !v)}
            title="Mockup preview: toggle whether the season has started to reveal sealed picks"
          >
            {demoRevealed ? <EyeOff size={14} /> : <Eye size={14} />}
            {demoRevealed ? 'Re-seal Picks (Pre-Season)' : 'Preview Lights Out Reveal'}
          </button>
          <button type="button" className="round-ctrl-btn" onClick={handleResetDemo}>
            Reset Demo
          </button>
        </div>
      </div>

      <div className="status-board-grid">
        {submissions.map((entry) => (
          <div
            key={entry.playerKey}
            className={`entry-status-card ${entry.submitted ? 'submitted' : ''}`}
            style={{ ['--player-color' as string]: entry.color }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.45rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="player-code-chip">{entry.code}</span>
                <strong style={{ fontSize: '1rem' }}>{entry.name}</strong>
              </div>
              {entry.submitted ? (
                <span className="sealed-pill locked">
                  <CheckCircle2 size={12} /> Submitted
                </span>
              ) : (
                <span className="sealed-pill waiting">
                  <Clock size={12} /> Pending
                </span>
              )}
            </div>

            {entry.submitted ? (
              <>
                <div style={{ fontSize: '0.75rem', color: 'var(--f1-muted)' }}>
                  Locked: {entry.submittedAt}
                </div>
                {!demoRevealed ? (
                  <div className="sealed-vault-box">
                    <Lock size={14} color="#5cf2a4" style={{ flexShrink: 0 }} />
                    <span>Sealed — hidden until season starts</span>
                  </div>
                ) : (
                  <div
                    className="sealed-vault-box"
                    style={{
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      borderStyle: 'solid',
                      borderColor: 'rgba(225,6,0,0.35)',
                      color: 'var(--f1-text-soft)',
                    }}
                  >
                    <div style={{ fontSize: '0.68rem', color: '#ff6660', fontWeight: 700, textTransform: 'uppercase' }}>
                      Revealed (Lights Out Preview)
                    </div>
                    <div>
                      <strong>WDC P1:</strong>{' '}
                      {typeof entry.answers?.wdc_top5 === 'object'
                        ? entry.answers.wdc_top5[1] || '—'
                        : '—'}
                    </div>
                    <div>
                      <strong>WCC P1:</strong>{' '}
                      {typeof entry.answers?.wcc_top5 === 'object'
                        ? entry.answers.wcc_top5[1] || '—'
                        : '—'}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="sealed-vault-box">
                <span>Has not submitted 2027 sheet yet</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Submission Form */}
      <div className="f1-card accent-red" style={{ padding: '1.35rem 1.4rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
            marginBottom: '1.25rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--f1-border)',
          }}
        >
          <div>
            <h3 className="f1-section-title" style={{ fontSize: '1.1rem' }}>
              Submit Your 2027 Prediction Sheet
            </h3>
            <div style={{ fontSize: '0.82rem', color: 'var(--f1-muted)', marginTop: 4 }}>
              Once submitted, your answers are sealed until the season starts.
            </div>
          </div>

          <button type="button" className="round-ctrl-btn" onClick={handleFillSample}>
            <Sparkles size={14} color="#ffb020" />
            Fill Sample Picks (Demo)
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Who is submitting */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '1.5rem',
              background: '#11111a',
              padding: '1rem',
              borderRadius: 8,
              border: '1px solid var(--f1-border)',
            }}
          >
            <div style={{ minWidth: 230, flex: '0 1 280px' }}>
              <label className="form-label" style={{ display: 'block', marginBottom: 6 }}>
                Submitting as
              </label>
              <select
                className="form-select"
                value={selectedSubmitter}
                onChange={(e) => setSelectedSubmitter(e.target.value)}
              >
                {submissions.map((s) => (
                  <option key={s.playerKey} value={s.playerKey}>
                    {s.name} ({s.code}) {s.submitted ? '— Already Submitted (Update)' : '— Pending'}
                  </option>
                ))}
                <option value="__new__">+ Add Another Friend...</option>
              </select>
            </div>

            {selectedSubmitter === '__new__' && (
              <div style={{ minWidth: 220, flex: '0 1 260px' }}>
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 6 }}>
                  <UserPlus size={14} /> Friend&apos;s Name
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Anders"
                  value={newPlayerName}
                  onChange={(e) => setNewPlayerName(e.target.value)}
                  required
                />
              </div>
            )}

            <div style={{ marginLeft: 'auto', fontSize: '0.8rem', color: 'var(--f1-muted)' }}>
              Active league roster: {PLAYERS.map((p) => p.name).join(', ')}
            </div>
          </div>

          {/* Questions grouped by category */}
          {categories.map((cat) => (
            <div key={cat} style={{ marginBottom: '1.75rem' }}>
              <div
                style={{
                  fontFamily: 'var(--f1-font-display)',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#ff554f',
                  marginBottom: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <span>{cat}</span>
                <span style={{ flex: 1, height: 1, background: 'var(--f1-border)' }} />
              </div>

              <div className="form-grid">
                {QUESTIONS_2027.filter((q) => q.category === cat).map((q) => {
                  const isRanking = q.type === 'ranking_drivers' || q.type === 'ranking_teams';
                  const options = q.type === 'ranking_drivers' || q.type === 'driver' ? DRIVERS_2027 : TEAMS_2027;
                  const val = answers[q.id];

                  return (
                    <div
                      key={q.id}
                      className={`form-field-card ${isRanking ? 'span-2' : ''}`}
                    >
                      <div>
                        <div className="form-label">{q.prompt}</div>
                        {q.hint && <div className="form-hint">{q.hint}</div>}
                      </div>

                      {isRanking && q.slots && (
                        <div className="ranking-inputs-grid">
                          {q.slots.map((slot) => {
                            const rankObj = (typeof val === 'object' && val !== null ? val : {}) as Record<number, string>;
                            return (
                              <div key={slot} className="ranking-input-item">
                                <span className="ranking-input-pos tabular">P{slot}</span>
                                <select
                                  className="form-select"
                                  value={rankObj[slot] ?? ''}
                                  onChange={(e) => setRankingAnswer(q.id, slot, e.target.value)}
                                >
                                  <option value="">Select...</option>
                                  {options.map((opt) => (
                                    <option key={opt} value={opt}>
                                      {opt}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {(q.type === 'driver' || q.type === 'team') && (
                        <select
                          className="form-select"
                          value={typeof val === 'string' ? val : ''}
                          onChange={(e) => setSimpleAnswer(q.id, e.target.value)}
                        >
                          <option value="">Select {q.type}...</option>
                          {options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      )}

                      {q.type === 'yesno' && (
                        <div className="toggle-group">
                          {['JA', 'NEI'].map((choice) => (
                            <button
                              key={choice}
                              type="button"
                              className={`toggle-btn ${val === choice ? 'active' : ''}`}
                              onClick={() => setSimpleAnswer(q.id, choice)}
                            >
                              {choice}
                            </button>
                          ))}
                        </div>
                      )}

                      {(q.type === 'number' || q.type === 'text') && (
                        <input
                          type={q.type === 'number' ? 'number' : 'text'}
                          step={q.id === 'fastest_pit_time' ? '0.01' : '1'}
                          className="form-input"
                          placeholder={q.placeholder}
                          value={typeof val === 'string' ? val : ''}
                          onChange={(e) => setSimpleAnswer(q.id, e.target.value)}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Sticky Submit Bar */}
          <div className="submit-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <Lock size={18} color="#5cf2a4" />
              <div>
                <div style={{ fontFamily: 'var(--f1-font-display)', fontWeight: 700, fontSize: '0.95rem' }} className="tabular">
                  {answeredCount} / {QUESTIONS_2027.length} Questions Answered
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--f1-muted)' }}>
                  Picks are encrypted/hidden from other players until Round 1 starts.
                </div>
              </div>
            </div>

            <button type="submit" className="primary-submit-btn">
              <Send size={15} />
              Lock &amp; Seal Predictions
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
