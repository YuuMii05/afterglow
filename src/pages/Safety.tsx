import { ChevronDown, Heart, Phone } from 'lucide-react';
import { useId, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import strings from '../data/strings.json';
import { routes } from '../navigation';
import { contactsOfType, telHref } from '../services/content';

const s = strings.safety;

const action =
  'flex min-h-[52px] w-full items-center justify-center gap-2 rounded-soft px-5 text-center font-heading text-lg font-medium transition-colors ' +
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-atmo-pearl';
const primary = `${action} bg-atmo-pearl text-plum hover:bg-white`;
const secondary = `${action} border-2 border-atmo-pearl/70 text-atmo-pearl hover:bg-white/10`;

/**
 * Safety screen. Deliberately calm and simple: fixed soft-plum background in every theme,
 * high-contrast text, no orb, no particles, no animation, no floating help button.
 */
export default function Safety() {
  const [params] = useSearchParams();
  const checkinId = params.get('checkin');
  const [waysOpen, setWaysOpen] = useState(false);
  const waysId = useId();

  const emergency = contactsOfType('emergency')[0];
  const crisis = contactsOfType('crisis')[0];

  return (
    <main id="main" className="min-h-dvh bg-plum px-4 py-8 text-atmo-pearl sm:py-14">
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-semibold text-atmo-pearl sm:text-4xl">{s.heading}</h1>
        <p className="mt-3 text-lg leading-relaxed">{s.text}</p>

        <div className="mt-6 space-y-3">
          {emergency ? (
            <a href={telHref(emergency.phone)} className={primary}>
              <Phone className="h-5 w-5" aria-hidden />
              {s.callEmergency} · {emergency.phone}
            </a>
          ) : (
            <p role="note" className="rounded-soft border-2 border-atmo-pink/70 bg-white/5 p-4 text-lg font-semibold">
              {s.noVerified}
            </p>
          )}

          {crisis ? (
            <a href={telHref(crisis.phone)} className={secondary}>
              <Phone className="h-5 w-5" aria-hidden />
              {s.callCrisis}: {crisis.name}
            </a>
          ) : (
            <p className="px-1 text-base">{s.noCrisis}</p>
          )}

          <Link to={`${routes.sayit}?preset=safety`} className={emergency ? secondary : primary}>
            <Heart className="h-5 w-5" aria-hidden />
            {s.trusted}
          </Link>

          <button type="button" aria-expanded={waysOpen} aria-controls={waysId} onClick={() => setWaysOpen((o) => !o)} className={secondary}>
            {waysOpen ? s.waysHide : s.waysToggle}
            <ChevronDown className={`h-5 w-5 ${waysOpen ? 'rotate-180' : ''}`} aria-hidden />
          </button>
          {waysOpen && (
            <ul id={waysId} className="space-y-2 rounded-soft bg-white/10 p-5 text-lg">
              {s.ways.map((w) => (
                <li key={w} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-2 w-2 flex-none rounded-full bg-atmo-pink" />
                  {w}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-8 border-t border-white/20 pt-6">
          <Link to={checkinId ? `${routes.result}?id=${checkinId}` : routes.home} className={`${action} text-atmo-pearl underline underline-offset-4 hover:bg-white/10`}>
            {checkinId ? s.continue : s.home}
          </Link>
        </div>
      </div>
    </main>
  );
}
