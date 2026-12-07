import React, { useState } from 'react';
import { PLAYERS } from '../data/players';
import type { PlayerId } from '../types';

interface HistoryPoint {
  round: number;
  gpName: string;
  countryCode: string;
  scores: Record<PlayerId, number>;
  ranks: Record<PlayerId, number>;
}

interface ProgressionChartProps {
  history: HistoryPoint[];
  selectedRoundIndex: number;
  onSelectRound: (idx: number) => void;
}

export const ProgressionChart: React.FC<ProgressionChartProps> = ({
  history,
  selectedRoundIndex,
  onSelectRound,
}) => {
  const [hoveredPlayer, setHoveredPlayer] = useState<PlayerId | null>(null);

  if (history.length === 0) return null;

  const width = 620;
  const height = 290;
  const padL = 38;
  const padR = 22;
  const padT = 18;
  const padB = 34;

  const chartW = width - padL - padR;
  const chartH = height - padT - padB;

  let maxScore = 10;
  for (const h of history) {
    for (const p of PLAYERS) {
      if (h.scores[p.id] > maxScore) maxScore = h.scores[p.id];
    }
  }
  maxScore = Math.ceil((maxScore + 2) / 5) * 5;

  const xFor = (idx: number) => {
    if (history.length === 1) return padL + chartW / 2;
    return padL + (idx / (history.length - 1)) * chartW;
  };

  const yFor = (score: number) => {
    return padT + chartH - (score / maxScore) * chartH;
  };

  const yTicks = [0, Math.round(maxScore * 0.25), Math.round(maxScore * 0.5), Math.round(maxScore * 0.75), maxScore];
  const selectedX = xFor(selectedRoundIndex);

  return (
    <div style={{ padding: '1rem 1.15rem 1.1rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '0.6rem',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}
      >
        <span style={{ fontSize: '0.8rem', color: 'var(--f1-muted)', fontWeight: 600 }}>
          Click any round marker to jump · Hover a player to isolate
        </span>
        <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
          {PLAYERS.map((p) => (
            <button
              key={p.id}
              type="button"
              onMouseEnter={() => setHoveredPlayer(p.id)}
              onMouseLeave={() => setHoveredPlayer(null)}
              style={{
                background: 'transparent',
                border: 'none',
                padding: '0.1rem 0.25rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                cursor: 'pointer',
                fontFamily: 'var(--f1-font-display)',
                fontSize: '0.74rem',
                fontWeight: 700,
                color: 'var(--f1-text)',
                opacity: hoveredPlayer && hoveredPlayer !== p.id ? 0.3 : 1,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 3,
                  background: p.color,
                  borderRadius: 2,
                  display: 'inline-block',
                }}
              />
              {p.code}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
      >
        {/* Horizontal grid lines */}
        {yTicks.map((tick) => {
          const y = yFor(tick);
          return (
            <g key={tick}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#2a2a3b" strokeWidth="1" />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="10"
                fill="#8e8ea3"
                fontFamily="Chakra Petch, sans-serif"
                fontWeight="700"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Selected round vertical guide */}
        <line
          x1={selectedX}
          y1={padT}
          x2={selectedX}
          y2={padT + chartH}
          stroke="#e10600"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        {/* Player lines */}
        {PLAYERS.map((p) => {
          const isDimmed = hoveredPlayer !== null && hoveredPlayer !== p.id;
          const isHighlighted = hoveredPlayer === p.id;
          const points = history.map((h, idx) => `${xFor(idx)},${yFor(h.scores[p.id])}`).join(' ');
          const selScore = history[selectedRoundIndex].scores[p.id];

          return (
            <g key={p.id} style={{ transition: 'opacity 0.15s ease', opacity: isDimmed ? 0.16 : 1 }}>
              <polyline
                fill="none"
                stroke={p.color}
                strokeWidth={isHighlighted ? 3.5 : 2.3}
                strokeLinejoin="round"
                strokeLinecap="round"
                points={points}
              />
              <circle
                cx={selectedX}
                cy={yFor(selScore)}
                r={isHighlighted ? 5.5 : 4}
                fill={p.color}
                stroke="#181823"
                strokeWidth="1.5"
              />
            </g>
          );
        })}

        {/* Clickable round columns + X axis labels */}
        {history.map((h, idx) => {
          const x = xFor(idx);
          const showLabel =
            history.length <= 16 || idx === 0 || idx === history.length - 1 || (idx + 1) % 3 === 0 || idx === selectedRoundIndex;
          const isSelected = idx === selectedRoundIndex;
          return (
            <g
              key={h.round}
              onClick={() => onSelectRound(idx)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={x - chartW / (history.length * 2)}
                y={padT}
                width={Math.max(12, chartW / history.length)}
                height={chartH + 24}
                fill="transparent"
              />
              {showLabel && (
                <text
                  x={x}
                  y={height - 10}
                  textAnchor="middle"
                  fontSize="10"
                  fill={isSelected ? '#ff554f' : '#8e8ea3'}
                  fontFamily="Chakra Petch, sans-serif"
                  fontWeight="700"
                >
                  R{h.round}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
