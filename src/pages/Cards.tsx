import { Search, X } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FavouriteButton } from '../components/FavouriteButton';
import { GlassCard } from '../components/GlassCard';
import { CardArt } from '../components/Illustrations';
import strings from '../data/strings.json';
import { useJourney } from '../hooks/useJourney';
import { routes } from '../navigation';
import { CARDS, filterCards, type CardFilter } from '../services/content';
import { fill } from '../services/format';
import { getFavourites } from '../services/records';

const s = strings.library;

const FILTERS: { id: CardFilter; label: string }[] = [
  { id: 'all', label: s.all },
  { id: 'birth', label: s.birth },
  { id: 'loss', label: s.loss },
  { id: 'emotional', label: s.emotional },
  { id: 'professional', label: s.professional },
  { id: 'saved', label: s.saved },
];

export default function Cards() {
  const journey = useJourney();
  const [filter, setFilter] = useState<CardFilter>(journey);
  const [query, setQuery] = useState('');
  const [favourites, setFavourites] = useState(getFavourites);
  const searchId = useId();

  const results = useMemo(() => filterCards(CARDS, filter, journey, favourites, query), [filter, journey, favourites, query]);

  return (
    <div className="page-container space-y-6">
      <header>
        <h1 className="text-3xl font-semibold sm:text-4xl">{s.heading}</h1>
        <p className="mt-3 text-lg text-muted">{s.text}</p>
      </header>

      <div className="space-y-4">
        <div className="relative">
          <label htmlFor={searchId} className="sr-only">
            {s.search}
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={s.searchPlaceholder}
            className="glass min-h-[52px] w-full rounded-soft pl-12 pr-12 text-ink outline-none placeholder:text-muted/80 focus:ring-2 focus:ring-accent/50"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={s.clear}
              className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-surface-strong hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          )}
        </div>

        <div role="group" aria-label={s.filters} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {FILTERS.map((f) => {
            const on = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                className={`min-h-[44px] flex-none rounded-full border px-4 text-sm font-semibold transition duration-200 ${
                  on ? 'border-accent bg-accent text-on-accent shadow-glow' : 'border-line/70 bg-surface-strong/60 text-ink hover:bg-surface-strong'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <p className="text-sm text-muted" aria-live="polite">
          {results.length === 1 ? s.countOne : fill(s.count, { n: results.length })}
        </p>
      </div>

      {results.length === 0 ? (
        <GlassCard className="text-center text-muted">{filter === 'saved' && !query ? s.emptySaved : s.empty}</GlassCard>
      ) : (
        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {results.map((card) => (
            <li key={card.id}>
              <GlassCard as="article" interactive className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <CardArt name={card.illustration} className="h-11 w-11 text-accent" />
                  <FavouriteButton
                    cardId={card.id}
                    cardTitle={card.title}
                    saved={favourites.includes(card.id)}
                    onChange={() => setFavourites(getFavourites())}
                  />
                </div>
                <h2 className="mt-3 text-lg font-semibold">
                  {/* Stretched link: the whole card opens the detail page */}
                  <Link to={`${routes.cards}/${card.id}`} className="after:absolute after:inset-0 after:rounded-card after:content-[''] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-accent">
                    {card.title}
                  </Link>
                </h2>
                <p className="mt-2 line-clamp-3 text-muted">{card.body}</p>
                <p className="mt-auto pt-4 text-sm text-muted">{card.source.name}</p>
              </GlassCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
