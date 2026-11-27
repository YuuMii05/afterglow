import { Heart } from 'lucide-react';
import strings from '../data/strings.json';
import { toggleFavourite } from '../services/records';
import { useToast } from './Toast';

interface FavouriteButtonProps {
  cardId: string;
  cardTitle: string;
  saved: boolean;
  onChange: (saved: boolean) => void;
}

export function FavouriteButton({ cardId, cardTitle, saved, onChange }: FavouriteButtonProps) {
  const toast = useToast();
  const s = strings.library;
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`${saved ? s.unsave : s.save}: ${cardTitle}`}
      onClick={() => {
        const now = toggleFavourite(cardId);
        onChange(now);
        toast(now ? s.savedToast : s.removedToast, 'info');
      }}
      className={`relative z-10 grid h-11 w-11 flex-none place-items-center rounded-full transition duration-200 hover:scale-105 ${
        saved ? 'bg-accent text-on-accent shadow-glow' : 'bg-surface-strong/80 text-muted hover:text-accent'
      }`}
    >
      <Heart className="h-5 w-5" fill={saved ? 'currentColor' : 'none'} aria-hidden />
    </button>
  );
}
