import { useEffect, useState } from 'react';
import strings from '../data/strings.json';

interface SectionIndexProps {
  sections: { id: string; label: string }[];
}

/** "On this page" side index for the landing page; highlights the section being read. */
export function SectionIndex({ sections }: SectionIndexProps) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // A section counts as "current" while it crosses the upper-middle of the screen
      { rootMargin: '-35% 0px -55% 0px' },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label={strings.nav.onThisPage} className="glass fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 rounded-card p-3 xl:block">
      <p className="mb-2 px-3 font-heading text-xs font-medium uppercase tracking-[0.16em] text-muted">{strings.nav.onThisPage}</p>
      <ol className="space-y-0.5">
        {sections.map((s, i) => {
          const on = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={on ? 'location' : undefined}
                className={`flex min-h-[40px] items-center gap-3 rounded-soft px-3 text-sm font-semibold transition duration-200 ${
                  on ? 'bg-accent text-on-accent shadow-glow' : 'text-muted hover:bg-surface-strong/70 hover:text-ink'
                }`}
              >
                <span className={`grid h-6 w-6 flex-none place-items-center rounded-full text-xs ${on ? 'bg-on-accent/20' : 'bg-surface-strong'}`}>{i + 1}</span>
                {s.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
