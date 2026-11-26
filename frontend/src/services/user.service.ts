import type {
  AdminUserDetail,
  AdminUserQuery,
  CreateUserInput,
  UpdateUserInput,
} from '@/features/admin-users/types';
import type { User } from '@/features/auth/types';
import type { ProductCard } from '@/features/products/types';
import { api } from '@/lib/api-client';
import { toQueryString } from '@/lib/query-string';
import type { Page } from '@/types/api';

export type UpdateMeInput = {
  fullName?: string;
  phone?: string | null;
  avatarUrl?: string | null;
};

export const userService = {
  getMe: () => api.get<User>('/me'),

  updateMe: (body: UpdateMeInput) => api.patch<User>('/me', body),

  wishlist: () => api.get<ProductCard[]>('/me/wishlist'),

  addWishlist: (productID: string) =>
    api.post<{ wishlistProductIDs: string[] }>(`/me/wishlist/${productID}`),

  removeWishlist: (productID: string) =>
    api.delete<{ wishlistProductIDs: string[] }>(`/me/wishlist/${productID}`),

  adminList: (query: AdminUserQuery) =>
    api.get<Page<User>>(`/admin/users${toQueryString(query)}`),

  adminDetail: (id: string) => api.get<AdminUserDetail>(`/admin/users/${id}`),

  create: (body: CreateUserInput) => api.post<User>('/admin/users', body),

  update: (id: string, body: UpdateUserInput) =>
    api.patch<User>(`/admin/users/${id}`, body),

  remove: (id: string) => api.delete<{ id: string }>(`/admin/users/${id}`),
};
