import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import * as pin from '../services/pin';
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
  pinEnabled: boolean;
  /** True until the PIN is entered for this session */
  locked: boolean;
  updateProfile: (patch: Partial<Profile>) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  enablePin: (value: string) => Promise<void>;
  disablePin: () => void;
  /** Resolves true and unlocks the session when the PIN is correct */
  unlock: (value: string) => Promise<boolean>;
  /** Clears all personal data in the active namespace and resets state */
  deleteAllData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<Profile>(() => ({ ...DEFAULT_PROFILE, ...storage.read('profile', {}) }));
  const [settings, setSettings] = useState<Settings>(() => ({ ...DEFAULT_SETTINGS, ...storage.read('settings', {}) }));
  const [pinEnabled, setPinEnabled] = useState(() => pin.hasPin());
  const [locked, setLocked] = useState(() => pin.hasPin());
  const systemDark = useSystemDark();

  useEffect(() => storage.write('profile', profile), [profile]);
  useEffect(() => storage.write('settings', settings), [settings]);

  const updateProfile = useCallback((patch: Partial<Profile>) => setProfile((p) => ({ ...p, ...patch })), []);
  const updateSettings = useCallback((patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch })), []);

  const enablePin = useCallback(async (value: string) => {
    await pin.setPin(value);
    setPinEnabled(true);
  }, []);

  const disablePin = useCallback(() => {
    pin.removePin();
    setPinEnabled(false);
    setLocked(false);
  }, []);

  const unlock = useCallback(async (value: string) => {
    const ok = await pin.verifyPin(value);
    if (ok) setLocked(false);
    return ok;
  }, []);

  const deleteAllData = useCallback(() => {
    storage.clearNamespace();
    setProfile(DEFAULT_PROFILE);
    setSettings(DEFAULT_SETTINGS);
    setPinEnabled(false);
    setLocked(false);
  }, []);

  const isNight = settings.themeMode === 'night' || (settings.themeMode === 'system' && systemDark);

  const value = useMemo(
    () => ({ profile, settings, isNight, pinEnabled, locked, updateProfile, updateSettings, enablePin, disablePin, unlock, deleteAllData }),
    [profile, settings, isNight, pinEnabled, locked, updateProfile, updateSettings, enablePin, disablePin, unlock, deleteAllData],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
