import { NotebookPen } from 'lucide-react';
import { useId } from 'react';
import { useApp } from '../context/AppContext';
import strings from '../data/strings.json';

/** Brand mark. In discreet mode it becomes a neutral "Notes" mark. */
export function Logo({ compact = false }: { compact?: boolean }) {
  const { profile } = useApp();
  // Unique per instance: a gradient id shared with a hidden copy (e.g. the desktop sidebar) stops rendering
  const gradientId = useId();

  if (profile.discreet) {
    return (
      <span className="inline-flex items-center gap-2.5 font-heading text-lg font-semibold text-ink">
        <span className="grid h-9 w-9 place-items-center rounded-soft bg-surface-strong text-muted shadow-glass">
          <NotebookPen className="h-5 w-5" aria-hidden />
        </span>
        {!compact && strings.discreet.name}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 font-heading text-lg font-semibold text-ink">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <defs>
          <radialGradient id={gradientId} cx="38%" cy="32%" r="70%">
            <stop offset="0" stopColor="#F8F4F0" />
            <stop offset=".5" stopColor="#F3CBDD" />
            <stop offset="1" stopColor="#C8B6E2" />
          </radialGradient>
        </defs>
        <circle cx="20" cy="20" r="12" fill={`url(#${gradientId})`} />
        <ellipse cx="20" cy="20" rx="18" ry="5.5" fill="none" stroke="#A98CC3" strokeWidth="1.4" opacity=".75" transform="rotate(-18 20 20)" />
      </svg>
      {!compact && <span className="holo-text">{strings.app.name}</span>}
    </span>
  );
}
