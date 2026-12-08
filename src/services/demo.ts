import demo from '../data/demo.json';
import type { Journey, Profile } from '../types';
import { addDays, todayISO } from './dates';
import type { CheckinRecord, JournalEntry, MoodEntry, RemembranceEntry, RemembranceSymbol } from './records';
import { EPDS_ITEMS, scoreEPDS } from './scoring';
import * as storage from './storage';

/**
 * Demo mode: fictional profiles for showing Afterglow. Demo data lives in its own storage
 * namespace ("afterglow-demo:") and never touches real data. Entering or leaving demo mode
 * reloads the app so every screen reads from the right namespace.
 */

export interface DemoProfile {
  id: string;
  name: string;
  journey: Journey;
  label: string;
}

type Mood = [number, string[]] | null;

interface DemoData extends DemoProfile {
  daysSinceEvent: number;
  moods: Mood[];
  checkin: { daysAgo: number; itemScores: number[] } | null;
  journal: { daysAgo: number; text: string }[];
  remembrance: { name: string; words: string; symbol: string; remind: boolean }[];
}

const PROFILES = demo.profiles as DemoData[];

export const demoProfiles: DemoProfile[] = PROFILES.map(({ id, name, journey, label }) => ({ id, name, journey, label }));

export function activeDemo(): DemoProfile | null {
  if (storage.getNamespace() !== 'demo') return null;
  let id: string | null = null;
  try {
    id = window.sessionStorage.getItem(storage.DEMO_SESSION_KEY);
  } catch {
    return null;
  }
  return demoProfiles.find((p) => p.id === id) ?? null;
}

/** Fills the demo namespace with a profile's fictional history, dated relative to today. */
function seed(p: DemoData) {
  const today = todayISO();
  const stamp = new Date().toISOString();
  storage.clearNamespace('demo');
  storage.setNamespace('demo');

  const profile: Profile = { journey: p.journey, eventDate: addDays(today, -p.daysSinceEvent), onboarded: true, discreet: false };
  storage.write('profile', profile);

  const moods: Record<string, MoodEntry> = {};
  p.moods.forEach((m, i) => {
    if (!m) return;
    const date = addDays(today, i - p.moods.length);
    moods[date] = { date, level: m[0] as MoodEntry['level'], tags: m[1], updatedAt: stamp };
  });
  storage.write('moods', moods);

  if (p.checkin) {
    // Turn item scores back into the option chosen for each item (reverse-scored items count down)
    const answers = EPDS_ITEMS.map((item, i) => (item.reverse ? 3 - p.checkin!.itemScores[i] : p.checkin!.itemScores[i]));
    const date = addDays(today, -p.checkin.daysAgo);
    const result = scoreEPDS(answers);
    const record: CheckinRecord = { id: 'demo-checkin', date, answers, ...result, nextDue: addDays(date, 7) };
    storage.write('checkins', [record]);
  }

  const journal: JournalEntry[] = p.journal.map((j, i) => ({ id: `demo-journal-${i}`, date: addDays(today, -j.daysAgo), prompt: null, text: j.text, updatedAt: stamp }));
  storage.write('journal', journal);

  const remembrance: RemembranceEntry[] = p.remembrance.map((r, i) => ({
    id: `demo-remembrance-${i}`,
    name: r.name,
    date: profile.eventDate!,
    words: r.words,
    symbol: r.symbol as RemembranceSymbol,
    remind: r.remind,
    updatedAt: stamp,
  }));
  storage.write('remembrance', remembrance);
}

/** App paths are root-relative; prefix them with the deploy base (e.g. /afterglow on GitHub Pages). */
const withBase = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

export function startDemo(id: string, to = '/') {
  const p = PROFILES.find((x) => x.id === id) ?? PROFILES[0];
  try {
    window.sessionStorage.setItem(storage.DEMO_SESSION_KEY, p.id);
  } catch {
    // Without sessionStorage demo mode lasts until the next reload
  }
  seed(p);
  window.location.assign(withBase(to));
}

/** Leaves demo mode: removes all demo data and goes back to the real app, exactly as it was. */
export function exitDemo() {
  storage.clearNamespace('demo');
  try {
    window.sessionStorage.removeItem(storage.DEMO_SESSION_KEY);
  } catch {
    // nothing to remove
  }
  storage.setNamespace('real');
  window.location.assign(withBase('/'));
}
