import type { ImageItem } from '@/features/products/types';

export type StoredReview = {
  id: string;
  productID: string;
  orderID: string | null;
  rating: number;
  comment: string | null;
  images: ImageItem[];
  updatedAt: string;
};

const STORAGE_PREFIX = 'otohome:my-reviews:';

function readAll(userID: string): StoredReview[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${userID}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredReview[]) : [];
  } catch {
    return [];
  }
}

function writeAll(userID: string, items: StoredReview[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      `${STORAGE_PREFIX}${userID}`,
      JSON.stringify(items),
    );
  } catch {
    // Ignore quota/storage errors
  }
}

export function findStoredOrderReview(
  userID: string,
  orderID: string,
  productID: string,
): StoredReview | null {
  return (
    readAll(userID).find(
      (item) => item.orderID === orderID && item.productID === productID,
    ) ?? null
  );
}

export function findStoredProductReview(
  userID: string,
  productID: string,
): StoredReview | null {
  return readAll(userID).find((item) => item.productID === productID) ?? null;
}

export function upsertStoredReview(userID: string, review: StoredReview) {
  const list = readAll(userID).filter((item) => item.id !== review.id);
  list.unshift(review);
  writeAll(userID, list);
}

export function removeStoredReview(userID: string, reviewID: string) {
  writeAll(
    userID,
    readAll(userID).filter((item) => item.id !== reviewID),
  );
}
