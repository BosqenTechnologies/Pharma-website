import test from 'node:test';
import assert from 'node:assert/strict';
import { searchApparatus, getCataloguePage } from './apparatus.ts';

const inventory = Array.from({ length: 607 }, (_, index) => ({
  id: `TEST-${index + 1}`,
  name: `Test instrument ${index + 1}`,
  category: index % 2 ? 'Spectroscopy' : 'Chromatography',
  summary: 'Test inventory record',
  description: 'Only a test fixture, not public catalogue content.',
  topics: index % 2 ? ['FTIR'] : ['HPLC'],
}));

test('607 instruments remain reachable exactly once across pages', () => {
  const first = getCataloguePage(inventory, 1, 6);
  assert.equal(first.pageCount, 102);
  const visited = [];
  for (let page = 1; page <= first.pageCount; page++) {
    const result = getCataloguePage(inventory, page, 6);
    assert.ok(result.items.length <= 6);
    visited.push(...result.items.map(item => item.id));
  }
  assert.equal(new Set(visited).size, 607);
  assert.deepEqual(visited, inventory.map(item => item.id));
  assert.equal(getCataloguePage(inventory, 102, 6).items.length, 1);
});

test('topic search ignores casing and surrounding whitespace and combines with technique', () => {
  assert.equal(searchApparatus(inventory, '  hPlC  ').length, 304);
  assert.equal(searchApparatus(inventory, 'hplc', 'Spectroscopy').length, 0);
  assert.equal(searchApparatus(inventory, '', 'Spectroscopy').length, 303);
  assert.deepEqual(searchApparatus(inventory, 'TEST-607').map(item => item.id), ['TEST-607']);
});

test('empty searches and out-of-range pages return usable boundaries', () => {
  const empty = getCataloguePage(searchApparatus(inventory, 'no such instrument'), 40, 6);
  assert.deepEqual(empty, { page: 1, pageCount: 1, items: [] });
  assert.equal(getCataloguePage(inventory, 1000, 6).page, 102);
  assert.equal(getCataloguePage(inventory, -2, 6).page, 1);
  assert.throws(() => getCataloguePage(inventory, 1, 0), RangeError);
});
