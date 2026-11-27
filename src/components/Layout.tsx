import { AnimatePresence } from 'framer-motion';
import { Link, useLocation, useOutlet } from 'react-router-dom';
import strings from '../data/strings.json';
import { routes } from '../navigation';
import { BottomNav } from './BottomNav';
import { HelpButton } from './HelpButton';
import { Logo } from './Logo';
import { PageTransition } from './PageTransition';
import { Sidebar } from './Sidebar';

/** App shell: sidebar on desktop, compact header + bottom nav on mobile. */
export function Layout() {
  const location = useLocation();
  const outlet = useOutlet();

  return (
    <div className="flex min-h-dvh">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-soft focus:bg-surface-strong focus:px-4 focus:py-3">
        {strings.common.skipToContent}
      </a>
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="page-container flex items-center pt-4 lg:hidden">
          <Link to={routes.home} className="py-1">
            <Logo />
          </Link>
        </header>
        <main id="main" className="flex-1 pb-44 pt-6 lg:pb-16 lg:pt-10">
          <AnimatePresence mode="wait">
            <PageTransition key={location.pathname}>{outlet}</PageTransition>
          </AnimatePresence>
        </main>
      </div>
      <BottomNav />
      <HelpButton placement="aboveBottomNav" />
    </div>
  );
}

/** Shell for onboarding screens: no navigation, help still one tap away. */
export function BareLayout() {
  const location = useLocation();
  const outlet = useOutlet();
  return (
    <>
      <main id="main" className="min-h-dvh pt-14 sm:pt-0">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>{outlet}</PageTransition>
        </AnimatePresence>
      </main>
      <HelpButton placement="top" />
    </>
  );
}
