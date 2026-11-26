import type {
  Address,
  AddressInput,
  UpdateAddressInput,
} from '@/features/addresses/types';
import { api } from '@/lib/api-client';

export const addressService = {
  list: () => api.get<Address[]>('/me/addresses'),

  create: (body: AddressInput) => api.post<Address>('/me/addresses', body),

  update: (id: string, body: UpdateAddressInput) =>
    api.patch<Address>(`/me/addresses/${id}`, body),

  setDefault: (id: string) => api.patch<Address>(`/me/addresses/${id}/default`),

  remove: (id: string) => api.delete<{ id: string }>(`/me/addresses/${id}`),
};
