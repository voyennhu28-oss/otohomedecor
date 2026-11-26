'use client';

import { FavouriteIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Link from 'next/link';

import { buttonVariants } from '@/components/ui/button';
import { useMe } from '@/features/auth/hooks/use-me';
import { cn } from '@/lib/utils';

export function HeaderWishlistButton({ className }: { className?: string }) {
  const { data: me } = useMe();
  const count = me?.wishlistProductIDs.length ?? 0;

  return (
    <Link
      href='/account/wishlist'
      aria-label={
        count > 0 ? `Yêu thích (${count} sản phẩm)` : 'Sản phẩm yêu thích'
      }
      className={cn(
        buttonVariants({ variant: 'ghost', size: 'icon' }),
        'relative rounded-sm',
        className,
      )}
    >
      <HugeiconsIcon icon={FavouriteIcon} size={20} strokeWidth={1.6} />
      {count > 0 && (
        <span className='absolute -top-0.5 -right-0.5 flex min-w-4.5 items-center justify-center rounded-full bg-foreground px-1 text-[10px] leading-4 font-medium text-background tabular-nums'>
          {count > 99 ? '99+' : count}
        </span>
      )}
    </Link>
  );
}
