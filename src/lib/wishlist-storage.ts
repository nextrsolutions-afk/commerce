import type { Product } from "../data/products";

const MAX_SAVED_ITEMS = 500;

export function restoreWishlist(raw: string | null, catalogue: Product[]): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(catalogue.map((product) => product.id));
    return [...new Set(parsed.filter((id): id is string => typeof id === "string" && validIds.has(id)))].slice(0, MAX_SAVED_ITEMS);
  } catch {
    return [];
  }
}

export function toggleWishlistItem(savedIds: string[], productId: string): string[] {
  if (savedIds.includes(productId)) return savedIds.filter((id) => id !== productId);
  if (savedIds.length >= MAX_SAVED_ITEMS) return savedIds;
  return [...savedIds, productId];
}

export function serializeWishlist(savedIds: string[], catalogue: Product[]): string {
  const validIds = new Set(catalogue.map((product) => product.id));
  return JSON.stringify([...new Set(savedIds.filter((id) => validIds.has(id)))].slice(0, MAX_SAVED_ITEMS));
}
