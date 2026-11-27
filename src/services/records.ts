import type { Band } from './scoring';
import { addDays, todayISO } from './dates';
import * as storage from './storage';

// ---------- Mood ----------

export interface MoodEntry {
  date: string; // yyyy-mm-dd, one entry per day
  level: 1 | 2 | 3 | 4 | 5;
  tags: string[];
  updatedAt: string;
}

export function getMoods(): Record<string, MoodEntry> {
  return storage.read<Record<string, MoodEntry>>('moods', {});
}

export function getMoodList(): MoodEntry[] {
  return Object.values(getMoods()).sort((a, b) => a.date.localeCompare(b.date));
}

export function getMood(date = todayISO()): MoodEntry | null {
  return getMoods()[date] ?? null;
}

/** Saves (or replaces) the mood for a day. Returns true if it updated an existing entry. */
export function saveMood(level: MoodEntry['level'], tags: string[], date = todayISO()): boolean {
  const all = getMoods();
  const existed = date in all;
  all[date] = { date, level, tags, updatedAt: new Date().toISOString() };
  storage.write('moods', all);
  return existed;
}

// ---------- Check-ins ----------

export interface CheckinRecord {
  id: string;
  date: string;
  answers: number[];
  itemScores: number[];
  total: number;
  band: Band;
  safetyFlag: boolean;
  /** Next suggested check-in date: 7 days, or 3 days for an elevated result */
  nextDue: string;
}

export interface CheckinDraft {
  answers: (number | null)[];
  index: number;
  updatedAt: string;
}

export function getCheckins(): CheckinRecord[] {
  return storage.read<CheckinRecord[]>('checkins', []);
}

export function getCheckin(id: string): CheckinRecord | null {
  return getCheckins().find((c) => c.id === id) ?? null;
}

export function getLatestCheckin(): CheckinRecord | null {
  const all = getCheckins();
  return all.length ? all[all.length - 1] : null;
}

export function followUpDays(band: Band): number {
  return band === 'elevated' ? 3 : 7;
}

export function saveCheckin(data: Omit<CheckinRecord, 'id' | 'date' | 'nextDue'>): CheckinRecord {
  const date = todayISO();
  const record: CheckinRecord = {
    ...data,
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    date,
    nextDue: addDays(date, followUpDays(data.band)),
  };
  storage.write('checkins', [...getCheckins(), record]);
  return record;
}

export function getDraft(): CheckinDraft | null {
  return storage.read<CheckinDraft | null>('checkinDraft', null);
}

export function saveDraft(draft: Omit<CheckinDraft, 'updatedAt'>): void {
  storage.write<CheckinDraft>('checkinDraft', { ...draft, updatedAt: new Date().toISOString() });
}

export function clearDraft(): void {
  storage.remove('checkinDraft');
}

// ---------- Favourite cards ----------

export function getFavourites(): string[] {
  return storage.read<string[]>('favourites', []);
}

/** Toggles a favourite and returns whether it is now saved. */
export function toggleFavourite(id: string): boolean {
  const favs = getFavourites();
  const on = !favs.includes(id);
  storage.write('favourites', on ? [...favs, id] : favs.filter((f) => f !== id));
  return on;
}

// ---------- Memory space ----------

function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export interface JournalEntry {
  id: string;
  date: string;
  prompt: string | null;
  text: string;
  updatedAt: string;
}

export type RemembranceSymbol = 'leaf' | 'star' | 'light' | 'flower';

export interface RemembranceEntry {
  id: string;
  name: string;
  date: string;
  words: string;
  symbol: RemembranceSymbol;
  /** In-app reminder before this date each year — only ever set with her explicit consent */
  remind: boolean;
  updatedAt: string;
}

function upsert<T extends { id: string }>(key: string, entry: Omit<T, 'id' | 'updatedAt'> & { id?: string }): T {
  const all = storage.read<T[]>(key, []);
  const record = { ...entry, id: entry.id ?? newId(), updatedAt: new Date().toISOString() } as unknown as T;
  const i = all.findIndex((e) => e.id === record.id);
  if (i >= 0) all[i] = record;
  else all.push(record);
  storage.write(key, all);
  return record;
}

function removeById(key: string, id: string): void {
  storage.write(
    key,
    storage.read<{ id: string }[]>(key, []).filter((e) => e.id !== id),
  );
}

export const getJournal = () => storage.read<JournalEntry[]>('journal', []).sort((a, b) => b.date.localeCompare(a.date));
export const saveJournal = (e: Omit<JournalEntry, 'id' | 'updatedAt'> & { id?: string }) => upsert<JournalEntry>('journal', e);
export const deleteJournal = (id: string) => removeById('journal', id);

export const getRemembrance = () => storage.read<RemembranceEntry[]>('remembrance', []).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
export const saveRemembrance = (e: Omit<RemembranceEntry, 'id' | 'updatedAt'> & { id?: string }) => upsert<RemembranceEntry>('remembrance', e);
export const deleteRemembrance = (id: string) => removeById('remembrance', id);

/**
 * Remembrance dates (with reminders on) whose yearly anniversary falls within
 * the next `withinDays` days, including today.
 */
export function upcomingDifficultDates(withinDays = 3, today = todayISO()): { entry: RemembranceEntry; on: string }[] {
  const year = Number(today.slice(0, 4));
  return getRemembrance()
    .filter((e) => e.remind && e.date)
    .map((entry) => {
      const md = entry.date.slice(4); // -mm-dd
      let on = `${year}${md}`;
      if (on < today) on = `${year + 1}${md}`;
      return { entry, on };
    })
    .filter(({ on }) => on <= addDays(today, withinDays));
}
