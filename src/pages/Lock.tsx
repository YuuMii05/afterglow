import { LockKeyhole } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { GlassCard } from '../components/GlassCard';
import { Logo } from '../components/Logo';
import { PinField } from '../components/PinField';
import { useApp } from '../context/AppContext';
import strings from '../data/strings.json';
import { routes } from '../navigation';

const s = strings.lock;

export default function Lock() {
  const { unlock, deleteAllData } = useApp();
  const navigate = useNavigate();
  const [pin, setPin] = useState('');
  const [error, setError] = useState<string>();
  const [checking, setChecking] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!pin) return;
    setChecking(true);
    const ok = await unlock(pin);
    setChecking(false);
    if (ok) navigate(routes.home, { replace: true });
    else {
      setError(s.wrong);
      setPin('');
    }
  };

  return (
    <div className="page-container flex min-h-dvh max-w-md flex-col justify-center py-10">
      <div className="mb-8 flex justify-center">
        <Logo />
      </div>
      <GlassCard padding="lg">
        <form onSubmit={submit} className="space-y-5">
          <div className="flex items-center gap-3">
            <LockKeyhole className="h-6 w-6 text-accent" aria-hidden />
            <h1 className="text-2xl font-semibold">{s.heading}</h1>
          </div>
          <p className="text-muted">{s.text}</p>
          <PinField label={s.label} value={pin} onChange={(v) => { setPin(v); setError(undefined); }} error={error} autoFocus />
          <Button type="submit" fullWidth size="lg" loading={checking} disabled={pin.length < 4}>
            {s.unlock}
          </Button>
        </form>
      </GlassCard>
      <Button variant="ghost" className="mt-4 self-center" onClick={() => setForgotOpen(true)}>
        {s.forgot}
      </Button>

      <ConfirmDialog
        open={forgotOpen}
        title={s.forgotTitle}
        message={s.forgotText}
        confirmLabel={s.forgotConfirm}
        destructive
        onCancel={() => setForgotOpen(false)}
        onConfirm={() => {
          setForgotOpen(false);
          deleteAllData();
          navigate(routes.welcome, { replace: true });
        }}
      />
    </div>
  );
}
