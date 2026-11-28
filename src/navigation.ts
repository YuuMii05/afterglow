import { BookHeart, ClipboardCheck, Feather, Home, LifeBuoy, MessageCircleHeart, MessagesSquare, Settings, TrendingUp, type LucideIcon } from 'lucide-react';
import strings from './data/strings.json';

export interface NavItem {
  to: string;
  label: string;
  short?: string;
  icon: LucideIcon;
}

export interface NavGroup {
  id: keyof typeof strings.nav.groups;
  label: string;
  items: NavItem[];
}

export const routes = {
  welcome: '/welcome',
  story: '/story',
  privacy: '/privacy',
  lock: '/lock',
  home: '/',
  journey: '/journey',
  checkin: '/checkin',
  result: '/result',
  safety: '/safety',
  cards: '/cards',
  sayit: '/say-it',
  talk: '/talk',
  memory: '/memory',
  help: '/help',
  settings: '/settings',
} as const;

const n = strings.nav;

const home: NavItem = { to: routes.home, label: n.home, icon: Home };
const checkin: NavItem = { to: routes.checkin, label: n.checkin, short: n.checkinShort, icon: ClipboardCheck };
const journey: NavItem = { to: routes.journey, label: n.journey, short: n.journeyShort, icon: TrendingUp };
const cards: NavItem = { to: routes.cards, label: n.cards, short: n.cardsShort, icon: BookHeart };
const talk: NavItem = { to: routes.talk, label: n.talk, icon: MessagesSquare };
const sayit: NavItem = { to: routes.sayit, label: n.sayit, icon: MessageCircleHeart };
const help: NavItem = { to: routes.help, label: n.help, icon: LifeBuoy };
const memory: NavItem = { to: routes.memory, label: n.memory, icon: Feather };
const settings: NavItem = { to: routes.settings, label: n.settings, icon: Settings };

/** The levels of the app, shown in the sidebar and used for breadcrumbs. */
export const navGroups: NavGroup[] = [
  { id: 'today', label: n.groups.today, items: [home, checkin] },
  { id: 'understand', label: n.groups.understand, items: [journey, cards] },
  { id: 'connect', label: n.groups.connect, items: [talk, sayit, help] },
  { id: 'you', label: n.groups.you, items: [memory, settings] },
];

export const bottomItems: NavItem[] = [home, journey, checkin, cards, settings];

/** Pages that live under another page (e.g. a result belongs to the check-in). */
const PARENT: Record<string, string> = {
  [routes.result]: routes.checkin,
};

/** Finds the group and nav item a path belongs to, for highlighting and breadcrumbs. */
export function locate(pathname: string): { group: NavGroup; item: NavItem } | null {
  const base = PARENT[pathname] ?? (pathname.startsWith(routes.cards + '/') ? routes.cards : pathname);
  for (const group of navGroups) {
    const item = group.items.find((i) => i.to === base);
    if (item) return { group, item };
  }
  return null;
}
