import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import * as storage from '../services/storage';
import type { Profile, Settings } from '../types';
import { useSystemDark } from '../hooks/useSystemDark';

const DEFAULT_PROFILE: Profile = { journey: null, eventDate: null, onboarded: false, discreet: false };
const DEFAULT_SETTINGS: Settings = { themeMode: 'system', checkinReminder: true, dateReminders: false };

interface AppContextValue {
  profile: Profile;
  settings: Settings;
  /** Resolved night mode after applying "follow system" */
  isNight: boolean;
  updateProfile: (patch: Partial<Profile>) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  /** Clears all personal data in the active namespace and resets state */
  deleteAllData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(() => ({ ...DEFAULT_PROFILE, ...storage.read('profile', {}) }));
  const [settings, setSettings] = useState<Settings>(() => ({ ...DEFAULT_SETTINGS, ...storage.read('settings', {}) }));
  const systemDark = useSystemDark();

  useEffect(() => storage.write('profile', profile), [profile]);
  useEffect(() => storage.write('settings', settings), [settings]);

  const updateProfile = useCallback((patch: Partial<Profile>) => setProfile((p) => ({ ...p, ...patch })), []);
  const updateSettings = useCallback((patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch })), []);

  const deleteAllData = useCallback(() => {
    storage.clearNamespace();
    setProfile(DEFAULT_PROFILE);
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const isNight = settings.themeMode === 'night' || (settings.themeMode === 'system' && systemDark);

  const value = useMemo(
    () => ({ profile, settings, isNight, updateProfile, updateSettings, deleteAllData }),
    [profile, settings, isNight, updateProfile, updateSettings, deleteAllData],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
