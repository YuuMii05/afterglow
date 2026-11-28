import { useId, type ReactNode } from 'react';

interface ToggleProps {
  label: string;
  description?: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Toggle({ label, description, checked, onChange }: ToggleProps) {
  const id = useId();
  const descId = useId();
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <label htmlFor={id} className="font-heading font-medium text-ink">
          {label}
        </label>
        {description && (
          <p id={descId} className="mt-1 text-sm text-muted">
            {description}
          </p>
        )}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={description ? descId : undefined}
        onClick={() => onChange(!checked)}
        // The visible track is 32px tall; the ::before layer grows the tap area to 48px
        className={`relative mt-0.5 inline-flex h-8 w-14 flex-none items-center rounded-full border border-line/60 transition duration-300 before:absolute before:-inset-2 before:content-[''] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-accent ${
          checked ? 'bg-accent' : 'bg-surface-strong'
        }`}
      >
        <span
          className={`inline-block h-6 w-6 rounded-full shadow-glass transition-transform duration-300 ease-gentle ${
            checked ? 'translate-x-7 bg-on-accent' : 'translate-x-1 bg-muted/60'
          }`}
        />
      </button>
    </div>
  );
}
