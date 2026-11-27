import epds from '../data/epds.json';

export type Band = 'low' | 'elevated' | 'high';

export interface EpdsItem {
  id: number;
  text: string;
  options: string[];
  /** true → score = 3 − option index (items 3, 5–10); false → score = option index (items 1, 2, 4) */
  reverse: boolean;
}

export interface EpdsResult {
  total: number;
  band: Band;
  /** Item 10 (self-harm) scored ≥ 1 — checked independently of the total */
  safetyFlag: boolean;
  itemScores: number[];
}

export const EPDS_ITEMS = epds.items as EpdsItem[];
const SAFETY_ITEM_ID = 10;

export function bandFor(total: number): Band {
  if (total >= 13) return 'high';
  if (total >= 10) return 'elevated';
  return 'low';
}

export function scoreItem(item: EpdsItem, optionIndex: number): number {
  if (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex > 3) {
    throw new RangeError(`Item ${item.id}: option index must be 0–3, got ${optionIndex}`);
  }
  return item.reverse ? 3 - optionIndex : optionIndex;
}

/**
 * Scores the EPDS. `answers[i]` is the index of the chosen option for item i,
 * in the order the options appear on the official form (0 = first/top answer).
 */
export function scoreEPDS(answers: number[], items: EpdsItem[] = EPDS_ITEMS): EpdsResult {
  if (answers.length !== items.length) {
    throw new RangeError(`Expected ${items.length} answers, got ${answers.length}`);
  }
  const itemScores = items.map((item, i) => scoreItem(item, answers[i]));
  const total = itemScores.reduce((a, b) => a + b, 0);
  const safetyIndex = items.findIndex((it) => it.id === SAFETY_ITEM_ID);
  const safetyFlag = safetyIndex >= 0 && itemScores[safetyIndex] >= 1;
  return { total, band: bandFor(total), safetyFlag, itemScores };
}

/** True while epds.json still holds placeholders instead of the official wording. */
export function isPlaceholder(text: string): boolean {
  return text.trim().toUpperCase() === 'PLACEHOLDER' || text.trim() === '';
}
