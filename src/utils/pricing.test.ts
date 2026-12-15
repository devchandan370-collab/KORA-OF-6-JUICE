import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCustomizationKey,
  calculateCartItemCount,
  calculateCartSubtotal,
  calculateItemUnitPrice,
  formatCurrency,
  formatProgressIndicator,
  getDefaultCustomization,
  getMilkOptionsForCategory,
  wrapIndex,
} from './pricing';
import { FLAVOUR_UNIVERSES } from '../data/beverages';

test('wrapIndex handles circular navigation forwards and backwards', () => {
  assert.equal(wrapIndex(0, 1, 6), 1);
  assert.equal(wrapIndex(5, 1, 6), 0);
  assert.equal(wrapIndex(0, -1, 6), 5);
  assert.equal(wrapIndex(2, -5, 6), 3);
});

test('formatProgressIndicator pads single digits cleanly', () => {
  assert.equal(formatProgressIndicator(0, 6), '01 / 06');
  assert.equal(formatProgressIndicator(5, 6), '06 / 06');
});

test('all six requested flavour universes exist with exact palette colours', () => {
  assert.equal(FLAVOUR_UNIVERSES.length, 6);
  assert.deepEqual(
    FLAVOUR_UNIVERSES.map((u) => u.heroWord),
    ['MATCHA', 'CARAMEL', 'STRAWBERRY', 'MANGO', 'BERRY', 'MOCHA']
  );
  assert.equal(FLAVOUR_UNIVERSES[0].palette.deep, '#294D32');
  assert.equal(FLAVOUR_UNIVERSES[3].palette.mid, '#FFC443');
  assert.equal(FLAVOUR_UNIVERSES[5].palette.light, '#B08B70');
});

test('getMilkOptionsForCategory returns category-relevant options', () => {
  const refresherMilks = getMilkOptionsForCategory('Fruit Refreshers').map((m) => m.id);
  assert.ok(refresherMilks.includes('no-milk'));
  assert.ok(!refresherMilks.includes('whole-dairy'));

  const coffeeMilks = getMilkOptionsForCategory('Coffee').map((m) => m.id);
  assert.ok(coffeeMilks.includes('oat-barista'));
  assert.ok(coffeeMilks.includes('whole-dairy'));
});

test('calculateItemUnitPrice sums size, milk, and toppings accurately', () => {
  const base = 6.25;
  const custom = {
    size: 'large' as const,
    milkId: 'oat-barista',
    ice: 'light' as const,
    sweetness: '50' as const,
    toppingIds: ['salted-cold-foam', 'cocoa-nibs'],
  };
  // 6.25 + 0.85 (large) + 0.60 (oat) + 0.95 (foam) + 0.65 (nibs) = 9.30
  assert.equal(calculateItemUnitPrice(base, custom), 9.3);

  const smallWhole = {
    ...custom,
    size: 'small' as const,
    milkId: 'whole-dairy',
    toppingIds: [],
  };
  // 6.25 - 0.50 = 5.75
  assert.equal(calculateItemUnitPrice(base, smallWhole), 5.75);
});

test('calculateCartSubtotal and count aggregate line items cleanly', () => {
  const c1 = getDefaultCustomization('Matcha', 'regular');
  const c2 = getDefaultCustomization('Coffee', 'large');
  const items = [
    {
      uid: buildCustomizationKey('matcha-ritual', c1),
      beverageId: 'matcha-ritual',
      beverageName: 'Matcha Ritual',
      heroUniverseId: 'matcha-ritual',
      category: 'Matcha' as const,
      basePrice: 6.25,
      customization: c1,
      quantity: 2,
      unitPrice: 6.85,
      accentHex: '#294D32',
    },
    {
      uid: buildCustomizationKey('caramel-cloud', c2),
      beverageId: 'caramel-cloud',
      beverageName: 'Caramel Cloud',
      heroUniverseId: 'caramel-cloud',
      category: 'Coffee' as const,
      basePrice: 6.45,
      customization: c2,
      quantity: 1,
      unitPrice: 7.9,
      accentHex: '#57321D',
    },
  ];
  assert.equal(calculateCartItemCount(items), 3);
  assert.equal(calculateCartSubtotal(items), 21.6);
  assert.equal(formatCurrency(21.6), '$21.60');
});
