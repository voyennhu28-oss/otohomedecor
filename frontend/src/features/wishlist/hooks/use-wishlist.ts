'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { ME_QUERY_KEY, useMe } from '@/features/auth/hooks/use-me';
import type { User } from '@/features/auth/types';
import { ApiError } from '@/lib/api-client';
import { userService } from '@/services/user.service';

export const WISHLIST_QUERY_KEY = ['me', 'wishlist'] as const;

export function useWishlist() {
  return useQuery({
    queryKey: WISHLIST_QUERY_KEY,
    queryFn: userService.wishlist,
  });
}

export function useWishlistToggle(productID: string) {
  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const { data: me } = useMe();

  const isWishlisted = me?.wishlistProductIDs.includes(productID) ?? false;

  const mutation = useMutation({
    mutationFn: (currentlyWishlisted: boolean) =>
      currentlyWishlisted
        ? userService.removeWishlist(productID)
        : userService.addWishlist(productID),
    onSuccess: ({ wishlistProductIDs }, wasWishlisted) => {
      queryClient.setQueryData<User | null>(ME_QUERY_KEY, (prev) =>
        prev ? { ...prev, wishlistProductIDs } : prev,
      );
      queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY });
      toast.success(
        wasWishlisted ? 'Đã bỏ khỏi yêu thích' : 'Đã thêm vào yêu thích',
      );
    },
    onError: (error) => {
      if (error instanceof ApiError && error.status === 401) {
        queryClient.setQueryData(ME_QUERY_KEY, null);
        toast.info('Đăng nhập để lưu sản phẩm yêu thích');
        router.push(`/sign-in?next=${encodeURIComponent(pathname)}`);
        return;
      }
      toast.error(error.message);
    },
  });

  const toggle = () => {
    if (me === null) {
      toast.info('Đăng nhập để lưu sản phẩm yêu thích');
      router.push(`/sign-in?next=${encodeURIComponent(pathname)}`);
      return;
    }
    mutation.mutate(isWishlisted);
  };

  return { isWishlisted, toggle, isPending: mutation.isPending };
}
