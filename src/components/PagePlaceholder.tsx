import { Construction } from 'lucide-react';
import { GlassCard } from './GlassCard';

/** Build-time scaffold for routes whose screens arrive in a later phase. Removed by Phase 5. */
export function PagePlaceholder({ title, phase }: { title: string; phase: number }) {
  return (
    <div className="page-container">
      <h1 className="mb-6 text-3xl font-semibold sm:text-4xl">{title}</h1>
      <GlassCard className="flex items-center gap-4">
        <Construction className="h-6 w-6 flex-none text-accent" aria-hidden />
        <p className="text-muted">Development scaffold — this screen is built in Phase {phase}.</p>
      </GlassCard>
    </div>
  );
}
