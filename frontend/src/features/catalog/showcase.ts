export const SHOWCASE_LIMIT = 4;

export function pickShowcase<T extends { isFeatured: boolean }>(
  collections: T[],
  limit = SHOWCASE_LIMIT,
): T[] {
  const featured = collections.filter((collection) => collection.isFeatured);
  const others = collections.filter((collection) => !collection.isFeatured);
  return [...featured, ...others].slice(0, limit);
}
