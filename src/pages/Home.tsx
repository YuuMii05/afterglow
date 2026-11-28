import { ArrowRight, Bell, BookHeart, ClipboardCheck, LifeBuoy, TrendingUp } from 'lucide-react';
import { useMemo, useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';
import { CardArt } from '../components/Illustrations';
import { MoodSelector, type MoodLevel } from '../components/MoodSelector';
import { MoodSparkline } from '../components/MoodSparkline';
import { Orb } from '../components/Orb';
import { ProgressBar } from '../components/ProgressBar';
import { useToast } from '../components/Toast';
import { useApp } from '../context/AppContext';
import moodData from '../data/mood.json';
import strings from '../data/strings.json';
import { useJourney } from '../hooks/useJourney';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { routes } from '../navigation';
import { cardOfTheDay } from '../services/content';
import { formatDate, todayISO } from '../services/dates';
import { fill } from '../services/format';
import { getDraft, getLatestCheckin, getMood, getMoodList, saveMood, upcomingDifficultDates } from '../services/records';

const s = strings.home;

function greeting(hour = new Date().getHours()) {
  if (hour < 12) return s.morning;
  if (hour < 18) return s.afternoon;
  return s.evening;
}

export default function Home() {
  const journey = useJourney();
  const { settings } = useApp();
  const wide = useMediaQuery('(min-width: 640px)');
  const latest = getLatestCheckin();
  const checkinDue = latest !== null && latest.nextDue <= todayISO();
  const difficultDates = settings.dateReminders ? upcomingDifficultDates() : [];

  return (
    <div className="page-container space-y-6">
      <header className="flex items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-semibold sm:text-4xl">
            {greeting()} <span className="block text-2xl font-medium text-muted sm:inline sm:text-4xl">{s.ownSpace}</span>
          </h1>
          <p className="mt-3 max-w-xl text-lg text-muted">{s.sub}</p>
        </div>
        {wide && <Orb size={120} particles={4} className="flex-none" />}
      </header>

      {settings.checkinReminder && checkinDue && (
        <GlassCard className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3 font-semibold">
            <Bell className="h-5 w-5 flex-none text-accent" aria-hidden />
            {s.reminderDue}
          </p>
          <Button to={routes.checkin} variant="secondary">
            {s.reminderStart}
          </Button>
        </GlassCard>
      )}

      {difficultDates.map(({ entry, on }) => (
        <GlassCard key={entry.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3 font-semibold">
            <CardArt name={entry.symbol} className="h-6 w-6 flex-none text-accent" />
            {fill(strings.memory.reminderBanner, { date: formatDate(on, { day: 'numeric', month: 'long' }) })}
          </p>
          <Button to={routes.sayit} variant="secondary">
            {strings.memory.reminderAction}
          </Button>
        </GlassCard>
      ))}

      <div className="grid gap-6 lg:grid-cols-5">
        <MoodCard journey={journey} className="lg:col-span-3" />
        <CheckinCard className="lg:col-span-2" />
        <CardOfTheDay journey={journey} className="lg:col-span-2" />
        <JourneyPreview className="lg:col-span-3" />
        <GlassCard className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:col-span-5">
          <div className="flex items-start gap-3">
            <LifeBuoy className="mt-1 h-6 w-6 flex-none text-accent" aria-hidden />
            <div>
              <h2 className="text-xl font-semibold">{s.helpTitle}</h2>
              <p className="mt-1 text-muted">{s.helpText}</p>
            </div>
          </div>
          <div className="flex flex-none flex-wrap gap-3">
            <Button to={routes.talk} variant="secondary">
              {s.talkButton}
            </Button>
            <Button to={routes.help}>{s.helpButton}</Button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function MoodCard({ journey, className }: { journey: 'birth' | 'loss'; className?: string }) {
  const toast = useToast();
  const existing = getMood();
  const [level, setLevel] = useState<MoodLevel | null>(existing?.level ?? null);
  const [tags, setTags] = useState<string[]>(existing?.tags ?? []);
  const [saved, setSaved] = useState(existing !== null);
  const tagOptions = [...moodData.tags.shared, ...moodData.tags[journey]];

  const toggleTag = (t: string) => setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  const save = () => {
    if (!level) return;
    // Drop tags that belong to the other journey (e.g. after switching journeys)
    const updated = saveMood(level, tags.filter((t) => tagOptions.includes(t)));
    setSaved(true);
    toast(updated ? s.moodUpdated : s.moodSaved);
  };

  return (
    <GlassCard className={className}>
      <h2 className="text-xl font-semibold">{s.moodTitle}</h2>
      <div className="mt-5">
        <MoodSelector value={level} onChange={setLevel} label={s.moodTitle} />
      </div>
      <fieldset className="mt-5">
        <legend className="mb-2 text-sm font-semibold text-muted">{s.moodTags}</legend>
        <div className="flex flex-wrap gap-2">
          {tagOptions.map((t) => {
            const on = tags.includes(t);
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => toggleTag(t)}
                className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold transition duration-200 ${
                  on ? 'border-accent bg-accent text-on-accent' : 'border-line/70 bg-surface-strong/60 text-ink hover:bg-surface-strong'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button onClick={save} disabled={!level}>
          {saved ? s.moodUpdate : s.moodSave}
        </Button>
        {saved && <span className="text-sm text-muted">{s.moodSavedNote}</span>}
      </div>
    </GlassCard>
  );
}

function CheckinCard({ className }: { className?: string }) {
  const latest = getLatestCheckin();
  const draft = getDraft();
  const answered = draft ? draft.answers.filter((a) => a !== null).length : 0;

  return (
    <GlassCard className={`flex flex-col ${className ?? ''}`}>
      <div className="flex items-center gap-3">
        <ClipboardCheck className="h-6 w-6 text-accent" aria-hidden />
        <h2 className="text-xl font-semibold">{s.checkinTitle}</h2>
      </div>
      <p className="mt-2 text-muted">{s.checkinText}</p>
      <dl className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-soft bg-surface-strong/60 p-3">
          <dt className="text-sm text-muted">{s.checkinLast}</dt>
          <dd className="font-heading font-medium">{latest ? formatDate(latest.date, { day: 'numeric', month: 'short' }) : s.checkinNever}</dd>
        </div>
        <div className="rounded-soft bg-surface-strong/60 p-3">
          <dt className="text-sm text-muted">{s.checkinNext}</dt>
          <dd className="font-heading font-medium">
            {latest && latest.nextDue > todayISO() ? formatDate(latest.nextDue, { day: 'numeric', month: 'short' }) : s.checkinNow}
          </dd>
        </div>
      </dl>
      {draft && (
        <div className="mt-4 space-y-2">
          <ProgressBar value={answered / 10} label={fill(s.checkinDraft, { n: answered })} />
          <p className="text-sm text-muted">{fill(s.checkinDraft, { n: answered })}</p>
        </div>
      )}
      <div className="mt-auto pt-6">
        <Button to={routes.checkin} fullWidth>
          {draft ? s.checkinResume : s.checkinStart}
        </Button>
      </div>
    </GlassCard>
  );
}

function CardOfTheDay({ journey, className }: { journey: 'birth' | 'loss'; className?: string }) {
  const card = cardOfTheDay(journey);
  return (
    <GlassCard className={`flex flex-col ${className ?? ''}`}>
      <div className="flex items-center gap-3 text-accent">
        <BookHeart className="h-6 w-6" aria-hidden />
        <p className="font-heading text-sm font-medium uppercase tracking-[0.14em]">{s.cardTitle}</p>
      </div>
      <div className="mt-4 flex items-start gap-4">
        <CardArt name={card.illustration} className="h-12 w-12 flex-none text-accent" />
        <div>
          <h2 className="text-xl font-semibold">{card.title}</h2>
          <p className="mt-2 line-clamp-3 text-muted">{card.body}</p>
        </div>
      </div>
      <div className="mt-auto pt-6">
        <Button to={`${routes.cards}/${card.id}`} variant="secondary" icon={<ArrowRight className="h-5 w-5" aria-hidden />} className="flex-row-reverse">
          {s.readMore}
        </Button>
      </div>
    </GlassCard>
  );
}

function JourneyPreview({ className }: { className?: string }) {
  const moods = useMemo(() => getMoodList().slice(-14), []);
  return (
    <GlassCard className={`flex flex-col ${className ?? ''}`}>
      <div className="flex items-center gap-3">
        <TrendingUp className="h-6 w-6 text-accent" aria-hidden />
        <h2 className="text-xl font-semibold">{s.journeyTitle}</h2>
      </div>
      <div className="mt-4 flex-1">
        {moods.length === 0 ? (
          <p className="grid h-36 place-items-center rounded-soft bg-surface-strong/50 px-6 text-center text-muted">{s.journeyEmpty}</p>
        ) : (
          <MoodSparkline moods={moods} />
        )}
      </div>
      <div className="pt-6">
        <Button to={routes.journey} variant="secondary">
          {s.journeyButton}
        </Button>
      </div>
    </GlassCard>
  );
}
