import { describe, expect, it } from 'vitest';
import { EPDS_ITEMS, bandFor, scoreEPDS, scoreItem } from '../src/services/scoring';

/** Builds option indices that produce the given per-item scores. */
function answersFor(scores: number[]): number[] {
  return EPDS_ITEMS.map((item, i) => (item.reverse ? 3 - scores[i] : scores[i]));
}

describe('epds.json scoring direction', () => {
  it('items 1, 2, 4 are scored directly; 3 and 5–10 are reverse-scored', () => {
    const reversed = EPDS_ITEMS.filter((i) => i.reverse).map((i) => i.id);
    expect(reversed).toEqual([3, 5, 6, 7, 8, 9, 10]);
    expect(EPDS_ITEMS).toHaveLength(10);
  });
});

describe('scoreItem', () => {
  it('direct items score 0,1,2,3 by option index', () => {
    const item1 = EPDS_ITEMS[0];
    expect([0, 1, 2, 3].map((i) => scoreItem(item1, i))).toEqual([0, 1, 2, 3]);
  });
  it('reverse items score 3,2,1,0 by option index', () => {
    const item3 = EPDS_ITEMS[2];
    expect([0, 1, 2, 3].map((i) => scoreItem(item3, i))).toEqual([3, 2, 1, 0]);
  });
  it('rejects invalid option indices', () => {
    expect(() => scoreItem(EPDS_ITEMS[0], 4)).toThrow(RangeError);
    expect(() => scoreItem(EPDS_ITEMS[0], -1)).toThrow(RangeError);
  });
});

describe('scoreEPDS', () => {
  it('all first answers → 21 (7 reverse items × 3), high, safety flag set', () => {
    const r = scoreEPDS(Array(10).fill(0));
    expect(r.itemScores).toEqual([0, 0, 3, 0, 3, 3, 3, 3, 3, 3]);
    expect(r.total).toBe(21);
    expect(r.band).toBe('high');
    expect(r.safetyFlag).toBe(true);
  });

  it('all last answers → 9 (3 direct items × 3), low, no safety flag', () => {
    const r = scoreEPDS(Array(10).fill(3));
    expect(r.itemScores).toEqual([3, 3, 0, 3, 0, 0, 0, 0, 0, 0]);
    expect(r.total).toBe(9);
    expect(r.band).toBe('low');
    expect(r.safetyFlag).toBe(false);
  });

  it('all zero scores → 0, low', () => {
    const r = scoreEPDS(answersFor([0, 0, 0, 0, 0, 0, 0, 0, 0, 0]));
    expect(r.total).toBe(0);
    expect(r.band).toBe('low');
    expect(r.safetyFlag).toBe(false);
  });

  it('maximum scores → 30, high', () => {
    const r = scoreEPDS(answersFor(Array(10).fill(3)));
    expect(r.total).toBe(30);
    expect(r.band).toBe('high');
  });

  it('mixed answers are summed correctly', () => {
    // option indices: direct items take the index, reverse items take 3 − index
    const r = scoreEPDS([1, 2, 1, 0, 3, 2, 0, 1, 2, 3]);
    expect(r.itemScores).toEqual([1, 2, 2, 0, 0, 1, 3, 2, 1, 0]);
    expect(r.total).toBe(12);
    expect(r.band).toBe('elevated');
    expect(r.safetyFlag).toBe(false);
  });

  describe('band boundaries', () => {
    it.each([
      [9, 'low'],
      [10, 'elevated'],
      [12, 'elevated'],
      [13, 'high'],
    ] as const)('total %i → %s', (total, band) => {
      // distribute the total over items 1–9, keeping item 10 at 0
      const scores = Array(10).fill(0);
      let left = total;
      for (let i = 0; i < 9 && left > 0; i++) {
        scores[i] = Math.min(3, left);
        left -= scores[i];
      }
      const r = scoreEPDS(answersFor(scores));
      expect(r.total).toBe(total);
      expect(r.band).toBe(band);
      expect(r.safetyFlag).toBe(false);
    });

    it('bandFor matches the cut-offs', () => {
      expect([0, 9, 10, 12, 13, 30].map(bandFor)).toEqual(['low', 'low', 'elevated', 'elevated', 'high', 'high']);
    });
  });

  describe('item 10 safety flag', () => {
    it('item 10 = 1 with total < 10 → safetyFlag true', () => {
      const r = scoreEPDS(answersFor([0, 0, 0, 0, 0, 0, 0, 0, 0, 1]));
      expect(r.total).toBe(1);
      expect(r.band).toBe('low');
      expect(r.safetyFlag).toBe(true);
    });

    it('item 10 = 0 → safetyFlag false even with a high total', () => {
      const r = scoreEPDS(answersFor([3, 3, 3, 3, 3, 3, 3, 3, 3, 0]));
      expect(r.total).toBe(27);
      expect(r.band).toBe('high');
      expect(r.safetyFlag).toBe(false);
    });

    it.each([1, 2, 3])('item 10 score %i → safetyFlag true', (s) => {
      const scores = Array(10).fill(0);
      scores[9] = s;
      expect(scoreEPDS(answersFor(scores)).safetyFlag).toBe(true);
    });

    it('item 10 is reverse-scored: last option (index 3) scores 0', () => {
      const answers = answersFor(Array(10).fill(0));
      answers[9] = 3;
      expect(scoreEPDS(answers).itemScores[9]).toBe(0);
      answers[9] = 2;
      expect(scoreEPDS(answers).itemScores[9]).toBe(1);
    });
  });

  it('rejects the wrong number of answers', () => {
    expect(() => scoreEPDS([0, 1, 2])).toThrow(RangeError);
  });
});
