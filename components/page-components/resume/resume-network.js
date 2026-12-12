import { useMemo, useState } from 'react';
import ResumeEntry from './resume-entry';

/**
 * The resume as a small feed-forward network: year -> type -> role.
 *
 * Every year is wired to every type, as in a dense layer, but only the
 * connections that exist in the data carry weight. Selecting any node
 * propagates through the layers and lights up what it leads to.
 *
 * Nodes are positioned in percentages over an SVG with a 0-100 viewBox, so
 * nothing is measured at runtime and the whole diagram is server-rendered.
 */
const X = { year: 12, type: 38, role: 64 };
const TYPES = ['work', 'study', 'other'];
const TYPE_Y = [24, 50, 76];
const TOP = 5;
const BOTTOM = 95;

const spread = (i, n) => (n === 1 ? 50 : TOP + ((BOTTOM - TOP) * i) / (n - 1));

function Node({ x, y, label, side, active, selected, onSelect, onPreview, describedAs }) {
  const labelClass = {
    left: 'right-full mr-3 text-right',
    right: 'left-full ml-3 text-left',
    top: 'bottom-full mb-2 left-1/2 -translate-x-1/2',
  }[side];

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={describedAs}
      onClick={onSelect}
      onMouseEnter={() => onPreview(true)}
      onMouseLeave={() => onPreview(false)}
      onFocus={() => onPreview(true)}
      onBlur={() => onPreview(false)}
      className="group absolute h-6 w-6 -ml-3 -mt-3 flex items-center justify-center rounded-full"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <span
        className={`block h-2.5 w-2.5 rounded-full border transition-colors duration-200 ${
          active
            ? 'bg-cerise border-cerise dark:bg-lime dark:border-lime'
            : 'bg-paper dark:bg-blackpalette-600 border-blackpalette-900/50 dark:border-white/50 group-hover:border-cerise dark:group-hover:border-lime'
        } ${selected ? 'ring-4 ring-cerise/20 dark:ring-lime/20' : ''}`}
      />
      <span
        className={`absolute whitespace-nowrap text-sm transition-colors duration-200 ${labelClass} ${
          active
            ? 'text-blackpalette-900 dark:text-whitepalette'
            : 'text-blackpalette-900/60 dark:text-greypalette-600/70'
        } ${side === 'left' ? 'tabular-nums' : ''}`}
      >
        {label}
      </span>
    </button>
  );
}

function ResumeNetwork({ resume }) {
  const years = useMemo(
    () => [...new Set(resume.map((r) => r.yearStart))].sort((a, b) => b - a),
    [resume]
  );
  const [selection, setSelection] = useState({ layer: 'role', value: 0 });
  const [preview, setPreview] = useState(null);

  const matches = (sel) =>
    resume
      .map((_, i) => i)
      .filter((i) => {
        if (sel.layer === 'role') return i === sel.value;
        if (sel.layer === 'year') return resume[i].yearStart === sel.value;
        return resume[i].type.includes(sel.value);
      });

  const current = preview || selection;
  const lit = new Set(matches(current));
  const shown = matches(selection);

  // An edge through a type is lit only if that type is part of the path.
  const typeLit = (t) =>
    current.layer === 'type' ? t === current.value : [...lit].some((i) => resume[i].type.includes(t));
  const edgeLit = (i, t) => lit.has(i) && resume[i].type.includes(t) && typeLit(t);

  const yearY = (y) => spread(years.indexOf(y), years.length);
  const roleY = (i) => spread(i, resume.length);

  const nodeProps = (layer, value) => ({
    selected: selection.layer === layer && selection.value === value,
    onSelect: () => setSelection({ layer, value }),
    onPreview: (on) => setPreview(on ? { layer, value } : null),
  });

  const stroke = (on, weighted) =>
    on
      ? 'stroke-cerise dark:stroke-lime opacity-100'
      : `stroke-blackpalette-900 dark:stroke-whitepalette ${weighted ? 'opacity-25' : 'opacity-[0.08]'}`;

  // Lit edges are drawn last, so they sit on top of the mesh.
  const edges = [];
  years.forEach((y) =>
    TYPES.forEach((t, ti) => {
      const linked = resume.map((_, i) => i).filter((i) => resume[i].yearStart === y && resume[i].type.includes(t));
      edges.push({
        key: `${y}-${t}`,
        d: `M${X.year} ${yearY(y)} L${X.type} ${TYPE_Y[ti]}`,
        on: linked.some((i) => edgeLit(i, t)),
        weighted: linked.length > 0,
        delay: 0,
      });
    })
  );
  resume.forEach((r, i) =>
    r.type.forEach((t) => {
      const y1 = TYPE_Y[TYPES.indexOf(t)];
      const mid = (X.type + X.role) / 2;
      edges.push({
        key: `${t}-${i}`,
        d: `M${X.type} ${y1} C${mid} ${y1} ${mid} ${roleY(i)} ${X.role} ${roleY(i)}`,
        on: edgeLit(i, t),
        weighted: true,
        delay: 120,
      });
    })
  );
  edges.sort((a, b) => a.on - b.on);

  return (
    <div className="hidden md:grid lg:grid-cols-[3fr,2fr] gap-10 lg:gap-14 mx-auto w-full max-w-7xl px-6 pt-8 pb-32">
      <div className="lg:sticky lg:top-24 self-start">
        <div className="relative h-5 mb-6 text-sm text-blackpalette-900/60 dark:text-greypalette-600/70" aria-hidden="true">
          <span className="absolute -translate-x-1/2" style={{ left: `${X.year}%` }}>Year</span>
          <span className="absolute -translate-x-1/2" style={{ left: `${X.type}%` }}>Type</span>
          <span className="absolute" style={{ left: `${X.role}%` }}>Role</span>
        </div>
        <div className="relative h-[clamp(26rem,calc(100vh-21rem),42rem)]" role="group" aria-label="Resume network: choose a year, a type or a role">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {edges.map((e) => (
              <path
                key={e.key}
                d={e.d}
                fill="none"
                vectorEffect="non-scaling-stroke"
                strokeWidth={e.on ? 1.75 : 1}
                className={`transition-opacity duration-300 ${stroke(e.on, e.weighted)}`}
                style={{ transitionDelay: e.on ? `${e.delay}ms` : '0ms' }}
              />
            ))}
          </svg>
          {years.map((y) => (
            <Node
              key={y}
              x={X.year}
              y={yearY(y)}
              label={y}
              side="left"
              describedAs={`Year ${y}`}
              active={[...lit].some((i) => resume[i].yearStart === y)}
              {...nodeProps('year', y)}
            />
          ))}
          {TYPES.map((t, i) => (
            <Node
              key={t}
              x={X.type}
              y={TYPE_Y[i]}
              label={t}
              side="top"
              describedAs={`Type: ${t}`}
              active={typeLit(t)}
              {...nodeProps('type', t)}
            />
          ))}
          {resume.map((r, i) => (
            <Node
              key={i}
              x={X.role}
              y={roleY(i)}
              label={r.short}
              side="right"
              describedAs={`${r.title}, ${r.company}`}
              active={lit.has(i)}
              {...nodeProps('role', i)}
            />
          ))}
        </div>
      </div>

      <div aria-live="polite" className="flex flex-col gap-12 lg:pt-11">
        {shown.map((i) => (
          <ResumeEntry key={i} entry={resume[i]} />
        ))}
      </div>
    </div>
  );
}

export default ResumeNetwork;
