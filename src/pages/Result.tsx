import { useSearchParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';
import { CardArt } from '../components/Illustrations';
import { Orb } from '../components/Orb';
import strings from '../data/strings.json';
import { useJourney } from '../hooks/useJourney';
import { routes } from '../navigation';
import { cardOfTheDay, getCard } from '../services/content';
import { formatDate } from '../services/dates';
import { fill } from '../services/format';
import { getCheckin, getLatestCheckin } from '../services/records';
import type { Band } from '../services/scoring';

const s = strings.results;
const b = s.buttons;

interface Action {
  label: string;
  to: string;
  variant?: 'primary' | 'secondary';
}

const ACTIONS: Record<Band, Action[]> = {
  low: [
    { label: b.exploreCards, to: routes.cards },
    { label: b.home, to: routes.home, variant: 'secondary' },
    { label: b.journey, to: routes.journey, variant: 'secondary' },
  ],
  elevated: [
    { label: b.talk, to: `${routes.help}#professionals` },
    { label: b.support, to: routes.help, variant: 'secondary' },
    { label: b.words, to: routes.sayit, variant: 'secondary' },
  ],
  high: [
    { label: b.professional, to: `${routes.help}#professionals` },
    { label: b.tell, to: routes.sayit, variant: 'secondary' },
    { label: b.summary, to: `${routes.journey}?summary=1`, variant: 'secondary' },
    { label: b.home, to: routes.home, variant: 'secondary' },
  ],
};

export default function Result() {
  const [params] = useSearchParams();
  const journey = useJourney();
  const id = params.get('id');
  const checkin = id ? getCheckin(id) : getLatestCheckin();

  if (!checkin) {
    return (
      <div className="page-container max-w-2xl">
        <GlassCard padding="lg" className="text-center">
          <h1 className="text-2xl font-semibold">{s.missingTitle}</h1>
          <p className="mt-3 text-muted">{s.missingText}</p>
          <Button to={routes.checkin} className="mt-6">
            {s.missingButton}
          </Button>
        </GlassCard>
      </div>
    );
  }

  const copy = s[checkin.band];
  // Low result: a supportive card. Others: the card that explains what a score means.
  const card = checkin.band === 'low' ? cardOfTheDay(journey) : getCard('score-meaning') ?? cardOfTheDay(journey);

  return (
    <div className="page-container max-w-3xl">
      <GlassCard padding="lg" className="flex flex-col items-center text-center">
        <Orb size={150} state={checkin.band} particles={5} />
        <h1 className="mt-8 text-3xl font-semibold sm:text-4xl">{copy.heading}</h1>
        <p className="mt-3 text-xl text-ink">{copy.text}</p>
        <p className="mt-4 max-w-xl text-muted">{copy.detail}</p>

        <dl className="mt-6 flex flex-wrap justify-center gap-3">
          <div className="rounded-soft bg-surface-strong/70 px-5 py-3">
            <dt className="text-sm text-muted">{s.scoreLabel}</dt>
            <dd className="font-heading text-lg font-medium">{fill(s.scoreOf, { total: checkin.total })}</dd>
          </div>
          <div className="rounded-soft bg-surface-strong/70 px-5 py-3">
            <dt className="sr-only">{s.nextCheckin}</dt>
            <dd className="font-heading text-lg font-medium">{fill(s.nextCheckin, { date: formatDate(checkin.nextDue, { day: 'numeric', month: 'long' }) })}</dd>
          </div>
        </dl>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
          {ACTIONS[checkin.band].map((a) => (
            <Button key={a.label} to={a.to} variant={a.variant ?? 'primary'}>
              {a.label}
            </Button>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="mt-6" as="article">
        <p className="font-heading text-sm font-medium uppercase tracking-[0.14em] text-accent">{s.cardHeading}</p>
        <div className="mt-3 flex items-start gap-4">
          <CardArt name={card.illustration} className="h-12 w-12 flex-none text-accent" />
          <div>
            <h2 className="text-xl font-semibold">{card.title}</h2>
            <p className="mt-2 text-muted">{card.body}</p>
            <Button to={`${routes.cards}/${card.id}`} variant="ghost" className="-ml-4 mt-2">
              {strings.home.readMore}
            </Button>
          </div>
        </div>
      </GlassCard>

      <p className="mt-8 text-center text-sm text-muted">{s.footer}</p>
    </div>
  );
}
