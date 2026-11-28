import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useOutlet } from 'react-router-dom';
import strings from '../data/strings.json';
import { routes } from '../navigation';
import { BottomNav } from './BottomNav';
import { Breadcrumbs } from './Breadcrumbs';
import { HelpButton } from './HelpButton';
import { Logo } from './Logo';
import { PageTransition } from './PageTransition';
import { MobileDrawer, Sidebar } from './Sidebar';

/** App shell: grouped sidebar from tablet up; on phones a header with a menu drawer + bottom nav. */
export function Layout() {
  const location = useLocation();
  const outlet = useOutlet();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-dvh">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-soft focus:bg-surface-strong focus:px-4 focus:py-3">
        {strings.common.skipToContent}
      </a>
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="page-container flex items-center gap-2 pt-4 md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            className="-ml-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-soft px-2 font-heading font-medium text-ink hover:bg-surface-strong/70"
          >
            <Menu className="h-6 w-6" aria-hidden />
            <span className="sr-only">{strings.nav.menu}</span>
          </button>
          <Link to={routes.home} className="py-1">
            <Logo />
          </Link>
        </header>
        <main id="main" className="flex-1 pb-44 pt-5 md:pb-16 md:pt-8 lg:pt-10">
          <Breadcrumbs />
          <PageTransition key={location.pathname}>{outlet}</PageTransition>
        </main>
      </div>
      <BottomNav />
      <HelpButton placement="aboveBottomNav" />
      <MobileDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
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
        <PageTransition key={location.pathname}>{outlet}</PageTransition>
      </main>
      <HelpButton placement="top" />
    </>
  );
}
