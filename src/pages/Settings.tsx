import { Moon, MonitorSmartphone, Sun } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { SegmentedControl } from '../components/SegmentedControl';
import { Toggle } from '../components/Toggle';
import { useApp } from '../context/AppContext';
import strings from '../data/strings.json';
import type { Journey, ThemeMode } from '../types';

// Phase 1: appearance controls only. The full Settings screen arrives in Phase 3.
export default function Settings() {
  const { profile, settings, updateProfile, updateSettings } = useApp();
  const s = strings.settings;

  return (
    <div className="page-container max-w-3xl">
      <h1 className="mb-8 text-3xl font-semibold sm:text-4xl">{s.title}</h1>

      <GlassCard className="space-y-7">
        <h2 className="text-xl font-semibold">{s.appearance}</h2>
        <SegmentedControl<ThemeMode>
          label={s.themeMode}
          value={settings.themeMode}
          onChange={(themeMode) => updateSettings({ themeMode })}
          options={[
            { value: 'light', label: s.light, icon: <Sun className="h-4 w-4" aria-hidden /> },
            { value: 'night', label: s.night, icon: <Moon className="h-4 w-4" aria-hidden /> },
            { value: 'system', label: s.system, icon: <MonitorSmartphone className="h-4 w-4" aria-hidden /> },
          ]}
        />
        <SegmentedControl<Journey>
          label={s.journey}
          value={profile.journey ?? 'birth'}
          onChange={(journey) => updateProfile({ journey })}
          options={[
            { value: 'birth', label: s.journeyBirth },
            { value: 'loss', label: s.journeyLoss },
          ]}
        />
        <Toggle
          label={s.discreet}
          description={s.discreetHelp}
          checked={profile.discreet}
          onChange={(discreet) => updateProfile({ discreet })}
        />
      </GlassCard>
    </div>
  );
}
