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
