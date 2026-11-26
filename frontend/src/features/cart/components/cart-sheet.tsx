'use client';

import {
  Delete02Icon,
  Image01Icon,
  MinusSignIcon,
  PlusSignIcon,
  ShoppingBag02Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Link from 'next/link';
import { useState } from 'react';

import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { RemoteImage } from '@/components/remote-image';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { useMe } from '@/features/auth/hooks/use-me';
import { useCartUI } from '@/features/cart/cart-ui';
import {
  useCart,
  useClearCart,
  useRemoveCartItem,
  useUpdateCartItem,
} from '@/features/cart/hooks/use-cart';
import type { CartLine, SaleStatus } from '@/features/cart/types';
import { formatVND } from '@/lib/format';
import { cn } from '@/lib/utils';

const STATUS_NOTE: Partial<
  Record<SaleStatus, { label: string; destructive?: boolean }>
> = {
  insufficient_stock: { label: 'Kho không đủ số lượng', destructive: true },
  out_of_stock: { label: 'Tạm hết hàng', destructive: true },
  unavailable: { label: 'Sản phẩm đã ngừng bán', destructive: true },
};

export function CartSheet() {
  const { open, setOpen, closeCart } = useCartUI();
  const { data: me, isPending: mePending } = useMe();
  const { data: cart, isPending, isError, refetch } = useCart();
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();
  const clearCart = useClearCart();
  const [confirmClear, setConfirmClear] = useState(false);

  const busyVariantID = updateItem.isPending
    ? updateItem.variables?.variantID
    : removeItem.isPending
      ? removeItem.variables
      : undefined;

  return (
    <>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side='right'
          className='w-full gap-0 p-0 sm:max-w-md'
          aria-describedby={undefined}
        >
          <SheetHeader className='border-b px-6 py-5'>
            <SheetTitle className='font-heading text-2xl font-medium'>
              Giỏ hàng
              {cart && cart.totalQuantity > 0 && (
                <span className='ml-2 font-sans text-sm font-normal text-muted-foreground tabular-nums'>
                  ({cart.totalQuantity})
                </span>
              )}
            </SheetTitle>
          </SheetHeader>

          <div className='flex-1 overflow-y-auto px-6 py-5'>
            {mePending || (me && isPending) ? (
              <div className='flex flex-col gap-4' role='status'>
                <Skeleton className='h-24 rounded-sm' />
                <Skeleton className='h-24 rounded-sm' />
              </div>
            ) : !me ? (
              <div className='flex h-full flex-col items-start justify-center gap-4 py-12'>
                <p className='font-heading text-2xl'>Đăng nhập để xem giỏ</p>
                <p className='text-sm leading-relaxed text-muted-foreground'>
                  Giỏ hàng được lưu theo tài khoản để bạn tiếp tục mua sắm trên
                  mọi thiết bị.
                </p>
                <Link
                  href='/sign-in'
                  onClick={closeCart}
                  className={cn(
                    buttonVariants({ size: 'lg' }),
                    'h-12 rounded-sm label-caps',
                  )}
                >
                  Đăng nhập
                </Link>
              </div>
            ) : isError ? (
              <div className='flex flex-col items-start gap-3 py-12 text-sm'>
                <p className='text-muted-foreground'>
                  Không tải được giỏ hàng.
                </p>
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
            ) : !cart || cart.items.length === 0 ? (
              <div className='flex h-full flex-col items-start justify-center gap-4 py-12'>
                <div className='flex size-12 items-center justify-center rounded-sm bg-secondary text-secondary-foreground'>
                  <HugeiconsIcon
                    icon={ShoppingBag02Icon}
                    size={22}
                    strokeWidth={1.5}
                  />
                </div>
                <p className='font-heading text-2xl'>Giỏ hàng đang trống</p>
                <p className='text-sm text-muted-foreground'>
                  Chọn một mẫu đèn ưng ý để thêm vào giỏ hàng của bạn.
                </p>
                <Link
                  href='/products'
                  onClick={closeCart}
                  className={cn(
                    buttonVariants({ variant: 'outline' }),
                    'rounded-sm label-caps',
                  )}
                >
                  Xem sản phẩm
                </Link>
              </div>
            ) : (
              <>
                <div className='-mt-1 mb-3 flex justify-end'>
                  <button
                    type='button'
                    disabled={clearCart.isPending}
                    onClick={() => setConfirmClear(true)}
                    className='rounded-sm py-2 text-xs text-muted-foreground underline-offset-4 outline-none hover:text-destructive hover:underline focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50'
                  >
                    Xóa toàn bộ giỏ hàng
                  </button>
                </div>
                <ul className='-my-4 divide-y'>
                  {cart.items.map((line) => (
                    <CartLineRow
                      key={line.variantID}
                      line={line}
                      busy={
                        busyVariantID === line.variantID || clearCart.isPending
                      }
                      onNavigate={closeCart}
                      onChangeQuantity={(quantity) =>
                        updateItem.mutate({
                          variantID: line.variantID,
                          quantity,
                        })
                      }
                      onRemove={() => removeItem.mutate(line.variantID)}
                    />
                  ))}
                </ul>
              </>
            )}
          </div>

          {me && cart && cart.items.length > 0 && (
            <SheetFooter className='gap-4 border-t bg-muted/30 px-6 py-5'>
              {!cart.canCheckout && (
                <p className='rounded-sm border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive'>
                  Vui lòng xóa hoặc chỉnh lại số lượng sản phẩm hết hàng / ngừng
                  bán trước khi thanh toán.
                </p>
              )}

              <div className='flex flex-col gap-1'>
                <div className='flex items-baseline justify-between'>
                  <span className='text-sm text-muted-foreground'>
                    Tạm tính
                  </span>
                  <span className='text-xl font-medium tabular-nums'>
                    {formatVND(cart.subtotal)}
                  </span>
                </div>
                <p className='text-xs text-muted-foreground'>
                  Phí giao hàng và thời gian giao dự kiến hiện ở bước thanh
                  toán.
                </p>
              </div>

              <div className='flex flex-col gap-2'>
                {cart.canCheckout ? (
                  <Link
                    href='/checkout'
                    onClick={closeCart}
                    className={cn(
                      buttonVariants({ size: 'lg' }),
                      'h-12 w-full rounded-sm label-caps',
                    )}
                  >
                    Thanh toán
                  </Link>
                ) : (
                  <Button
                    type='button'
                    size='lg'
                    disabled
                    className='h-12 w-full rounded-sm label-caps'
                  >
                    Thanh toán
                  </Button>
                )}
              </div>
            </SheetFooter>
          )}
        </SheetContent>
      </Sheet>

      <ConfirmDialog
        content={
          confirmClear
            ? {
                title: 'Xóa toàn bộ giỏ hàng?',
                description:
                  'Tất cả sản phẩm trong giỏ sẽ bị xóa và không thể hoàn tác.',
                confirmLabel: 'Xóa tất cả',
                destructive: true,
              }
            : null
        }
        pending={clearCart.isPending}
        onConfirm={() =>
          clearCart.mutate(undefined, {
            onSuccess: () => setConfirmClear(false),
          })
        }
        onClose={() => setConfirmClear(false)}
      />
    </>
  );
}

function CartLineRow({
  line,
  busy,
  onNavigate,
  onChangeQuantity,
  onRemove,
}: {
  line: CartLine;
  busy: boolean;
  onNavigate: () => void;
  onChangeQuantity: (quantity: number) => void;
  onRemove: () => void;
}) {
  const note = STATUS_NOTE[line.status];
  const isAvailable =
    line.status === 'available' || line.status === 'made_to_order';
  const stockLimit =
    line.status === 'made_to_order'
      ? 99
      : Math.min(99, line.variant?.stock ?? 99);
  const canIncrement =
    !busy &&
    line.status !== 'unavailable' &&
    line.status !== 'out_of_stock' &&
    line.quantity < stockLimit;
  const canDecrement =
    !busy && line.status !== 'unavailable' && line.quantity > 1;

  return (
    <li className='flex gap-4 py-4'>
      <div className='relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-secondary/45 text-muted-foreground'>
        {line.product?.imageUrl ? (
          <RemoteImage
            src={line.product.imageUrl}
            alt={line.product.name}
            sizes='80px'
            className='object-cover'
          />
        ) : (
          <HugeiconsIcon icon={Image01Icon} size={20} strokeWidth={1.5} />
        )}
      </div>

      <div className='flex min-w-0 flex-1 flex-col gap-1.5'>
        <div className='flex items-start justify-between gap-2'>
          {line.product ? (
            <Link
              href={`/products/${line.product.slug}`}
              onClick={onNavigate}
              className='line-clamp-2 font-heading text-base leading-snug font-semibold hover:underline'
            >
              {line.product.name}
            </Link>
          ) : (
            <span className='text-sm font-medium text-muted-foreground'>
              Sản phẩm không còn tồn tại
            </span>
          )}
          <Button
            type='button'
            variant='ghost'
            size='icon-xs'
            aria-label='Xóa khỏi giỏ'
            disabled={busy}
            onClick={onRemove}
            className='shrink-0 text-muted-foreground hover:text-destructive'
          >
            <HugeiconsIcon icon={Delete02Icon} size={15} strokeWidth={1.6} />
          </Button>
        </div>

        {line.variant && (
          <p className='text-xs text-muted-foreground'>
            {line.variant.name}
            {line.variant.options.length > 0 &&
              ` · ${line.variant.options.map((o) => o.value).join(', ')}`}
          </p>
        )}

        {line.status === 'made_to_order' && (
          <Badge variant='outline' className='w-fit rounded-sm text-[11px]'>
            Làm theo đơn (+{line.variant?.leadTimeDays ?? 0} ngày)
          </Badge>
        )}
        {note && (
          <p className='text-xs font-medium text-destructive'>
            {note.label}
            {line.status === 'insufficient_stock' &&
              line.variant &&
              ` (còn ${line.variant.stock})`}
          </p>
        )}

        <div className='mt-auto flex items-center justify-between gap-2 pt-1'>
          {line.status !== 'unavailable' ? (
            <div className='flex h-8 items-center rounded-sm border'>
              <button
                type='button'
                aria-label='Giảm số lượng'
                disabled={!canDecrement}
                onClick={() => onChangeQuantity(line.quantity - 1)}
                className='flex h-full w-8 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30'
              >
                <HugeiconsIcon
                  icon={MinusSignIcon}
                  size={13}
                  strokeWidth={1.75}
                />
              </button>
              <span className='min-w-7 text-center text-xs font-medium tabular-nums'>
                {line.quantity}
              </span>
              <button
                type='button'
                aria-label='Tăng số lượng'
                disabled={!canIncrement}
                onClick={() => onChangeQuantity(line.quantity + 1)}
                className='flex h-full w-8 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30'
              >
                <HugeiconsIcon
                  icon={PlusSignIcon}
                  size={13}
                  strokeWidth={1.75}
                />
              </button>
            </div>
          ) : (
            <span />
          )}

          {line.variant && (
            <div className='text-right tabular-nums'>
              <span
                className={cn(
                  'text-sm font-medium',
                  !isAvailable && 'text-muted-foreground line-through',
                )}
              >
                {formatVND(line.lineTotal)}
              </span>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}
