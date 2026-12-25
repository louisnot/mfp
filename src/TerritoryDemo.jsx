import { useEffect, useMemo, useState } from 'react';

// Everyone plays for themselves: you, and two made-up rivals.
const RIVALS = [
  { key: 'rival1', label: 'Rosie', color: '#e84d3d' },
  { key: 'rival2', label: 'Max', color: '#f2c40f' },
];

// Four of the game's twelve map colors, far enough from the rivals' two.
const MY_COLORS = [
  { label: 'Blue', color: '#338ce6' },
  { label: 'Purple', color: '#9b59d0' },
  { label: 'Teal', color: '#14b8a6' },
  { label: 'Pink', color: '#ec5e9e' },
];

const COLS = 16;
const ROWS = 9;
const TOTAL = COLS * ROWS;

// Mirrors the real rule: a walked tile belongs to whoever walked it last.
function makeInitialGrid() {
  return Array.from({ length: TOTAL }, (_, i) => {
    const seed = (i * 37) % 11;
    if (seed < 2) return 'me';
    if (seed < 4) return 'rival1';
    if (seed < 6) return 'rival2';
    return null;
  });
}

export default function TerritoryDemo() {
  const [myColor, setMyColor] = useState(MY_COLORS[0].color);
  const [grid, setGrid] = useState(makeInitialGrid);
  const [auto, setAuto] = useState(true);

  const players = [{ key: 'me', label: 'You', color: myColor }, ...RIVALS];

  function capture(i, player) {
    setGrid((prev) => {
      if (prev[i] === player) return prev;
      const next = prev.slice();
      next[i] = player;
      return next;
    });
  }

  // The rivals keep walking, so the board feels alive until you take over.
  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      const rival = RIVALS[Math.floor(Math.random() * RIVALS.length)];
      capture(Math.floor(Math.random() * TOTAL), rival.key);
    }, 420);
    return () => clearInterval(id);
  }, [auto]);

  const counts = useMemo(() => {
    const c = { me: 0, rival1: 0, rival2: 0 };
    for (const owner of grid) if (owner) c[owner] += 1;
    return c;
  }, [grid]);

  const held = counts.me + counts.rival1 + counts.rival2 || 1;

  return (
    <div className="terr">
      <div className="terr-controls">
        <span className="terr-controls__label">Your color</span>
        <div className="terr-teams" role="group" aria-label="Pick your color">
          {MY_COLORS.map((c) => (
            <button
              key={c.label}
              className={`terr-team ${myColor === c.color ? 'is-active' : ''}`}
              style={{ '--team': c.color }}
              onClick={() => setMyColor(c.color)}
              aria-pressed={myColor === c.color}
            >
              {c.label}
            </button>
          ))}
        </div>
        <button className="terr-toggle" onClick={() => setAuto((a) => !a)}>
          {auto ? '⏸ Pause rivals' : '▶ Resume rivals'}
        </button>
      </div>

      <div className="terr-grid" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
        {grid.map((owner, i) => {
          const player = players.find((p) => p.key === owner);
          return (
            <button
              key={i}
              className="terr-cell"
              style={player ? { background: player.color } : undefined}
              title={player ? player.label : 'Nobody yet'}
              onMouseEnter={(e) => {
                if (e.buttons === 1) capture(i, 'me');
              }}
              onMouseDown={() => capture(i, 'me')}
              onClick={() => capture(i, 'me')}
              aria-label={`Square ${i + 1}, ${player ? player.label : 'nobody yet'}`}
            />
          );
        })}
      </div>

      <p className="terr-hint">Click or drag across the map to walk those squares. The last one to walk a square owns it.</p>

      <div className="terr-bar" aria-hidden="true">
        {players.map((p) => (
          <span
            key={p.key}
            className="terr-bar__seg"
            style={{ width: `${(counts[p.key] / held) * 100}%`, background: p.color }}
          />
        ))}
      </div>
      <div className="terr-legend">
        {players.map((p) => (
          <span key={p.key} className="terr-legend__item">
            <span className="terr-legend__dot" style={{ background: p.color }} />
            {p.label} <strong>{counts[p.key]}</strong>
          </span>
        ))}
      </div>
    </div>
  );
}
