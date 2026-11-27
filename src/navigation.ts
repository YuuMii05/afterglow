import { BookHeart, ClipboardCheck, Feather, Home, LifeBuoy, MessageCircleHeart, Settings, TrendingUp, type LucideIcon } from 'lucide-react';
import strings from './data/strings.json';

export interface NavItem {
  to: string;
  label: string;
  short?: string;
  icon: LucideIcon;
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
  memory: '/memory',
  help: '/help',
  settings: '/settings',
} as const;

const n = strings.nav;

export const sidebarItems: NavItem[] = [
  { to: routes.home, label: n.home, icon: Home },
  { to: routes.journey, label: n.journey, icon: TrendingUp },
  { to: routes.checkin, label: n.checkin, icon: ClipboardCheck },
  { to: routes.cards, label: n.cards, icon: BookHeart },
  { to: routes.sayit, label: n.sayit, icon: MessageCircleHeart },
  { to: routes.memory, label: n.memory, icon: Feather },
  { to: routes.help, label: n.help, icon: LifeBuoy },
  { to: routes.settings, label: n.settings, icon: Settings },
];

export const bottomItems: NavItem[] = [
  { to: routes.home, label: n.home, icon: Home },
  { to: routes.journey, label: n.journey, short: n.journeyShort, icon: TrendingUp },
  { to: routes.checkin, label: n.checkin, short: n.checkinShort, icon: ClipboardCheck },
  { to: routes.cards, label: n.cards, short: n.cardsShort, icon: BookHeart },
  { to: routes.settings, label: n.settings, icon: Settings },
];
