import { BookOpen, Globe, Info, KeyRound, Moon, MonitorSmartphone, ScrollText, Sun, Trash2 } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { GlassCard } from '../components/GlassCard';
import { Modal } from '../components/Modal';
import { PinField } from '../components/PinField';
import { SegmentedControl } from '../components/SegmentedControl';
import { SourcesModal } from '../components/SourcesModal';
import { Toggle } from '../components/Toggle';
import { useToast } from '../components/Toast';
import { useApp } from '../context/AppContext';
import about from '../data/about.json';
import strings from '../data/strings.json';
import { routes } from '../navigation';
import { todayISO } from '../services/dates';
import { PIN_PATTERN, verifyPin } from '../services/pin';
import type { Journey, ThemeMode } from '../types';

const s = strings.settings;

type InfoModal = 'about' | 'sources' | 'privacy' | null;

export default function Settings() {
  const { profile, settings, pinEnabled, updateProfile, updateSettings, disablePin, deleteAllData } = useApp();
  const toast = useToast();
  const navigate = useNavigate();
  const dateId = useId();
  const [info, setInfo] = useState<InfoModal>(null);
  const [pinMode, setPinMode] = useState<'set' | 'change' | null>(null);
  const [removePinOpen, setRemovePinOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const journey = profile.journey ?? 'birth';

  return (
    <div className="page-container max-w-3xl space-y-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">{s.title}</h1>

      <Section title={s.appearance}>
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
      </Section>

      <Section title={s.journeySection}>
        <SegmentedControl<Journey>
          label={s.journey}
          value={journey}
          onChange={(j) => updateProfile({ journey: j })}
          options={[
            { value: 'birth', label: s.journeyBirth },
            { value: 'loss', label: s.journeyLoss },
          ]}
        />
        <div>
          <label htmlFor={dateId} className="mb-2 block font-heading font-medium">
            {journey === 'birth' ? s.eventDateBirth : s.eventDateLoss}
          </label>
          <input
            id={dateId}
            type="date"
            max={todayISO()}
            value={profile.eventDate ?? ''}
            onChange={(e) => {
              const v = e.target.value;
              if (v && v <= todayISO()) {
                updateProfile({ eventDate: v });
                toast(s.dateSaved);
              }
            }}
            className="min-h-[52px] w-full max-w-xs rounded-soft border border-line/70 bg-surface-strong px-4 text-ink shadow-glass outline-none focus:border-accent focus:ring-2 focus:ring-accent/40"
          />
        </div>
        <div className="flex items-start gap-3">
          <Globe className="mt-1 h-5 w-5 flex-none text-accent" aria-hidden />
          <div>
            <p className="font-heading font-medium">{s.language}</p>
            <p className="text-muted">{s.languageText}</p>
          </div>
        </div>
      </Section>

      <Section title={s.privacySection}>
        <Toggle label={s.discreet} description={s.discreetHelp} checked={profile.discreet} onChange={(discreet) => updateProfile({ discreet })} />
        <div className="border-t border-line/40 pt-5">
          <div className="flex items-start gap-3">
            <KeyRound className="mt-1 h-5 w-5 flex-none text-accent" aria-hidden />
            <div className="flex-1">
              <p className="font-heading font-medium">{s.pin}</p>
              <p className="text-muted">{pinEnabled ? s.pinOn : s.pinOff}</p>
              <p className="mt-2 text-sm text-muted">{s.pinHonest}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {pinEnabled ? (
                  <>
                    <Button variant="secondary" onClick={() => setPinMode('change')}>
                      {s.pinChange}
                    </Button>
                    <Button variant="ghost" onClick={() => setRemovePinOpen(true)}>
                      {s.pinRemove}
                    </Button>
                  </>
                ) : (
                  <Button variant="secondary" onClick={() => setPinMode('set')}>
                    {s.pinSet}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section title={s.remindersSection}>
        <p className="text-sm text-muted">{s.remindersNote}</p>
        <Toggle label={s.checkinReminder} description={s.checkinReminderHelp} checked={settings.checkinReminder} onChange={(checkinReminder) => updateSettings({ checkinReminder })} />
        <Toggle label={s.dateReminders} description={s.dateRemindersHelp} checked={settings.dateReminders} onChange={(dateReminders) => updateSettings({ dateReminders })} />
      </Section>

      <Section title={s.infoSection}>
        <div className="grid gap-3 sm:grid-cols-3">
          <Button variant="secondary" onClick={() => setInfo('about')} icon={<Info className="h-5 w-5" aria-hidden />}>
            {s.about}
          </Button>
          <Button variant="secondary" onClick={() => setInfo('sources')} icon={<BookOpen className="h-5 w-5" aria-hidden />}>
            {s.sources}
          </Button>
          <Button variant="secondary" onClick={() => setInfo('privacy')} icon={<ScrollText className="h-5 w-5" aria-hidden />}>
            {s.privacy}
          </Button>
        </div>
      </Section>

      <Section title={s.dangerSection}>
        <p className="text-muted">{s.deleteHelp}</p>
        <Button variant="danger" onClick={() => setDeleteOpen(true)} icon={<Trash2 className="h-5 w-5" aria-hidden />}>
          {s.delete}
        </Button>
      </Section>

      {/* ---------- Dialogs ---------- */}
      <PinDialog mode={pinMode} onClose={() => setPinMode(null)} />
      <ConfirmDialog
        open={removePinOpen}
        title={s.pinRemoveTitle}
        message={s.pinRemoveText}
        confirmLabel={s.pinRemove}
        onCancel={() => setRemovePinOpen(false)}
        onConfirm={() => {
          disablePin();
          setRemovePinOpen(false);
          toast(s.pinRemoved, 'info');
        }}
      />
      <ConfirmDialog
        open={deleteOpen}
        title={s.deleteTitle}
        message={s.deleteText}
        confirmLabel={s.deleteConfirm}
        destructive
        onCancel={() => setDeleteOpen(false)}
        onConfirm={() => {
          setDeleteOpen(false);
          deleteAllData();
          toast(s.deleted, 'info');
          navigate(routes.welcome, { replace: true });
        }}
      />
      <Modal open={info === 'about'} onClose={() => setInfo(null)} title={about.about.title}>
        <div className="space-y-3">
          {about.about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Modal>
      <SourcesModal open={info === 'sources'} onClose={() => setInfo(null)} />
      <Modal open={info === 'privacy'} onClose={() => setInfo(null)} title={about.privacy.title}>
        <p className="text-sm">{about.privacy.updated}</p>
        <div className="mt-4 space-y-4">
          {about.privacy.sections.map((sec) => (
            <section key={sec.heading}>
              <h3 className="font-heading font-semibold text-ink">{sec.heading}</h3>
              <p className="mt-1">{sec.text}</p>
            </section>
          ))}
        </div>
      </Modal>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <GlassCard as="section" className="space-y-5">
      <h2 className="text-xl font-semibold">{title}</h2>
      {children}
    </GlassCard>
  );
}

function PinDialog({ mode, onClose }: { mode: 'set' | 'change' | null; onClose: () => void }) {
  const { enablePin } = useApp();
  const toast = useToast();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<{ current?: string; next?: string; confirm?: string }>({});
  const [saving, setSaving] = useState(false);

  const close = () => {
    setCurrent('');
    setNext('');
    setConfirm('');
    setErrors({});
    onClose();
  };

  const save = async () => {
    const e: typeof errors = {};
    if (!PIN_PATTERN.test(next)) e.next = strings.privacy.pinInvalid;
    else if (next !== confirm) e.confirm = strings.privacy.pinMismatch;
    setSaving(true);
    if (mode === 'change' && !(await verifyPin(current))) e.current = s.pinWrong;
    setErrors(e);
    if (Object.keys(e).length) {
      setSaving(false);
      return;
    }
    await enablePin(next);
    setSaving(false);
    toast(s.pinSaved);
    close();
  };

  return (
    <Modal
      open={mode !== null}
      onClose={close}
      title={mode === 'change' ? s.pinChange : s.pinSet}
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={close}>
            {strings.common.cancel}
          </Button>
          <Button onClick={save} loading={saving}>
            {s.save}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {mode === 'change' && <PinField label={s.pinCurrent} value={current} onChange={setCurrent} error={errors.current} autoFocus />}
        <PinField label={s.pinNew} value={next} onChange={setNext} error={errors.next} autoFocus={mode === 'set'} />
        <PinField label={s.pinConfirm} value={confirm} onChange={setConfirm} error={errors.confirm} />
        <p className="text-sm">{s.pinHonest}</p>
      </div>
    </Modal>
  );
}
