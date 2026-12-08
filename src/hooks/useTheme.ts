import { useCallback, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

/** localStorage key. index.html reads the same key before first paint. */
export const THEME_KEY = 'theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';
const listeners = new Set<() => void>();

/** The theme on screen: the visitor's saved choice, otherwise their system setting. */
function current(): Theme {
  const forced = document.documentElement.dataset.theme;
  if (forced === 'light' || forced === 'dark') return forced;
  return matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const mq = matchMedia(DARK_QUERY);
  mq.addEventListener('change', cb);
  return () => {
    listeners.delete(cb);
    mq.removeEventListener('change', cb);
  };
}

/** Current theme and a toggle that saves the choice. */
export function useTheme(): [Theme, () => void] {
  const theme = useSyncExternalStore(subscribe, current);
  const toggle = useCallback(() => {
    const next: Theme = current() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage blocked (private mode): the choice lasts until the page is closed.
    }
    listeners.forEach((l) => l());
  }, []);
  return [theme, toggle];
}
