import { forwardRef, useId } from 'react';

interface PinFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoFocus?: boolean;
}

/** Numeric, masked 4–6 digit field. */
export const PinField = forwardRef<HTMLInputElement, PinFieldProps>(function PinField({ label, value, onChange, error, autoFocus }, ref) {
  const id = useId();
  const errId = `${id}-err`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-heading font-medium text-ink">
        {label}
      </label>
      <input
        ref={ref}
        id={id}
        type="password"
        inputMode="numeric"
        autoComplete="off"
        pattern="[0-9]*"
        maxLength={6}
        autoFocus={autoFocus}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, 6))}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        className="min-h-[52px] w-full rounded-soft border border-line/70 bg-surface-strong px-4 text-center font-heading text-2xl tracking-[0.5em] text-ink shadow-glass outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/40"
      />
      {error && (
        <p id={errId} className="mt-2 text-sm font-semibold text-error">
          {error}
        </p>
      )}
    </div>
  );
});
