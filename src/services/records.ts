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
