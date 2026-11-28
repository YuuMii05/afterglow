import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import strings from '../data/strings.json';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { locate, navGroups, routes } from '../navigation';
import { Logo } from './Logo';

/** Grouped navigation — the "levels" of the app, with the current page marked. */
function NavContent({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation();
  const here = locate(pathname);

  return (
    <nav aria-label={strings.nav.mainLabel} className="flex-1 space-y-5 overflow-y-auto pr-1">
      {navGroups.map((group) => {
        const activeGroup = here?.group.id === group.id;
        return (
          <div key={group.id}>
            <p className={`mb-1.5 px-3 font-heading text-xs font-medium uppercase tracking-[0.16em] ${activeGroup ? 'text-accent' : 'text-muted'}`}>{group.label}</p>
            <ul className="space-y-1">
              {group.items.map(({ to, label, icon: Icon }) => {
                const active = here?.item.to === to;
                return (
                  <li key={to}>
                    <NavLink
                      to={to}
                      end={to === routes.home}
                      onClick={onNavigate}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-[46px] items-center gap-3 rounded-soft px-3 font-heading text-[0.95rem] font-medium transition duration-200 ${
                        active ? 'bg-accent text-on-accent shadow-glow' : 'text-muted hover:bg-surface-strong/70 hover:text-ink'
                      }`}
                    >
                      <Icon className="h-5 w-5 flex-none" aria-hidden />
                      {label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

/** Persistent sidebar from tablet width up. */
export function Sidebar() {
  return (
    <aside className="glass sticky top-4 z-30 m-4 mr-0 hidden h-[calc(100dvh-2rem)] w-60 flex-none flex-col rounded-card p-4 md:flex lg:w-64 lg:p-5">
      <NavLink to={routes.home} className="mb-6 px-2 pt-1">
        <Logo />
      </NavLink>
      <NavContent />
    </aside>
  );
}

/** Slide-in version of the sidebar for phones. */
export function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Drawer open={open} onClose={onClose} label={strings.nav.mainLabel}>
      <NavContent onNavigate={onClose} />
    </Drawer>
  );
}

/** Left slide-in panel for phones, with the logo and a close button. */
export function Drawer({ open, onClose, label, children }: { open: boolean; onClose: () => void; label: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Close when the route changes, on Escape, and move focus into the drawer
  useEffect(() => onCloseRef.current(), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCloseRef.current();
    document.addEventListener('keydown', onKey);
    requestAnimationFrame(() => {
      const panel = panelRef.current;
      (panel?.querySelector<HTMLElement>('a[aria-current="page"]') ?? panel?.querySelector<HTMLElement>('nav a, nav button:not([disabled])'))?.focus();
    });
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <motion.div className="absolute inset-0 bg-plum/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className="absolute inset-y-0 left-0 flex w-[min(20rem,85vw)] flex-col rounded-r-card border-r border-line/60 bg-surface-strong p-4 shadow-lift"
            initial={{ x: reduced ? 0 : '-100%', opacity: reduced ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reduced ? 0 : '-100%', opacity: reduced ? 0 : 1 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-5 flex items-center justify-between px-2 pt-1">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label={strings.nav.closeMenu}
                className="grid h-11 w-11 place-items-center rounded-soft text-muted hover:bg-surface hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
