'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { ME_QUERY_KEY, useMe } from '@/features/auth/hooks/use-me';
import { ApiError } from '@/lib/api-client';
import { cartService } from '@/services/cart.service';

import { CART_QUERY_KEY } from './use-add-to-cart';

export function useCart() {
  const { data: me } = useMe();

  return useQuery({
    queryKey: CART_QUERY_KEY,
    queryFn: async () => {
      try {
        return await cartService.get();
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return null;
        throw error;
      }
    },
    enabled: Boolean(me),
    staleTime: 30_000,
  });
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      variantID,
      quantity,
    }: {
      variantID: string;
      quantity: number;
    }) => cartService.updateItem(variantID, quantity),
    onSuccess: (cart) => {
      queryClient.setQueryData(CART_QUERY_KEY, cart);
    },
    onError: (error) => {
      if (error instanceof ApiError && error.status === 401) {
        queryClient.setQueryData(ME_QUERY_KEY, null);
        return;
      }
      toast.error(error.message);
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
    },
  });
}

export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variantID: string) => cartService.removeItem(variantID),
    onSuccess: (cart) => {
      queryClient.setQueryData(CART_QUERY_KEY, cart);
      toast.success('Đã bỏ sản phẩm khỏi giỏ');
    },
    onError: (error) => {
      toast.error(error.message);
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY });
    },
  });
}

export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cartService.clear,
    onSuccess: (cart) => {
      queryClient.setQueryData(CART_QUERY_KEY, cart);
      toast.success('Đã xóa toàn bộ giỏ hàng');
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
}
