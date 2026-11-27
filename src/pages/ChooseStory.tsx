import { motion } from 'framer-motion';
import { ArrowLeft, Check } from 'lucide-react';
import { useId, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Stepper } from '../components/Stepper';
import { BotanicalArt, SunriseArt } from '../components/Illustrations';
import { useApp } from '../context/AppContext';
import strings from '../data/strings.json';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { routes } from '../navigation';
import { todayISO } from '../services/dates';
import type { Journey } from '../types';

const s = strings.story;

export default function ChooseStory() {
  const { profile, updateProfile } = useApp();
  const navigate = useNavigate();
  const [journey, setJourney] = useState<Journey | null>(profile.journey);
  const [date, setDate] = useState(profile.eventDate ?? '');
  const dateId = useId();
  const today = todayISO();
  const futureDate = date !== '' && date > today;
  const canContinue = journey !== null && date !== '' && !futureDate;

  const choose = (j: Journey) => {
    setJourney(j);
    updateProfile({ journey: j }); // theme glows to the chosen journey right away
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next: Journey = journey === 'birth' ? 'loss' : 'birth';
      choose(next);
      document.getElementById(`story-${next}`)?.focus();
    }
  };

  return (
    <div className="page-container max-w-4xl py-10 sm:py-16">
      <Button variant="ghost" onClick={() => navigate(routes.welcome)} icon={<ArrowLeft className="h-5 w-5" aria-hidden />} className="-ml-3 mb-6">
        {s.back}
      </Button>
      <Stepper current={1} />
      <h1 className="text-3xl font-semibold sm:text-4xl">{s.heading}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">{s.text}</p>

      <div role="radiogroup" aria-label={s.heading} onKeyDown={onKeyDown} className="mt-8 grid gap-5 md:grid-cols-2">
        <StoryCard
          id="story-birth"
          selected={journey === 'birth'}
          tabbable={journey !== 'loss'}
          onSelect={() => choose('birth')}
          title={s.birthTitle}
          text={s.birthText}
          art={<SunriseArt className="h-28 w-auto" />}
          tint="from-tint-blush to-pearl"
        />
        <StoryCard
          id="story-loss"
          selected={journey === 'loss'}
          tabbable={journey === 'loss'}
          onSelect={() => choose('loss')}
          title={s.lossTitle}
          text={s.lossText}
          art={<BotanicalArt className="h-28 w-auto" />}
          tint="from-tint-lavender to-pearl"
        />
      </div>

      {journey && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass mt-8 rounded-card p-6">
          <label htmlFor={dateId} className="font-heading text-lg font-medium text-ink">
            {journey === 'birth' ? s.dateBirth : s.dateLoss}
          </label>
          <p className="mt-1 text-sm text-muted">{s.dateHelp}</p>
          <input
            id={dateId}
            type="date"
            max={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={futureDate || undefined}
            className="mt-4 min-h-[52px] w-full max-w-xs rounded-soft border border-line/70 bg-surface-strong px-4 text-ink shadow-glass outline-none focus:border-accent focus:ring-2 focus:ring-accent/40"
          />
          {futureDate && <p className="mt-2 text-sm font-semibold text-error">{s.dateFuture}</p>}
        </motion.div>
      )}

      <div className="mt-8 flex justify-end">
        <Button
          size="lg"
          disabled={!canContinue}
          onClick={() => {
            updateProfile({ journey, eventDate: date });
            navigate(routes.privacy);
          }}
        >
          {s.continue}
        </Button>
      </div>
    </div>
  );
}

interface StoryCardProps {
  id: string;
  selected: boolean;
  tabbable: boolean;
  onSelect: () => void;
  title: string;
  text: string;
  art: JSX.Element;
  tint: string;
}

function StoryCard({ id, selected, tabbable, onSelect, title, text, art, tint }: StoryCardProps) {
  const reduced = useReducedMotion();
  return (
    <motion.button
      id={id}
      type="button"
      role="radio"
      aria-checked={selected}
      tabIndex={tabbable ? 0 : -1}
      onClick={onSelect}
      whileHover={reduced ? undefined : { y: -4 }}
      whileTap={reduced ? undefined : { scale: 0.99 }}
      animate={{ scale: selected && !reduced ? 1.01 : 1 }}
      className={`relative overflow-hidden rounded-card border-2 bg-gradient-to-br ${tint} p-6 text-left shadow-glass transition-shadow sm:p-8 ${
        selected ? 'border-plum shadow-lift' : 'border-white/60 hover:shadow-lift'
      }`}
    >
      {selected && (
        <span className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-plum text-white">
          <Check className="h-5 w-5" aria-hidden />
        </span>
      )}
      <div className="mb-5 flex justify-center">{art}</div>
      {/* Story cards keep their light tint in night mode, so text uses the fixed plum colour */}
      <h2 className="font-heading text-xl font-semibold text-plum-deep">{title}</h2>
      <p className="mt-2 text-[#5A4867]">{text}</p>
    </motion.button>
  );
}
