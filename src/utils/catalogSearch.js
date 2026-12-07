export function matchesCatalogSearch(watch, normalizedQuery) {
  return [watch.name, watch.brand, watch.movement, watch.factory, watch.modelCode || watch.spu]
    .some((value) => String(value ?? '').toLowerCase().includes(normalizedQuery));
}
