import { NavLink } from 'react-router-dom';
import strings from '../data/strings.json';
import { bottomItems, routes } from '../navigation';

export function BottomNav() {
  return (
    <nav
      aria-label={strings.nav.mainLabel}
      className="glass fixed inset-x-3 bottom-3 z-30 rounded-card px-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] pt-1 lg:hidden"
    >
      <ul className="grid grid-cols-5">
        {bottomItems.map(({ to, label, short, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === routes.home}
              aria-label={label}
              className={({ isActive }) =>
                `flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-soft text-[0.8rem] font-semibold transition ${
                  isActive ? 'text-accent' : 'text-muted hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`grid h-8 w-12 place-items-center rounded-full transition ${isActive ? 'bg-accent/15' : ''}`}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span aria-hidden>{short ?? label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
