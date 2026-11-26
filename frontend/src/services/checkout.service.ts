import type {
  CheckoutInput,
  CheckoutPreview,
  CheckoutPreviewInput,
  CheckoutResult,
} from '@/features/checkout/types';
import { api } from '@/lib/api-client';

export const checkoutService = {
  preview: (body: CheckoutPreviewInput) =>
    api.post<CheckoutPreview>('/checkout/preview', body),

  placeOrder: (body: CheckoutInput) =>
    api.post<CheckoutResult>('/checkout', body),
};
