import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Info, Menu, Sparkles } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import { Modal } from '../components/Modal';
import { Orb } from '../components/Orb';
import { Drawer } from '../components/Sidebar';
import strings from '../data/strings.json';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useViewportHeight } from '../hooks/useViewportHeight';
import { routes } from '../navigation';
import { fill } from '../services/format';

const s = strings.welcome;

export default function Welcome() {
  const wide = useMediaQuery('(min-width: 768px)');
  const vh = useViewportHeight();
  const [howOpen, setHowOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(800);

  // The globe sizes itself from the space beside the menu
  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setStageWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Room is kept above and below for the headline (and, on phones, the top bar and Begin button),
  // so the globe itself sits at the exact centre of its area.
  const reserve = wide ? 150 : 190;
  const orbSize = Math.round(clamp(Math.min((vh - 2 * reserve) / 1.18, stageWidth - 48), 180, 460));

  const openHow = () => {
    setMenuOpen(false);
    setHowOpen(true);
  };

  return (
    <div className="relative -mt-14 flex min-h-dvh sm:mt-0">
      {/* Left menu, tablet and up */}
      <aside className="glass sticky top-4 z-30 m-4 mr-0 hidden h-[calc(100dvh-2rem)] w-72 flex-none flex-col rounded-card p-5 md:flex">
        <WelcomeMenu onHow={openHow} />
      </aside>

      {/* Phones: a small top bar with a menu button */}
      {!wide && (
        <header className="absolute inset-x-0 top-0 z-30 flex items-center gap-2 px-4 pt-[max(1rem,env(safe-area-inset-top))]">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            className="-ml-2 inline-flex min-h-[44px] items-center rounded-soft px-2 text-ink hover:bg-surface-strong/70"
          >
            <Menu className="h-6 w-6" aria-hidden />
            <span className="sr-only">{strings.nav.menu}</span>
          </button>
          <Logo />
        </header>
      )}

      {/* Centre stage: the globe alone, with the headline beneath it */}
      <div ref={stageRef} className="relative flex min-h-dvh min-w-0 flex-1 items-center justify-center overflow-hidden px-6">
        {/* Box exactly as wide as the globe: the beam and pedestal size themselves from it.
            The pedestal adds ~0.09 × size below; the same is added above so the globe is the centre. */}
        <div className="relative flex flex-col items-center" style={{ width: orbSize, paddingTop: orbSize * PEDESTAL_EXTRA }}>
          <div className="holo-beam" aria-hidden />
          <div className="relative z-10">
            <Orb size={orbSize} particles={8} />
          </div>
          <div className="holo-pedestal flex-none" style={{ marginTop: -orbSize * 0.16, marginBottom: -orbSize * 0.12 }} aria-hidden />

          <div
            className="absolute left-1/2 top-full flex -translate-x-1/2 flex-col items-center gap-5 pt-6 text-center"
            style={{ width: Math.min(576, stageWidth - 48) }}
          >
            <h1 className="holo-text text-2xl font-semibold leading-snug sm:text-3xl">{s.heading}</h1>
            {!wide && (
              <Button to={routes.story} size="lg" icon={<ArrowRight className="h-5 w-5" aria-hidden />} className="flex-row-reverse">
                {s.begin}
              </Button>
            )}
          </div>
        </div>
      </div>

      {!wide && (
        <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} label={s.menuLabel}>
          <WelcomeMenu onHow={openHow} showLogo={false} />
        </Drawer>
      )}

      <HowItWorks open={howOpen} onClose={() => setHowOpen(false)} />
    </div>
  );
}

const itemClass =
  'flex min-h-[46px] w-full items-center gap-3 rounded-soft px-3 text-left font-heading text-[0.95rem] font-medium transition duration-200';

/** Everything that used to crowd the page, gathered into the left menu. */
function WelcomeMenu({ onHow, showLogo = true }: { onHow: () => void; showLogo?: boolean }) {
  return (
    <>
      {showLogo && (
        <div className="mb-5 px-2 pt-1">
          <Logo />
        </div>
      )}
      <p className="mb-6 px-2 text-sm leading-relaxed text-muted">{s.text}</p>
      <nav aria-label={s.menuLabel} className="flex-1">
        <ul className="space-y-1">
          <li>
            <Link to={routes.story} className={`${itemClass} bg-accent text-on-accent shadow-glow hover:brightness-110`}>
              <ArrowRight className="h-5 w-5 flex-none" aria-hidden />
              {s.begin}
            </Link>
          </li>
          <li>
            <button type="button" onClick={onHow} className={`${itemClass} text-muted hover:bg-surface-strong/70 hover:text-ink`}>
              <Info className="h-5 w-5 flex-none" aria-hidden />
              {s.how}
            </button>
          </li>
          <li>
            {/* Demo mode is built in Phase 5; shown disabled so it never looks like a working button */}
            <button type="button" disabled aria-describedby="explore-soon" className={`${itemClass} cursor-not-allowed text-muted/60`}>
              <Sparkles className="h-5 w-5 flex-none" aria-hidden />
              {s.explore}
              <span id="explore-soon" className="ml-auto rounded-full bg-surface-strong px-2 py-0.5 text-xs font-semibold text-muted">
                {s.exploreSoon}
              </span>
            </button>
          </li>
        </ul>
      </nav>
      <p className="mt-6 px-2 text-xs leading-relaxed text-muted/90">{s.disclaimer}</p>
    </>
  );
}

/** Net height the pedestal adds under the globe, as a fraction of the globe size. */
const PEDESTAL_EXTRA = 0.088;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function HowItWorks({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  const slides = s.slides;
  const last = step === slides.length - 1;

  const close = () => {
    onClose();
    setStep(0);
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title={s.slidesTitle}
      footer={
        <>
          {step > 0 && (
            <Button variant="secondary" onClick={() => setStep(step - 1)}>
              {s.previous}
            </Button>
          )}
          <Button onClick={() => (last ? close() : setStep(step + 1))}>{last ? s.done : s.next}</Button>
        </>
      }
    >
      <p className="mb-4 font-heading text-sm font-medium text-accent">{fill(s.slideOf, { n: step + 1, total: slides.length })}</p>
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: reduced ? 0 : 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: reduced ? 0 : -16 }}
          transition={{ duration: 0.25 }}
          aria-live="polite"
        >
          <h3 className="text-lg font-semibold">{slides[step].title}</h3>
          <p className="mt-2">{slides[step].text}</p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-6 flex justify-center gap-2" aria-hidden>
        {slides.map((_, i) => (
          <span key={i} className={`h-2 rounded-full transition-all duration-300 ${i === step ? 'w-6 bg-accent' : 'w-2 bg-muted/30'}`} />
        ))}
      </div>
    </Modal>
  );
}
