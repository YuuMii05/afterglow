import strings from '../data/strings.json';
import { fill } from '../services/format';

/** Onboarding progress: "Step 1 of 2 · Your story". */
export function Stepper({ current }: { current: number }) {
  const steps = strings.nav.steps;
  return (
    <nav aria-label={fill(strings.nav.step, { n: current, total: steps.length })} className="mb-6">
      <ol className="flex items-center gap-3">
        {steps.map((label, i) => {
          const n = i + 1;
          const state = n < current ? 'done' : n === current ? 'current' : 'todo';
          return (
            <li key={label} className="flex items-center gap-3" aria-current={state === 'current' ? 'step' : undefined}>
              <span
                className={`grid h-8 w-8 place-items-center rounded-full font-heading text-sm font-semibold ${
                  state === 'todo' ? 'bg-surface-strong/70 text-muted' : 'bg-accent text-on-accent shadow-glow'
                }`}
              >
                {n}
              </span>
              <span className={`font-heading text-sm font-medium ${state === 'current' ? 'text-ink' : 'text-muted'}`}>{label}</span>
              {n < steps.length && <span aria-hidden className="h-px w-6 bg-muted/40 sm:w-10" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
