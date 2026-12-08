import { Link, NavLink } from 'react-router-dom';
import { nav, site, type NavIcon } from '../data/site';
import { ThemeToggle } from './ThemeToggle';
import { toneBg, vars } from './style';
import './Button.css';
import './DockNav.css';

const ICONS: Record<NavIcon, JSX.Element> = {
  room: <path d="M3 11l9-7 9 7M5 10v10h14V10" />,
  projects: <path d="M5 4h4v16H5zM10 4h4v16h-4zM15.5 5l3.5 1-3.5 14-3-1" />,
  experience: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M9 20h6M12 16v4" />
    </>
  ),
  about: <path d="M5 8h11v7a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 4h-2M8 3v2M12 3v2" />,
  education: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8" cy="9" r="1.5" />
      <path d="M7 15h4M14 8h4M14 12h4" />
    </>
  ),
};

/**
 * Top dock: logo stamp, five icon items, orange call to action.
 * NavLink marks the active item with .on and aria-current="page";
 * /projects stays active on every /projects/:slug case study.
 */
export function DockNav() {
  return (
    <nav className="nav" aria-label="Main">
      <div>
        <Link className="logo" to="/">
          <i>{site.initials}</i>
          <span>
            <b>{site.name}</b>
            <small>{site.role}</small>
          </span>
        </Link>
        <ul className="dock">
          {nav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                aria-label={item.label}
                className={({ isActive }) => (isActive ? 'on' : undefined)}
                style={vars({ '--c': toneBg(item.tone) })}
              >
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {ICONS[item.icon]}
                  </svg>
                </span>
                <b>{item.label}</b>
              </NavLink>
            </li>
          ))}
        </ul>
        <ThemeToggle />
        <Link className="btn cta" to="/contact">
          {site.cta} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </nav>
  );
}
