import cardsData from '../data/cards.json';
import help from '../data/help.json';
import type { Journey } from '../types';
import { dayOfYear } from './dates';

// ---------- Cards ----------

export interface SupportCard {
  id: string;
  title: string;
  body: string;
  journey: Journey | 'shared';
  category: 'emotional' | 'professional';
  source: { name: string; url: string };
  illustration: string;
}

export const CARDS = cardsData.cards as SupportCard[];

export function cardsForJourney(journey: Journey): SupportCard[] {
  return CARDS.filter((c) => c.journey === journey || c.journey === 'shared');
}

export function getCard(id: string): SupportCard | undefined {
  return CARDS.find((c) => c.id === id);
}

export type CardFilter = 'all' | 'birth' | 'loss' | 'emotional' | 'professional' | 'saved';

/** "Birth/Loss journey" include shared cards. Category filters stay within her own journey,
 *  so loss-journey users only see birth cards when they choose "All" or "Birth journey". */
export function filterCards(cards: SupportCard[], filter: CardFilter, journey: Journey, favourites: string[], query: string): SupportCard[] {
  const own = (c: SupportCard) => c.journey === journey || c.journey === 'shared';
  const byFilter: Record<CardFilter, (c: SupportCard) => boolean> = {
    all: () => true,
    birth: (c) => c.journey === 'birth' || c.journey === 'shared',
    loss: (c) => c.journey === 'loss' || c.journey === 'shared',
    emotional: (c) => own(c) && c.category === 'emotional',
    professional: (c) => own(c) && c.category === 'professional',
    saved: (c) => favourites.includes(c.id),
  };
  const q = query.trim().toLowerCase();
  return cards.filter(byFilter[filter]).filter((c) => !q || c.title.toLowerCase().includes(q) || c.body.toLowerCase().includes(q));
}

/** One card from the journey's library, rotating daily. */
export function cardOfTheDay(journey: Journey, date = new Date()): SupportCard {
  const pool = cardsForJourney(journey);
  return pool[dayOfYear(date) % pool.length];
}

// ---------- Help contacts ----------

export type ContactType = 'emergency' | 'crisis' | 'midwife' | 'doctor' | 'psychologist' | 'loss-support';

export interface HelpContact {
  name: string;
  type: ContactType;
  description: string;
  phone: string;
  website: string;
  verified: boolean;
}

/** Only contacts the team has verified are ever shown. */
export const VERIFIED_CONTACTS = (help.contacts as HelpContact[]).filter((c) => c.verified && c.name.trim() !== '');

export function contactsOfType(type: ContactType): HelpContact[] {
  return VERIFIED_CONTACTS.filter((c) => c.type === type);
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
