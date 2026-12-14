import assert from 'node:assert/strict';
import test from 'node:test';
import { MOBILE_DRAW_TILES, MobileTileBudget } from '../src/mobile-tile-budget.js';

test('Mobile tile batches shrink under sustained pressure and recover with headroom', () => {
  const budget = new MobileTileBudget();
  for (const wait of [67, 45, 67, 67]) budget.completed(wait);
  assert.equal(budget.limit(false), 220);
  budget.completed(67);
  assert.equal(budget.limit(false), 110);
  for (let i = 0; i < 10; i++) budget.completed(67);
  assert.equal(budget.limit(false), 55);
  assert.equal(budget.limit(true), 55);

  for (let i = 0; i < 11; i++) budget.completed(45);
  assert.equal(budget.limit(false), 55);
  budget.completed(45);
  assert.equal(budget.limit(false), 110);
  for (let i = 0; i < 12; i++) budget.completed(45);
  assert.equal(budget.limit(false), 206);
  assert.equal(budget.limit(true), 110);
});

test('A renderer recovering its graphics context keeps the smaller ceiling', () => {
  const budget = new MobileTileBudget(true);
  for (let i = 0; i < 240; i++) budget.completed(45);
  assert.equal(budget.limit(false), 55);
});

test('A healthy queue grows in steps and restores throughput after it backs off', () => {
  const budget = new MobileTileBudget();
  for (let i = 0; i < 11; i++) budget.completed(52);
  assert.equal(budget.limit(false), 220);
  budget.completed(52);
  assert.equal(budget.limit(false), 316);
  for (let i = 0; i < 12; i++) budget.completed(52);
  assert.equal(budget.limit(false), MOBILE_DRAW_TILES);
  assert.equal(budget.limit(true), 110);

  for (let i = 0; i < 3; i++) budget.completed(67);
  assert.equal(budget.limit(false), 192);
  for (let i = 0; i < 12; i++) budget.completed(i % 2 ? 50 : 45);
  assert.equal(budget.limit(false), 288);
  for (let i = 0; i < 12; i++) budget.completed(52);
  assert.equal(budget.limit(false), MOBILE_DRAW_TILES);
});

test('A late poll delays growth without clearing all recent headroom', () => {
  const budget = new MobileTileBudget();
  for (let i = 0; i < 11; i++) budget.completed(49);
  budget.completed(67);
  for (let i = 0; i < 4; i++) budget.completed(52);
  assert.equal(budget.limit(false), 220);
  budget.completed(52);
  assert.equal(budget.limit(false), 316);
});
