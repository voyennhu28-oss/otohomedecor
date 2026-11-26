'use client';

import { FavouriteIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { Button } from '@/components/ui/button';
import { useWishlistToggle } from '@/features/wishlist/hooks/use-wishlist';
import { cn } from '@/lib/utils';

export function WishlistButton({
  productID,
  className,
}: {
  productID: string;
  className?: string;
}) {
  const { isWishlisted, toggle, isPending } = useWishlistToggle(productID);

  return (
    <Button
      type='button'
      variant='outline'
      onClick={toggle}
      disabled={isPending}
      aria-pressed={isWishlisted}
      aria-label={isWishlisted ? 'Bỏ khỏi yêu thích' : 'Thêm vào yêu thích'}
      className={cn(
        'h-14 w-14 shrink-0 rounded-sm transition-colors',
        isWishlisted && 'border-foreground bg-secondary/70 text-foreground',
        className,
      )}
    >
      <HugeiconsIcon
        icon={FavouriteIcon}
        size={20}
        strokeWidth={1.6}
        className={cn(isWishlisted && 'fill-foreground')}
      />
    </Button>
  );
}
