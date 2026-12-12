import { useEffect, useRef, useState } from 'react';
import { playChord } from '../../utils/chord-synth';
import { useSoundEnabled } from '../../utils/sound-context';

/**
 * A playable Tonnetz, the lattice used to study harmony: each step right is
 * a perfect fifth, each step up-right a major third, so every triangle is a
 * major or minor triad and neighbouring triangles share two notes.
 */
const NAMES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
const COLS = 8;
const ROWS = 6;
const S = 100;
const H = (S * Math.sqrt(3)) / 2;

const pitch = (i, j) => (((7 * i + 4 * j) % 12) + 12) % 12;
// Alternate rows shift back by one so that the lattice fills a rectangle.
const firstCol = (j) => -Math.floor(j / 2);
const point = (i, j) => [60 + (i + j / 2) * S, 50 + (ROWS - 1 - j) * H];

const notes = [];
const triads = [];
for (let j = 0; j < ROWS; j += 1) {
  for (let c = 0; c < COLS; c += 1) {
    const i = firstCol(j) + c;
    notes.push({ id: `${i},${j}`, pc: pitch(i, j), at: point(i, j) });
    if (j === ROWS - 1) continue;
    const r = pitch(i, j);
    const inRow = (col, row) => col >= firstCol(row) && col < firstCol(row) + COLS;
    const add = (id, root, quality, cells) => {
      if (!cells.every(([a, b]) => inRow(a, b))) return;
      triads.push({
        id,
        name: `${NAMES[root]} ${quality}`,
        pcs: [root, (root + (quality === 'major' ? 4 : 3)) % 12, (root + 7) % 12],
        cells: cells.map(([a, b]) => `${a},${b}`),
        points: cells.map(([a, b]) => point(a, b).map((n) => n.toFixed(1)).join(',')).join(' '),
      });
    };
    add(`M${i},${j}`, r, 'major', [[i, j], [i + 1, j], [i, j + 1]]);
    add(`m${i},${j}`, (r + 4) % 12, 'minor', [[i + 1, j], [i, j + 1], [i + 1, j + 1]]);
  }
}

const byId = Object.fromEntries(triads.map((t) => [t.id, t]));
const W = 60 * 2 + (COLS - 0.5) * S;
const HEIGHT = 100 + (ROWS - 1) * H;

// A walk through adjacent triangles: each chord keeps two notes of the last.
const START = 'M4,2'; // C major
// F, Am, C, Em, G, Em, C
const WALK = ['M3,2', 'm3,2', 'M4,2', 'm4,2', 'M5,2', 'm4,2', 'M4,2'];

function Tonnetz({ className = '' }) {
  const soundOn = useSoundEnabled();
  const [active, setActive] = useState(START);
  const [playing, setPlaying] = useState(false);
  const timers = useRef([]);

  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPlaying(false);
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const strike = (id) => {
    setActive(id);
    if (soundOn) playChord(byId[id].pcs);
  };

  const playWalk = () => {
    if (playing) {
      stop();
      return;
    }
    setPlaying(true);
    WALK.forEach((id, n) => timers.current.push(setTimeout(() => strike(id), n * 900)));
    timers.current.push(setTimeout(stop, WALK.length * 900));
  };

  const chord = byId[active];

  return (
    <figure className={className}>
      <svg
        viewBox={`0 0 ${W} ${HEIGHT.toFixed(0)}`}
        className="w-full h-auto select-none"
        role="img"
        aria-label="Tonnetz: a lattice of notes in which every triangle is a major or minor chord"
      >
        {triads.map((t) => (
          <polygon
            key={t.id}
            points={t.points}
            onPointerDown={() => {
              stop();
              strike(t.id);
            }}
            className={`cursor-pointer transition-colors duration-200 stroke-blackpalette-900/20 dark:stroke-white/20 ${
              t.id === active
                ? 'fill-lime'
                : 'fill-transparent hover:fill-blackpalette-900/5 dark:hover:fill-white/10'
            }`}
          />
        ))}
        {notes.map((n) => {
          const on = chord.cells.includes(n.id);
          return (
            <g key={n.id} className="pointer-events-none">
              <circle
                cx={n.at[0].toFixed(1)}
                cy={n.at[1].toFixed(1)}
                r="19"
                className={`transition-colors duration-200 ${
                  on
                    ? 'fill-blackpalette-900 stroke-blackpalette-900 dark:fill-whitepalette dark:stroke-whitepalette'
                    : 'fill-paper dark:fill-ink stroke-blackpalette-900/30 dark:stroke-white/30'
                }`}
              />
              <text
                x={n.at[0].toFixed(1)}
                y={(n.at[1] + 5.5).toFixed(1)}
                textAnchor="middle"
                fontSize="16"
                className={
                  on
                    ? 'fill-whitepalette dark:fill-blackpalette-900'
                    : 'fill-blackpalette-900/60 dark:fill-whitepalette/60'
                }
              >
                {NAMES[n.pc]}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-4 flex items-baseline justify-between gap-6 text-sm text-blackpalette-600 dark:text-greypalette-600">
        <span>
          <span className="inline-block min-w-[5rem] text-blackpalette-900 dark:text-whitepalette" aria-live="polite">
            {chord.name}
          </span>{' '}
          Every triangle is a chord. Click one.
        </span>
        <button
          type="button"
          onClick={playWalk}
          className="flex-none underline underline-offset-4 decoration-1 text-blackpalette-900 dark:text-whitepalette hover:text-cerise dark:hover:text-lime"
        >
          {playing ? 'Stop' : 'Play a progression'}
        </button>
      </figcaption>
    </figure>
  );
}

export default Tonnetz;
