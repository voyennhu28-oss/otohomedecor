'use client';

import { FavouriteIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { useWishlistToggle } from '@/features/wishlist/hooks/use-wishlist';
import { cn } from '@/lib/utils';

export function WishlistHeart({
  productID,
  productName,
  className,
}: {
  productID: string;
  productName: string;
  className?: string;
}) {
  const { isWishlisted, toggle, isPending } = useWishlistToggle(productID);

  return (
    <button
      type='button'
      onClick={toggle}
      disabled={isPending}
      aria-pressed={isWishlisted}
      aria-label={
        isWishlisted
          ? `Bỏ ${productName} khỏi yêu thích`
          : `Thêm ${productName} vào yêu thích`
      }
      className={cn(
        'inline-flex size-10 items-center justify-center rounded-sm bg-background/90 text-foreground shadow-sm backdrop-blur transition-transform outline-none hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60 motion-reduce:transition-none motion-reduce:hover:scale-100',
        className,
      )}
    >
      <HugeiconsIcon
        icon={FavouriteIcon}
        size={18}
        strokeWidth={1.6}
        aria-hidden
        className={cn(isWishlisted && 'fill-foreground')}
      />
    </button>
  );
}
