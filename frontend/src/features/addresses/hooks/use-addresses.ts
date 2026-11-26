'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type {
  AddressInput,
  UpdateAddressInput,
} from '@/features/addresses/types';
import { addressService } from '@/services/address.service';
import { shippingZoneService } from '@/services/shipping-zone.service';

export const ADDRESSES_QUERY_KEY = ['me', 'addresses'] as const;
export const PROVINCES_QUERY_KEY = ['shipping-zones', 'provinces'] as const;

export function useAddresses() {
  return useQuery({
    queryKey: ADDRESSES_QUERY_KEY,
    queryFn: addressService.list,
  });
}

export function useProvinces() {
  return useQuery({
    queryKey: PROVINCES_QUERY_KEY,
    queryFn: shippingZoneService.provinces,
    staleTime: 10 * 60_000,
  });
}

export function useCreateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: AddressInput) => addressService.create(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      toast.success('Đã thêm địa chỉ mới');
    },
  });
}

export function useUpdateAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateAddressInput }) =>
      addressService.update(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      toast.success('Đã cập nhật địa chỉ');
    },
  });
}

export function useSetDefaultAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => addressService.setDefault(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      toast.success('Đã đặt làm địa chỉ mặc định');
    },
    onError: (error) => toast.error(error.message),
  });
}

export function useDeleteAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => addressService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      toast.success('Đã xóa địa chỉ');
    },
    onError: (error) => toast.error(error.message),
  });
}
