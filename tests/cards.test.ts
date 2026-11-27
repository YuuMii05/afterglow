import { describe, expect, it } from 'vitest';
import { CARDS, filterCards } from '../src/services/content';

const ids = (cards: { id: string }[]) => cards.map((c) => c.id);

describe('cards library content', () => {
  it('has 5 birth, 5 loss and 5 shared cards, each with a source', () => {
    for (const j of ['birth', 'loss', 'shared'] as const) expect(CARDS.filter((c) => c.journey === j)).toHaveLength(5);
    for (const c of CARDS) {
      expect(c.source.name).not.toBe('');
      expect(c.source.url).toMatch(/^https:\/\//);
    }
  });
});

describe('filterCards', () => {
  it('"All" returns every card', () => {
    expect(filterCards(CARDS, 'all', 'loss', [], '')).toHaveLength(CARDS.length);
  });

  it('journey filters include shared cards and exclude the other journey', () => {
    const loss = filterCards(CARDS, 'loss', 'loss', [], '');
    expect(loss.every((c) => c.journey === 'loss' || c.journey === 'shared')).toBe(true);
    expect(loss).toHaveLength(10);
  });

  it('category filters never show birth-only cards to the loss journey', () => {
    for (const f of ['emotional', 'professional'] as const) {
      const r = filterCards(CARDS, f, 'loss', [], '');
      expect(r.length).toBeGreaterThan(0);
      expect(r.some((c) => c.journey === 'birth')).toBe(false);
      expect(r.every((c) => c.category === f)).toBe(true);
    }
  });

  it('search matches title and body, case-insensitively', () => {
    expect(ids(filterCards(CARDS, 'all', 'birth', [], 'BABY BLUES'))).toContain('baby-blues-vs-pnd');
    // "waves" only appears in the body of "Grief has no timeline"
    expect(ids(filterCards(CARDS, 'all', 'birth', [], 'waves'))).toEqual(['grief-timeline']);
    expect(filterCards(CARDS, 'all', 'birth', [], 'zzzz-no-match')).toHaveLength(0);
  });

  it('search combines with the active filter', () => {
    expect(filterCards(CARDS, 'birth', 'birth', [], 'grief')).toHaveLength(0);
  });

  it('"Saved" shows only favourites', () => {
    expect(ids(filterCards(CARDS, 'saved', 'birth', ['due-date', 'sleep-mood'], ''))).toEqual(['due-date', 'sleep-mood']);
  });
});
