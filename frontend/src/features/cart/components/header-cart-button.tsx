'use client';

import { ShoppingBag02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

import { Button } from '@/components/ui/button';
import { useCartUI } from '@/features/cart/cart-ui';
import { useCart } from '@/features/cart/hooks/use-cart';
import { cn } from '@/lib/utils';

export function HeaderCartButton({ className }: { className?: string }) {
  const openCart = useCartUI((state) => state.openCart);
  const { data: cart } = useCart();
  const count = cart?.totalQuantity ?? 0;

  return (
    <Button
      type='button'
      variant='ghost'
      size='icon'
      onClick={openCart}
      aria-label={count > 0 ? `Mở giỏ hàng (${count} sản phẩm)` : 'Mở giỏ hàng'}
      className={cn('relative rounded-sm', className)}
    >
      <HugeiconsIcon icon={ShoppingBag02Icon} size={20} strokeWidth={1.6} />
      {count > 0 && (
        <span className='absolute -top-0.5 -right-0.5 flex min-w-4.5 items-center justify-center rounded-full bg-foreground px-1 text-[10px] leading-4 font-medium text-background tabular-nums'>
          {count > 99 ? '99+' : count}
        </span>
      )}
    </Button>
  );
}
