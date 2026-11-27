import strings from '../data/strings.json';
import type { Journey } from '../types';
import { formatDate, todayISO } from '../services/dates';
import { fill } from '../services/format';
import type { CheckinRecord, JournalEntry, MoodEntry, RemembranceEntry } from '../services/records';
import { MOOD_LEVELS } from './MoodSelector';

const s = strings.summary;

export interface SummaryOptions {
  mood: boolean;
  scores: boolean;
  notes: boolean;
}

interface SummaryDocumentProps {
  options: SummaryOptions;
  journey: Journey;
  weeksLabel: string;
  from: string;
  moods: MoodEntry[];
  checkins: CheckinRecord[];
  journal: JournalEntry[];
  remembrance: RemembranceEntry[];
}

const BAND_LABEL = { low: s.bandLow, elevated: s.bandElevated, high: s.bandHigh };

/** One-page summary she can choose to show a professional. Light, print-friendly styling in every theme. */
export function SummaryDocument({ options, journey, weeksLabel, from, moods, checkins, journal, remembrance }: SummaryDocumentProps) {
  const th = 'border-b border-[#ded2e8] py-1.5 pr-3 text-left text-sm font-semibold';
  const td = 'border-b border-[#efe8f4] py-1.5 pr-3 align-top text-sm';
  return (
    <article className="summary-doc bg-white p-6 font-body text-[#3F2E4B]">
      <header className="border-b-2 border-[#A98CC3] pb-3">
        <h1 className="font-heading text-2xl font-semibold text-[#3F2E4B]">{s.docTitle}</h1>
        <p className="text-sm">{fill(journey === 'birth' ? s.journeyBirth : s.journeyLoss, { weeks: weeksLabel })}</p>
        <p className="text-sm">
          {fill(s.generated, { date: formatDate(todayISO()) })} · {fill(s.period, { from: formatDate(from), to: formatDate(todayISO()) })}
        </p>
      </header>

      {options.mood && (
        <section className="mt-5">
          <h2 className="font-heading text-lg font-semibold text-[#3F2E4B]">{s.moodHeading}</h2>
          {moods.length === 0 ? (
            <p className="text-sm">{s.none}</p>
          ) : (
            <table className="mt-2 w-full border-collapse">
              <thead>
                <tr>
                  <th className={th}>{s.date}</th>
                  <th className={th}>{s.moodCol}</th>
                  <th className={th}>{s.tagsCol}</th>
                </tr>
              </thead>
              <tbody>
                {moods.map((m) => (
                  <tr key={m.date}>
                    <td className={td}>{formatDate(m.date, { day: 'numeric', month: 'short' })}</td>
                    <td className={td}>{MOOD_LEVELS[m.level - 1].label}</td>
                    <td className={td}>{m.tags.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}

      {options.scores && (
        <section className="mt-5">
          <h2 className="font-heading text-lg font-semibold text-[#3F2E4B]">{s.scoresHeading}</h2>
          {checkins.length === 0 ? (
            <p className="text-sm">{s.none}</p>
          ) : (
            <table className="mt-2 w-full border-collapse">
              <thead>
                <tr>
                  <th className={th}>{s.date}</th>
                  <th className={th}>{s.scoreCol}</th>
                  <th className={th}>{s.bandCol}</th>
                  <th className={th}>{s.item10}</th>
                </tr>
              </thead>
              <tbody>
                {checkins.map((c) => (
                  <tr key={c.id}>
                    <td className={td}>{formatDate(c.date, { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                    <td className={td}>{c.total}</td>
                    <td className={td}>{BAND_LABEL[c.band]}</td>
                    <td className={td}>{c.safetyFlag ? s.yes : s.no}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}

      {options.notes && (
        <section className="mt-5">
          <h2 className="font-heading text-lg font-semibold text-[#3F2E4B]">{s.notesHeading}</h2>
          {journal.length === 0 && remembrance.length === 0 ? (
            <p className="text-sm">{s.none}</p>
          ) : (
            <ul className="mt-2 space-y-2 text-sm">
              {journal.map((j) => (
                <li key={j.id}>
                  <span className="font-semibold">{formatDate(j.date, { day: 'numeric', month: 'short' })}: </span>
                  {j.prompt && <em>{j.prompt} </em>}
                  <span className="whitespace-pre-wrap">{j.text}</span>
                </li>
              ))}
              {remembrance.map((r) => (
                <li key={r.id}>
                  <span className="font-semibold">{[r.name, r.date && formatDate(r.date)].filter(Boolean).join(' · ')}</span>
                  {r.words && <span className="whitespace-pre-wrap">: {r.words}</span>}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <footer className="mt-6 border-t border-[#ded2e8] pt-3 text-xs">{s.disclaimer}</footer>
    </article>
  );
}
