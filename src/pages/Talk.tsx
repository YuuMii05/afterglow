import { RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { useToast } from '../components/Toast';
import guide from '../data/guide.json';
import strings from '../data/strings.json';
import { useJourney } from '../hooks/useJourney';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { todayISO } from '../services/dates';
import { saveJournal } from '../services/records';
import type { Journey } from '../types';

const s = strings.talk;

type Text = string | { birth: string; loss: string };
interface Option {
  label: string;
  goto?: string;
  route?: string;
  urgent?: boolean;
}
interface Node {
  says: Text[];
  options?: Option[];
  optionsFrom?: string;
  withNext?: boolean;
  input?: boolean;
  urgent?: boolean;
}
interface Message {
  id: number;
  from: 'guide' | 'me';
  text: string;
}

const nodes = guide.nodes as Record<string, Node>;
const textFor = (t: Text, journey: Journey) => (typeof t === 'string' ? t : t[journey]);

/** Options for a node: its own, then the shared "what next" choices (without repeats). */
function optionsFor(node: Node): Option[] {
  const own = node.optionsFrom ? (nodes[node.optionsFrom].options ?? []) : (node.options ?? []);
  if (!node.withNext) return own;
  const seen = new Set(own.map((o) => o.goto ?? o.route));
  return [...own, ...(guide.next as Option[]).filter((o) => !seen.has(o.goto ?? o.route))];
}

/**
 * "Talk it through": a scripted guide. Every message is pre-written in guide.json; there is
 * no AI and nothing leaves the device. The conversation is not stored; only text she chooses
 * to save goes into her private journal.
 */
export default function Talk() {
  const journey = useJourney();
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  const toast = useToast();
  const [log, setLog] = useState<Message[]>([]);
  const [nodeId, setNodeId] = useState(guide.start);
  const [run, setRun] = useState(0);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const nextId = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);
  const inputId = useId();

  const push = useCallback((from: Message['from'], text: string) => {
    setLog((l) => [...l, { id: nextId.current++, from, text }]);
  }, []);

  // Say the current node's lines one after another, like someone typing
  useEffect(() => {
    const lines = nodes[nodeId].says.map((t) => textFor(t, journey));
    if (reduced) {
      lines.forEach((l) => push('guide', l));
      return;
    }
    setTyping(true);
    const timers = lines.map((line, i) => window.setTimeout(() => push('guide', line), 450 + i * 900));
    timers.push(window.setTimeout(() => setTyping(false), 450 + (lines.length - 1) * 900));
    return () => timers.forEach(clearTimeout);
    // `run` restarts the opening when she chooses Start over
  }, [nodeId, run, journey, reduced, push]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'end' });
  }, [log, typing, reduced]);

  const node = nodes[nodeId];

  const choose = (o: Option) => {
    push('me', o.label);
    if (o.route) navigate(o.route);
    else if (o.goto) setNodeId(o.goto);
  };

  const save = () => {
    const text = draft.trim();
    if (!text) return;
    push('me', text);
    saveJournal({ date: todayISO(), prompt: s.journalPrompt, text });
    toast(s.savedToast, 'success');
    setDraft('');
    setNodeId('saved');
  };

  const skip = () => {
    push('me', s.dontSave);
    setDraft('');
    setNodeId('notSaved');
  };

  const restart = () => {
    setLog([]);
    setDraft('');
    setNodeId(guide.start);
    setRun((r) => r + 1);
  };

  return (
    <div className="page-container max-w-2xl">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold sm:text-4xl">{s.heading}</h1>
          <p className="mt-2 text-muted">{s.intro}</p>
        </div>
        <Button variant="ghost" onClick={restart} icon={<RotateCcw className="h-5 w-5" aria-hidden />} className="flex-none px-3">
          <span className="sr-only sm:not-sr-only">{s.restart}</span>
        </Button>
      </header>

      <div className="glass mt-6 rounded-card p-4 sm:p-6">
        <ol aria-live="polite" aria-label={s.logLabel} className="space-y-3">
          {log.map((m) => (
            <li key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'} gap-2`}>
              {m.from === 'guide' && <GuideMark />}
              <p
                className={`max-w-[85%] whitespace-pre-wrap rounded-card px-4 py-3 leading-relaxed ${
                  m.from === 'me' ? 'rounded-br-md bg-accent text-on-accent' : 'rounded-bl-md bg-surface-strong text-ink'
                }`}
              >
                <span className="sr-only">{m.from === 'me' ? s.you : s.guide}: </span>
                {m.text}
              </p>
            </li>
          ))}
          {typing && (
            <li className="flex gap-2" aria-hidden>
              <GuideMark />
              <span className="flex items-center gap-1 rounded-card rounded-bl-md bg-surface-strong px-4 py-4">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-2 w-2 animate-pulse rounded-full bg-muted/60" style={{ animationDelay: `${i * 160}ms` }} />
                ))}
              </span>
            </li>
          )}
        </ol>

        {!typing && node && (
          <div className="mt-5 border-t border-line/50 pt-5">
            {node.input ? (
              <div className="space-y-3">
                <label htmlFor={inputId} className="font-heading text-sm font-medium text-muted">
                  {s.inputLabel}
                </label>
                <textarea
                  id={inputId}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  rows={5}
                  className="w-full rounded-soft border border-line/70 bg-surface-strong p-4 text-ink shadow-glass outline-none focus:border-accent focus:ring-2 focus:ring-accent/40"
                />
                <div className="flex flex-wrap gap-3">
                  <Button onClick={save} disabled={!draft.trim()}>
                    {s.save}
                  </Button>
                  <Button variant="secondary" onClick={skip}>
                    {s.dontSave}
                  </Button>
                </div>
              </div>
            ) : (
              <ul className="flex flex-wrap gap-2" aria-label={s.choicesLabel}>
                {optionsFor(node).map((o) => (
                  <li key={o.label}>
                    <button
                      type="button"
                      onClick={() => choose(o)}
                      className={`min-h-[44px] rounded-full px-4 py-2 text-left font-heading text-[0.95rem] font-medium transition duration-200 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        o.urgent
                          ? 'bg-plum text-pearl shadow-glass hover:brightness-110'
                          : 'border border-line/70 bg-surface-strong/60 text-ink hover:border-accent hover:bg-surface-strong'
                      }`}
                    >
                      {o.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <p className="mt-4 text-sm text-muted">{s.disclaimer}</p>
    </div>
  );
}

function GuideMark() {
  return (
    <span
      aria-hidden
      className="mt-1 h-8 w-8 flex-none rounded-full shadow-glow"
      style={{ background: 'radial-gradient(circle at 38% 32%, #F8F4F0, #F3CBDD 50%, #C8B6E2)' }}
    />
  );
}
