// A soft plucked triad made with Web Audio. Nothing is downloaded, and the
// AudioContext is only created on the first chord the visitor plays.
let ctx;

export function playChord(pitchClasses, when = 0) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  ctx = ctx || new AudioCtx();
  ctx.resume();

  const t0 = ctx.currentTime + when;
  const out = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2200, t0);
  filter.frequency.exponentialRampToValueAtTime(500, t0 + 1.2);
  out.gain.value = 0.14;
  filter.connect(out);
  out.connect(ctx.destination);

  // Bass note plus the triad, slightly strummed.
  const notes = [pitchClasses[0] + 48, ...pitchClasses.map((p) => p + 60)];
  notes.forEach((midi, i) => {
    const t = t0 + i * 0.025;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(1, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.001, t + 1.8);
    osc.connect(env);
    env.connect(filter);
    osc.start(t);
    osc.stop(t + 1.9);
  });
}
