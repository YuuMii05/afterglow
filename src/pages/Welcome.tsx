import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Info, Sparkles } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import { Modal } from '../components/Modal';
import { Orb } from '../components/Orb';
import strings from '../data/strings.json';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useViewportHeight } from '../hooks/useViewportHeight';
import { routes } from '../navigation';
import { fill } from '../services/format';

const s = strings.welcome;

export default function Welcome() {
  const wide = useMediaQuery('(min-width: 640px)');
  const vh = useViewportHeight();
  const [howOpen, setHowOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [textNeed, setTextNeed] = useState(220);

  // Measure the real height of the text above and below the globe (it changes with
  // screen width and wrapping), so the globe can fill exactly what is left.
  useLayoutEffect(() => {
    const measure = () => {
      const top = (headerRef.current?.offsetHeight ?? 0) + (headingRef.current?.offsetHeight ?? 0) + 24;
      const bottom = bottomRef.current?.offsetHeight ?? 0;
      setTextNeed(Math.max(top, bottom));
    };
    measure();
    const ro = new ResizeObserver(measure);
    [headerRef, headingRef, bottomRef].forEach((r) => r.current && ro.observe(r.current));
    return () => ro.disconnect();
  }, []);

  // Wide screens: equal rows above and below pin the globe to the exact centre of the page.
  // The pedestal adds ~0.09 × size below the globe; the same space is added above so the
  // globe itself (not globe + pedestal) is the centre. Total ≈ 1.18 × size, plus 24px padding.
  // Phones: not enough height for that, so the page flows and the globe sits near the middle.
  const orbSize = Math.round(wide ? clamp((vh - 2 * textNeed - 24) / 1.18, 180, 440) : clamp((vh - 56) * 0.3, 200, 260));

  return (
    <div className={`relative overflow-hidden ${wide ? 'grid min-h-dvh grid-rows-[1fr_auto_1fr]' : 'flex flex-col'}`}>
      {/* Top: navigation and heading, sitting just above the globe */}
      <div className="flex flex-col">
        <header ref={headerRef} className="page-container w-full pt-4 sm:pt-6">
          {/* Right margin leaves room for the floating Get help button; centred on wide screens */}
          <nav className="glass flex items-center justify-between gap-4 rounded-card px-5 py-3 sm:mr-40 lg:mx-auto lg:max-w-2xl">
            <Logo />
            <span className="hidden font-heading text-sm text-muted md:block">{strings.app.tagline}</span>
          </nav>
        </header>
        <div className="page-container flex flex-1 items-end justify-center pt-6">
          <h1 ref={headingRef} className="holo-text max-w-4xl text-center text-3xl font-semibold leading-tight sm:text-4xl">
            {s.heading}
          </h1>
        </div>
      </div>

      {/* Middle: the globe, at the centre of the page */}
      <div className="flex justify-center py-3">
        {/* Box exactly as wide as the globe: the beam and pedestal size themselves from it */}
        <div className="relative flex flex-col items-center" style={{ width: orbSize, paddingTop: wide ? orbSize * PEDESTAL_EXTRA : 0 }}>
          <div className="holo-beam" aria-hidden />
          <div className="relative z-10">
            <Orb size={orbSize} particles={8} />
          </div>
          <div className="holo-pedestal flex-none" style={{ marginTop: -orbSize * 0.16, marginBottom: -orbSize * 0.12 }} aria-hidden />
        </div>
      </div>

      {/* Bottom: words and actions */}
      <div className="page-container">
        <div ref={bottomRef} className="flex flex-col items-center text-center">
          <p className="relative z-10 max-w-xl text-lg text-muted">{s.text}</p>
          <div className="mt-5 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
            <Button to={routes.story} size="lg" icon={<ArrowRight className="h-5 w-5" aria-hidden />} className="w-full flex-row-reverse sm:w-auto">
              {s.begin}
            </Button>
            <Button variant="secondary" size="lg" onClick={() => setHowOpen(true)} icon={<Info className="h-5 w-5" aria-hidden />} className="w-full sm:w-auto">
              {s.how}
            </Button>
            {/* Demo mode is built in Phase 5; shown disabled so it never looks like a working button */}
            <Button variant="ghost" size="lg" disabled icon={<Sparkles className="h-5 w-5" aria-hidden />} aria-describedby="explore-soon">
              {s.explore}
              <span id="explore-soon" className="rounded-full bg-surface-strong px-2 py-0.5 text-xs font-semibold">
                {s.exploreSoon}
              </span>
            </Button>
          </div>
          {/* Present but quiet: part of the page, not a callout */}
          <p className="pb-5 pt-5 text-sm text-muted/90">{s.disclaimer}</p>
        </div>
      </div>

      <HowItWorks open={howOpen} onClose={() => setHowOpen(false)} />
    </div>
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
