import { ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import strings from '../data/strings.json';
import { locate, routes } from '../navigation';
import { getCard } from '../services/content';

/** "Understand › Supportive cards › Grief has no timeline" — shows where she is in the app. */
export function Breadcrumbs() {
  const { pathname } = useLocation();
  const here = locate(pathname);
  if (!here || pathname === routes.home) return null;

  const crumbs: { label: string; to?: string }[] = [{ label: here.group.label }];
  if (pathname === here.item.to) {
    crumbs.push({ label: here.item.label });
  } else {
    crumbs.push({ label: here.item.label, to: here.item.to });
    const detail = pathname.startsWith(routes.cards + '/') ? getCard(pathname.split('/')[2])?.title ?? strings.nav.card : strings.nav.result;
    crumbs.push({ label: detail });
  }

  return (
    <nav aria-label={strings.nav.breadcrumb} className="page-container mb-5">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.label} className="flex items-center gap-1">
              {c.to ? (
                <Link to={c.to} className="rounded px-1 font-semibold underline-offset-4 hover:text-ink hover:underline">
                  {c.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className={`px-1 ${last ? 'font-semibold text-ink' : ''}`}>
                  {c.label}
                </span>
              )}
              {!last && <ChevronRight className="h-4 w-4 flex-none" aria-hidden />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
