import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatShort } from '../services/dates';
import type { MoodEntry } from '../services/records';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MOOD_LEVELS } from './MoodSelector';

/** Small mood chart for Home, drawn from real stored moods only. */
export function MoodSparkline({ moods }: { moods: MoodEntry[] }) {
  const reduced = useReducedMotion();
  const data = moods.map((m) => ({ date: formatShort(m.date), level: m.level }));
  const summary = moods.map((m) => `${formatShort(m.date)}: ${MOOD_LEVELS[m.level - 1].label}`).join(', ');

  return (
    <figure className="h-36 w-full" aria-label={summary}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <defs>
            <linearGradient id="mood-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#C8B6E2" stopOpacity={0.6} />
              <stop offset="1" stopColor="#F3CBDD" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <XAxis dataKey="date" hide />
          <YAxis domain={[1, 5]} hide />
          <Tooltip
            formatter={(v: number) => [MOOD_LEVELS[v - 1]?.label ?? v, 'Mood']}
            contentStyle={{ borderRadius: 16, border: 'none', background: 'rgb(var(--c-surface-strong))', color: 'rgb(var(--c-ink))' }}
          />
          <Area
            type="monotone"
            dataKey="level"
            stroke="#A98CC3"
            strokeWidth={2.5}
            fill="url(#mood-fill)"
            dot={{ r: 3.5, fill: '#624A72', strokeWidth: 0 }}
            isAnimationActive={!reduced}
          />
        </AreaChart>
      </ResponsiveContainer>
    </figure>
  );
}
