import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  comingAfter, daysBetween, existedBy, formatValue, lastValue, monthEnd, monthsBetween, perQuarter,
} from './timeline.ts';

const d = (s: string) => new Date(`${s}T00:00:00Z`);

test('a milestone on the last day of a month existed that month; the 1st of the next did not', () => {
  const items = [{ date: d('2026-01-31') }, { date: d('2026-02-01') }];
  assert.deepEqual(existedBy(items, '2026-01'), [items[0]]);
  assert.deepEqual(comingAfter(items, '2026-01'), [items[1]]);
});

test('monthEnd rolls over the year', () => {
  assert.equal(monthEnd('2022-12').toISOString(), '2023-01-01T00:00:00.000Z');
});

test('monthsBetween includes both ends', () => {
  const months = monthsBetween(d('2022-11-30'), d('2026-12-15'));
  assert.equal(months[0], '2022-11');
  assert.equal(months.at(-1), '2026-12');
  assert.equal(months.length, 50);
});

test('lastValue takes the latest point before the end only', () => {
  const pts = [{ date: d('2025-01-01'), value: 1 }, { date: d('2025-02-01'), value: 2 }];
  assert.equal(lastValue(pts, monthEnd('2025-01'))?.value, 1);
  assert.equal(lastValue(pts, d('2024-12-31')), undefined);
});

test('perQuarter fills empty quarters', () => {
  const q = perQuarter([{ date: d('2023-01-05') }, { date: d('2023-01-20') }, { date: d('2023-10-01') }]);
  assert.deepEqual(q.map((x) => x.count), [2, 0, 0, 1]);
  assert.equal(q[3].key, '2023-Q4');
});

test('daysBetween and formatValue', () => {
  assert.equal(daysBetween(d('2022-11-30'), d('2023-03-14')), 104);
  assert.equal(formatValue('count', 1_200_000_000), '1.2B');
  assert.equal(formatValue('minutes', 5.4), '5 min');
  assert.equal(formatValue('minutes', 2400), '40 h');
  assert.equal(formatValue('usd', 0.18), '$0.18');
  assert.equal(formatValue('tokens', 10_000_000), '10M tokens');
});
