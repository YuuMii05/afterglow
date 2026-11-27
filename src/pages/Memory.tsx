import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useId, useState } from 'react';
import { Button } from '../components/Button';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { GlassCard } from '../components/GlassCard';
import { CardArt } from '../components/Illustrations';
import { SegmentedControl } from '../components/SegmentedControl';
import { useToast } from '../components/Toast';
import { useApp } from '../context/AppContext';
import prompts from '../data/prompts.json';
import strings from '../data/strings.json';
import { useJourney } from '../hooks/useJourney';
import { formatDate, todayISO } from '../services/dates';
import {
  deleteJournal,
  deleteRemembrance,
  getJournal,
  getRemembrance,
  saveJournal,
  saveRemembrance,
  type JournalEntry,
  type RemembranceEntry,
  type RemembranceSymbol,
} from '../services/records';

const s = strings.memory;
const inputCls =
  'w-full rounded-soft border border-line/70 bg-surface-strong px-4 text-ink shadow-glass outline-none focus:border-accent focus:ring-2 focus:ring-accent/40';

type Tab = 'remembrance' | 'journal';

export default function Memory() {
  const journey = useJourney();
  const [tab, setTab] = useState<Tab>('remembrance');

  // Birth journey: private journal. Loss journey: remembrance space first, with a journal alongside.
  if (journey === 'birth') return <Journal />;

  return (
    <div className="space-y-6">
      <div className="page-container max-w-3xl">
        <SegmentedControl<Tab>
          label={s.tabs}
          value={tab}
          onChange={setTab}
          options={[
            { value: 'remembrance', label: s.tabRemembrance },
            { value: 'journal', label: s.tabJournal },
          ]}
        />
      </div>
      {tab === 'remembrance' ? <Remembrance /> : <Journal />}
    </div>
  );
}

// ---------- Journal ----------

function Journal() {
  const toast = useToast();
  const [entries, setEntries] = useState(getJournal);
  const [editing, setEditing] = useState<JournalEntry | null>(null);
  const [date, setDate] = useState(todayISO());
  const [prompt, setPrompt] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [toDelete, setToDelete] = useState<string | null>(null);
  const textId = useId();
  const dateId = useId();

  const reset = () => {
    setEditing(null);
    setDate(todayISO());
    setPrompt(null);
    setText('');
  };

  const save = () => {
    if (!text.trim()) return;
    saveJournal({ id: editing?.id, date, prompt, text: text.trim() });
    toast(editing ? s.updated : s.saved);
    setEntries(getJournal());
    reset();
  };

  const edit = (e: JournalEntry) => {
    setEditing(e);
    setDate(e.date);
    setPrompt(e.prompt);
    setText(e.text);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-container max-w-3xl space-y-6">
      <header>
        <h1 className="text-3xl font-semibold sm:text-4xl">{s.journalHeading}</h1>
        <p className="mt-3 text-lg text-muted">{s.journalText}</p>
      </header>

      <GlassCard className="space-y-5">
        <fieldset>
          <legend className="mb-2 font-heading font-medium">{s.prompts}</legend>
          <div className="flex flex-wrap gap-2">
            {prompts.journal.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={prompt === p}
                onClick={() => setPrompt(prompt === p ? null : p)}
                className={`min-h-[44px] rounded-full border px-4 text-left text-sm font-semibold transition duration-200 ${
                  prompt === p ? 'border-accent bg-accent text-on-accent' : 'border-line/70 bg-surface-strong/60 text-ink hover:bg-surface-strong'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor={dateId} className="mb-2 block font-heading font-medium">
            {s.date}
          </label>
          <input id={dateId} type="date" max={todayISO()} value={date} onChange={(e) => setDate(e.target.value || todayISO())} className={`${inputCls} min-h-[52px] max-w-xs`} />
        </div>
        <div>
          <label htmlFor={textId} className="mb-2 block font-heading font-medium">
            {prompt ?? s.entry}
          </label>
          <textarea id={textId} rows={6} value={text} onChange={(e) => setText(e.target.value)} className={`${inputCls} resize-y py-3 text-lg`} />
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={save} disabled={!text.trim()}>
            {editing ? s.update : s.save}
          </Button>
          {editing && (
            <Button variant="secondary" onClick={reset}>
              {s.cancelEdit}
            </Button>
          )}
        </div>
      </GlassCard>

      <section aria-labelledby="journal-past">
        <h2 id="journal-past" className="mb-4 text-xl font-semibold">
          {s.pastEntries}
        </h2>
        {entries.length === 0 ? (
          <p className="text-muted">{s.noEntries}</p>
        ) : (
          <ul className="space-y-4">
            {entries.map((e) => (
              <li key={e.id}>
                <GlassCard as="article">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-heading font-medium text-accent">{formatDate(e.date)}</p>
                      {e.prompt && <p className="mt-1 text-sm italic text-muted">{e.prompt}</p>}
                    </div>
                    <EntryActions onEdit={() => edit(e)} onDelete={() => setToDelete(e.id)} />
                  </div>
                  <p className="mt-3 whitespace-pre-wrap">{e.text}</p>
                </GlassCard>
              </li>
            ))}
          </ul>
        )}
      </section>

      <ConfirmDialog
        open={toDelete !== null}
        title={s.deleteTitle}
        message={s.deleteText}
        confirmLabel={s.deleteConfirm}
        destructive
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) deleteJournal(toDelete);
          if (editing?.id === toDelete) reset();
          setEntries(getJournal());
          setToDelete(null);
          toast(s.deleted, 'info');
        }}
      />
    </div>
  );
}

// ---------- Remembrance ----------

const SYMBOLS: RemembranceSymbol[] = ['leaf', 'star', 'light', 'flower'];

function Remembrance() {
  const toast = useToast();
  const { settings, updateSettings } = useApp();
  const [entries, setEntries] = useState(getRemembrance);
  const [editing, setEditing] = useState<RemembranceEntry | null>(null);
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [words, setWords] = useState('');
  const [symbol, setSymbol] = useState<RemembranceSymbol>('leaf');
  const [remind, setRemind] = useState(false);
  const [toDelete, setToDelete] = useState<string | null>(null);
  const ids = { name: useId(), date: useId(), words: useId(), remind: useId() };
  const empty = !name.trim() && !date && !words.trim();

  const reset = () => {
    setEditing(null);
    setName('');
    setDate('');
    setWords('');
    setSymbol('leaf');
    setRemind(false);
  };

  const save = () => {
    if (empty) return;
    saveRemembrance({ id: editing?.id, name: name.trim(), date, words: words.trim(), symbol, remind: remind && !!date });
    // Choosing a reminder is her explicit consent, so the setting follows it
    if (remind && date && !settings.dateReminders) updateSettings({ dateReminders: true });
    toast(editing ? s.updated : s.saved);
    setEntries(getRemembrance());
    reset();
  };

  const edit = (e: RemembranceEntry) => {
    setEditing(e);
    setName(e.name);
    setDate(e.date);
    setWords(e.words);
    setSymbol(e.symbol);
    setRemind(e.remind);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-container max-w-3xl space-y-6">
      <header>
        <h1 className="text-3xl font-semibold sm:text-4xl">{s.remembranceHeading}</h1>
        <p className="mt-3 text-lg text-muted">{s.remembranceText}</p>
      </header>

      <GlassCard className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={ids.name} className="mb-2 block font-heading font-medium">
              {s.name}
            </label>
            <input id={ids.name} type="text" value={name} onChange={(e) => setName(e.target.value)} className={`${inputCls} min-h-[52px]`} />
          </div>
          <div>
            <label htmlFor={ids.date} className="mb-2 block font-heading font-medium">
              {s.date}
            </label>
            <input id={ids.date} type="date" value={date} onChange={(e) => setDate(e.target.value)} className={`${inputCls} min-h-[52px]`} />
          </div>
        </div>
        <div>
          <label htmlFor={ids.words} className="mb-2 block font-heading font-medium">
            {s.words}
          </label>
          <textarea id={ids.words} rows={4} value={words} placeholder={s.remembrancePlaceholder} onChange={(e) => setWords(e.target.value)} className={`${inputCls} resize-y py-3 text-lg placeholder:text-muted/70`} />
        </div>
        <fieldset>
          <legend className="mb-2 font-heading font-medium">{s.symbol}</legend>
          <div className="flex flex-wrap gap-3">
            {SYMBOLS.map((sym) => (
              <label
                key={sym}
                className={`flex min-h-[52px] cursor-pointer items-center gap-2 rounded-soft border-2 px-4 transition has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-accent ${
                  symbol === sym ? 'border-accent bg-surface-strong shadow-glow' : 'border-transparent bg-surface-strong/55 hover:bg-surface-strong/90'
                }`}
              >
                <input type="radio" name="symbol" value={sym} checked={symbol === sym} onChange={() => setSymbol(sym)} className="sr-only" />
                <CardArt name={sym} className="h-7 w-7 text-accent" />
                <span className="font-semibold">{s.symbols[sym]}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="flex items-start gap-3">
          <input
            id={ids.remind}
            type="checkbox"
            checked={remind}
            disabled={!date}
            onChange={(e) => setRemind(e.target.checked)}
            className="mt-1 h-5 w-5 flex-none accent-[rgb(var(--c-accent))]"
          />
          <div>
            <label htmlFor={ids.remind} className={`font-heading font-medium ${!date ? 'opacity-60' : ''}`}>
              {s.remind}
            </label>
            <p className="text-sm text-muted">{s.remindHelp}</p>
          </div>
        </div>
        {empty && <p className="text-sm text-muted">{s.emptyEntry}</p>}
        <div className="flex flex-wrap gap-3">
          <Button onClick={save} disabled={empty} icon={!editing ? <Plus className="h-5 w-5" aria-hidden /> : undefined}>
            {editing ? s.update : s.save}
          </Button>
          {editing && (
            <Button variant="secondary" onClick={reset}>
              {s.cancelEdit}
            </Button>
          )}
        </div>
      </GlassCard>

      {entries.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2">
          {entries.map((e) => (
            <li key={e.id}>
              <GlassCard as="article" className="h-full text-center">
                <CardArt name={e.symbol} className="mx-auto h-12 w-12 text-accent" />
                <h2 className="mt-3 text-xl font-semibold">{e.name || s.untitled}</h2>
                {e.date && <p className="mt-1 font-heading text-sm text-muted">{formatDate(e.date)}</p>}
                {e.words && <p className="mt-3 whitespace-pre-wrap italic">{e.words}</p>}
                <div className="mt-4 flex justify-center">
                  <EntryActions onEdit={() => edit(e)} onDelete={() => setToDelete(e.id)} />
                </div>
              </GlassCard>
            </li>
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title={s.deleteTitle}
        message={s.deleteText}
        confirmLabel={s.deleteConfirm}
        destructive
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) deleteRemembrance(toDelete);
          if (editing?.id === toDelete) reset();
          setEntries(getRemembrance());
          setToDelete(null);
          toast(s.deleted, 'info');
        }}
      />
    </div>
  );
}

function EntryActions({ onEdit, onDelete }: { onEdit: () => void; onDelete: () => void }) {
  return (
    <div className="flex gap-2">
      <Button variant="ghost" onClick={onEdit} icon={<Pencil className="h-4 w-4" aria-hidden />}>
        {s.edit}
      </Button>
      <Button variant="ghost" onClick={onDelete} icon={<Trash2 className="h-4 w-4" aria-hidden />}>
        {s.delete}
      </Button>
    </div>
  );
}
