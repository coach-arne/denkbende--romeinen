import { describe, expect, it } from 'vitest';
import type { OrderQuestion, SortQuestion } from '@/types/content';
import { limitOrderItems, limitQuestion, limitSortItems, MAX_ORDER_ITEMS, MAX_SORT_ITEMS } from './limits';

describe('limitOrderItems', () => {
  it('laat korte volgordes ongemoeid', () => {
    expect(limitOrderItems(['a', 'b', 'c'])).toEqual(['a', 'b', 'c']);
  });
  it('neemt een aaneengesloten stuk van 5 stappen', () => {
    const items = ['1', '2', '3', '4', '5', '6', '7', '8'];
    expect(limitOrderItems(items, 5, () => 0)).toEqual(['1', '2', '3', '4', '5']);
    expect(limitOrderItems(items, 5, () => 0.99)).toEqual(['4', '5', '6', '7', '8']);
  });
});

describe('limitSortItems', () => {
  const items: SortQuestion['items'] = [
    ['a', 0],
    ['b', 0],
    ['c', 0],
    ['d', 0],
    ['e', 0],
    ['f', 1],
    ['g', 1],
    ['h', 2],
  ];
  it('houdt hoogstens 6 kaartjes met uit elk bakje minstens één', () => {
    for (let i = 0; i < 20; i++) {
      const result = limitSortItems(items);
      expect(result).toHaveLength(MAX_SORT_ITEMS);
      expect(new Set(result.map(([, bin]) => bin))).toEqual(new Set([0, 1, 2]));
    }
  });
});

describe('limitQuestion', () => {
  const base = { question: '?', explanation: '.', goal: 'herhaling' as const };
  it('kort lange volgordevragen in', () => {
    const q: OrderQuestion = { ...base, type: 'order', items: ['1', '2', '3', '4', '5', '6', '7'] };
    const limited = limitQuestion(q);
    expect(limited.type === 'order' && limited.items).toHaveLength(MAX_ORDER_ITEMS);
  });
  it('kort sorteervragen alleen in als dat gevraagd wordt', () => {
    const items: SortQuestion['items'] = Array.from({ length: 8 }, (_, i) => [`k${i}`, i % 2]);
    const q: SortQuestion = { ...base, type: 'sort', bins: ['x', 'y'], items };
    expect(limitQuestion(q)).toBe(q);
    const limited = limitQuestion(q, { limitSort: true });
    expect(limited.type === 'sort' && limited.items).toHaveLength(MAX_SORT_ITEMS);
  });
});
