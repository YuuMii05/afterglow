import { LogOut, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import strings from '../data/strings.json';
import { routes } from '../navigation';
import { activeDemo, demoProfiles, exitDemo, startDemo } from '../services/demo';

const s = strings.demo;
const chip =
  'inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 font-heading text-sm font-medium transition-colors ' +
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-pearl';

/** Shown on every screen while demo mode is on: what this is, switch profile, safety screen, exit. */
export function DemoBanner() {
  const current = activeDemo();
  if (!current) return null;

  return (
    <div role="region" aria-label={s.label} className="relative z-[60] bg-plum px-4 py-2 text-pearl shadow-glass">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-1">
        <p className="mr-auto py-1 text-sm">
          <strong className="font-heading font-semibold">{s.title}</strong>
          <span className="block text-pearl/85 sm:inline sm:before:content-['·'] sm:before:px-2">
            {current.name}, {current.label.toLowerCase()}
          </span>
        </p>
        <div className="-ml-3 flex flex-wrap items-center gap-1 sm:ml-0">
          {demoProfiles
            .filter((p) => p.id !== current.id)
            .map((p) => (
              <button key={p.id} type="button" onClick={() => startDemo(p.id)} className={`${chip} hover:bg-white/10`}>
                {s.switchTo} {p.name}
              </button>
            ))}
          <Link to={routes.safety} className={`${chip} hover:bg-white/10`}>
            <ShieldAlert className="h-4 w-4" aria-hidden />
            <span className="sm:hidden">{s.trySafetyShort}</span>
            <span className="hidden sm:inline">{s.trySafety}</span>
          </Link>
          <button type="button" onClick={exitDemo} className={`${chip} bg-pearl text-plum-deep hover:bg-white`}>
            <LogOut className="h-4 w-4" aria-hidden />
            <span className="sm:hidden">{s.exitShort}</span>
            <span className="hidden sm:inline">{s.exit}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
