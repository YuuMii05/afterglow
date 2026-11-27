import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { FavouriteButton } from '../components/FavouriteButton';
import { GlassCard } from '../components/GlassCard';
import { CardArt } from '../components/Illustrations';
import strings from '../data/strings.json';
import { routes } from '../navigation';
import { getCard } from '../services/content';
import { getFavourites } from '../services/records';

const s = strings.card;

export default function CardDetail() {
  const { id = '' } = useParams();
  const card = getCard(id);
  const [saved, setSaved] = useState(() => getFavourites().includes(id));

  const back = (
    <Button to={routes.cards} variant="ghost" icon={<ArrowLeft className="h-5 w-5" aria-hidden />} className="-ml-3 mb-4">
      {s.back}
    </Button>
  );

  if (!card) {
    return (
      <div className="page-container max-w-2xl">
        {back}
        <GlassCard>
          <p>{s.notFound}</p>
        </GlassCard>
      </div>
    );
  }

  const journeyLabel = card.journey === 'birth' ? s.journeyBirth : card.journey === 'loss' ? s.journeyLoss : s.journeyShared;

  return (
    <div className="page-container max-w-2xl">
      {back}
      <GlassCard as="article" padding="lg">
        <div className="flex items-start justify-between gap-4">
          <CardArt name={card.illustration} className="h-16 w-16 text-accent" />
          <FavouriteButton cardId={card.id} cardTitle={card.title} saved={saved} onChange={setSaved} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
          <span className="rounded-full bg-surface-strong px-3 py-1 text-muted">{journeyLabel}</span>
          <span className="rounded-full bg-surface-strong px-3 py-1 text-muted">{s[card.category]}</span>
        </div>
        <h1 className="mt-4 text-3xl font-semibold">{card.title}</h1>
        <p className="mt-4 text-lg leading-relaxed">{card.body}</p>
        <p className="mt-8 border-t border-line/50 pt-4 text-sm text-muted">
          <span className="font-semibold">{s.source}: </span>
          <a href={card.source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-accent underline underline-offset-4">
            {card.source.name}
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        </p>
      </GlassCard>
    </div>
  );
}
