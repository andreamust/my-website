// Tiny on-demand sound player. Unlike the previous use-sound/howler setup,
// nothing is downloaded until a sound is actually played, so the ~270 KB of
// audio no longer competes with the page's critical resources.
const cache = {};

export function playSound(name, enabled = true) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const audio = cache[name] || (cache[name] = new Audio(`/sounds/${name}`));
    audio.currentTime = 0;
    audio.play().catch(() => {});
  } catch (e) {
    // Audio unsupported or blocked: silently ignore.
  }
}
