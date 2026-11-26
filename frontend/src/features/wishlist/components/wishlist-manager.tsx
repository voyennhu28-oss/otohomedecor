'use client';

import { Cancel01Icon, FavouriteIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { toast } from 'sonner';

import { Button, buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ME_QUERY_KEY } from '@/features/auth/hooks/use-me';
import type { User } from '@/features/auth/types';
import { ProductTile } from '@/features/products/components/product-tile';
import {
  useWishlist,
  WISHLIST_QUERY_KEY,
} from '@/features/wishlist/hooks/use-wishlist';
import { cn } from '@/lib/utils';
import { userService } from '@/services/user.service';

export function WishlistManager() {
  const queryClient = useQueryClient();
  const { data: products, isPending, isError, error, refetch } = useWishlist();

  const remove = useMutation({
    mutationFn: (productID: string) => userService.removeWishlist(productID),
    onSuccess: ({ wishlistProductIDs }, productID) => {
      queryClient.setQueryData<User | null>(ME_QUERY_KEY, (prev) =>
        prev ? { ...prev, wishlistProductIDs } : prev,
      );
      queryClient.setQueryData(
        WISHLIST_QUERY_KEY,
        (prev: typeof products) =>
          prev?.filter((item) => item.id !== productID) ?? prev,
      );
      toast.success('Đã bỏ khỏi danh sách yêu thích');
    },
    onError: (err) => toast.error(err.message),
  });

  if (isPending) {
    return (
      <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3' role='status'>
        <Skeleton className='aspect-square rounded-lg' />
        <Skeleton className='aspect-square rounded-lg' />
        <Skeleton className='aspect-square rounded-lg' />
      </div>
    );
  }

  if (isError) {
    return (
      <div className='flex flex-col items-start gap-3 rounded-sm border p-8 text-sm'>
        <p className='text-muted-foreground'>{error.message}</p>
        <Button
          type='button'
          variant='outline'
          size='sm'
          className='rounded-sm'
          onClick={() => refetch()}
        >
          Thử lại
        </Button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className='flex flex-col items-start gap-4 rounded-lg bg-secondary/40 p-10'>
        <div className='flex size-11 items-center justify-center rounded-sm bg-background'>
          <HugeiconsIcon icon={FavouriteIcon} size={20} strokeWidth={1.5} />
        </div>
        <h2 className='font-heading text-2xl'>Chưa có sản phẩm yêu thích</h2>
        <p className='max-w-[44ch] text-sm text-muted-foreground'>
          Nhấn vào biểu tượng trái tim trên trang chi tiết sản phẩm để lưu lại
          những mẫu đèn bạn muốn xem lại sau.
        </p>
        <Link
          href='/products'
          className={cn(
            buttonVariants({ variant: 'outline' }),
            'rounded-sm label-caps',
          )}
        >
          Khám phá sản phẩm
        </Link>
      </div>
    );
  }

  return (
    <div className='grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3'>
      {products.map((product) => (
        <div key={product.id} className='flex flex-col gap-3'>
          <ProductTile product={product} dense wishlist={false} />
          <Button
            type='button'
            variant='outline'
            size='sm'
            disabled={remove.isPending && remove.variables === product.id}
            onClick={() => remove.mutate(product.id)}
            className='w-fit gap-1.5 rounded-sm text-xs text-muted-foreground hover:text-destructive'
          >
            <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={1.75} />
            Bỏ yêu thích
          </Button>
        </div>
      ))}
    </div>
  );
}
