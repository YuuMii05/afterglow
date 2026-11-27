import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'md' | 'lg';

const base =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-soft font-heading font-medium ' +
  'transition duration-200 ease-gentle select-none ' +
  'active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ' +
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-accent';

const variants: Record<ButtonVariant, string> = {
  primary: 'holo-sweep bg-accent text-on-accent shadow-glow hover:brightness-110 hover:-translate-y-px',
  secondary: 'glass text-ink hover:bg-surface-strong/90 hover:-translate-y-px',
  ghost: 'text-ink hover:bg-surface/60',
  danger: 'bg-[#9E3A4E] text-white shadow-glass hover:brightness-110',
};

const sizes: Record<Size, string> = {
  md: 'px-5 text-base',
  lg: 'px-7 min-h-[56px] text-lg',
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: Size;
  icon?: ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  children?: ReactNode;
}

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    /** Internal route — renders a router Link */
    to?: string;
    /** External or tel:/sms: link — renders an anchor */
    href?: string;
    external?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', icon, loading, fullWidth, className = '', children, to, href, external, type, disabled, ...rest },
  ref,
) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`;
  const content = (
    <>
      {loading ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : icon}
      {children}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls} onClick={rest.onClick as never}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} type={type ?? 'button'} className={cls} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {content}
    </button>
  );
});
