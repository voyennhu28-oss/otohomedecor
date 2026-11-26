'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { MyOrderQuery } from '@/features/orders/types';
import { orderService } from '@/services/order.service';
import { paymentService } from '@/services/payment.service';

export const MY_ORDERS_QUERY_KEY = ['me', 'orders'] as const;
export const myOrderKey = (orderNumber: string) =>
  ['me', 'order', orderNumber.toUpperCase()] as const;
export const myOrderPaymentKey = (orderNumber: string) =>
  ['me', 'order-payment', orderNumber.toUpperCase()] as const;

export function useMyOrders(query: MyOrderQuery) {
  return useQuery({
    queryKey: [...MY_ORDERS_QUERY_KEY, query],
    queryFn: () => orderService.myList(query),
  });
}

export function useMyOrder(orderNumber: string) {
  return useQuery({
    queryKey: myOrderKey(orderNumber),
    queryFn: () => orderService.myDetail(orderNumber),
    refetchInterval: (query) => {
      const order = query.state.data;
      if (
        order &&
        order.paymentMethod === 'bank_transfer' &&
        order.paymentStatus === 'pending' &&
        order.status === 'pending'
      ) {
        return 5000;
      }
      return false;
    },
  });
}

export function useMyOrderPayment(orderNumber: string, enabled: boolean) {
  return useQuery({
    queryKey: myOrderPaymentKey(orderNumber),
    queryFn: () => paymentService.myOrderPayment(orderNumber),
    enabled,
    staleTime: 60_000,
    retry: false,
  });
}

export function useCancelMyOrder(orderNumber: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (reason?: string) =>
      orderService.cancelMine(orderNumber, reason),
    onSuccess: (updated) => {
      queryClient.setQueryData(myOrderKey(orderNumber), updated);
      queryClient.invalidateQueries({ queryKey: MY_ORDERS_QUERY_KEY });
      queryClient.invalidateQueries({
        queryKey: myOrderPaymentKey(orderNumber),
      });
      toast.success('Đã hủy đơn hàng');
    },
    onError: (error) => toast.error(error.message),
  });
}
