import { Sparkles, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { GlassCard } from '../components/GlassCard';
import { Modal } from '../components/Modal';
import { Orb, type OrbState } from '../components/Orb';
import { useToast } from '../components/Toast';
import { routes } from '../navigation';

const ORB_STATES: OrbState[] = ['calm', 'progress', 'low', 'elevated', 'high'];

// Phase 1 scaffold: a living preview of the foundation components.
// Replaced by the real Home dashboard in Phase 2.
export default function Home() {
  const toast = useToast();
  const [modal, setModal] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [orbState, setOrbState] = useState<OrbState>('calm');

  return (
    <div className="page-container space-y-6">
      <header>
        <p className="font-heading text-sm font-medium uppercase tracking-[0.18em] text-accent">Development scaffold · Phase 1</p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Foundation preview</h1>
        <p className="mt-2 max-w-2xl text-muted">
          The real Home dashboard is built in Phase 2. Switch journey and night mode in{' '}
          <Link to={routes.settings} className="font-semibold text-accent underline underline-offset-4">Settings</Link>.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
        <GlassCard padding="lg" className="flex flex-col items-center gap-8">
          <div className="py-10">
            <Orb size={200} state={orbState} progress={0.7} />
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {ORB_STATES.map((s) => (
              <Button key={s} variant={s === orbState ? 'primary' : 'secondary'} onClick={() => setOrbState(s)}>
                {s}
              </Button>
            ))}
          </div>
        </GlassCard>

        <GlassCard padding="lg" className="space-y-5">
          <h2 className="text-xl font-semibold">Buttons, dialogs, toasts</h2>
          <div className="flex flex-wrap gap-3">
            <Button icon={<Sparkles className="h-5 w-5" aria-hidden />} onClick={() => toast('Saved gently.')}>
              Show a toast
            </Button>
            <Button variant="secondary" onClick={() => setModal(true)}>
              Open modal
            </Button>
            <Button variant="ghost" onClick={() => setConfirm(true)}>
              Confirm dialog
            </Button>
            <Button variant="danger" icon={<Trash2 className="h-5 w-5" aria-hidden />} onClick={() => setConfirm(true)}>
              Danger
            </Button>
            <Button loading>Loading</Button>
            <Button disabled variant="secondary">
              Disabled
            </Button>
          </div>
          <GlassCard as="article" interactive>
            <h3 className="font-semibold">Interactive glass card</h3>
            <p className="mt-1 text-muted">Hover to see the gentle lift.</p>
          </GlassCard>
        </GlassCard>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="A gentle modal" footer={<Button onClick={() => setModal(false)}>Close</Button>}>
        <p>Escape closes it, focus stays inside while it is open, and it returns to the button afterwards.</p>
      </Modal>
      <ConfirmDialog
        open={confirm}
        title="Are you sure?"
        message="This is how destructive actions will always be confirmed."
        destructive
        confirmLabel="Yes, continue"
        onConfirm={() => {
          setConfirm(false);
          toast('Confirmed.', 'info');
        }}
        onCancel={() => setConfirm(false)}
      />
    </div>
  );
}
