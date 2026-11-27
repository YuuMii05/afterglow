export type Journey = 'birth' | 'loss';
export type ThemeMode = 'light' | 'night' | 'system';

export interface Profile {
  journey: Journey | null;
  /** ISO date (yyyy-mm-dd) of the birth or the loss */
  eventDate: string | null;
  onboarded: boolean;
  discreet: boolean;
}

export interface Settings {
  themeMode: ThemeMode;
  checkinReminder: boolean;
  dateReminders: boolean;
}
