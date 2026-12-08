import { site } from '../data/site';
import { useTheme } from '../hooks/useTheme';
import './ThemeToggle.css';

/** Sun / moon button in the navbar. Shows the theme you'd switch to. */
export function ThemeToggle() {
  const [theme, toggle] = useTheme();
  const toDark = theme === 'light';
  return (
    <button
      type="button"
      className="theme"
      onClick={toggle}
      aria-label={toDark ? site.themeToDark : site.themeToLight}
      title={toDark ? site.themeToDark : site.themeToLight}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {toDark ? (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        )}
      </svg>
    </button>
  );
}
