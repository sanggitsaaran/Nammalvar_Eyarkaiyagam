import test from 'node:test';
import assert from 'node:assert/strict';
import { whatsappOrder } from '../src/services/order.js';
import { applyOverrides } from '../src/services/catalog.js';

test('WhatsApp draft preserves Tamil, special characters, packs and totals', () => {
  const productName = 'அரிசி & Rice #1';
  const url = new URL(whatsappOrder([
    { productName, size: '500g', price: 110, quantity: 2 },
    { productName, size: '1 Kg', price: 220, quantity: 1 },
  ]));
  assert.equal(url.origin + url.pathname, 'https://wa.me/917845980054');
  const text = url.searchParams.get('text');
  assert.ok(text.includes(productName + ' — 500g × 2 = ₹220'));
  assert.ok(text.includes('1 Kg × 1 = ₹220'));
  assert.ok(text.includes('Total: ₹440'));
  assert.equal(whatsappOrder([]), null);
});

test('category, product and pack switches each stop ordering without losing prices', () => {
  const catalog = [{ id: 'rice', category: 'Grains', isAvailable: true,
    quantities: [{ id: 'rice-500g', available: true, price: 100 }] }];
  for (const [kind, item_key] of [['category', 'Grains'], ['product', 'rice'], ['pack', 'rice-500g']]) {
    const [item] = applyOverrides(catalog, [{ kind, item_key, available: false }]);
    assert.equal(item.isAvailable, false);
    assert.equal(item.quantities[0].price, 100);
  }
  assert.equal(catalog[0].isAvailable, true);
});
