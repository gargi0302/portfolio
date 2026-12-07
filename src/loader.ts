/** Shortest time (from page start) the loading screen stays up, so it doesn't just flash. */
const MIN_VISIBLE_MS = 900;
/** Matches the fade-out transition in index.html. */
const FADE_MS = 450;

let hidden = false;

/**
 * Fade out the loading screen from index.html once the fonts are ready and the
 * minimum time has passed, then remove it. Safe to call more than once.
 */
export function hideLoader() {
  if (hidden) return;
  hidden = true;
  const el = document.getElementById('loader');
  if (!el) return;
  const wait = Math.max(0, MIN_VISIBLE_MS - performance.now());
  void Promise.all([document.fonts.ready, new Promise((r) => setTimeout(r, wait))]).then(() => {
    el.classList.add('done');
    setTimeout(() => el.remove(), FADE_MS + 50);
  });
}
