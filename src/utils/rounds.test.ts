import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitIntoRounds } from './rounds.ts';

const sizes = (count: number, max: number) =>
  splitIntoRounds(Array.from({ length: count }, (_, i) => i), max).map((r) => r.length);

test('krótka lista mieści się w jednej rundzie', () => {
  assert.deepEqual(sizes(6, 6), [6]);
  assert.deepEqual(sizes(1, 6), [1]);
});

test('dłuższa lista dzieli się na wyrównane rundy, bez ogonka z jedną pozycją', () => {
  assert.deepEqual(sizes(8, 6), [4, 4]);
  assert.deepEqual(sizes(10, 6), [5, 5]);
  assert.deepEqual(sizes(13, 6), [5, 4, 4]);
  assert.deepEqual(sizes(22, 6), [6, 6, 5, 5]);
});

test('żadna pozycja nie ginie ani się nie powtarza, kolejność zostaje', () => {
  const items = Array.from({ length: 22 }, (_, i) => i);
  assert.deepEqual(splitIntoRounds(items, 6).flat(), items);
});

test('pusta lista daje zero rund', () => {
  assert.deepEqual(splitIntoRounds([], 6), []);
});
