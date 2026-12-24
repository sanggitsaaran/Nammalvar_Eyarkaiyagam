import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from 'vite';

test('catalog items have unique IDs, known categories and valid pack prices', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false }, optimizeDeps: { noDiscovery: true } });
  try {
    const { products, productCategories } = await server.ssrLoadModule('/src/constants/products.js');
    assert.ok(products.length > 0);
    assert.equal(new Set(products.map(p => p.id)).size, products.length);
    const rice = products.find(p => p.id === 'trv001');
    for (const size of ['500g', '1 Kg']) {
      assert.ok(rice.quantities.some(pack => pack.size === size), size);
    }
    const packIds = new Set();
    for (const product of products) {
      assert.ok(product.id?.trim(), product.name);
      assert.equal(typeof product.isAvailable, 'boolean', product.id);
      assert.ok(productCategories.includes(product.category), product.name);
      assert.ok(product.name && product.image && product.quantities.length, product.id);
      for (const pack of product.quantities) {
        assert.equal(typeof pack.available, 'boolean', pack.id);
        assert.ok(pack.size && Number.isFinite(pack.price) && pack.price > 0, product.id);
        assert.ok(!packIds.has(pack.id), pack.id);
        packIds.add(pack.id);
      }
    }
  } finally {
    await server.close();
  }
});
