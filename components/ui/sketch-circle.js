/**
 * The hand-drawn lime circle. It stretches to the box of its parent, which
 * needs to be positioned, and draws itself once when the page opens.
 */
function penStroke(w, h, pad) {
  const steps = 72;
  const turns = 1.3;
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = -2.5 + t * turns * 2 * Math.PI;
    // The pen drifts outwards and wobbles a little, so the loop never closes.
    const r = 0.93 + 0.07 * t + 0.018 * Math.sin(angle * 2.3 + 1);
    const x = w / 2 + (w / 2 - pad) * r * Math.cos(angle);
    const y = h / 2 + (h / 2 - pad) * r * Math.sin(angle + 0.05 * t);
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${points.join('L')}`;
}

function SketchCircle({ width = 300, height = 64, stroke = 3, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={`absolute pointer-events-none overflow-visible ${className}`}
    >
      <path
        d={penStroke(width, height, stroke)}
        pathLength="1"
        fill="none"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="sketch-stroke stroke-lime"
      />
    </svg>
  );
}

export default SketchCircle;
