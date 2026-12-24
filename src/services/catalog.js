export function applyOverrides(catalog, rows) {
  const lookup = new Map(rows.map(row => [row.kind + ':' + row.item_key, row]));
  return catalog.map(product => {
    const categoryEnabled = lookup.get('category:' + product.category)?.available ?? true;
    const productEnabled = lookup.get('product:' + product.id)?.available ?? product.isAvailable;
    const quantities = product.quantities.map(pack => {
      const change = lookup.get('pack:' + pack.id);
      return {
        ...pack,
        price: change?.price_inr ?? pack.price,
        available: change?.available ?? pack.available,
      };
    });
    return {
      ...product,
      quantities,
      isAvailable: categoryEnabled && productEnabled && quantities.some(pack => pack.available),
    };
  });
}
