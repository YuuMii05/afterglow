import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Info, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import { Modal } from '../components/Modal';
import { Orb } from '../components/Orb';
import strings from '../data/strings.json';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { routes } from '../navigation';
import { fill } from '../services/format';

const s = strings.welcome;

export default function Welcome() {
  const wide = useMediaQuery('(min-width: 640px)');
  const [howOpen, setHowOpen] = useState(false);

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <header className="page-container pt-4 sm:pt-6">
        {/* Right margin leaves room for the floating Get help button */}
        <nav className="glass flex items-center justify-between gap-4 rounded-card px-5 py-3 sm:mr-40">
          <Logo />
          <span className="hidden font-heading text-sm text-muted md:block">{strings.app.tagline}</span>
        </nav>
      </header>

      <div className="page-container flex flex-1 flex-col items-center justify-center gap-10 py-10 lg:flex-row lg:gap-16">
        {/* Orb floating over a holographic pedestal, after the reference visual */}
        <div className="relative flex flex-col items-center lg:order-2">
          <div className="holo-beam" aria-hidden />
          <div className="relative z-10">
            {/* One orb sized by breakpoint: a hidden second copy would still open a WebGL context */}
            <Orb size={wide ? 320 : 230} particles={8} />
          </div>
          <div className="holo-pedestal -mt-6 sm:-mt-8" aria-hidden />
        </div>

        <div className="max-w-xl text-center lg:order-1 lg:text-left">
          <h1 className="holo-text text-3xl font-semibold leading-tight sm:text-5xl">{s.heading}</h1>
          <p className="mt-5 text-lg text-muted">{s.text}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <Button to={routes.story} size="lg" icon={<ArrowRight className="h-5 w-5" aria-hidden />} className="flex-row-reverse">
              {s.begin}
            </Button>
            <Button variant="secondary" size="lg" onClick={() => setHowOpen(true)} icon={<Info className="h-5 w-5" aria-hidden />}>
              {s.how}
            </Button>
          </div>
          <div className="mt-3 flex flex-col items-center gap-1 lg:items-start">
            {/* Demo mode is built in Phase 5; shown disabled so it never looks like a working button */}
            <Button variant="ghost" disabled icon={<Sparkles className="h-5 w-5" aria-hidden />} aria-describedby="explore-soon">
              {s.explore}
            </Button>
            <span id="explore-soon" className="text-sm text-muted">
              {s.exploreSoon}
            </span>
          </div>

          {/* Present but quiet: part of the page, not a callout */}
          <p className="mt-8 text-sm text-muted/90">{s.disclaimer}</p>
        </div>
      </div>

      <HowItWorks open={howOpen} onClose={() => setHowOpen(false)} />
    </div>
  );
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
