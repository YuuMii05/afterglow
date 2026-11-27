import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Eye, HeartHandshake, Info, KeyRound, MessageCircleHeart, ShieldCheck, Smartphone, Sparkles, Trash2, UserX } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';
import { BotanicalArt, SunriseArt } from '../components/Illustrations';
import { Logo } from '../components/Logo';
import { Modal } from '../components/Modal';
import { SectionIndex } from '../components/SectionIndex';
import { SourcesModal } from '../components/SourcesModal';
import { Orb } from '../components/Orb';
import strings from '../data/strings.json';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { routes } from '../navigation';
import { fill } from '../services/format';

const s = strings.welcome;
const l = s.landing;

const LS = strings.nav.landingSections;
const SECTIONS = (['top', 'why', 'how', 'journeys', 'privacy', 'limits', 'begin'] as const).map((id) => ({ id, label: LS[id] }));

const PILLAR_ICONS = [Eye, MessageCircleHeart, HeartHandshake];
const PRIVACY_ICONS = [UserX, Smartphone, KeyRound, Trash2];

export default function Welcome() {
  const [howOpen, setHowOpen] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);

  const ctas = (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Button to={routes.story} size="lg" icon={<ArrowRight className="h-5 w-5" aria-hidden />} className="flex-row-reverse">
        {s.begin}
      </Button>
      <Button variant="secondary" size="lg" onClick={() => setHowOpen(true)} icon={<Info className="h-5 w-5" aria-hidden />}>
        {s.how}
      </Button>
    </div>
  );

  return (
    <div className="relative overflow-x-hidden">
      <SectionIndex sections={SECTIONS} />
      {/* ---------- Hero: the globe at the centre, words beneath ---------- */}
      <section id="top" className="relative flex min-h-[calc(100svh-3.5rem)] flex-col sm:min-h-svh">
        <header className="page-container pt-4 sm:pt-6">
          {/* Right margin leaves room for the floating Get help button */}
          <nav className="glass flex items-center justify-between gap-4 rounded-card px-5 py-3 sm:mr-40 lg:mx-auto lg:max-w-3xl">
            <Logo />
            <span className="hidden font-heading text-sm text-muted md:block">{strings.app.tagline}</span>
          </nav>
        </header>

        <div className="page-container flex flex-1 flex-col items-center justify-center py-8 text-center">
          {/* Orb floating over a holographic pedestal, after the reference visual */}
          <div className="relative flex flex-col items-center">
            <div className="holo-beam" aria-hidden />
            <div className="relative z-10">
              <Orb size={260} particles={8} className="sm:hidden" />
              <Orb size={380} particles={10} className="hidden sm:block lg:hidden" />
              <Orb size={440} particles={12} className="hidden lg:block" />
            </div>
            <div className="holo-pedestal -mt-8 sm:-mt-12 lg:-mt-14" aria-hidden />
          </div>

          <div className="relative z-10 mt-6 max-w-2xl sm:mt-8">
            <h1 className="holo-text text-3xl font-semibold leading-tight sm:text-5xl">{s.heading}</h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{s.text}</p>
            <div className="mt-8 flex justify-center">{ctas}</div>
            <div className="mt-3 flex flex-col items-center gap-1">
              {/* Demo mode is built in Phase 5; shown disabled so it never looks like a working button */}
              <Button variant="ghost" disabled icon={<Sparkles className="h-5 w-5" aria-hidden />} aria-describedby="explore-soon">
                {s.explore}
              </Button>
              <span id="explore-soon" className="text-sm text-muted">
                {s.exploreSoon}
              </span>
            </div>
            <p className="mt-6 text-sm text-muted/90">{s.disclaimer}</p>
          </div>
        </div>

        <a href="#why" className="mx-auto mb-6 flex flex-col items-center gap-1 rounded-soft px-4 py-2 text-sm font-semibold text-muted transition hover:text-ink">
          {s.scrollCue}
          <ChevronDown className="h-5 w-5 motion-safe:animate-[orb-float_3s_ease-in-out_infinite]" aria-hidden />
        </a>
      </section>

      <div className="xl:pl-60">
        {/* ---------- Why ---------- */}
        <Section id="why" eyebrow={l.whyEyebrow} heading={l.whyHeading} text={l.whyText}>
          <div className="grid gap-5 md:grid-cols-2">
            <StoryPanel label={l.birthLabel} said={l.birthSaid} feels={l.birthFeels} art={<SunriseArt className="h-20 w-auto" />} tint="from-tint-blush to-pearl/90" />
            <StoryPanel label={l.lossLabel} said={l.lossSaid} feels={l.lossFeels} art={<BotanicalArt className="h-20 w-auto" />} tint="from-tint-lavender to-pearl/90" />
          </div>
        </Section>
  
        {/* ---------- Notice. Name. Connect. ---------- */}
        <Section id="how" eyebrow={l.howEyebrow} heading={l.howHeading} text={l.howText}>
          <ol className="grid gap-5 md:grid-cols-3">
            {l.pillars.map((p, i) => {
              const Icon = PILLAR_ICONS[i];
              return (
                <Reveal key={p.title} as="li" delay={i * 0.08}>
                  <GlassCard className="h-full">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-accent/15 text-accent">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-xl font-semibold">
                      <span className="mr-2 text-accent">{i + 1}.</span>
                      {p.title}
                    </h3>
                    <p className="mt-2 text-muted">{p.text}</p>
                  </GlassCard>
                </Reveal>
              );
            })}
          </ol>
        </Section>
  
        {/* ---------- Two journeys ---------- */}
        <Section id="journeys" eyebrow={l.journeysEyebrow} heading={l.journeysHeading}>
          <div className="grid gap-5 md:grid-cols-2">
            <JourneyPanel title={l.birthJourneyTitle} points={l.birthJourneyPoints} art={<SunriseArt className="h-16 w-auto" />} tint="from-tint-blush to-pearl/90" />
            <JourneyPanel title={l.lossJourneyTitle} points={l.lossJourneyPoints} art={<BotanicalArt className="h-16 w-auto" />} tint="from-tint-lavender to-pearl/90" />
          </div>
        </Section>
  
        {/* ---------- Privacy ---------- */}
        <Section id="privacy" eyebrow={l.privacyEyebrow} heading={l.privacyHeading}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {l.privacyPoints.map((p, i) => {
              const Icon = PRIVACY_ICONS[i];
              return (
                <Reveal key={p.title} as="li" delay={i * 0.06}>
                  <GlassCard className="h-full">
                    <Icon className="h-6 w-6 text-accent" aria-hidden />
                    <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                    <p className="mt-1 text-muted">{p.text}</p>
                  </GlassCard>
                </Reveal>
              );
            })}
          </ul>
        </Section>
  
        {/* ---------- Limits ---------- */}
        <Section id="limits" eyebrow={l.notEyebrow} heading={l.notHeading}>
          <Reveal>
            <GlassCard padding="lg">
              <ul className="space-y-3">
                {l.notPoints.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-lg">
                    <ShieldCheck className="mt-1 h-5 w-5 flex-none text-accent" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line/50 pt-4 font-semibold">{l.emergency}</p>
            </GlassCard>
          </Reveal>
        </Section>
  
        {/* ---------- Closing call to action ---------- */}
        <section id="begin" className="page-container py-16 sm:py-24">
          <Reveal>
            <GlassCard padding="lg" className="flex flex-col items-center gap-6 text-center">
              <Orb size={110} particles={4} />
              <h2 className="holo-text text-3xl font-semibold sm:text-4xl">{l.ctaHeading}</h2>
              <p className="max-w-lg text-lg text-muted">{l.ctaText}</p>
              {ctas}
            </GlassCard>
          </Reveal>
        </section>
  
        <footer className="page-container flex flex-col items-center gap-3 pb-10 text-center text-sm text-muted">
          <Logo />
          <p>{strings.app.tagline}</p>
          <button type="button" onClick={() => setSourcesOpen(true)} className="min-h-[44px] rounded-soft px-3 font-semibold underline underline-offset-4 hover:text-ink">
            {l.footerSources}
          </button>
          <p className="text-muted/90">{s.disclaimer}</p>
        </footer>
      </div>

      <HowItWorks open={howOpen} onClose={() => setHowOpen(false)} />
      <SourcesModal open={sourcesOpen} onClose={() => setSourcesOpen(false)} />
    </div>
  );
}

/** Fades content up as it scrolls into view (once). Plain render with reduced motion. */
function Reveal({ children, delay = 0, as = 'div' }: { children: ReactNode; delay?: number; as?: 'div' | 'li' }) {
  const reduced = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  if (reduced) return <Comp>{children}</Comp>;
  return (
    <Comp
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}

function Section({ id, eyebrow, heading, text, children }: { id: string; eyebrow: string; heading: string; text?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="page-container scroll-mt-6 py-14 sm:py-20">
      <Reveal>
        <p className="font-heading text-sm font-medium uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
        <h2 id={`${id}-heading`} className="mt-3 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">
          {heading}
        </h2>
        {text && <p className="mt-4 max-w-2xl text-lg text-muted">{text}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}

// These panels keep their light tint in night mode, so text uses fixed plum colours
function StoryPanel({ label, said, feels, art, tint }: { label: string; said: string[]; feels: string; art: ReactNode; tint: string }) {
  return (
    <Reveal>
      <article className={`h-full rounded-card border border-white/70 bg-gradient-to-br ${tint} p-6 shadow-glass sm:p-8`}>
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-heading text-xl font-semibold text-plum-deep">{label}</h3>
          {art}
        </div>
        <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#5A4867]">{l.saidLabel}</p>
        <ul className="mt-2 space-y-1">
          {said.map((q) => (
            <li key={q} className="font-heading text-lg italic text-plum-deep">
              {q}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#5A4867]">{l.feelsLabel}</p>
        <p className="mt-1 text-[#5A4867]">{feels}</p>
      </article>
    </Reveal>
  );
}

function JourneyPanel({ title, points, art, tint }: { title: string; points: string[]; art: ReactNode; tint: string }) {
  return (
    <Reveal>
      <article className={`h-full rounded-card border border-white/70 bg-gradient-to-br ${tint} p-6 shadow-glass sm:p-8`}>
        {art}
        <h3 className="mt-4 font-heading text-xl font-semibold text-plum-deep">{title}</h3>
        <ul className="mt-3 space-y-2">
          {points.map((p) => (
            <li key={p} className="flex gap-3 text-[#5A4867]">
              <span aria-hidden className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-lilac" />
              {p}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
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
          transition={{ duration: 0.2 }}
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
