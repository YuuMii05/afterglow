import { NavLink, useLocation } from 'react-router-dom';
import strings from '../data/strings.json';
import { bottomItems, locate } from '../navigation';

/** Phone-only shortcut bar; the full grouped menu lives in the drawer. */
export function BottomNav() {
  const { pathname } = useLocation();
  const here = locate(pathname)?.item.to;

  return (
    <nav
      aria-label={strings.nav.mainLabel}
      className="glass fixed inset-x-3 bottom-3 z-30 rounded-card px-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] pt-1 md:hidden"
    >
      <ul className="grid grid-cols-5">
        {bottomItems.map(({ to, label, short, icon: Icon }) => {
          const active = here === to;
          return (
            <li key={to}>
              <NavLink
                to={to}
                aria-label={label}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-soft text-[0.8rem] font-semibold transition ${
                  active ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                <span className={`grid h-8 w-12 place-items-center rounded-full transition ${active ? 'bg-accent/15' : ''}`}>
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span aria-hidden>{short ?? label}</span>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
