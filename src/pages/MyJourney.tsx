import { FileText, Printer } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';
import { Modal } from '../components/Modal';
import { MOOD_LEVELS } from '../components/MoodSelector';
import { SegmentedControl } from '../components/SegmentedControl';
import { SummaryDocument, type SummaryOptions } from '../components/SummaryDocument';
import { useApp } from '../context/AppContext';
import strings from '../data/strings.json';
import { useJourney } from '../hooks/useJourney';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { addDays, daysBetween, formatShort, todayISO } from '../services/dates';
import { fill } from '../services/format';
import { getCheckins, getJournal, getMoodList, getRemembrance } from '../services/records';

const s = strings.journey;
const sum = strings.summary;

type Range = '7' | '30' | '90' | 'all';
type Series = 'mood' | 'scores';

export default function MyJourney() {
  const journey = useJourney();
  const { profile } = useApp();
  const reduced = useReducedMotion();
  const [params, setParams] = useSearchParams();
  const [range, setRange] = useState<Range>('30');
  const [series, setSeries] = useState<Series>('mood');
  const [exportOpen, setExportOpen] = useState(params.get('summary') === '1');

  const allMoods = useMemo(getMoodList, []);
  const allCheckins = useMemo(getCheckins, []);
  const today = todayISO();

  const earliest = [allMoods[0]?.date, allCheckins[0]?.date].filter(Boolean).sort()[0] ?? today;
  const from = range === 'all' ? earliest : addDays(today, -(Number(range) - 1));
  const moods = allMoods.filter((m) => m.date >= from);
  const checkins = allCheckins.filter((c) => c.date >= from);

  const weeks = profile.eventDate ? Math.floor(daysBetween(profile.eventDate, today) / 7) : null;
  const weeksLabel =
    weeks === null ? '' : weeks < 1 ? s.lessThanWeek : journey === 'birth' ? (weeks === 1 ? s.weeksBirthOne : fill(s.weeksBirth, { n: weeks })) : weeks === 1 ? s.weeksLossOne : fill(s.weeksLoss, { n: weeks });

  const rangeLabel = { '7': s.r7, '30': s.r30, '90': s.r90, all: s.rAll }[range];
  const data = series === 'mood' ? moods.map((m) => ({ date: formatShort(m.date), value: m.level })) : checkins.map((c) => ({ date: formatShort(c.date), value: c.total }));
  const empty = data.length === 0;

  const closeExport = () => {
    setExportOpen(false);
    if (params.has('summary')) setParams({}, { replace: true });
  };

  return (
    <div className="page-container space-y-6">
      <header>
        <h1 className="text-3xl font-semibold sm:text-4xl">{s.heading}</h1>
        <p className="mt-3 text-lg text-muted">{s.text}</p>
        {weeksLabel && <p className="mt-4 inline-block rounded-full bg-surface-strong/70 px-4 py-2 font-heading font-medium">{weeksLabel}</p>}
      </header>

      <GlassCard className="space-y-6">
        <div className="grid gap-5 md:grid-cols-2">
          <SegmentedControl<Series>
            label={s.series}
            value={series}
            onChange={setSeries}
            options={[
              { value: 'mood', label: s.mood },
              { value: 'scores', label: s.scores },
            ]}
          />
          <SegmentedControl<Range>
            label={s.range}
            value={range}
            onChange={setRange}
            options={[
              { value: '7', label: s.r7 },
              { value: '30', label: s.r30 },
              { value: '90', label: s.r90 },
              { value: 'all', label: s.rAll },
            ]}
          />
        </div>

        {empty ? (
          <p className="grid h-64 place-items-center rounded-soft bg-surface-strong/50 px-6 text-center text-muted">{series === 'mood' ? s.emptyMood : s.emptyScores}</p>
        ) : (
          <figure aria-label={fill(s.chartLabel, { series: series === 'mood' ? s.mood : s.scores, range: rangeLabel })}>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 10, right: 12, bottom: 4, left: -8 }}>
                  <CartesianGrid stroke="rgb(var(--c-muted) / 0.15)" vertical={false} />
                  <XAxis dataKey="date" tick={{ fill: 'rgb(var(--c-muted))', fontSize: 13 }} tickLine={false} axisLine={false} minTickGap={16} />
                  <YAxis
                    domain={series === 'mood' ? [1, 5] : [0, 30]}
                    ticks={series === 'mood' ? [1, 2, 3, 4, 5] : [0, 10, 13, 20, 30]}
                    tick={{ fill: 'rgb(var(--c-muted))', fontSize: 13 }}
                    tickLine={false}
                    axisLine={false}
                    width={40}
                  />
                  <Tooltip
                    formatter={(v: number) => [series === 'mood' ? MOOD_LEVELS[v - 1]?.label : `${v} / 30`, series === 'mood' ? s.mood : s.scores]}
                    contentStyle={{ borderRadius: 16, border: 'none', background: 'rgb(var(--c-surface-strong))', color: 'rgb(var(--c-ink))', boxShadow: '0 8px 30px -10px rgb(0 0 0 / 0.25)' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke={series === 'mood' ? '#A98CC3' : '#624A72'}
                    strokeWidth={3}
                    dot={{ r: 4, strokeWidth: 0, fill: series === 'mood' ? '#624A72' : '#A98CC3' }}
                    activeDot={{ r: 6 }}
                    isAnimationActive={!reduced}
                    animationDuration={700}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <figcaption className="mt-2 text-sm text-muted">
              {series === 'mood' ? s.moodAxis : s.scoreAxis} · {fill(s.entries, { n: data.length })}
            </figcaption>
          </figure>
        )}
      </GlassCard>

      <GlassCard className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <FileText className="mt-1 h-6 w-6 flex-none text-accent" aria-hidden />
          <div>
            <h2 className="text-xl font-semibold">{s.export}</h2>
            <p className="mt-1 text-muted">{s.exportText}</p>
          </div>
        </div>
        <Button onClick={() => setExportOpen(true)} className="flex-none">
          {s.export}
        </Button>
      </GlassCard>

      <ExportDialog open={exportOpen} onClose={closeExport} journey={journey} weeksLabel={weeksLabel} from={from} moods={moods} checkins={checkins} />
    </div>
  );
}

interface ExportDialogProps {
  open: boolean;
  onClose: () => void;
  journey: 'birth' | 'loss';
  weeksLabel: string;
  from: string;
  moods: ReturnType<typeof getMoodList>;
  checkins: ReturnType<typeof getCheckins>;
}

function ExportDialog({ open, onClose, journey, weeksLabel, from, moods, checkins }: ExportDialogProps) {
  const [options, setOptions] = useState<SummaryOptions>({ mood: true, scores: true, notes: false });
  const nothing = !options.mood && !options.scores && !options.notes;
  const journal = useMemo(() => getJournal().filter((j) => j.date >= from).reverse(), [from]);
  const remembrance = useMemo(getRemembrance, []);

  // Print styles hide everything except this document
  useEffect(() => {
    document.body.classList.toggle('has-print-summary', open);
    return () => document.body.classList.remove('has-print-summary');
  }, [open]);

  const doc = <SummaryDocument options={options} journey={journey} weeksLabel={weeksLabel} from={from} moods={moods} checkins={checkins} journal={journal} remembrance={remembrance} />;

  const toggles: { key: keyof SummaryOptions; label: string }[] = [
    { key: 'mood', label: sum.includeMood },
    { key: 'scores', label: sum.includeScores },
    { key: 'notes', label: sum.includeNotes },
  ];

  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        title={sum.title}
        footer={
          <Button onClick={() => window.print()} disabled={nothing} icon={<Printer className="h-5 w-5" aria-hidden />}>
            {sum.print}
          </Button>
        }
      >
        <fieldset>
          <legend className="mb-2 font-heading font-medium text-ink">{sum.choose}</legend>
          <div className="space-y-2">
            {toggles.map((t) => (
              <label key={t.key} className="flex min-h-[44px] cursor-pointer items-center gap-3 text-ink">
                <input
                  type="checkbox"
                  checked={options[t.key]}
                  onChange={(e) => setOptions((o) => ({ ...o, [t.key]: e.target.checked }))}
                  className="h-5 w-5 accent-[rgb(var(--c-accent))]"
                />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="mt-3 text-sm">{nothing ? sum.nothing : sum.printHelp}</p>
        {!nothing && <div className="mt-4 max-h-72 overflow-y-auto rounded-soft border border-line/60 shadow-glass">{doc}</div>}
      </Modal>
      {open && !nothing && createPortal(<div className="print-area">{doc}</div>, document.body)}
    </>
  );
}
