import { LifeBuoy } from 'lucide-react';
import { Link } from 'react-router-dom';
import strings from '../data/strings.json';
import { routes } from '../navigation';

/** Floating "Get help" — on every screen except Safety. */
export function HelpButton({ aboveBottomNav = false }: { aboveBottomNav?: boolean }) {
  return (
    <Link
      to={routes.help}
      className={`fixed right-4 z-40 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-accent px-5 font-heading font-medium text-on-accent shadow-glow transition duration-200 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] sm:right-6 ${
        aboveBottomNav ? 'bottom-[calc(5.5rem+env(safe-area-inset-bottom))] lg:bottom-6' : 'bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-6'
      }`}
    >
      <LifeBuoy className="h-5 w-5" aria-hidden />
      {strings.nav.help}
    </Link>
  );
}
