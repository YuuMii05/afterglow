import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Info, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { GlassCard } from '../components/GlassCard';
import { Orb } from '../components/Orb';
import { ProgressBar } from '../components/ProgressBar';
import { useToast } from '../components/Toast';
import epds from '../data/epds.json';
import strings from '../data/strings.json';
import { useJourney } from '../hooks/useJourney';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { routes } from '../navigation';
import { fill } from '../services/format';
import { clearDraft, getDraft, saveCheckin, saveDraft } from '../services/records';
import { EPDS_ITEMS, isPlaceholder, scoreEPDS } from '../services/scoring';

const s = strings.checkin;
const TOTAL = EPDS_ITEMS.length;
const LETTERS = ['A', 'B', 'C', 'D'];
const HAS_PLACEHOLDERS = EPDS_ITEMS.some((i) => isPlaceholder(i.text) || i.options.some(isPlaceholder));

type Phase = 'gate' | 'intro' | 'question';

export default function CheckIn() {
  const journey = useJourney();
  const navigate = useNavigate();
  const toast = useToast();
  const [draft] = useState(getDraft);
  const [phase, setPhase] = useState<Phase>(journey === 'loss' ? 'gate' : 'intro');
  const [answers, setAnswers] = useState<(number | null)[]>(() => draft?.answers ?? Array(TOTAL).fill(null));
  const [index, setIndex] = useState(draft?.index ?? 0);

  // Answers are kept as a draft as soon as one is given, so nothing is lost if she leaves
  useEffect(() => {
    if (phase === 'question' && answers.some((a) => a !== null)) saveDraft({ answers, index });
  }, [answers, index, phase]);

  const startFresh = () => {
    clearDraft();
    setAnswers(Array(TOTAL).fill(null));
    setIndex(0);
    setPhase('question');
  };

  const finish = () => {
    const result = scoreEPDS(answers as number[]);
    const record = saveCheckin({ answers: answers as number[], ...result });
    clearDraft();
    // Item 10 is checked on its own: the Safety screen always comes first
    navigate(result.safetyFlag ? `${routes.safety}?checkin=${record.id}` : `${routes.result}?id=${record.id}`, { replace: true });
  };

  if (phase === 'gate') {
    return (
      <div className="page-container max-w-2xl">
        <GlassCard padding="lg">
          <div className="flex items-start gap-3">
            <Info className="mt-1 h-6 w-6 flex-none text-accent" aria-hidden />
            <div>
              <h1 className="text-2xl font-semibold">{s.lossGateTitle}</h1>
              <p className="mt-3 text-lg text-muted">{s.lossGateText}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={() => navigate(routes.home)}>
              {s.lossGateNotNow}
            </Button>
            <Button onClick={() => setPhase('intro')}>{s.lossGateContinue}</Button>
          </div>
        </GlassCard>
      </div>
    );
  }

  if (phase === 'intro') {
    return (
      <div className="page-container max-w-2xl">
        <GlassCard padding="lg" className="flex flex-col items-center text-center">
          <Orb size={140} particles={4} />
          <h1 className="mt-8 text-3xl font-semibold">{s.introTitle}</h1>
          <p className="mt-3 text-lg text-muted">{s.introText}</p>
          {journey === 'loss' && <p className="mt-2 text-muted">{s.introLossNote}</p>}
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            {draft ? (
              <>
                <Button variant="secondary" onClick={startFresh}>
                  {s.restart}
                </Button>
                <Button onClick={() => setPhase('question')}>{s.resume}</Button>
              </>
            ) : (
              <Button size="lg" onClick={startFresh}>
                {s.start}
              </Button>
            )}
          </div>
        </GlassCard>
        <Citation />
      </div>
    );
  }

  return (
    <Question
      index={index}
      answer={answers[index]}
      onAnswer={(option) => setAnswers((cur) => cur.map((a, i) => (i === index ? option : a)))}
      onPrevious={() => setIndex((i) => Math.max(0, i - 1))}
      onContinue={() => (index === TOTAL - 1 ? finish() : setIndex(index + 1))}
      onSaveExit={() => {
        saveDraft({ answers, index });
        toast(s.draftSaved);
        navigate(routes.home);
      }}
      answeredCount={answers.filter((a) => a !== null).length}
    />
  );
}

interface QuestionProps {
  index: number;
  answer: number | null;
  answeredCount: number;
  onAnswer: (option: number) => void;
  onPrevious: () => void;
  onContinue: () => void;
  onSaveExit: () => void;
}

function Question({ index, answer, answeredCount, onAnswer, onPrevious, onContinue, onSaveExit }: QuestionProps) {
  const reduced = useReducedMotion();
  const item = EPDS_ITEMS[index];
  const n = index + 1;
  const last = index === TOTAL - 1;
  const text = isPlaceholder(item.text) ? fill(s.placeholderQuestion, { n }) : item.text;

  return (
    <div className="page-container max-w-2xl">
      <div className="mb-6 flex items-center gap-4">
        <Orb size={56} state="progress" progress={answeredCount / TOTAL} particles={0} className="flex-none" />
        <div className="flex-1">
          <p className="mb-2 font-heading font-medium text-muted" aria-live="polite">
            {fill(s.questionOf, { n, total: TOTAL })}
          </p>
          <ProgressBar value={answeredCount / TOTAL} label={fill(s.questionOf, { n, total: TOTAL })} />
        </div>
      </div>

      {HAS_PLACEHOLDERS && <p className="mb-4 rounded-soft border border-dashed border-accent/60 bg-surface-strong/60 px-4 py-3 text-sm text-muted">{s.placeholderBanner}</p>}

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: reduced ? 0 : 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: reduced ? 0 : -12 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassCard padding="lg">
            <fieldset>
              <legend className="w-full">
                <span className="block text-muted">{epds.intro}</span>
                <span className="mt-2 block font-heading text-2xl font-semibold text-ink">{text}</span>
              </legend>
              <div className="mt-6 space-y-3">
                {item.options.map((opt, i) => {
                  const label = isPlaceholder(opt) ? fill(s.placeholderOption, { letter: LETTERS[i] }) : opt;
                  const checked = answer === i;
                  return (
                    <label
                      key={i}
                      className={`flex min-h-[56px] cursor-pointer items-center gap-4 rounded-soft border-2 px-4 py-3 transition duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                        checked ? 'border-accent bg-surface-strong shadow-glow' : 'border-transparent bg-surface-strong/55 hover:bg-surface-strong/90'
                      }`}
                    >
                      <input type="radio" name={`epds-${item.id}`} value={i} checked={checked} onChange={() => onAnswer(i)} className="peer sr-only" />
                      <span
                        aria-hidden
                        className={`grid h-6 w-6 flex-none place-items-center rounded-full border-2 transition ${checked ? 'border-accent' : 'border-muted/50'}`}
                      >
                        {checked && <span className="h-3 w-3 rounded-full bg-accent" />}
                      </span>
                      <span className="text-lg">{label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </GlassCard>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="ghost" onClick={onSaveExit} icon={<LogOut className="h-5 w-5" aria-hidden />}>
          {s.saveExit}
        </Button>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={onPrevious} disabled={index === 0} icon={<ArrowLeft className="h-5 w-5" aria-hidden />} className="flex-1 sm:flex-none">
            {s.previous}
          </Button>
          <Button onClick={onContinue} disabled={answer === null} icon={<ArrowRight className="h-5 w-5" aria-hidden />} className="flex-1 flex-row-reverse sm:flex-none">
            {last ? s.seeResult : s.continue}
          </Button>
        </div>
      </div>

      <Citation />
    </div>
  );
}

function Citation() {
  return (
    <p className="mt-10 text-sm text-muted">
      <span className="font-semibold">{s.sourceLabel}:</span> {epds.source}
    </p>
  );
}
