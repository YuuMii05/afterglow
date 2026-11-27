import { NavLink } from 'react-router-dom';
import strings from '../data/strings.json';
import { routes, sidebarItems } from '../navigation';
import { Logo } from './Logo';

export function Sidebar() {
  return (
    <aside className="glass sticky top-4 z-30 m-4 mr-0 hidden h-[calc(100dvh-2rem)] w-64 flex-none flex-col rounded-card p-5 lg:flex">
      <NavLink to={routes.home} className="mb-8 px-2 pt-1">
        <Logo />
      </NavLink>
      <nav aria-label={strings.nav.mainLabel} className="flex-1">
        <ul className="space-y-1">
          {sidebarItems.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === routes.home}
                className={({ isActive }) =>
                  `flex min-h-[46px] items-center gap-3 rounded-soft px-3 font-heading text-[0.95rem] font-medium transition duration-200 ${
                    isActive ? 'bg-accent text-on-accent shadow-glow' : 'text-muted hover:bg-surface-strong/70 hover:text-ink'
                  }`
                }
              >
                <Icon className="h-5 w-5 flex-none" aria-hidden />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
