import { ArrowLeft, Globe, KeyRound, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Stepper } from '../components/Stepper';
import { GlassCard } from '../components/GlassCard';
import { PinField } from '../components/PinField';
import { Toggle } from '../components/Toggle';
import { useToast } from '../components/Toast';
import { useApp } from '../context/AppContext';
import strings from '../data/strings.json';
import { routes } from '../navigation';
import { PIN_PATTERN } from '../services/pin';

const s = strings.privacy;

export default function PrivacySetup() {
  const { profile, updateProfile, enablePin } = useApp();
  const navigate = useNavigate();
  const toast = useToast();
  const [wantsPin, setWantsPin] = useState(false);
  const [pin, setPin] = useState('');
  const [confirm, setConfirm] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const pinError = wantsPin && submitted && !PIN_PATTERN.test(pin) ? s.pinInvalid : undefined;
  const confirmError = wantsPin && submitted && PIN_PATTERN.test(pin) && pin !== confirm ? s.pinMismatch : undefined;

  const finish = async () => {
    setSubmitted(true);
    if (wantsPin && (!PIN_PATTERN.test(pin) || pin !== confirm)) return;
    setSaving(true);
    if (wantsPin) await enablePin(pin);
    updateProfile({ onboarded: true });
    toast(s.saved);
    navigate(routes.home, { replace: true });
  };

  return (
    <div className="page-container max-w-2xl py-10 sm:py-16">
      <Button variant="ghost" onClick={() => navigate(routes.story)} icon={<ArrowLeft className="h-5 w-5" aria-hidden />} className="-ml-3 mb-6">
        {s.back}
      </Button>
      <Stepper current={2} />
      <h1 className="text-3xl font-semibold sm:text-4xl">{s.heading}</h1>

      <ul className="mt-6 space-y-3">
        {s.points.map((p) => (
          <li key={p} className="flex items-start gap-3 text-lg">
            <ShieldCheck className="mt-1 h-5 w-5 flex-none text-accent" aria-hidden />
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 space-y-5">
        <GlassCard>
          <div className="flex items-start gap-3">
            <KeyRound className="mt-1 h-5 w-5 flex-none text-accent" aria-hidden />
            <div className="flex-1">
              <h2 className="text-lg font-semibold">{s.pinTitle}</h2>
              <p className="mt-1 text-muted">{s.pinText}</p>
              <div className="mt-4 flex flex-wrap gap-3" role="group" aria-label={s.pinTitle}>
                <Button variant={wantsPin ? 'primary' : 'secondary'} aria-pressed={wantsPin} onClick={() => setWantsPin(true)}>
                  {s.pinEnable}
                </Button>
                <Button
                  variant={wantsPin ? 'secondary' : 'primary'}
                  aria-pressed={!wantsPin}
                  onClick={() => {
                    setWantsPin(false);
                    setPin('');
                    setConfirm('');
                  }}
                >
                  {s.pinSkip}
                </Button>
              </div>
              {wantsPin && (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <PinField label={s.pinLabel} value={pin} onChange={setPin} error={pinError} autoFocus />
                  <PinField label={s.pinConfirmLabel} value={confirm} onChange={setConfirm} error={confirmError} />
                  <p className="text-sm text-muted sm:col-span-2">{s.pinHonest}</p>
                </div>
              )}
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <Toggle label={s.discreetTitle} description={s.discreetText} checked={profile.discreet} onChange={(discreet) => updateProfile({ discreet })} />
        </GlassCard>

        <GlassCard className="flex items-start gap-3">
          <Globe className="mt-1 h-5 w-5 flex-none text-accent" aria-hidden />
          <div>
            <p className="font-heading font-medium">{s.language}</p>
            <p className="text-sm text-muted">{s.languageSoon}</p>
          </div>
        </GlassCard>
      </div>

      <div className="mt-8 flex justify-end">
        <Button size="lg" onClick={finish} loading={saving}>
          {s.continue}
        </Button>
      </div>
    </div>
  );
}
