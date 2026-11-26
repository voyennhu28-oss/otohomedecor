'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { CART_QUERY_KEY } from '@/features/cart/hooks/use-add-to-cart';
import type {
  CheckoutInput,
  CheckoutPreviewInput,
} from '@/features/checkout/types';
import {
  MY_ORDERS_QUERY_KEY,
  myOrderKey,
  myOrderPaymentKey,
} from '@/features/my-orders/hooks/use-my-orders';
import { checkoutService } from '@/services/checkout.service';

export function checkoutPreviewKey(input: CheckoutPreviewInput) {
  return ['checkout', 'preview', input] as const;
}

export function useCheckoutPreview(
  input: CheckoutPreviewInput | null,
  enabled: boolean,
) {
  return useQuery({
    queryKey: input ? checkoutPreviewKey(input) : ['checkout', 'preview', null],
    queryFn: () => checkoutService.preview(input!),
    enabled: Boolean(input && enabled),
    retry: false,
    staleTime: 15_000,
  });
}

export function usePlaceOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: CheckoutInput) => checkoutService.placeOrder(body),
    onSuccess: (result) => {
      queryClient.setQueryData(CART_QUERY_KEY, {
        items: [],
        totalQuantity: 0,
        subtotal: 0,
        canCheckout: false,
      });
      queryClient.setQueryData(
        myOrderKey(result.order.orderNumber),
        result.order,
      );
      if (result.payment) {
        queryClient.setQueryData(
          myOrderPaymentKey(result.order.orderNumber),
          result.payment,
        );
      }
      queryClient.invalidateQueries({ queryKey: MY_ORDERS_QUERY_KEY });
      toast.success('Đặt hàng thành công');
    },
    onError: (error) => toast.error(error.message),
  });
}
