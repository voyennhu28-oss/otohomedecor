import type { ImageItem } from '@/features/products/types';
import type {
  AdminReviewListItem,
  AdminReviewQuery,
  CreateReviewInput,
  ProductReviewPage,
  ProductReviewQuery,
  PublicReview,
  Review,
  ReviewStatus,
  UpdateReviewInput,
} from '@/features/reviews/types';
import { api } from '@/lib/api-client';
import { toQueryString } from '@/lib/query-string';
import type { Page } from '@/types/api';

export const reviewService = {
  productReviews: (productID: string, query: ProductReviewQuery) =>
    api.get<ProductReviewPage>(
      `/products/${productID}/reviews${toQueryString(query)}`,
      { skipAuthRefresh: true },
    ),

  create: (productID: string, body: CreateReviewInput) =>
    api.post<PublicReview>(`/products/${productID}/reviews`, body),

  update: (id: string, body: UpdateReviewInput) =>
    api.patch<PublicReview>(`/reviews/${id}`, body),

  remove: (id: string) => api.delete<{ id: string }>(`/reviews/${id}`),

  uploadImages: (id: string, files: File[]) => {
    const form = new FormData();
    for (const file of files) form.append('files', file);
    return api.post<ImageItem[]>(`/reviews/${id}/images`, form);
  },

  removeOwnImage: (id: string, publicID: string) =>
    api.delete<ImageItem[]>(
      `/reviews/${id}/images/${encodeURIComponent(publicID)}`,
    ),

  adminList: (query: AdminReviewQuery) =>
    api.get<Page<AdminReviewListItem>>(`/admin/reviews${toQueryString(query)}`),

  updateStatus: (id: string, status: ReviewStatus) =>
    api.patch<Review>(`/admin/reviews/${id}/status`, { status }),

  removeImage: (id: string, publicID: string) =>
    api.delete<ImageItem[]>(
      `/admin/reviews/${id}/images/${encodeURIComponent(publicID)}`,
    ),
};
