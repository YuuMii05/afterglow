import { Check } from 'lucide-react';
import { useId } from 'react';
import moodData from '../data/mood.json';
import type { MoodEntry } from '../services/records';

export type MoodLevel = MoodEntry['level'];

export const MOOD_LEVELS = moodData.levels as { level: MoodLevel; label: string; color: string; mouth: number }[];

/** A soft, subtle face. `mouth` runs from -1 (downturned) to 1 (gentle smile). */
export function MoodFace({ mouth, className = '' }: { mouth: number; className?: string }) {
  const y = 31;
  const curve = y + mouth * 6;
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <circle cx="18" cy="21" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="30" cy="21" r="1.6" fill="currentColor" stroke="none" />
      <path d={`M16 ${y} Q24 ${curve} 32 ${y}`} />
    </svg>
  );
}

interface MoodSelectorProps {
  value: MoodLevel | null;
  onChange: (level: MoodLevel) => void;
  label: string;
}

export function MoodSelector({ value, onChange, label }: MoodSelectorProps) {
  const labelId = useId();
  return (
    <div role="radiogroup" aria-labelledby={labelId} className="grid grid-cols-5 gap-2 sm:gap-3">
      <span id={labelId} className="sr-only">
        {label}
      </span>
      {MOOD_LEVELS.map((m) => {
        const selected = value === m.level;
        return (
          <button
            key={m.level}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(m.level)}
            className={`group relative flex min-h-[96px] flex-col items-center justify-center gap-1.5 rounded-soft border-2 px-1 py-3 transition duration-200 ease-gentle hover:-translate-y-0.5 ${
              selected ? 'border-accent bg-surface-strong shadow-glow' : 'border-transparent bg-surface-strong/50 hover:bg-surface-strong/80'
            }`}
          >
            <span className="grid h-12 w-12 place-items-center rounded-full text-plum-deep transition" style={{ background: m.color }}>
              <MoodFace mouth={m.mouth} className="h-9 w-9" />
            </span>
            <span className="text-center text-[0.8rem] font-semibold leading-tight text-ink sm:text-sm">{m.label}</span>
            {selected && (
              <span className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-accent text-on-accent">
                <Check className="h-3.5 w-3.5" aria-hidden />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
