import { useEffect, useMemo, useRef, useState } from 'react';

const TEAMS = [
  { key: 'red', label: 'Red', color: 'var(--red)' },
  { key: 'blue', label: 'Blue', color: 'var(--blue)' },
  { key: 'yellow', label: 'Yellow', color: 'var(--yellow)' },
];

const COLS = 16;
const ROWS = 9;
const TOTAL = COLS * ROWS;

// Mirrors the real rule: a walked tile is captured for your team; capturing a
// tile owned by another team bumps its steal count; 3+ steals => "contested" 🔥.
function makeInitialGrid() {
  return Array.from({ length: TOTAL }, (_, i) => {
    const seed = (i * 37) % 11;
    let owner = null;
    if (seed < 2) owner = 'red';
    else if (seed < 4) owner = 'blue';
    else if (seed < 6) owner = 'yellow';
    return { owner, steals: 0 };
  });
}

export default function TerritoryDemo() {
  const [team, setTeam] = useState('red');
  const [grid, setGrid] = useState(makeInitialGrid);
  const [auto, setAuto] = useState(true);
  const teamRef = useRef(team);
  teamRef.current = team;

  function capture(i, byTeam) {
    setGrid((prev) => {
      const next = prev.slice();
      const cell = next[i];
      if (cell.owner === byTeam) return prev;
      next[i] = {
        owner: byTeam,
        steals: cell.owner && cell.owner !== byTeam ? cell.steals + 1 : cell.steals,
      };
      return next;
    });
  }

  // A little bot marches around so the board feels alive until you take over.
  useEffect(() => {
    if (!auto) return;
    const bots = ['blue', 'yellow'];
    const id = setInterval(() => {
      const byTeam = bots[Math.floor(Math.random() * bots.length)];
      const i = Math.floor(Math.random() * TOTAL);
      capture(i, byTeam);
    }, 420);
    return () => clearInterval(id);
  }, [auto]);

  const counts = useMemo(() => {
    const c = { red: 0, blue: 0, yellow: 0, contested: 0 };
    for (const cell of grid) {
      if (cell.owner) c[cell.owner] += 1;
      if (cell.steals >= 3) c.contested += 1;
    }
    return c;
  }, [grid]);

  const held = counts.red + counts.blue + counts.yellow || 1;

  return (
    <div className="terr">
      <div className="terr-controls">
        <span className="terr-controls__label">You are</span>
        <div className="terr-teams" role="group" aria-label="Pick your team">
          {TEAMS.map((t) => (
            <button
              key={t.key}
              className={`terr-team ${team === t.key ? 'is-active' : ''}`}
              style={{ '--team': t.color }}
              onClick={() => setTeam(t.key)}
              aria-pressed={team === t.key}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button className="terr-toggle" onClick={() => setAuto((a) => !a)}>
          {auto ? '⏸ Pause rivals' : '▶ Resume rivals'}
        </button>
      </div>

      <div
        className="terr-grid"
        style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
        onMouseLeave={() => {}}
      >
        {grid.map((cell, i) => {
          const contested = cell.steals >= 3;
          return (
            <button
              key={i}
              className={`terr-cell ${cell.owner ? `is-${cell.owner}` : ''} ${contested ? 'is-contested' : ''}`}
              title={cell.owner ? `${cell.owner}${contested ? ' · contested 🔥' : ''}` : 'unclaimed'}
              onMouseEnter={(e) => {
                if (e.buttons === 1) capture(i, teamRef.current);
              }}
              onMouseDown={() => capture(i, teamRef.current)}
              aria-label={`Tile ${i}`}
            >
              {contested ? '🔥' : ''}
            </button>
          );
        })}
      </div>

      <p className="terr-hint">Click or drag across the map to color in squares for your team. Steal the same square 3× and it catches 🔥.</p>

      <div className="terr-bar" aria-hidden="true">
        {TEAMS.map((t) => (
          <span
            key={t.key}
            className="terr-bar__seg"
            style={{ width: `${(counts[t.key] / held) * 100}%`, background: t.color }}
          />
        ))}
      </div>
      <div className="terr-legend">
        {TEAMS.map((t) => (
          <span key={t.key} className="terr-legend__item">
            <span className="terr-legend__dot" style={{ background: t.color }} />
            {t.label} <strong>{counts[t.key]}</strong>
          </span>
        ))}
        <span className="terr-legend__item">🔥 On fire <strong>{counts.contested}</strong></span>
      </div>
    </div>
  );
}
