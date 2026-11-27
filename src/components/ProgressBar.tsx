import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number; // 0–1
  label: string;
}

export function ProgressBar({ value, label }: ProgressBarProps) {
  const pct = Math.round(Math.min(Math.max(value, 0), 1) * 100);
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="h-2.5 w-full overflow-hidden rounded-full bg-surface-strong/70">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-atmo-lavender via-atmo-pink to-coral"
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
